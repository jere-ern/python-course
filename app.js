const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.29.5/full/";

// Python runs in a worker so an endless loop can be stopped.
const WORKER = `
importScripts("${PYODIDE}pyodide.js");
const ready = loadPyodide({ indexURL: "${PYODIDE}" });
onmessage = async e => {
  let py;
  try { py = await ready; } catch (err) { postMessage({ fail: true }); return; }
  postMessage({ started: true });
  let out = "";
  const add = s => { if (out.length < 8000) out += s; };
  const stream = () => { const d = new TextDecoder(); return { write: b => { add(d.decode(b, { stream: true })); return b.length; } }; };
  py.setStdout(stream());
  py.setStderr(stream());
  const globals = py.toPy({ __typed__: e.data.inputs });
  try {
    py.runPython(\`
import builtins, sys
__lines__ = __typed__.split("\\\\n") if __typed__ else []
def input(prompt=""):
    if not __lines__:
        raise EOFError("No more typed answers. Add one per line in the answers box.")
    value = __lines__.pop(0)
    print(str(prompt) + value)
    return value
builtins.input = input
\`, { globals });
    py.runPython(e.data.code, { globals });
    py.runPython("import sys; sys.stdout.flush(); sys.stderr.flush()");
  } catch (err) {
    const t = String(err.message);
    const i = t.indexOf('File "<exec>"');
    add("\\n"); add(i >= 0 ? "Traceback (most recent call last):\\n  " + t.slice(i).trim() : t.trim());
  }
  postMessage({ out });
};`;

let worker = null;
function getWorker() {
  if (!worker) worker = new Worker(URL.createObjectURL(new Blob([WORKER], { type: "text/javascript" })));
  return worker;
}

function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
}
const card = (title, ...kids) => el("section", {}, el("h3", { textContent: title }), ...kids);
const text = (t) => el("p", { textContent: t });
const rich = (h) => el("div", { innerHTML: h }); // only used with course text written in course.js
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

function runner(code, inputs) {
  const box = el("textarea", { className: "code", value: code, spellcheck: false, rows: Math.max(5, code.split("\n").length + 1) });
  box.setAttribute("aria-label", "Python code");
  box.addEventListener("keydown", (e) => {
    if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); box.setRangeText("    ", box.selectionStart, box.selectionEnd, "end"); }
  });
  const typed = el("textarea", { rows: 2, value: inputs || "", placeholder: "Answers for input(), one per line" });
  typed.setAttribute("aria-label", "Answers for input()");
  const out = el("pre", { textContent: "Output appears here." });
  const run = el("button", { className: "btn", textContent: "Run" });
  const stop = el("button", { className: "btn alt", textContent: "Stop", disabled: true });
  const finish = () => { run.disabled = false; stop.disabled = true; };
  let timer;
  const kill = (msg) => { clearTimeout(timer); if (worker) worker.terminate(); worker = null; out.textContent = msg; finish(); document.dispatchEvent(new Event("pyfree")); };
  run.onclick = () => {
    document.dispatchEvent(new Event("pybusy"));
    out.textContent = "Loading Python (the first time can take a while)...";
    stop.disabled = false;
    const w = getWorker();
    w.onmessage = (e) => {
      if (e.data.started) { out.textContent = "Running..."; timer = setTimeout(() => kill("Stopped after 10 seconds. Is there a loop that never ends?"), 10000); }
      else if (e.data.fail) kill("Python could not load. Check your internet connection and try again.");
      else { clearTimeout(timer); out.textContent = e.data.out || "(the program printed nothing)"; finish(); document.dispatchEvent(new Event("pyfree")); }
    };
    w.onerror = () => kill("Python could not load. Check your internet connection and try again.");
    w.postMessage({ code: box.value, inputs: typed.value });
  };
  stop.onclick = () => kill("Stopped.");
  run.className = "btn run";
  return el("div", {}, box, typed, run, stop, out);
}
// One program at a time.
document.addEventListener("pybusy", () => document.querySelectorAll(".run").forEach((b) => (b.disabled = true)));
document.addEventListener("pyfree", () => document.querySelectorAll(".run").forEach((b) => (b.disabled = false)));

const pages = [];
COURSE.forEach((m, i) => {
  m.lessons.forEach((l, j) => pages.push({ id: `${i + 1}.${j + 1}`, module: i, lesson: l }));
  pages.push({ id: `${i + 1}.P`, module: i, project: m.project });
});
const done = new Set(load("py-done", []));
let current = Math.min(load("py-page", 0), pages.length - 1);

function predictCard(p) {
  const result = el("p");
  const buttons = p.options.map((o, i) => {
    const b = el("button", { className: "btn alt", textContent: o });
    b.onclick = () => {
      result.className = i === p.answer ? "good" : "bad";
      result.textContent = i === p.answer ? "Correct. Now explain why in your own words." : "Not this one. Trace the code line by line, then try again.";
    };
    return b;
  });
  return card("Predict: what happens?", el("pre", { textContent: p.code }), ...buttons, result);
}

function hintCard(c) {
  const list = el("ol");
  let n = 0;
  const b = el("button", { className: "btn alt", textContent: "I am stuck: give me a small hint" });
  b.onclick = () => {
    list.append(el("li", { textContent: c.hints[n++] }));
    if (n === c.hints.length) b.disabled = true;
  };
  return card("Challenge (solve it alone first)", text(c.task), runner(c.starter, ""), b, list);
}

function render() {
  const page = pages[current];
  const m = COURSE[page.module];
  const main = document.getElementById("main");
  if (worker) { worker.terminate(); worker = null; }
  main.replaceChildren();
  if (page.lesson) {
    const l = page.lesson;
    main.append(
      el("h2", { className: "title", textContent: `${page.id} ${l.title}` }),
      card("Goal", text(l.goal)),
      card("The idea", rich(l.idea)),
      card("Example", runner(l.code, l.inputs), text(l.explain)),
      predictCard(l.predict),
      card("Type and change", text("Type the example yourself in the box below, then make this change: " + l.change), runner("", l.inputs)),
      card("Break it on purpose", text(l.breakIt)),
      hintCard(l.challenge),
      card("Check yourself (say or write your answers)", el("ul", {}, ...l.check.map((q) => el("li", { textContent: q }))))
    );
  } else {
    const task = el("p", { textContent: page.project.task });
    task.style.whiteSpace = "pre-wrap";
    main.append(
      el("h2", { className: "title", textContent: `Module ${page.module + 1} project: ${page.project.name}` }),
      card("No-AI mission", text("Build this alone, using only your notes and the official docs."), task, runner("", "")),
    );
  }
  const mark = el("button", { className: "btn", textContent: done.has(page.id) ? "Completed ✓ (undo)" : "I can do this alone" });
  mark.onclick = () => { done.has(page.id) ? done.delete(page.id) : done.add(page.id); save("py-done", [...done]); render(); };
  const prev = el("button", { className: "btn alt", textContent: "Back", disabled: current === 0 });
  prev.onclick = () => go(current - 1);
  const next = el("button", { className: "btn alt", textContent: "Next", disabled: current === pages.length - 1 });
  next.onclick = () => go(current + 1);
  main.append(card("Your progress", mark, prev, next, el("p", { className: "note", textContent: "Progress is saved in this browser only. Module " + (page.module + 1) + ": " + m.title })));
  renderNav();
}

function renderNav() {
  const nav = document.getElementById("nav");
  const scroll = nav.scrollTop;
  nav.replaceChildren();
  pages.forEach((p, i) => {
    const m = COURSE[p.module];
    if (p.id.endsWith(".1")) nav.append(el("h2", { textContent: `${p.module + 1}. ${m.title}` }));
    const b = el("button", { className: i === current ? "on" : "", textContent: (done.has(p.id) ? "✓ " : "") + (p.lesson ? p.lesson.title : "Project: " + p.project.name) });
    b.onclick = () => go(i);
    nav.append(b);
  });
  nav.scrollTop = scroll;
  document.getElementById("done").textContent = `${done.size} of ${pages.length} steps completed.`;
}

function go(i) { current = i; save("py-page", i); render(); window.scrollTo(0, 0); }
render();

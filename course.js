// Course content. Each lesson: goal, idea, code, explain, predict {code, options, answer},
// change, breakIt, challenge {task, starter, hints[4]}, check [questions]
const R = String.raw;
const COURSE = [
{ title: "First steps", project: {
  name: "Greeting program",
  task: "Ask for a person's name and age. Greet them by name and tell them how old they will be next year." },
 lessons: [
 { title: "Your first program",
   goal: "Run Python code and show messages on the screen.",
   idea: "A program is a list of instructions, like a recipe. Python follows them from top to bottom. The instruction <code>print()</code> is a <b>function</b>: it shows whatever you put inside the brackets. Text in quotes is called a <b>string</b>.",
   code: R`# A comment starts with #. Python ignores it.
print("Hello!")
print("I am learning Python.")
print(2 + 3)`,
   explain: "Line 2 and 3 show text exactly as written inside the quotes. Line 4 has no quotes, so Python works out the sum first and shows 5.",
   predict: { code: R`print("4 + 4")`, options: ["8", "4 + 4", "An error"], answer: 1 },
   change: "Change the messages to say your name and your favourite game.",
   breakIt: "Delete one quote mark and run it. Read the last line of the error. It says what kind of problem it is.",
   challenge: { task: "Print a three-line introduction, then on a fourth line print how many minutes are in one day (let Python calculate it).",
     starter: "", hints: ["Which instruction shows things on screen?", "Use print() once per line. Maths needs no quotes.", "A day has 24 hours and each hour has 60 minutes. The sign for multiply is *.", "Similar example: print(7 * 24) shows the hours in a week."] },
   check: ["In your own words, what does print() do?", "What is different about print(2+2) and print(\"2+2\")?"] },
 { title: "Variables, types and input",
   goal: "Store information, ask the user for it, and use it.",
   idea: "A <b>variable</b> is a labelled box that holds a value. Values have <b>types</b>: <code>str</code> (text), <code>int</code> (whole number), <code>float</code> (decimal) and <code>bool</code> (True or False). <code>input()</code> asks the user a question and always gives back text.",
   code: R`name = input("What is your name? ")
age = int(input("How old are you? "))
print("Hi", name)
print(f"In 5 years you will be {age + 5}.")`,
   explain: "Line 1 stores the answer in name. Line 2 turns the text answer into a whole number with int(). The f before the quotes lets you put variables inside { } in a string.",
   inputs: "Amina\n12",
   predict: { code: R`a = "2"
b = "3"
print(a + b)`, options: ["5", "23", "An error"], answer: 1 },
   change: "Add a question about their favourite food and use the answer in a sentence.",
   breakIt: "Remove int( ) and its closing bracket from line 2, then run. What does the error say about str and int?",
   challenge: { task: "Ask for the length and width of a rectangle and print its area.",
     starter: "", hints: ["What type does input() give you, and what type do you need for maths?", "Two variables, converted to numbers, then multiplied.", "Ask for length. Ask for width. Multiply. Print the result.", "Similar example: side = float(input()) then print(side * 4) gives a square's perimeter."] },
   check: ["Why do we need int() around input()?", "Name the four types from this lesson and give an example of each."] }
]},
{ title: "Decisions", project: {
  name: "Quiz game",
  task: "Ask three questions. Add one point for each correct answer and print the score with a message that depends on it." },
 lessons: [
 { title: "if and else",
   goal: "Make a program choose what to do.",
   idea: "Think of a gate: <i>if</i> you have a ticket you go in, <i>else</i> you stay out. A <b>condition</b> is a question that is True or False. The indented lines (4 spaces) under <code>if</code> run only when it is True. Compare with <code>==</code> (equal), <code>!=</code> (not equal), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>.",
   code: R`answer = input("What is 6 x 7? ")
if answer == "42":
    print("Correct!")
else:
    print("Not quite.")`,
   explain: "One = stores a value. Two == compares values. The colon and the indentation tell Python which lines belong to the if.",
   inputs: "42",
   predict: { code: R`x = 10
if x > 10:
    print("big")
else:
    print("small")`, options: ["big", "small", "Nothing"], answer: 1 },
   change: "Change the question to one of your own.",
   breakIt: "Remove the colon after the condition and run it.",
   challenge: { task: "Ask for a number and print whether it is even or odd.",
     starter: "", hints: ["What is left over when an even number is divided by 2?", "The % sign gives the remainder.", "Read a number. If number % 2 equals 0 say even, otherwise odd.", "Similar example: if n % 10 == 0 checks whether n ends in zero."] },
   check: ["What is the difference between = and ==?", "What does indentation tell Python?"] },
 { title: "elif, and, or",
   goal: "Choose between several options.",
   idea: "<code>elif</code> means 'else, if'. Python checks each condition in order and runs only the <b>first</b> one that is True. Join conditions with <code>and</code> (both must be true) or <code>or</code> (at least one).",
   code: R`mark = int(input("Your mark: "))
if mark >= 80:
    print("Excellent")
elif mark >= 50:
    print("Pass")
else:
    print("Try again")`,
   explain: "With 90, the first test is True, so Python prints Excellent and skips the rest, even though 90 is also 50 or more.",
   inputs: "65",
   predict: { code: R`n = 15
if n > 5:
    print("A")
elif n > 10:
    print("B")`, options: ["A", "B", "A then B"], answer: 0 },
   change: "Add a grade for 65 and above.",
   breakIt: "Put the 50 test above the 80 test. Enter 95. Why is the result wrong even with no error message?",
   challenge: { task: "A cinema charges by age: under 5 is free, 5 to 17 pays 5000, everyone else pays 10000. Ask the age and print the price.",
     starter: "", hints: ["How many different outcomes are there?", "Three outcomes means if, elif, else.", "Check the smallest age group first, then the next, then everyone else.", "Similar example: if t < 15: cold, elif t < 25: warm, else: hot."] },
   check: ["How many branches of an if/elif/else chain can run?", "When is (a and b) True?"] }
]},
{ title: "Repetition", project: {
  name: "Guess the number",
  task: "Pick a random number from 1 to 100 (import random, random.randint(1, 100)). Let the player guess until correct, saying 'higher' or 'lower', and count the guesses." },
 lessons: [
 { title: "for and range",
   goal: "Repeat something a set number of times.",
   idea: "A <b>loop</b> repeats code, like doing ten push-ups without writing 'push up' ten times. <code>range(1, 6)</code> gives 1, 2, 3, 4, 5. It stops <b>before</b> the last number.",
   code: R`for number in range(1, 6):
    print(number, "x 7 =", number * 7)
print("Done")`,
   explain: "The variable number takes each value in turn. The indented line runs once for each. The last line is not indented, so it runs once, after the loop.",
   predict: { code: R`for i in range(3):
    print(i, end=" ")`, options: ["1 2 3", "0 1 2", "0 1 2 3"], answer: 1 },
   change: "Print the 9 times table up to 12.",
   breakIt: "Remove the indentation from the first print and run.",
   challenge: { task: "Add up all the numbers from 1 to 100 and print the total.",
     starter: "", hints: ["Where will you keep the running total?", "Start a variable at 0 before the loop and add to it inside.", "total is 0. For each number up to and including 100, add it to total. Print total after the loop.", "Similar example: count = 0, then count = count + 1 inside a loop counts the turns."] },
   check: ["What numbers does range(2, 5) give?", "How do you know which lines are inside the loop?"] },
 { title: "while loops",
   goal: "Repeat until something happens.",
   idea: "<code>while</code> repeats as long as a condition stays True: keep knocking while nobody answers. Something inside the loop must eventually make the condition False, or it runs forever. <code>break</code> leaves a loop early.",
   code: R`password = ""
while password != "python":
    password = input("Password: ")
print("Welcome!")`,
   explain: "The loop asks again and again until the answer is exactly python.",
   inputs: "cat\ndog\npython",
   predict: { code: R`n = 3
while n > 0:
    print(n, end=" ")
    n = n - 1`, options: ["3 2 1", "3 2 1 0", "It never stops"], answer: 0 },
   change: "Count the number of attempts and print it at the end.",
   breakIt: "Write while True: with a print inside and no break. Run it, then press Stop.",
   challenge: { task: "Keep asking for numbers until the user types 0, then print the sum of the numbers.",
     starter: "", hints: ["What has to happen for the loop to end?", "Use while True with break, plus a running total.", "total is 0. Loop: read a number. If it is 0, stop. Otherwise add it. Print total.", "Similar example: while True: word = input(); if word == 'quit': break"] },
   check: ["When would you choose while instead of for?", "What causes an infinite loop?"] }
]},
{ title: "Collections", project: {
  name: "To-do list",
  task: "Offer a menu: add a task, show tasks with numbers, remove a task, quit." },
 lessons: [
 { title: "Lists and tuples",
   goal: "Keep many values in one variable.",
   idea: "A <b>list</b> is a row of numbered lockers. Numbering starts at <b>0</b>. You can add, change and remove items. A <b>tuple</b> looks similar, uses ( ), and cannot be changed.",
   code: R`fruits = ["mango", "banana", "pawpaw"]
print(fruits[0])
fruits.append("orange")
fruits.remove("banana")
for fruit in fruits:
    print("I like", fruit)
print(len(fruits))`,
   explain: "fruits[0] is the first item. append adds to the end, remove deletes by value, len counts the items.",
   predict: { code: R`n = [10, 20, 30]
print(n[1], n[-1])`, options: ["10 30", "20 30", "An error"], answer: 1 },
   change: "Make a list of your friends and greet each one.",
   breakIt: "Print fruits[10]. What is this error called?",
   challenge: { task: "Given scores = [45, 90, 66, 78, 30], find the highest score using a loop (do not use max).",
     starter: "scores = [45, 90, 66, 78, 30]\n", hints: ["How would you do it reading the numbers one by one?", "Remember the best so far in a variable.", "best is the first score. For each score, if it is bigger than best, replace best. Print best.", "Similar example: keep shortest = words[0] and replace it when you see a shorter word."] },
   check: ["What is the index of the third item?", "How is a tuple different from a list?"] },
 { title: "Dictionaries and sets",
   goal: "Look things up by name and remove repeats.",
   idea: "A <b>dictionary</b> stores pairs: a <b>key</b> and its <b>value</b>, like a phone book (name, number). A <b>set</b> is a bag with no repeated items.",
   code: R`ages = {"Ann": 12, "Ben": 14}
ages["Cara"] = 11
print(ages["Ben"])
for name, age in ages.items():
    print(name, "is", age)

colours = ["red", "blue", "red"]
print(set(colours))`,
   explain: "Square brackets with a key read or set its value. items() gives each pair. set() keeps one of each.",
   predict: { code: R`d = {"a": 1}
d["a"] = d["a"] + 5
print(d)`, options: ["{'a': 1, 'a': 5}", "{'a': 6}", "6"], answer: 1 },
   change: "Make a dictionary of three words and their meanings.",
   breakIt: "Read a key that does not exist, such as ages[\"Zed\"].",
   challenge: { task: "Count how many times each letter appears in the word banana and print the dictionary.",
     starter: "word = \"banana\"\n", hints: ["What would the keys and values be?", "Letters are keys, counts are values. Check with 'in'.", "Start with an empty dictionary. For each letter: if already there add 1, otherwise set it to 1.", "Similar example: if 'x' in d: print(d['x'])"] },
   check: ["When is a dictionary better than a list?", "What happens to duplicates in a set?"] }
]},
{ title: "Functions", project: {
  name: "Calculator",
  task: "Write add, subtract, multiply and divide functions. Ask for two numbers and an operation, and handle dividing by zero." },
 lessons: [
 { title: "Writing functions",
   goal: "Name a piece of code and reuse it.",
   idea: "A <b>function</b> is a machine: you put things in (<b>parameters</b>), it does work, and it can hand something back with <code>return</code>. You <b>define</b> it once with <code>def</code> and <b>call</b> it as often as you like.",
   code: R`def area(length, width):
    return length * width

room = area(4, 3)
print("Room:", room)
print("Garden:", area(10, 7))`,
   explain: "Nothing happens at def except that Python remembers the function. area(4, 3) runs it with length 4 and width 3.",
   predict: { code: R`def double(n):
    print(n * 2)

x = double(4)
print(x)`, options: ["8 then 8", "8 then None", "Only 8"], answer: 1 },
   change: "Write a function perimeter(length, width).",
   breakIt: "Call area(4) with only one value and read the message.",
   challenge: { task: "Write is_adult(age) that returns True or False, and test it with 3 different ages.",
     starter: "", hints: ["What goes in and what comes out?", "One parameter, and a comparison is already True or False.", "Define it with age. Return whether age is at least 18. Print three calls.", "Similar example: def is_even(n): return n % 2 == 0"] },
   check: ["What is the difference between print and return?", "What is a parameter?"] },
 { title: "Scope and default values",
   goal: "Understand where a variable lives.",
   idea: "A variable made inside a function is <b>local</b>: it exists only while the function runs. A parameter can have a <b>default</b> value used when none is given.",
   code: R`def greet(name, word="Hello"):
    message = word + " " + name
    return message

print(greet("Ada"))
print(greet("Ada", "Good morning"))`,
   explain: "word is Hello unless you pass something else. message cannot be used outside greet.",
   predict: { code: R`x = 1
def change():
    x = 99

change()
print(x)`, options: ["99", "1", "An error"], answer: 1 },
   change: "Give greet a default name too.",
   breakIt: "Add print(message) at the very end, outside the function.",
   challenge: { task: "Write total(prices, tax=0) that returns the sum of a list plus tax percent.",
     starter: "", hints: ["What should happen when no tax is given?", "Loop or sum(), then add the percentage.", "Add the prices. Add that amount times tax divided by 100. Return it.", "Similar example: def discount(price, off=10): return price - price * off / 100"] },
   check: ["What does local mean?", "When is a default value used?"] }
]},
{ title: "Errors and debugging", project: {
  name: "Fix a broken program",
  task: "Fix this until it prints the average 20:\n\ndef average(nums)\n    total = 0\n    for n in nums:\n        total = n\n    return total / len(num)\n\nprint(average([10, 20, 30]))" },
 lessons: [
 { title: "Reading tracebacks",
   goal: "Use error messages to find the problem.",
   idea: "An error message is a clue, not a punishment. A <b>traceback</b> is read from the <b>bottom</b>: the last line says what went wrong, and the lines above say where. Common ones: SyntaxError (grammar), NameError (unknown name), TypeError (wrong type), IndexError, KeyError, ValueError.",
   code: R`score = 10
print(scroe)`,
   explain: "Run it. The last line says NameError: name 'scroe' is not defined, and points to line 2. It is a spelling mistake.",
   predict: { code: R`int("ten")`, options: ["10", "ValueError", "NameError"], answer: 1 },
   change: "Fix the spelling, then run it again.",
   breakIt: "Write code that causes a TypeError and another that causes a ZeroDivisionError.",
   challenge: { task: "This should print 1 2 3 but it has two bugs. Fix them.",
     starter: "for i in range(1, 3)\n    print(i)\n", hints: ["What does the last line of the error tell you?", "One bug is punctuation, the other is where range stops.", "Add the missing symbol, then make the range include 3.", "Similar example: range(1, 6) gives 1 to 5."] },
   check: ["Which line of a traceback do you read first?", "What is one difference between an error and a bug?"] },
 { title: "try, except and print debugging",
   goal: "Keep a program running and find silent bugs.",
   idea: "<code>try</code> runs risky code and <code>except</code> says what to do if it fails. When there is no error but the answer is wrong, <b>print the variables</b> as the program runs to see where they differ from what you expected.",
   code: R`text = input("Enter a number: ")
try:
    number = float(text)
    print("Half is", number / 2)
except ValueError:
    print("That was not a number.")`,
   explain: "If float() fails, Python jumps to except instead of crashing. Name the error you expect, so other bugs are not hidden.",
   inputs: "hello",
   predict: { code: R`try:
    print(5 / 0)
except ZeroDivisionError:
    print("oops")`, options: ["0", "oops", "The program crashes"], answer: 1 },
   change: "Put it in a loop that keeps asking until a number is given.",
   breakIt: "Change ValueError to KeyError and enter a word.",
   challenge: { task: "Write safe_divide(a, b) that returns None instead of crashing when b is 0.",
     starter: "", hints: ["Which error happens when dividing by zero?", "Wrap the division in try.", "Try returning a divided by b. Except for that error, return None.", "Similar example: try: return items[i] except IndexError: return None"] },
   check: ["Why name the error after except?", "How does printing a variable help?"] }
]},
{ title: "Files and modules", project: {
  name: "Save game scores",
  task: "Ask for a player and score, save them to scores.txt, then read the file and print the best score." },
 lessons: [
 { title: "Reading and writing files",
   goal: "Save information that is still there later.",
   idea: "Variables vanish when a program ends. A <b>file</b> keeps them. Open with mode <code>\"w\"</code> to write (replaces), <code>\"a\"</code> to add, <code>\"r\"</code> to read. <code>with</code> closes the file for you. (In this web page, files last only until you reload.)",
   code: R`with open("notes.txt", "w") as file:
    file.write("Learn Python\n")
    file.write("Build a game\n")

with open("notes.txt", "r") as file:
    for line in file:
        print(line.strip())`,
   explain: "\\n means new line. strip() removes the extra new line when printing.",
   predict: { code: R`with open("a.txt", "w") as f:
    f.write("one")
with open("a.txt", "w") as f:
    f.write("two")
print(open("a.txt").read())`, options: ["onetwo", "two", "one"], answer: 1 },
   change: "Use mode \"a\" to add a third line.",
   breakIt: "Open a file that does not exist for reading.",
   challenge: { task: "Write five numbers to a file, one per line, then read them back and print their total.",
     starter: "", hints: ["What type is each line when you read it?", "Convert each line with int().", "Write with a loop. Read with a loop, convert, add up, print.", "Similar example: f.write(str(7) + '\\n') writes a number."] },
   check: ["What is the difference between w and a?", "Why use with?"] },
 { title: "Modules, pip and virtual environments",
   goal: "Use code that other people have written.",
   idea: "A <b>module</b> is a toolbox you <code>import</code>. Some come with Python (math, random, datetime). Others are installed with <b>pip</b>. A <b>virtual environment</b> is a separate toolbox for one project, so projects do not clash. In a terminal on your computer:<pre>python3 -m venv .venv\nsource .venv/bin/activate      # Windows: .venv\\Scripts\\activate\npip install requests</pre>",
   code: R`import math
import random

print(math.sqrt(144))
print(random.choice(["rock", "paper", "scissors"]))`,
   explain: "Write the module name, a dot, then the tool you want.",
   predict: { code: R`import math
print(math.floor(7.9))`, options: ["8", "7", "7.9"], answer: 1 },
   change: "Use random.randint(1, 6) to roll a dice.",
   breakIt: "Import a module that does not exist.",
   challenge: { task: "Make rock, paper, scissors against the computer.",
     starter: "import random\n", hints: ["What are the possible results?", "Random choice for the computer, input for you, then if/elif.", "Get both choices. Same means draw. Check the three winning pairs. Otherwise you lose.", "Similar example: if you == 'rock' and computer == 'scissors': print('You win')"] },
   check: ["What does import do?", "Why use a virtual environment?"] }
]},
{ title: "Objects", project: {
  name: "Text adventure",
  task: "Create Room and Player classes. Let the player move between at least three rooms and pick up one item." },
 lessons: [
 { title: "Classes and objects",
   goal: "Bundle data and actions together.",
   idea: "A <b>class</b> is a blueprint and an <b>object</b> is a thing built from it. <code>__init__</code> sets up each new object. <code>self</code> means 'this object'. A function inside a class is a <b>method</b>.",
   code: R`class Dog:
    def __init__(self, name):
        self.name = name
        self.energy = 5

    def bark(self):
        self.energy -= 1
        print(self.name, "says woof! Energy:", self.energy)

rex = Dog("Rex")
rex.bark()
rex.bark()`,
   explain: "Dog(\"Rex\") builds an object. rex.bark() runs the method with self set to rex.",
   predict: { code: R`class C:
    def __init__(self):
        self.n = 0

a = C()
b = C()
a.n = 5
print(b.n)`, options: ["5", "0", "An error"], answer: 1 },
   change: "Add a sleep() method that restores energy.",
   breakIt: "Remove self from def bark(self) and run.",
   challenge: { task: "Make a BankAccount class with deposit, withdraw (not below zero) and a balance.",
     starter: "", hints: ["What must each account remember?", "One attribute, two methods.", "Start balance at 0. deposit adds. withdraw subtracts only if there is enough.", "Similar example: a Counter class with self.count and an add() method."] },
   check: ["What is the difference between a class and an object?", "What is self?"] },
 { title: "Inheritance",
   goal: "Build a new class from an existing one.",
   idea: "A child class <b>inherits</b> everything from its parent and can add or replace methods, the way a bicycle and a car are both vehicles.",
   code: R`class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        print("...")

class Cat(Animal):
    def speak(self):
        print(self.name, "says meow")

Cat("Tom").speak()`,
   explain: "Cat(Animal) reuses __init__ from Animal and replaces speak.",
   predict: { code: R`class A:
    def hi(self):
        print("A")

class B(A):
    pass

B().hi()`, options: ["A", "B", "An error"], answer: 0 },
   change: "Add a Cow class.",
   breakIt: "Create Cat() without a name.",
   challenge: { task: "Make a Hero class with attack(), and a Wizard that inherits it and also has cast().",
     starter: "", hints: ["Which abilities are shared?", "Write the shared one in Hero only.", "Define Hero with attack. Define Wizard(Hero) with cast. Call both on a Wizard.", "Similar example: class Truck(Car): def load(self): ..."] },
   check: ["What does a child class get from its parent?", "Give a real-life example of inheritance."] }
]},
{ title: "Working alone", project: {
  name: "Capstone",
  task: "Plan and build your own program: a game, a tool or a data project. Use at least one loop, function, collection and file." },
 lessons: [
 { title: "Finding answers yourself",
   goal: "Learn new things without asking AI.",
   idea: "Programmers look things up all the time. <code>dir(x)</code> lists what x can do, <code>help(x.method)</code> explains it, and <a href=\"https://docs.python.org/3/\" target=\"_blank\" rel=\"noopener\">docs.python.org</a> is the official manual.",
   code: R`word = "hello"
print([name for name in dir(word) if not name.startswith("_")])
help(word.title)`,
   explain: "The second line lists the string methods. help() describes one of them.",
   predict: { code: R`print("abc".upper())`, options: ["abc", "ABC", "Abc"], answer: 1 },
   change: "Use help() on list.sort.",
   breakIt: "Call help() on something misspelt, such as help(word.titel).",
   challenge: { task: "Using only dir() and help(), find the string method that counts how often a letter appears, and use it on 'mississippi'.",
     starter: "word = \"mississippi\"\n", hints: ["Which names in dir() sound like counting?", "Read its help text.", "Call that method on word with 's' as the value, and print.", "Similar example: word.find('s') gives the first position."] },
   check: ["What is dir() for?", "Where is the official documentation?"] },
 { title: "Planning and Git",
   goal: "Turn an idea into steps and keep a history of your work.",
   idea: "Before coding, write the steps in plain English. Build the smallest working version first, then add one feature at a time. <b>Git</b> saves snapshots of your project:<pre>git init\ngit add .\ngit commit -m \"Add menu\"\ngit log --oneline</pre>",
   code: R`# Plan: a to-do app
# 1. keep tasks in a list
# 2. show a menu
# 3. add a task
# 4. show tasks
tasks = []
tasks.append("write plan")
print(tasks)`,
   explain: "Each comment is a step. Code one, run it, then do the next.",
   predict: { code: R`steps = ["plan", "code", "test"]
print(steps[0])`, options: ["plan", "code", "test"], answer: 0 },
   change: "Write the plan for your own capstone as comments.",
   breakIt: "Write all the code of a feature before running any of it. Notice how much harder the errors are to find.",
   challenge: { task: "Write your capstone plan as numbered comments, then code only step 1.",
     starter: "# 1. \n", hints: ["What is the one thing your program must do?", "List 3 to 6 small steps.", "Each step should be testable by running the program.", "Similar example: the to-do plan above."] },
   check: ["Why build the smallest version first?", "What does a commit do?"] }
]}
];

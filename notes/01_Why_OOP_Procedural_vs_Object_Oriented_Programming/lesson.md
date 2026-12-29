# Lesson 1: Why OOP? Procedural vs Object-Oriented Programming  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/what-is-oop/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/what-is-oop) · Module: Foundations · ~12 min

**In one line:** What object-oriented programming is, why we moved to it from plain functions and shared data, the four pillars in one picture, and how to answer "What is OOP?" in an interview.

**📌 Asked as:**
- "What is OOPS. Explain 4 pillars of OOPS along with examples." _(TCS Digital interview experience (GeeksforGeeks). "What is OOP / the four pillars" came up at 8 of the 10 companies researched.)_
- "What are OOPS and its four pillars? Name some languages that are based on OOPS." _(Cognizant GenC 2022 interview experience (GeeksforGeeks))_
- "What is the difference between Procedural Programming and OOP?" _(GeeksforGeeks OOP Interview Questions Q1; on 9 of 16 general interview lists)_
- "What is the need for OOPs?" _(InterviewBit OOPs Interview Questions Q2; on 9 of 16 lists)_

**You'll learn:**
- What procedural programming is, and where it breaks
- What OOP means: data and methods bundled into objects
- How objects model real things and work together
- The four pillars at a glance
- How to answer "What is OOP?" and "Procedural vs OOP"

---

## 1. The procedural way: data in one place, functions around it  _(Concept)_

Most of us first learn to program in the **procedural** style. We keep some data, like a bank `balance`, and write **functions** such as `deposit()` and `withdraw()` that change it.

The program is a list of steps: call this function, then that one. The data sits apart from the functions, and any function is allowed to reach in and change it.

`bank_procedural.py`
```python
balance = 5000          # shared data

def deposit(amount):
    global balance
    balance += amount

def withdraw(amount):
    global balance
    if amount > balance:
        print("Not enough balance")
    else:
        balance -= amount

deposit(500)
withdraw(9000)
withdraw(2000)
print("Priya", balance)
```
Output:
```
Not enough balance
Priya 3500
```
_Works fine for one account. `global` lets each function change the shared `balance`._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/what-is-oop/1)

## 2. Where it breaks: the program grows  _(Why it matters)_

Now the bank adds more features: bonuses, reports, charges. Each one is another function that touches the same `balance`. One day the balance shows **minus 900**, and nobody knows which function did it.

Adding a second customer is just as messy: you need `balance2`, `deposit2()`, or lists you must keep in step by hand. Shared data plus many functions makes a big program hard to debug, hard to change and easy to break.

> **💡 Key idea:** This is the **need for OOP**: keep each piece of data together with the few functions that are allowed to change it.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/what-is-oop/2)

## 3. OOP: bundle the data with the methods that use it  _(Concept)_

**Object-oriented programming (OOP)** organises a program around **objects**. An object keeps its own data, like `holder` and `balance`, together with the functions that work on that data. Functions that belong to an object are called **methods**.

Your code does not edit the balance from outside. It **asks** the object: `acc1.deposit(500)`. The object updates its own data, so the rules for changing it live in one place.

> **Honest note for Python:** Python does not lock attributes away: outside code *can* still write `acc1.balance = -900`. The OOP habit is to change data only through methods, and Lesson 9 shows how Python enforces it with `@property`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/what-is-oop/3)

## 4. Objects model real things and talk by calling methods  _(How it works)_

OOP feels natural because the real world is made of things. A customer, an ATM and a bank account each become an **object**, each with its own data and its own job.

They work together by sending messages, which in code means **calling methods**. The ATM calls `withdraw(2000)` on the account, and the account checks its balance and replies. Nobody else touches the money.


[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/what-is-oop/4)

## 5. The same bank, written as a class in Python  _(In code)_

A **class** is the plan, and each **object** is made from it. Here `BankAccount` is the class, and `acc1` and `acc2` are two separate objects, each with its own holder and balance.

Watch the highlighted lines: the class is described once, two accounts are made from it, and every change goes through a method. The second customer costs one line, not a new set of functions.

`bank.py`
```python
class BankAccount:
    def __init__(self, holder, balance):
        self.holder = holder
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            print("Not enough balance")
        else:
            self.balance -= amount

acc1 = BankAccount("Priya", 5000)
acc2 = BankAccount("Rahul", 800)
acc1.deposit(500)
acc2.withdraw(2000)
acc1.withdraw(2000)
print(acc1.holder, acc1.balance)
print(acc2.holder, acc2.balance)
```
Output:
```
Not enough balance
Priya 3500
Rahul 800
```
_Rahul has only 800, so `withdraw(2000)` is refused inside the object. Priya: 5000 + 500 - 2000 = 3500._

> **☕ In Java:** In Java every line of code must live inside a class, so even "Hello World" is a class. Python lets you mix plain functions and classes.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/what-is-oop/5)

## 6. The four pillars of OOP  _(Concept)_

Every OOP language is built on four ideas, called the **four pillars**. **Encapsulation** bundles data with its methods and protects it. **Abstraction** shows what an object does and hides how. **Inheritance** lets a new class reuse an existing one. **Polymorphism** lets one method call behave differently for different objects.

This lesson only names them. Each one gets its own lesson later, with code and interview questions.

| Pillar | Meaning | Everyday example |
|---|---|---|
| Encapsulation | Bundle data + methods; control changes | ATM: you never touch the cash box |
| Abstraction | Show what, hide how | Car pedal hides the engine |
| Inheritance | Reuse an existing class (IS-A) | Savings account IS-A account |
| Polymorphism | One call, many forms | `speak()`: dog barks, cat meows |

_Lessons 9, 10, 15 and 19 cover each pillar._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/what-is-oop/6)

## 7. Procedural vs object-oriented programming  _(Differences)_

Procedural code is built from **functions** working on shared data. Object-oriented code is built from **objects** that keep their data and methods together.

Neither is wrong. A short script is often simplest as a few functions. OOP pays off when the program is large, worked on by a team, and keeps changing.

|  | Procedural | Object-oriented |
|---|---|---|
| Program is built from | Functions (procedures) | Objects, made from classes |
| Data | Separate, often shared; any function can change it | Kept inside objects; changed through methods |
| Reuse | Call or copy functions | Inheritance and composition |
| Large programs | Hard to change safely | Easier: split into independent classes |
| Approach | Top-down: break the task into steps | Bottom-up: find the objects, then connect them |
| Example languages | C | Python, Java, C++, C# |

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/what-is-oop/7)

## 8. How to answer "What is OOP?"  _(Interview)_

Keep it to about thirty seconds. Give the definition, say why it is needed, name the four pillars, give one real example, and stop. The interviewer will pick the next question from what you said.

Almost every company asks for a **real-life example**, so have the bank account or the car ready.

> 🗣️ **Definition:** Object-oriented programming is a way of writing programs as a set of objects. Each object bundles its data, called attributes, with the functions that work on that data, called methods. Objects are created from classes.

> 🗣️ **30-second answer:** OOP organises code around objects instead of loose functions and shared data. Each object keeps its own data and exposes methods, so changes happen in one controlled place. That makes large programs easier to understand, reuse and change. It rests on four pillars: encapsulation, abstraction, inheritance and polymorphism. For example, in a banking app every account is an object with its own balance, and other code can only change it by calling deposit or withdraw.

- **Why do we need OOP?** Because large procedural programs with shared data become tangled: any function can change any data, so bugs are hard to trace and changes break other parts. OOP keeps data with its methods, which gives modular, reusable and easier-to-maintain code.
- **What are the advantages of OOP?** Modularity (each class is a unit), reuse (inheritance, composition), data protection (encapsulation), easier maintenance and testing, and code that mirrors real-world things, which helps teams understand it.
- **What are the limitations of OOP?** It needs more design up front, small programs become longer than needed, objects can use more memory and run slower than plain code, and a poor class design is hard to undo. Not every problem fits objects well.
- **Name some OOP languages.** Python, Java, C++, C#, Ruby, Kotlin, Swift and PHP. C is procedural, not object-oriented.
- **What other programming paradigms are there?** Procedural (C), functional (Haskell; also map/filter and lambdas in Python) and logic programming (Prolog). Python supports procedural, object-oriented and functional styles.
- **Can a Python program run without any class?** Yes. Python is multi-paradigm, so a script of plain functions runs fine. But every value in it, even `5` or a function, is still an object of some class. In Java you cannot: every program needs at least one class.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/what-is-oop/8)

## 9. Exam corner: GATE, SEBI and IBPS  _(Govt / GATE)_

Government and bank IT exams ask OOP as short multiple-choice questions. A classic one is from GATE CSE 2005: which are the essential features of an object-oriented language?

The answer is abstraction with encapsulation, and polymorphism with inheritance. Strict typing is not essential: Python is not strictly typed, yet it is fully object-oriented.

> **Where OOP is tested (research, Dec 2026):** **GATE CS 2026** syllabus: "Programming in C". It has no OOP, so the 2005 question is practice only. **SEBI Grade A (IT) 2025** lists "Abstraction, Encapsulation, Polymorphism, Inheritance" in its official syllabus. **IBPS SO IT Officer** and **UGC NET CS** ask a few OOP questions per paper, mostly in C++ style.

> **✅ Tip:** Exam options often mix the four pillars with unrelated words like *compilation* or *strict typing*. If a choice is not one of the four pillars, it is usually the odd one out.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/what-is-oop/9)

## 10. Recap  _(Recap)_

Procedural code keeps data apart from the functions that change it, which gets tangled as programs grow. OOP bundles data and methods into objects made from classes, and objects work together by calling methods.

Remember the four pillars, and answer "What is OOP?" with a definition, the reason, the pillars and one real example.

- ✅ **OOP** = a program built from objects; each object bundles **data (attributes)** with **methods**.
- ✅ We need it because shared data plus many functions becomes hard to debug and change.
- ✅ Objects model real things and work together by **calling methods**.
- ✅ Four pillars: **encapsulation, abstraction, inheritance, polymorphism**.
- ✅ Procedural is fine for small scripts; OOP pays off for large, changing programs.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/what-is-oop/10)


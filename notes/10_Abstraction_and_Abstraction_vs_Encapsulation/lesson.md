# Lesson 10: Abstraction, and Abstraction vs Encapsulation  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/abstraction/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/abstraction) · Module: Building Classes · ~13 min

**In one line:** Abstraction shows what an object does and hides how it does it. See how a class achieves it with a few public methods, how abstract classes make it formal, and how to answer the classic question: abstraction vs encapsulation.

**📌 Asked as:**
- "What is Abstraction?" _(GeeksforGeeks OOP Interview Questions Q7; on 14 of 16 general interview lists)_
- "what is abstraction and how can we achieve it" / "what is encapsulation the difference between the both?" _(HCLTech Graduate Engineer Trainee interview, 2023 (GeeksforGeeks interview experience))_
- "What is the difference between Abstraction and Encapsulation?" _(PrepInsta Top 50+ OOPS Interview Questions Q37; on 7 of 16 lists)_
- "How is data abstraction accomplished?" _(InterviewBit OOPs Interview Questions (PDF) Q33; on 6 of 16 lists)_

**You'll learn:**
- What abstraction is: show what, hide how
- How a class hides the "how" behind a few public methods
- Abstract classes and interfaces as the formal tool
- Abstraction vs encapsulation, with one class that shows both
- How to answer it in interviews and exams

---

## 1. Why abstraction: you drive a car without knowing its engine  _(Why it matters)_

When you drive a car, you use a few simple controls: the steering wheel, the pedals and the gear stick. You press the accelerator and the car speeds up. You do not have to know how fuel, spark and gears work together inside.

If every driver had to run the engine by hand, nobody could drive. Big programs have the same problem: they are full of details, and nobody can keep all of them in mind at once.

> **💡 Key idea:** The idea of abstraction: give people a **simple way to use** something and keep the **complex details out of their way**.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/abstraction/1)

## 2. Abstraction: show what, hide how  _(Concept)_

**Abstraction** means showing only the essential features of an object and hiding the details of how it works. The user sees *what* the object can do, never *how* it does it.

You meet it everywhere. An ATM screen offers Withdraw and Balance, and hides the PIN check, the ledger and the cash counting. In Python, `sorted()` sorts your list, and you never see the sorting algorithm it uses.

| Thing | What you use | What stays hidden |
|---|---|---|
| Car | Steering, pedals, gears | Engine, fuel system, gearbox |
| ATM | Withdraw and Balance buttons | PIN check, ledger, cash dispenser |
| TV remote | Power, volume, channel buttons | Circuits and signals |
| Python | `len(x)`, `sorted(x)`, `print(x)` | How each one works inside |

_The TV remote is used for encapsulation too. Step 5 shows how to keep the two apart._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/abstraction/2)

## 3. In a class: a few public methods hide the steps  _(How it works)_

In code, a class gives abstraction through its **public methods**. The person using `EmailService` needs to know one method: `send_email(to, text)`. That is the *what*.

Inside, the class connects to a mail server, logs in, builds the message and closes the connection. Those steps live in helper methods whose names start with an underscore, the sign from Lesson 8 that they are internal. The caller never calls them.

`email_service.py`
```python
class EmailService:
    def send_email(self, to, text):
        self._connect()
        self._login()
        msg = self._build(to, text)
        print("Sent:", msg)
        self._close()

    def _connect(self):
        print("Connecting to server")

    def _login(self):
        print("Logging in")

    def _build(self, to, text):
        return f"To: {to} | {text}"

    def _close(self):
        print("Connection closed")

mailer = EmailService()
mailer.send_email("diya@example.com",
                  "Class at 10")
```
Output:
```
Connecting to server
Logging in
Sent: To: diya@example.com | Class at 10
Connection closed
```
_The prints only show you what runs inside. A real mail class would do these steps silently; the caller would still write one line._

> **✅ Tip:** Design the *what* first: method names, what they take and what they return. If the *how* changes later, for example a new mail server, code that calls `send_email()` does not change.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/abstraction/3)

## 4. The formal tool: abstract classes and interfaces  _(How it works)_

Sometimes you want to fix the *what* for a whole family of classes. An **abstract class** lists the methods every child class must have, without saying how they work. `Shape` says every shape has `area()`; `Circle` and `Rectangle` each write their own *how*.

Python does this with the `abc` module and `@abstractmethod`; Lessons 23 to 25 teach it in full. The interview answer: abstraction is achieved through classes with clean methods, and formally through abstract classes and interfaces.

`shapes.py`
```python
from abc import ABC, abstractmethod

class Shape(ABC):       # the WHAT
    @abstractmethod
    def area(self):
        pass

class Circle(Shape):    # one HOW
    def __init__(self, r):
        self.r = r

    def area(self):
        return 3.14 * self.r * self.r

class Rectangle(Shape): # another HOW
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h

for s in [Circle(2), Rectangle(3, 4)]:
    print(s.area())
```
Output:
```
12.56
12
```
_`class Circle(Shape)` means a Circle is a kind of Shape (inheritance, Lesson 15). The loop only knows the *what*, `area()`; each class supplies its own *how*._

> **☕ In Java:** Java has keywords for both tools: `abstract class Shape { abstract double area(); }` and `interface Payable { void pay(int amount); }`. A class `extends` an abstract class and `implements` an interface.

> **🧩 In C++:** C++ has no `abstract` keyword. A class with at least one **pure virtual function**, such as `virtual double area() = 0;`, is abstract. ISRO CSE 2026 asked exactly this.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/abstraction/4)

## 5. Abstraction vs encapsulation  _(Differences)_

These two are mixed up more than any other pair. **Abstraction** hides *complexity*: it decides what the user sees, so it is a design-level idea. **Encapsulation** hides and protects *data*: it bundles data with its methods and controls who can change it, so it works at the implementation level.

Take a TV. The remote, with its few buttons, is abstraction. The sealed box, which you cannot open to touch the circuits, is encapsulation.

|  | Abstraction | Encapsulation |
|---|---|---|
| Hides | Complexity: how it works | Data: the object's state |
| Question it answers | What does the user see? | Who can touch the data? |
| Level | Design level | Implementation level |
| Achieved with | Public methods, abstract classes, interfaces | Private attributes, getters / setters, `@property` |
| Real life | Remote buttons; car pedals | Sealed TV box; locked engine bonnet |
| In Python | `send_email()` hides the mail steps | Private `__balance`, read-only `balance` |

> **✅ Tip:** One line to remember: abstraction asks *"what does the user see?"*; encapsulation asks *"who can touch the data?"*

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/abstraction/5)

## 6. One class, both ideas: a bank account  _(Example)_

Both pillars usually live in the same class. Look at `BankAccount` through two lenses. Abstraction lens: what can I do with it? I can call `withdraw()` and read `balance`, and I never see the checks inside.

Encapsulation lens: who can touch the data? The real balance is private, and `balance` is a read-only property from Lesson 9, so outside code cannot set it to zero.

`bank.py`
```python
class BankAccount:
    def __init__(self, holder, balance):
        self.holder = holder
        self.__balance = balance

    # read-only: there is no setter
    @property
    def balance(self):
        return self.__balance

    # the WHAT: one simple public method
    def withdraw(self, amount):
        if self.__allowed(amount):
            self.__balance -= amount
            print("Paid Rs.", amount)
        else:
            print("Declined")

    # the HOW: a hidden check
    def __allowed(self, amount):
        if amount <= 0 or amount > 25000:
            return False
        return amount <= self.__balance

acc = BankAccount("Priya", 5000)
acc.withdraw(2000)
acc.withdraw(9000)
print(acc.balance)
try:
    acc.balance = 0
except AttributeError as e:
    print("Blocked:", type(e).__name__)
```
Output:
```
Paid Rs. 2000
Declined
3000
Blocked: AttributeError
```
_Abstraction: callers use two simple things, `withdraw()` and `balance`; the limit of Rs. 25000 lives inside `__allowed()`. Encapsulation: `__balance` is private and the property has no setter (Python's message: "property 'balance' of 'BankAccount' object has no setter")._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/abstraction/6)

## 7. Common mix-ups to avoid  _(Common mistake)_

The first trap is saying abstraction means hiding data. Hiding data is encapsulation, or data hiding; abstraction hides complexity. The second trap is thinking you need an abstract class to have abstraction. Any class with a small, clear set of methods is already an abstraction; abstract classes just make the rule formal.

Last, the remote and the car are used for both pillars, so always say which part you mean.

> **❌ Common mistake:** Saying *"abstraction and encapsulation are the same"*, or giving the TV remote as an example without saying which part. They are different ideas that work together: abstraction decides what to show, encapsulation protects what is hidden.

> **📌 Note:** Some answers say "abstraction is achieved through encapsulation". A safer line: encapsulation (private data, internal helpers) is one way to *build* an abstraction; the abstraction itself is the simple public face.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/abstraction/7)

## 8. How to answer "What is abstraction?"  _(Interview)_

Define it in one line, say how it is achieved, give one real example and, if there is time, contrast it with encapsulation. That covers the three questions interviewers ask most on this topic.

An HCLTech interviewer asked exactly this chain in 2023: what is abstraction, how can we achieve it, and how is it different from encapsulation.

> 🗣️ **Definition:** Abstraction means showing only the essential features of an object and hiding the internal details of how it works. The user knows what an object does, not how it does it.

> 🗣️ **30-second answer:** Abstraction is about hiding complexity. A class exposes a few clear public methods and keeps the details inside; for example, a send_email method hides connecting, logging in and building the message. It is achieved through classes and their public methods, and formally through abstract classes and interfaces: the abc module in Python, abstract classes and interfaces in Java, pure virtual functions in C++. It differs from encapsulation, which hides and protects the data itself.

- **How is abstraction achieved?** Through classes that expose a small public interface and keep helpers and data internal; formally through abstract classes and interfaces. Python: `abc.ABC` with `@abstractmethod`. Java: `abstract` classes and `interface`. C++: classes with pure virtual functions. Tpoint Tech gives the short answer "abstract class and abstract method".
- **Abstraction vs encapsulation in one line?** Abstraction hides complexity and decides what the user sees (design level); encapsulation hides and protects data and controls who can change it (implementation level).
- **Give a real-life example.** A car: the driver uses the steering, pedals and gears, and the engine stays hidden. An ATM: Withdraw and Balance on the screen; the PIN check, ledger and cash handling stay hidden.
- **What are the levels of data abstraction?** Lists that ask this (Tpoint Tech Q36) expect the database answer: **physical** level (how data is stored), **logical** level (what data is stored, as tables, and how it is related) and **view** level (what one user sees). In OOP terms: each layer of a program hides the layer below it.
- **What are the advantages of abstraction?** Users of a class learn less, the inside can change without breaking callers, code is easier to read and to split across a team, and fewer outside dependencies mean fewer bugs.
- **Abstraction vs polymorphism?** Abstraction fixes what an object can do and hides how. Polymorphism lets the same call run different code for different objects. An abstract `area()` is abstraction; calling `area()` on a Circle and a Rectangle and getting different formulas is polymorphism (Lesson 19).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/abstraction/8)

## 9. Exam corner: IBPS SO, SEBI and GATE  _(Govt / GATE)_

Bank and government IT exams test this as a one-line definition. IBPS SO IT Officer 2024 asked which concept hides the implementation and shows only the functions that are needed. The answer is abstraction.

The trap option is encapsulation. Encapsulation bundles data with its methods and restricts access to that data; it is about protection, not about hiding how something works.

> **Where it is tested (research, Dec 2026):** **IBPS SO IT Officer** Mains 2024 (memory-based paper, Adda247): Q11 on abstraction. **SEBI Grade A (IT) 2025** official Phase II syllabus row: "Abstraction, Encapsulation, Polymorphism, Inheritance" (indicative weight 20 of 100). **GATE CSE 2005** listed abstraction and encapsulation as essential OOP features; GATE CS 2026 has no OOP, so it is practice only. **ISRO CSE 2026** Q19: a C++ class is abstract when it has at least one pure virtual function.

> **✅ Tip:** Keyword test. *Hide the implementation, show the essential features* → abstraction. *Wrap data and methods in one unit, restrict access, data hiding* → encapsulation.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/abstraction/9)

## 10. Recap  _(Recap)_

Abstraction shows what an object does and hides how. A class achieves it with a few clear public methods and internal helpers; abstract classes and interfaces make it formal.

Encapsulation is a different pillar: it protects the data. Most good classes use both, like the bank account with a simple withdraw method and a private balance.

- ✅ **Abstraction** = show only the essential features, hide the details of how it works.
- ✅ In code: a small set of **public methods**; helpers and details stay internal.
- ✅ Formal tools: **abstract classes and interfaces** (Python `abc`, Java `abstract` / `interface`, C++ pure virtual functions). Lessons 23 to 25.
- ✅ **Abstraction vs encapsulation**: hide complexity (design level) vs hide and protect data (implementation level).
- ✅ In examples, name the part: remote buttons = abstraction; sealed TV box = encapsulation.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/abstraction/10)


# Lesson 2: Class and Object  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-and-object/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/class-and-object) · Module: Foundations · ~13 min

**In one line:** What a class and an object are, using the blueprint picture: state, behaviour and identity, one class making many objects in Python, class vs object, and the two classic follow-ups about memory and "must we create objects?".

**📌 Asked as:**
- "What is a Class?" _(GeeksforGeeks OOP Interview Questions Q3; on 11 of 16 general lists. Asked directly in a Tech Mahindra fresher interview (GeeksforGeeks, 2022).)_
- "What is an Object?" _(GeeksforGeeks OOP Interview Questions Q4; on 11 of 16 lists)_
- "What is the difference between a class and an object?" _(Edureka Top 50 OOPs Interview Questions Q9; on 11 of 16 lists)_
- "How much memory does a class occupy?" _(GeeksforGeeks Q16 and InterviewBit Q17; on 5 of 16 lists)_

**You'll learn:**
- What a class is: a blueprint, with real-life examples
- What an object is: state, behaviour and identity
- How one class makes many objects in Python
- Class vs object, and why changing one object leaves the others alone
- The follow-ups: does a class take memory, and must we create objects?

---

## 1. A class is a blueprint; objects are built from it  _(Concept)_

Before houses are built, an architect draws one **blueprint**: how many floors, where the doors go. The blueprint is not a house, and nobody can live in it. But from that one plan, a builder can make many real houses.

In programming, a **class** is that blueprint. It describes what every object of its kind will have and what it can do. An **object** is one real thing built from the class.

| Class (the plan) | Objects (real things built from it) |
|---|---|
| `Car` | your red Swift, my white Nexon |
| `Student` | Aarav, Diya, Kabir |
| `BankAccount` | Priya’s account, Rahul’s account |
| `House` plan | house no. 1, house no. 2, house no. 3 |

_Interviewers usually ask for a real-life example. Keep one ready._

> **Another picture: a cookie cutter:** One **cookie cutter** (the class) makes many **cookies** (the objects). Every cookie has the same shape, but each can get its own icing: same design, different values.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-and-object/1)

## 2. An object has state, behaviour and identity  _(Concept)_

Think of one real car. It has **state**: its colour, its speed, the fuel left. It has **behaviour**: it can start, speed up and brake. And it has **identity**: it is *this* car, not the one parked next to it, even if both are red.

Every object in a program has the same three things. Its state is kept in **attributes**, which are the object’s own variables. Its behaviour comes from **methods**, which are functions that belong to the object.

| Part | Meaning | Car example |
|---|---|---|
| State | the values it holds now (attributes) | colour = "Red", speed = 0 |
| Behaviour | what it can do (methods) | `start()`, `brake()` |
| Identity | which one it is; unique to each object | this car, not the next one |

> **💡 Key idea:** Calling a method can change the state: after `accelerate()`, the speed is no longer 0. Behaviour acts on the object’s own data.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-and-object/2)

## 3. One class, many objects  _(How it works)_

Now take a school. The class `Student` says that every student has a `name` and `marks`, and can give a `result`. It is written once, and it can make as many students as we need.

Making an object from a class is called **instantiation**, and the object is an **instance** of that class. Aarav, Diya and Kabir are three instances. They share one design, but each one holds its own values.

> **Words to know:** **Instantiate**: create an object from a class. **Instance**: an object of a class. "`s1` is an instance of `Student`" simply means `s1` is a `Student` object.

> **💡 Key idea:** Notice the picture: the objects are drawn *outside* the class, each with an arrow back to it. The class only describes them; it does not hold them.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-and-object/3)

## 4. Classes and objects in Python  _(In code)_

In Python you write a class with the `class` keyword. Inside it, a special method called `__init__` runs each time an object is made, and stores that object’s values. `self` means "this object". Lesson 3 explains `self`, and Lesson 5 explains `__init__`.

To make an object, call the class like a function. Each call builds a new object. Use a dot to reach its values and methods, and `type()` or `isinstance()` to check which class it came from.

`school.py`
```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def result(self):
        if self.marks >= 40:
            return "Pass"
        return "Fail"

s1 = Student("Aarav", 72)
s2 = Student("Diya", 35)
s3 = Student("Kabir", 88)
print(s1.name, s1.result())
print(s2.name, s2.result())
print(type(s3))
print(isinstance(s3, Student))
```
Output:
```
Aarav Pass
Diya Fail
<class '__main__.Student'>
True
```
_`__main__` is the name Python gives the file you run, so `__main__.Student` means "the `Student` class from this file"._

> **☕ In Java:** Java creates an object with `new`: `Student s1 = new Student("Aarav", 72);`. C++ can simply write `Student s1("Aarav", 72);`. Python has no `new` keyword: you call the class directly.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-and-object/4)

## 5. Each object keeps its own data and its own identity  _(Example)_

Because every object holds its own values, changing one object does not touch the others. If Aarav’s marks become 90, Diya still has 35. The class did not change; only that one object did.

Identity works the same way. Make two students who are both called Aarav, with 72 marks. Their values match, yet they are two separate objects. Python’s `is` checks whether two names point to the very same object; Lesson 4 covers it.

`own_data.py`
```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

s1 = Student("Aarav", 72)
s2 = Student("Diya", 35)
s1.marks = 90
print(s1.marks, s2.marks)

a = Student("Aarav", 72)
b = Student("Aarav", 72)
print(a.name == b.name)
print(a is b)
```
Output:
```
90 35
True
False
```
_Equal values (`True`) but not the same object (`False`)._

> **❌ Common mistake:** "Changing one object changes all objects of that class." No: attributes set through `self` belong to one object only. (Attributes shared by the whole class exist too; Lesson 6 covers them.)

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-and-object/5)

## 6. Class vs object  _(Differences)_

A class is a **plan**: it is written once, and it says which attributes and methods its objects will have. An object is a **real thing made from that plan**: you can make as many as you need, and each one holds its own values.

A short way to remember it: the class is the type, and the object is a value of that type. `Student` is a class; `s1` is an object.

|  | Class | Object |
|---|---|---|
| What it is | A blueprint or template | An instance built from the class |
| How many | Defined once | As many as you create |
| Holds | The design: attribute names and methods | Its own attribute values (state) |
| Created with | The `class` keyword | Calling the class: `Student("Aarav", 72)` |
| Real life | House plan, cookie cutter | A house, a cookie |
| Memory | Methods stored once | Each object gets space for its own data |

> **❌ Common mistake:** "An object is a part of its class." No. The class only describes objects; it does not contain them. Each object is separate and remembers which class made it.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-and-object/6)

## 7. Two follow-ups: memory, and "must we create objects?"  _(Concept)_

**Does a class occupy memory?** The usual C++ and Java answer: a class is only a plan, so no memory is set aside for its data until you create objects. In Python the class is itself an object, made once when the `class` line runs. It stores the methods; each instance stores only its own data.

**Must we create objects?** No. Data and methods that belong to the class can be used without any object.

`memory.py`
```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def result(self):
        if self.marks >= 40:
            return "Pass"
        return "Fail"

s1 = Student("Aarav", 72)
print(type(Student))
print(s1.__dict__)
print("result" in Student.__dict__)
```
Output:
```
<class 'type'>
{'name': 'Aarav', 'marks': 72}
True
```
_The class `Student` is an object of type `type`. `s1` stores only its own data (`__dict__` holds an object’s attributes); the method `result` lives once, in the class._

`no_object.py`
```python
class Tax:
    rate = 18          # class data

    @staticmethod
    def gst(amount):
        return amount * Tax.rate // 100

print(Tax.rate, Tax.gst(500))
```
Output:
```
18 90
```
_No object is made: `rate` and `gst()` belong to the class itself (Lessons 6 and 7). Java’s `Math.sqrt()` works the same way._

> **🧩 In C++:** Exams ask the memory question in C++ with `sizeof`: an object holds only its data members, so member functions add nothing to its size. One `int` plus three functions gives 4 on g++; an empty class gives 1. Both programs are in the bank.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-and-object/7)

## 8. How to answer "What is a class?" and "What is an object?"  _(Interview)_

Answer each one in a sentence or two, then add an example. A class is a blueprint that groups attributes and methods. An object is an instance of a class, with its own state. Then give the blueprint and houses, or the Student example.

If they ask for the difference, say that the class is defined once, objects are created from it as many times as needed, and each object holds its own values.

> 🗣️ **Definition: class:** A class is a user-defined blueprint, or template, that describes the attributes (data) and methods (behaviour) its objects will have. It is defined once, with the class keyword.

> 🗣️ **Definition: object:** An object is an instance of a class: one real entity created from it, with its own state, the behaviour defined by the class, and its own identity.

> 🗣️ **30-second answer:** A class is a blueprint, and an object is a thing built from it. For example, Student is a class that says every student has a name and marks and can give a result. Aarav and Diya are objects of Student: the same structure with different values, and changing Aarav’s marks does not change Diya’s. The class is written once, and we can create as many objects as we need. In Python we create one by calling the class, like Student("Aarav", 72).

- **Give a real-life example of a class and an object.** `Car` is a class: every car has a colour, a speed and fuel, and can start and brake. My red Swift and your white Nexon are objects. Others: a house plan and the houses; `BankAccount` and Priya’s account.
- **Does a class occupy memory?** The usual C++/Java answer: no memory is set aside for a class’s data until objects are created; each object then gets its own. In Python the class is itself an object, created once, holding the methods; each instance holds its own attributes.
- **Is it always necessary to create objects from a class?** No. Class-level data and methods (static in Java and C++, class attributes and `@staticmethod` in Python) are used through the class name with no object, like Java’s `Math.sqrt()`. Abstract classes cannot be instantiated at all (Lesson 23).
- **What are state, behaviour and identity?** State: the current values of its attributes. Behaviour: what its methods do. Identity: what makes it one particular object, separate from all others, even ones with the same values.
- **What is an instance? What is instantiation?** An instance is an object made from a class. Instantiation is the act of creating it; in Python you call the class: `Student("Aarav", 72)`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-and-object/8)

## 9. Exam corner: class and object in govt and bank exams  _(Govt / GATE)_

Government and bank IT exams test this topic with one-line definitions. The IBPS SO 2025 paper asked which option correctly defines a class. The answer is a type that defines properties and behaviours.

The trap is the option "an instance": that describes an object, not a class. Exam options often swap the two words, so read each one slowly.

> **Where this is tested (research, Dec 2026):** **SEBI Grade A (IT) 2025** syllabus lists "Class and object" under Programming Concepts. **UGC NET CS** Unit 3 lists "Class, Object" (OOP) and "Class and Objects" (C++). **IBPS SO IT Officer 2025** (memory-based paper) asked for the definition of a class. Capgemini’s online test pattern (PrepInsta) has a "Classes and Objects" topic with 0 to 5 questions.

> **✅ Tip:** Keep one exam line for each. **Class**: a user-defined type (blueprint) with data members and member functions. **Object**: an instance of a class, a variable of that type.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-and-object/9)

## 10. Recap  _(Recap)_

A class is a blueprint that describes attributes and methods. An object is an instance built from it, with its own state, the class’s behaviour, and its own identity. One class can make many objects, and changing one does not change the others.

In Python you create an object by calling the class, and check its class with `type()` or `isinstance()`. Remember that a Python class is an object too.

- ✅ **Class** = blueprint: defines attributes (data) and methods (behaviour), written once.
- ✅ **Object** = instance of a class: its own **state**, the class’s **behaviour**, its own **identity**.
- ✅ One class, many objects; each keeps **its own values**. Objects are not parts of the class.
- ✅ Python: create with `Student("Aarav", 72)`; check with `type(s1)` and `isinstance(s1, Student)`.
- ✅ Memory: methods live once in the class; each object stores only its own data. Class-level members need no object.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-and-object/10)


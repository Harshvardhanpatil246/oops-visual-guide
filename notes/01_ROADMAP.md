# OOPs Roadmap: research summary, lesson plan and progress

> Built from four research reports (December 2026) in [`research/`](research/): company interview reports (R1), 25 interview lists from 18 publishers (R2), government and bank exams with checked past questions (R3), and how OOP is taught plus practical skills (R4). Teaching language: **Python**, with short Java / C++ notes where questions need them (see `00_RULES.md` §3).

## Part A. What the research says

**Interviews (R1, R2)**
- "What is OOP / the four pillars" was asked at **8 of 10 companies** (35 interview reports) and is on **15 of 16** general lists. Interviewers at 7 companies wanted a **real-life example** with each answer.
- Most-asked topics across the 16 general lists: constructors, class & object, abstraction, abstract class & interface, inheritance, overloading vs overriding, polymorphism (all 15–16 of 16), access modifiers (14), types of inheritance (14), encapsulation (13), destructor (12), procedural vs OOP (12), exception handling (10), class vs structure (10), garbage collection (10), operator overloading (9).
- Python lists add: `self`, `@classmethod` vs `@staticmethod`, magic (dunder) methods, MRO, multiple inheritance, composition vs inheritance.
- **Project explanation** came up in 24 of 35 interview reports, more than any single OOP topic: the projects module and the final revision teach how to explain a design.
- Rare (cut or one line): generics, inner classes, wrapper classes, packages, reflection, metaclasses, `__slots__`, design patterns beyond Singleton/Factory.

**Exams (R3)**
- **GATE CS: no OOP** (2026 syllabus: "Programming in C"); one old question (2005) is used for practice.
- **SEBI Grade A (IT) 2025**: official syllabus row "Abstraction, Encapsulation, Polymorphism, Inheritance" (20 of 100 in Phase II Paper 2); sample question on compile-time polymorphism in C++.
- **IBPS SO IT Officer**: 1–5 OOP questions per mains paper (2022–2025, memory-based); official sample question on public data.
- **UGC NET CS** (Unit 3: OOP with C++), **ISRO**, **NIELIT**: 1–5 per paper, mostly C++. Top exam topics: constructors, inheritance, polymorphism and binding, abstraction vs encapsulation, virtual / abstract, static / this / friend, operator overloading.

**Teaching order (R4)**: why OOP → objects → classes → attributes and methods → constructors → self / access / encapsulation → class members → inheritance → super and overriding → abstract classes and interfaces → exceptions → design.

## Part B. Lessons and progress

Priority: 🔴 must · 🟡 important · 🟢 awareness · 🎯 govt exams. Counts like "11/16" = general interview lists (of 16) that ask it (R2).

| # | Lesson | Priority | Status |
|---|---|---|---|
| | **Module 1: Foundations** | | |
| 01 | Why OOP? Procedural vs Object-Oriented Programming | 🔴 | ✅ Ready |
| 02 | Class and Object | 🔴 | ✅ Ready |
| 03 | Your First Class: Attributes, Methods and self | 🔴 | ✅ Ready |
| 04 | Objects in Memory: References, id(), is vs == | 🔴 | ✅ Ready |
| | **Module 2: Building Classes** | | |
| 05 | Constructors: __init__, Default Values and Alternative Constructors | 🔴 | ✅ Ready |
| 06 | Class Attributes vs Instance Attributes | 🔴 | ✅ Ready |
| 07 | @classmethod vs @staticmethod | 🔴 | ✅ Ready |
| 08 | Access Control: Public, _Protected and __Private | 🔴 | ✅ Ready |
| 09 | Encapsulation: Getters, Setters and @property | 🔴 | ✅ Ready |
| 10 | Abstraction, and Abstraction vs Encapsulation | 🔴 | ✅ Ready |
| | **Module 3: Special Methods and Object Lifecycle** | | |
| 11 | Magic (Dunder) Methods: __str__, __repr__, __len__ and More | 🔴 | ✅ Ready |
| 12 | Operator Overloading | 🟡 | ✅ Ready |
| 13 | Object Lifetime: __del__, Destructors and Garbage Collection | 🔴 | ✅ Ready |
| 14 | Copying Objects: Shallow Copy vs Deep Copy | 🟡 | ✅ Ready |
| | **Module 4: Inheritance** | | |
| 15 | Inheritance: IS-A, Parent and Child Classes | 🔴 | ✅ Ready |
| 16 | super() and the Order of __init__ Calls | 🔴 | ✅ Ready |
| 17 | Types of Inheritance, the Diamond Problem and MRO | 🔴 | ✅ Ready |
| 18 | Association, Aggregation and Composition (HAS-A) | 🟡 | ✅ Ready |
| | **Module 5: Polymorphism** | | |
| 19 | Polymorphism and Method Overriding | 🔴 | ✅ Ready |
| 20 | Duck Typing: Polymorphism the Python Way | 🟡 | ✅ Ready |
| 21 | Method Overloading, and Compile-Time vs Run-Time Polymorphism | 🔴 | ⬜ |
| 22 | Static vs Dynamic Binding, and Virtual Functions | 🟡 | ⬜ |
| | **Module 6: Abstract Classes and Interfaces** | | |
| 23 | Abstract Base Classes: abc and @abstractmethod | 🔴 | ⬜ |
| 24 | Interfaces in Python: Pure ABCs and Protocols | 🔴 | ⬜ |
| 25 | Abstract Class vs Interface | 🔴 | ⬜ |
| 26 | Constants and Immutable Objects | 🟡 | ⬜ |
| | **Module 7: OOP in Real Code** | | |
| 27 | Exceptions as Classes: try, except, raise and Custom Exceptions | 🔴 | ⬜ |
| 28 | Dataclasses: Classes for Data with Less Code | 🟡 | ⬜ |
| 29 | OOP in Python vs Java vs C++, and Class vs Structure | 🟡 | ⬜ |
| 30 | Coupling, Cohesion and SOLID Principles | 🟡 | ⬜ |
| 31 | Design Patterns for Freshers: Singleton and Factory | 🟡 | ⬜ |
| 32 | Reading and Drawing UML Class Diagrams | 🟡 | ⬜ |
| | **Module 8: Projects** | | |
| 33 | Project 1: Employee Payroll | 🔴 | ⬜ |
| 34 | Project 2: Bank Account System | 🔴 | ⬜ |
| 35 | Project 3: Library Management System | 🟡 | ⬜ |
| 36 | Project 4: Parking Lot (a Low-Level Design walkthrough) | 🟡 | ⬜ |
| | **Module 9: Revision** | | |
| 37 | Final Revision: Top Questions, Exam Patterns and Your Project Story | 🔴 | ⬜ |

## Part C. What each lesson must answer (from the research)

Section numbers refer to `research/R2-general-lists.md` §2 (master ranking), R1 (companies) and R3 (exams). Search those files for the exact wordings and sources.

- **02 Class and Object**: What is a class? (11/16) · What is an object? (11/16) · Class vs object (11/16) · Does a class occupy memory? (5/16) · Is it necessary to create objects from a class? (5/16) · state + behaviour + identity; real-life examples (R1: 7 companies want them). Python: a class is itself an object; `type(obj)`.
- **03 First Class**: `self` in Python (both Python lists) · instance attributes vs local variables (types of variables, 4/16) · methods and the dot operator · what `obj.method()` does under the hood (`Class.method(obj)`) · Java/C++ note: `this` (this keyword 4/16, 10/25).
- **04 Objects in Memory**: names are references; aliasing (`b = a`) · mutable vs immutable objects · `id()`, `is` vs `==` (identity vs equality) · passing objects to functions ("call by object reference") · `None` · garbage collection in one step (full lesson 13) (GC 9/16).
- **05 Constructors**: What is a constructor? (13/16) · types of constructors (10/16): default, parameterised (Python: `__init__` with default values) · constructor overloading (4/16): Python has none, use default args and `@classmethod` alternative constructors · rules for a constructor (3/16) · constructor vs method (3/16) · `__new__` vs `__init__` (one step, awareness) · Java/C++ note: default constructor, overloaded constructors. Exams: constructors are the #1 exam topic (R3: 7 PYQs) — use the C++ ones that fit.
- **06 Class vs Instance Attributes**: static vs instance members (4/16; both Python lists; 12/25) · class variable shared by all objects; counting objects · the shared mutable class attribute trap · shadowing a class attribute through `self` · Java/C++ note: `static` variable. R4 misconception: "static means constant".
- **07 @classmethod vs @staticmethod**: classmethod vs staticmethod (both Python lists) · `cls` · alternative constructors / factories · call a method without creating an instance (3/16) · Java `static` method note · exam: static member questions (R3).
- **08 Access Control**: access specifiers / modifiers (14/16, 22/25; both Python lists) · Python: public, `_protected` (convention), `__private` (name mangling, `_Class__x`) · Java table (private / default / protected / public) and C++ (class members private by default, struct public) · IBPS SO official sample "Public data can be accessed …" (R3 PYQ #26) and other access PYQs.
- **09 Encapsulation**: What is encapsulation? (13/16) · data hiding; encapsulation vs data hiding (Wipro, R1) · getters and setters (2/16) and `@property` with validation · advantages · real-life example.
- **10 Abstraction**: What is abstraction? (14/16) · how is abstraction achieved? (6/16): classes, methods, abstract classes / interfaces (lessons 23–25) · abstraction vs encapsulation (7/16; R3 PYQs) · real-life examples (car, ATM, TV remote) · levels of abstraction (2/16, one line).
- **11 Dunder Methods**: magic methods (both Python lists) · `__str__` vs `__repr__` · `__len__`, `__eq__`, `__lt__` (sorting), `__contains__`, `__getitem__` only as far as needed · Java note: `toString()`, `equals()`.
- **12 Operator Overloading**: What is operator overloading? (7/16, 12/25) · `__add__`, `__eq__`, `__lt__` · which operators cannot be overloaded in C++ (3/16) · Java does not support it (except `+` on strings) · SEBI sample question (R3 #25: compile-time polymorphism = function overloading and operator overloading) · C++ friend function in one callout (friend 4/16; all 3 C++ lists).
- **13 Object Lifetime**: What is a destructor? (12/16) · `__del__` and why not to rely on it · garbage collection (9/16): reference counting + cycle collector · memory leak · `finalize()` (4/16) Java note · C++ constructor / destructor call order (R3 MCQ patterns) · object lifecycle (2/16).
- **14 Copying Objects**: shallow vs deep copy (3/16, 7/25) · assignment is not a copy (recap of 4) · `copy.copy`, `copy.deepcopy` · copy constructor (7/16, 10/25) C++ note; copy constructor vs assignment operator (2/16).
- **15 Inheritance**: What is inheritance? (14/16) · superclass / subclass (8/16, 7/16); base vs superclass (5/16) · what is inherited, overriding preview · `isinstance`, `issubclass` · limitations of inheritance (11/16) · IS-A · Java `extends` / C++ syntax note.
- **16 super()**: super keyword (5/16; both Python lists) · calling the parent `__init__` · order of constructor calls (exam MCQ patterns, R3) · what happens if you forget `super().__init__()`.
- **17 Types of Inheritance + MRO**: types of inheritance (12/16) · multiple vs multilevel (4/16) · hybrid (3/16), hierarchical (2/16) · multiple inheritance (5/16; both Python lists) · diamond problem (5/25) · MRO and `Class.mro()` (both Python lists) · why Java has no multiple inheritance of classes (all 4 Java lists) · C++ virtual inheritance (one note).
- **18 Relationships**: association vs aggregation vs composition (5/16) · composition vs inheritance (5/16; both Python lists) · IS-A vs HAS-A · UML diamonds preview.
- **19 Polymorphism + Overriding**: What is polymorphism? (14/16) · method overriding (7/16, 14/25) · run-time polymorphism / dynamic dispatch · real-life example · Java `@Override` and overriding rules (note).
- **20 Duck Typing**: duck typing; polymorphism without inheritance; EAFP vs LBYL (one line each) · built-ins like `len()` working on many types.
- **21 Overloading**: method overloading (6/16, 12/25) · compile-time vs run-time polymorphism (12/16) · overloading vs overriding (12/16) · Python: last definition wins; default args, `*args`, `functools.singledispatchmethod` · Java overloading rules; can we overload `main()` (Java note) · SEBI / exam PYQs on compile-time polymorphism.
- **22 Binding + Virtual Functions**: static vs dynamic binding (5/16) · virtual function (8/16, 11/25), pure virtual (4/16) · in Python every method is bound at run time · C++ vtable (awareness), virtual destructor (2 of 3 C++ lists), object slicing (R3 MCQ patterns).
- **23 Abstract Base Classes**: What is an abstract class / method? (14/16) · can an abstract class be instantiated? (2/16) · `abc.ABC`, `@abstractmethod`, the TypeError · Java `abstract` / C++ pure virtual notes.
- **24 Interfaces**: What is an interface? (13/16) · Python: pure ABCs and `typing.Protocol` · Java interface features; extends vs implements (3/16) · multiple interfaces.
- **25 Abstract Class vs Interface**: (12/16) · when to use which · Java 8+ default methods note.
- **26 Constants and Immutability**: `final` keyword (5/16; all 4 Java lists) · how to prevent inheritance (2/16) · immutable class (2/16) · Python: immutable built-ins, `typing.Final`, read-only `@property`, frozen dataclass (teaser).
- **27 Exceptions**: exception handling (8/16) · what is an exception (6/16) · error vs exception (3/16) · try/except/else/finally (try-catch 4/16, finally 2/16) · `raise`, custom exception classes · hierarchy (`BaseException` → `Exception`) · Java checked vs unchecked note.
- **28 Dataclasses**: `@dataclass`, defaults, `field(default_factory=list)`, `frozen=True`, `order=True` — practical Python (R4: writing classes from requirements).
- **29 OOP Across Languages**: class vs structure (10/16) · pure object-oriented language; is Java / Python pure OO? (3/16) · C vs C++ vs Java comparisons (R1: 4 companies) · metaclass and `__slots__` one line each (both Python lists, awareness).
- **30 Coupling, Cohesion, SOLID**: coupling and cohesion (5/16) · SOLID (5/16) with one tiny Python example each · dependency injection (2/16, one line).
- **31 Design Patterns**: Singleton (3/16, 5/25; Tutorialspoint 5 of 50) · Factory (2/16) · how patterns relate to OOP (2/16) · Observer / Strategy one line.
- **32 UML Class Diagrams**: notation for classes, visibility, relationships (arrows of lesson 18); drawing one from requirements (needed to explain projects; R4).
- **33–36 Projects**: requirements → classes → UML → code → output → "explain your project" (R1: 24 of 35 reports). Payroll (all pillars), Bank (encapsulation, exceptions), Library (composition), Parking Lot (LLD starter, R4).
- **37 Final Revision**: top questions (R2 top 50), exam MCQ patterns (R3 §4), the 30-second project story.

## Part D. Build batches

Each lesson agent builds two lessons; five agents run at a time; the lead integrates, tests and commits each batch.

| Batch | Lessons |
|---|---|
| 1 | 02–03, 04–05, 06–07, 08–09, 10–11 |
| 2 | 12–13, 14–15, 16–17, 18–19, 20–21 |
| 3 | 22–23, 24–25, 26–27, 28–29, 30–31 |
| 4 | 32, 33–34, 35–36, then 37 (lead) |

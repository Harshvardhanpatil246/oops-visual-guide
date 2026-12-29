# R4: How OOP is taught, what freshers need, and a lesson outline

## 0. Method and limits

- **Date:** 2026-12-29.
- **Reader:** a 2026 B.Tech CSE graduate who is new to OOP. Priorities: (1) fresher interviews at Indian service companies, (2) government exams, (3) real coding and projects.
- **Method:** I opened about 45 pages: Oracle Java Tutorials, Python docs, NPTEL syllabus PDFs, four Indian university syllabi, CS50P, MIT 6.0001, LearnCpp, interview-question pages, LLD resources and two research overviews. Every claim below links to a page I opened. Claims seen only in search-result snippets are marked **SNIPPET (unverified)**.
- **Limits:**
  - Several research papers on misconceptions are paywalled or blocked (list below). For them I used the literature review in Sorva's 2012 doctoral thesis, which I did open.
  - No page gives real interview frequency counts. The "counts" here are how often a topic appears on question-list pages, not how often interviewers ask it.
  - Government-exam syllabi are outside R4. The `govt-exam` tags in section 6 are **provisional** until the exam research confirms them.
- **Pages that failed (not used as sources):**
  - NPTEL course previews `onlinecourses.nptel.ac.in/noc23_cs74/preview` and `/noc24_cs44/preview`: the page only shows "Loading...", because it is built by JavaScript. I used the NPTEL syllabus PDFs instead.
  - `arctest.dev.nptel.ac.in/.../106105191.pdf`: SSL error. The `archive.nptel.ac.in` copy worked.
  - `moodle.sit.ac.in/.../BCS306A.pdf`: 403. I used vtucircle instead.
  - `interviewbit.com/oops-interview-questions/`: 403.
  - `leetcode.com/discuss/post/5328221/...`: 403.
  - Packt "Complete Coding Interview Guide in Java", SOLID section: 403.
  - `naukri.com/code360/library/oops-interview-questions` and `/interview-questions-for-design-pattern`: 403.
  - `hackmd.io/@SukanyaPai/DesignPattern`: came back empty.
  - `geeksforgeeks.org/system-design/design-patterns-interview-questions/`: 404.
  - `dev.to/devopsfundamentals/programming-entry-level-project-ideas-oop-kai`: 404.
  - `link.springer.com/article/10.1007/s10639-020-10265-6` (the study on "this"): 404.
  - Eckerdal & Thuné 2006 PDF (`user.it.uu.se`): 403.
  - Holland et al. 1997: `core.ac.uk` and `oro.open.ac.uk` both 403.
  - Weizmann page on Ragonis's thesis: ECONNRESET, and its PDF link returned HTML, not a PDF.
  - MIT OCW lecture-8 resource page: timeout. The lecture PDF itself opened.
  - `bluej.org/objects-first/chapters.html`: 404.
  - `uml-diagrams.org`: certificate error. I used Wikipedia's "Class diagram" page instead.
  - The Sorva thesis copy (`drlabratory.github.io`) stops at p.117, so its Appendix A ("Misconception Catalogue", p.358) was not available.

---

## 1. Teaching orders found

| # | Source | Order of OOP topics (as listed) |
|---|---|---|
| 1 | Oracle Java Tutorials, "OOP Concepts" (https://docs.oracle.com/javase/tutorial/java/concepts/index.html) | What is an Object → What is a Class → Inheritance → Interface → Package |
| 2 | Oracle, "Classes and Objects" (https://docs.oracle.com/javase/tutorial/java/javaOO/index.html) | Declaring classes → member variables → methods → constructors → passing information → creating and using objects → returning values → `this` → access control → class members (static) → initializing fields → nested, local and anonymous classes, lambdas → enums |
| 3 | Oracle, "Interfaces and Inheritance" (https://docs.oracle.com/javase/tutorial/java/IandI/index.html) | Interfaces (define, implement, use as a type, evolve, default methods) → Inheritance → multiple inheritance of state, implementation and type → overriding and hiding → polymorphism → hiding fields → `super` → Object as superclass → final → abstract methods and classes. The page says it was written for JDK 8 and points to dev.java for newer material. |
| 4 | Python Tutorial ch. 9, "Classes" (https://docs.python.org/3/tutorial/classes.html) | Names and objects (aliasing) → scopes and namespaces → class definition, class objects, instance objects, method objects, class vs instance variables → inheritance and multiple inheritance → private variables (name mangling) → iterators and generators |
| 5 | NPTEL "Programming in Java", Prof. D. Samanta, IIT KGP (https://archive.nptel.ac.in/content/syllabus_pdf/106105191.pdf) | Week 1 Overview of OOP and Java → 2 Java programming elements → 3 I/O → 4 **Encapsulation** → 5 **Inheritance** → 6 Exception handling → 7 Multithreading → 8 Applets/Servlets → 9 Swing/AWT → 10 Networking → 11 JDBC/ODBC → 12 **Interface and Packages** |
| 6 | NPTEL "Programming in Modern C++", Prof. P. P. Das, IIT KGP (https://archive.nptel.ac.in/content/syllabus_pdf/106105234.pdf) | Week 1 C++ is fun → 2 C++ as better C → 3–4 **OOP in C++** → 5 **Inheritance** → 6 **Polymorphism** → 7 Type casting → 8 Exceptions and **Templates** → 9 Streams/STL → 10 Modern C++ → 11 Lambda/concurrency → 12 Move/rvalue/STL containers |
| 7 | AKTU syllabus, as published by IET Lucknow (an AKTU constituent), "ICS 402: Object Oriented Programming using JAVA", from 2023-24 (https://ietlucknow.ac.in/sites/default/files/syllabus/New%20Course%20Structure%20and%20Syllabus%20of%20B%20Tech%20CSE_CSE_AI_2nd_Yr%202023-24.pdf) | Intro (JVM, JRE) → program structure, data types, control statements → **OOP: class, object, inheritance (super/sub class), overriding, overloading, encapsulation, polymorphism, abstraction, interfaces, abstract class** → packages → methods (overloaded methods and constructors, objects as parameters, access control, final, static) → exception handling (incl. user-defined, checked/unchecked) → I/O → multithreading → new Java features (functional interfaces, lambdas, records, sealed classes…) → Collections incl. **Comparable/Comparator**. Note: the PDF's column layout scrambles the unit numbers. |
| 8 | VTU BCS306A "OOP with JAVA", 2022 scheme (vtucircle copy: https://vtucircle.com/?p=2235) | M1 Java fundamentals (two paradigms, abstraction, the three OOP principles) → M2 **classes, objects and references, methods, constructors, `this`, GC, overloading, passing and returning objects, access control, static, final, nested classes** → M3 **inheritance, `super`, multilevel, constructor order, overriding, dynamic method dispatch, abstract classes, final with inheritance, Object class, interfaces (default/static/private methods)** → M4 packages, **exceptions incl. custom and chained** → M5 threads, enums, wrappers, autoboxing |
| 9 | University of Mumbai OOPM, as detailed by TCET Mumbai (https://www.tcetmumbai.in/CMPN/Modules/SE%20Syllabus/syllabus%20detailing_OOPM.pdf) | Ch1 OOP concepts (object, class, encapsulation, abstraction, inheritance, polymorphism) + Java/JVM + basics → Ch2 **class, object, method, constructor, static, passing and returning objects, method overloading, packages, access specifiers** → Ch3 arrays, String/StringBuffer, wrappers, Vector → Ch4 **inheritance types, super, overriding, abstract class/method, final, interfaces** → Ch5 **exceptions (incl. own exception)**, threads → Ch6 Applets/AWT/JDBC |
| 10 | Anna University CS3391 "Object Oriented Programming", R2021 (from the B.E. CSE (AIML) curriculum: https://cac.annauniv.edu/aidetails/afug_2021_fu/Revised/IandC/B.E.Cse%20(AIML).pdf) | U1 overview of OOP, paradigms, features, Java basics, **defining classes, constructors, methods, access specifiers, static members** → U2 **overloading, objects as parameters, returning objects, static/nested/inner classes, inheritance (types, super, overriding, dynamic method dispatch, abstract classes, final), packages, interfaces** → U3 **exception handling (incl. user-defined)**, multithreading, wrappers → U4 I/O, **generics**, strings → U5 JavaFX |
| 11 | Harvard CS50P, Lecture 8 (https://cs50.harvard.edu/python/notes/8/) | Motivation (tuple → list → dict → class) → classes (`__init__`, `__str__`, validation) → `raise` → decorators/properties → class methods → static methods → inheritance → inheritance and exceptions → operator overloading |
| 12 | MIT 6.0001 (Fall 2016), Lecture 8 slides (https://www.ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/7a6f85d03f132dcd9d7592bc4643be1c_MIT6_0001F16_Lec8.pdf) | Everything is an object → objects = data abstraction (internal representation + interface) → advantages → "implementing the class vs using the class" → `__init__` → instances → methods and `self` → `__str__` → `type`/`isinstance` → special operators (`__add__`, `__eq__`…) → Fraction example → "the power of OOP" (inheritance comes in the next lecture) |
| 13 | LearnCpp.com (https://www.learncpp.com/) | Ch14 Intro to classes (OOP intro, member functions, const, public/private, access functions, **encapsulation**, constructors, initializer lists, delegating constructors, copy constructor, explicit) → Ch15 (`this`, header files, **destructors**, **static members**, **friend**) → Ch21 **operator overloading** → Ch22 move semantics/smart pointers → **Ch23 object relationships (composition, aggregation, association, dependency)** → **Ch24 inheritance** (construction order, access specifiers, overriding, hiding, multiple inheritance) → **Ch25 virtual functions** (base pointers, virtual, override/final, virtual destructors, early/late binding, **vtable**, pure virtual/abstract/interface classes, virtual base classes, **object slicing**, dynamic_cast) → Ch26 templates → Ch27 exceptions |
| 14 | Py4E ch. 14 (https://www.py4e.com/html3/14-objects) | Managing larger programs → **using objects before building them** → subdividing a problem → first object → classes as types → object lifecycle (constructor/destructor) → multiple instances → inheritance |
| 15 | BlueJ "Objects First with Java" (https://www.bluej.org/objects-first/) | Its approach is stated as "objects-first", "project driven" and "spiral". The chapter list was not available (404). |

### The common order (what most sources agree on)

1. **Why OOP**: procedural vs OOP, shown with a motivating problem (CS50P, LearnCpp 14.1, VTU M1, Anna U1, Mumbai Ch1).
2. **Object (state + behaviour) → class as its template** (Oracle, MIT, Py4E).
3. **Defining a class**: fields, methods, creating objects, references (Oracle, VTU M2).
4. **Constructors** (all four university syllabi).
5. **`this`, access control, encapsulation** (Oracle "More on Classes", LearnCpp 14.5–14.8).
6. **static members** (Oracle, VTU M2, Anna U1, Mumbai 2.2).
7. **Overloading; passing and returning objects** (VTU M2, Anna U2, Mumbai 2.3–2.4).
8. **Inheritance → super/constructor order → overriding → dynamic dispatch (polymorphism)** (Oracle, VTU M3, Anna U2, LearnCpp 24→25, NPTEL C++ W5→W6).
9. **Abstract classes and interfaces** (Oracle, VTU M3, Mumbai Ch4, Anna U2).
10. **final; the Object class** (Oracle, VTU M3).
11. **Packages** (Oracle, VTU M4, Anna U2, Mumbai 2.5).
12. **Exceptions** (VTU M4, Anna U3, Mumbai Ch5, AKTU, NPTEL Java W6, CS50P "Inheritance and Exceptions").
13. **Generics/templates** (Anna U4, NPTEL C++ W8, LearnCpp 26), then collections (AKTU).

**Where sources differ, and what that means for us:**

- **Composition before inheritance.** LearnCpp teaches object relationships (Ch23) *before* inheritance (Ch24). None of the Indian syllabi has a "relationships" unit, yet GeeksforGeeks asks association/aggregation/composition (Q29). → Teach has-a just before is-a.
- **Pillars all at once vs spread out.** Indian syllabi name all four pillars in the very first unit (Mumbai Ch1, AKTU, VTU M1). Oracle, MIT and CS50P introduce them gradually, through code. → Give a one-screen preview in Lesson 1, then one pillar per lesson.
- **Names and references first.** Python opens with names and objects (aliasing); MIT opens with "everything is an object". → Put a memory/reference lesson early, before constructors become complex.
- **Interfaces placement varies.** NPTEL Java leaves interfaces to Week 12; Oracle's concepts page puts interfaces right after inheritance. → Interfaces after inheritance and abstract classes.
- **C++ lifecycle topics.** C++ topics (destructors, copy constructor, friend, operator overloading) appear only in C++ sources (LearnCpp, NPTEL C++), but GFG interview questions need them (Q20–Q28).

---

## 2. Misconceptions and how to pre-empt them

| # | Misconception | Source | Pre-empt in the lesson |
|---|---|---|---|
| M1 | **Object and class are the same thing** (students "conflate the concepts of object and class") | Holland, Griffiths & Woodman, SIGCSE '97, as reviewed in Sorva 2012 thesis p.29 (https://drlabratory.github.io/training-course/uploads/2012/08/sorva-thesis-1.pdf) | Always show **one class box and 2–3 object boxes** with *different* field values side by side. Narration says "class = type/template; object = one thing in memory". |
| M2 | **An instance variable called `name` is the object's identity** | Holland et al. 1997, via Sorva 2012 p.29 | Make two objects with the same `name`: `a == b` is false. Then teach `equals()` vs `==` (Oracle: `Object.equals` by default "tests whether the object references are equal": https://docs.oracle.com/javase/tutorial/java/IandI/objectclass.html). |
| M3 | **Objects are parts of the class** (a part-whole view of class and instances) | Teif & Hazzan 2006, via Sorva 2012 p.30 | Don't draw objects *inside* the class box. Draw the class once and the objects separately on the heap, each with an arrow back to its class. Use a static counter to show what really is shared. |
| M4 | **A constructor only initialises instance variables; the dot operator works only on methods** | Fleury 2000, via Sorva 2012 p.29 | Show a constructor that also validates and counts (`id = ++count`), and show `obj.field` as well as `obj.method()`. |
| M5 | **Objects and classes are only code text, not things that exist while the program runs** | Eckerdal & Thuné 2005, via Sorva 2012 p.30 | Animate execution step by step with stack frames and heap objects, Python Tutor style. Objects appear when `new` runs and disappear at GC or destructor time. |
| M6 | **Wrong ideas about assignment and references: objects are copied on assignment** | Ma 2007; Sorva 2007/2008 (via Sorva 2012 p.30). Python docs: "multiple names … can be bound to the same object … aliasing"; "if a function modifies an object passed as an argument, the caller will see the change" (https://docs.python.org/3/tutorial/classes.html) | Do `b = a; b.x = 5;` and print `a.x`. Draw two arrows to one heap box. Contrast this with C++ value semantics (`Box b = a;` copies), which leads into the copy constructor and deep vs shallow copy. |
| M7 | **"Java passes objects by reference"** | Oracle: "Reference data type parameters, such as objects, are also passed into methods *by value*" (the `moveCircle` example: https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html) | Re-enact Oracle's `moveCircle`. Changing a field inside the method is visible to the caller; `circle = new Circle(0,0)` is not. |
| M8 | **A value's type can change on the fly** (Java) | Vainio 2006, via Sorva 2012 p.30 | In the polymorphism lessons, separate the **reference type (compile time)** from the **object type (runtime)** with two colours. Upcasting changes the view, not the object. |
| M9 | **`static` means constant** | Oracle shows `numberOfBicycles` is static *and changes*; "the `static` modifier, in combination with the `final` modifier, is also used to define constants" (https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html) | Ask two separate questions: "belongs to the class?" → static; "can it change?" → final. Show a 2×2 grid of examples. |
| M10 | **Static methods can be overridden**, and overloading is mixed up with overriding | Oracle: a subclass static method with the same signature "*hides*" the superclass one; overloaded methods in a subclass "neither hide nor override … they are new methods" (https://docs.oracle.com/javase/tutorial/java/IandI/override.html). It is a frequent interview question (GFG Q11; DataCamp Q39, Q56). | Run Oracle's Animal/Cat demo (prints "static method in Animal" / "instance method in Cat"), then a side-by-side table. Use `@Override` as the compiler check. |
| M11 | **Abstraction and encapsulation are the same** | Baeldung: the terms are "often used interchangeably but mean different things"; "encapsulation is about hiding information, while abstraction is about hiding implementation" (https://www.baeldung.com/cs/abstraction-vs-encapsulation). DataCamp Q14 asks exactly this (https://www.datacamp.com/blog/oop-interview-questions). | A dedicated lesson with one example seen through both lenses: "what does the user see?" (abstraction) vs "who can touch the data?" (encapsulation). |
| M12 | **Use inheritance for code reuse everywhere** | Wikipedia, "Composition over inheritance": reuse "without requiring inheritance"; inheritance hierarchies are hard to change when requirements change (https://en.wikipedia.org/wiki/Composition_over_inheritance). DataCamp Q33–36 and Q40 ask about it. | Teach has-a before is-a. Run the "is-a test" on every inheritance example. Show one refactor from inheritance to composition. |
| M13 | **Python has truly private members** | Python docs: "'Private' instance variables … don't exist in Python"; `__spam` is name-mangled "to avoid accidents" (https://docs.python.org/3/tutorial/classes.html) | Only matters if we show Python. Add a one-line callout in the encapsulation lesson. |
| M14 | The broader picture: **58 conceptions/difficulties in four groups (class vs object, instantiation and constructors, simple vs composed classes, program flow)** | Ragonis & Ben-Ari 2005, *Computer Science Education* 15(3). **SNIPPET (unverified)**: the 58 and the four groups come from search snippets; the paper is closed access. Sorva 2012 p.29–30 confirms the study found "an impressive array of misconceptions". | Use the four groups as a checklist: Module 1 covers class/object and constructors, the relationships lesson covers composed classes, and the memory lessons cover program flow. |
| M15 | The "object concept" is one of four themes behind CS1 misconceptions | Kaczmarczyk et al. 2010, via Sorva 2012 p.30 | Supports spending 4–5 lessons on objects and memory before the pillars. |

**General rules for every lesson (from M1–M15):**

- Show an object diagram every time an object is created.
- Never show just one object.
- Use two colours for reference type vs object type.
- End each lesson with a "this is NOT…" contrast card (e.g. "static ≠ final", "abstraction ≠ encapsulation").

---

## 3. Analogies and visuals

### Analogies

| Analogy | Used by | Works for | Where it misleads → fix |
|---|---|---|---|
| **Blueprint** (class) → built thing (object) | Oracle: "A class is a blueprint or prototype from which objects are created" (https://docs.oracle.com/javase/tutorial/java/concepts/index.html); CS50P: class as "a mold for a type of data" or a blueprint (https://cs50.harvard.edu/python/notes/8/) | Class → many objects | A blueprint has no behaviour and nothing shared. It can feed M1/M3 (objects as parts of, or the same as, the class). **Fix:** always show several objects with different state; show static members as "one notice-board on the class". |
| **Cookie cutter** → cookies | Py4E: "The class is like a cookie cutter and the objects created using the class are the cookies" (https://www.py4e.com/html3/14-objects). MIT 6.088 and Gaddis use it too (**SNIPPET**). | One template, many copies | All cookies look identical and have no behaviour. **Fix:** "decorate" each cookie (different field values) and give it actions. Mention once, then move to the blueprint. |
| **Real-world objects with state and behaviour**: dog, bicycle, desk lamp, radio | Oracle (https://docs.oracle.com/javase/tutorial/java/concepts/object.html): bicycle state = gear, cadence, speed; behaviour = change gear, brake. LearnCpp: `you.eat(apple)` vs `eat(you, apple)` (https://www.learncpp.com/cpp-tutorial/introduction-to-object-oriented-programming/) | First lesson: state = fields, behaviour = methods | The real-world mapping can turn into "everything must be a physical thing". MIT uses non-physical types (Coordinate, Fraction, list). **Fix:** include one abstract example (Fraction or BankAccount). |
| **Contract** (interface) | Oracle: "An interface is a contract between a class and the outside world" (concepts index) | Interfaces, `implements` | Good. Pair it with "a class can sign many contracts" (Java multiple interfaces). |
| **Replace a bolt, not the whole machine** (pluggability) | Oracle object.html | Modularity and benefits of OOP | Fine as a "why OOP" closer. |
| **TV remote** (abstraction) | dev.to "Abstraction and Remote Controls": "You push a button and a thing happens" (https://dev.to/mercedes/abstraction-and-remote-controls-31fg) | Abstraction: use without knowing the internals | **Misleads:** other sources use the same remote/car picture for *encapsulation* (**SNIPPET**: search results showed remote buttons used as "the public interface" for encapsulation). This feeds M11. **Fix:** remote = abstraction (simple interface); the sealed TV box with no screwdriver access = encapsulation (protected state). Show both on one diagram with two labels. |
| **Capsule** (encapsulation) | Common in Indian prep material. **Not verified**: I did not open a source using it. | — | If used, say what is inside the capsule: data + the methods that guard it. |

### Visuals and which sources use them

1. **Object/memory diagrams (stack + heap, arrows for references).** Python Tutor visualises "variables, objects, pointers, data structures, and stack frames" for Python, Java, C, C++ and JavaScript, and says it has been "used by 30 million people from over 180 countries" (https://pythontutor.com/). Sorva's thesis builds a whole visual program-simulation approach around making execution visible (Part III; sections 10.2–10.3 visualise objects and call-stack frames: from the table of contents, pages not available). **Use in:** every lesson from Lesson 4 onward. This is the main fix for M1, M5, M6 and M7.
2. **"Implementing the class" vs "Using the class" split screen.** MIT Lecture 8 tags each slide with one of these two labels. **Use in:** the encapsulation and abstraction lessons. It visually separates the implementer's view from the user's.
3. **UML class diagrams.** A box with three compartments (name / attributes / operations); visibility `+ - # ~`; underline = static; association = solid line; aggregation = hollow diamond; composition = filled diamond; generalization = hollow triangle; realization = dashed line + hollow triangle; dependency = dashed open arrow; multiplicities `0..1, 1, *, 1..*` (https://en.wikipedia.org/wiki/Class_diagram). awesome-low-level-design lists the UML class diagram as an LLD basic (https://github.com/ashishps1/awesome-low-level-design). **Use in:** from the relationships lesson on, every new class appears as a UML box first.
4. **vtable diagram.** LearnCpp 25.6: each polymorphic class has one virtual table built at compile time; each object gets a hidden `*__vptr`; a call through a base pointer follows `__vptr` → table → most-derived function; the cost is one extra indirection plus one pointer per object (https://www.learncpp.com/cpp-tutorial/the-virtual-table/). **Use in:** the virtual-function lesson, animated as pointer-follow steps.
5. **Two-colour reference type vs object type** (to pre-empt M8). There is no direct source for the colouring. It is a design choice built on Vainio's misconception (via Sorva).

---

## 4. Practical skills for freshers, ranked by evidence

**Evidence base:**

- **GFG** "OOPs Interview Questions" has 29 questions (https://www.geeksforgeeks.org/interview-prep/oops-interview-questions/).
- **DataCamp** "OOP interview questions" has 80, aimed at entry level. It says the questions shift toward senior-level interviews from the SOLID section on (https://www.datacamp.com/blog/oop-interview-questions).
- **Unstop** "TCS NQT interview questions" has 45 technical questions; 7 are clearly OOP (9 counting borderline ones) (https://unstop.com/blog/tcs-nqt-interview-questions).
- **GFG Infosys experience** (https://www.geeksforgeeks.org/?p=1055916): "explain … polymorphism, inheritance, data hiding, and encapsulation", plus "fundamental questions related to inheritance" and output-based questions on inheritance.
- **Syllabi** (section 1).

| Rank | Skill | Evidence | Tag |
|---|---|---|---|
| 1 | **Explain class/object and the 4 pillars with real-world examples** | GFG Q1–Q9 (9 of 29); DataCamp Q1–Q5 and Q10–Q24; TCS Q3, Q39, Q40; Infosys experience; all syllabi | must |
| 2 | **Constructors**: types, overloading, copy constructor; destructors (C++) | GFG Q21–Q25 (5 of 29), Q22 lists the C++ constructor types; TCS Q8 (conversion constructors); DataCamp Q6, Q26, Q57; all syllabi | must |
| 3 | **Overloading vs overriding; compile-time vs runtime polymorphism** | GFG Q9, Q11; DataCamp Q21–Q23, Q39, Q56, Q76; Oracle override page; VTU/Anna "dynamic method dispatch" | must |
| 4 | **Abstract class vs interface** | GFG Q14, Q15, Q17; DataCamp Q15, Q16, Q38, Q53; TCS Q38 | must |
| 5 | **Access modifiers + encapsulation (private fields, getters/setters with validation)** | GFG Q10; DataCamp Q9–Q12, Q54, Q60; GFG Q20 (struct vs class in C++) | must |
| 6 | **Inheritance types, diamond problem, `super`, `final`** | GFG Q12, Q13, Q27; DataCamp Q37, Q55, Q59; TCS search snippets on `final`/`super` (**SNIPPET**) | must |
| 7 | **Virtual / pure virtual functions (C++)** | GFG Q16; TCS Q30; DataCamp Q58 | must |
| 8 | **Exception handling, incl. custom exceptions** | TCS Q15 (user-defined exceptions); a unit in VTU M4, Anna U3, Mumbai Ch5, AKTU and NPTEL Java W6; CS50P "Inheritance and Exceptions". Not in the GFG list. | must |
| 9 | **Association / aggregation / composition; composition over inheritance** | GFG Q29; DataCamp Q31, Q33–Q36, Q40, Q64, Q67; LearnCpp Ch23 | important |
| 10 | **Shallow vs deep copy** | GFG Q28; LearnCpp 14.14 | important |
| 11 | **static members** | DataCamp Q25; Oracle classvars; VTU M2, Anna U1, Mumbai 2.2 | important |
| 12 | **Write a class from requirements** (BankAccount, shape hierarchy, employee pay) | DataCamp Q32, Q61–Q66 (coding section) | important |
| 13 | **`equals`/`hashCode`/`toString`; identity vs equality** | Oracle Object page ("If you override `equals()`, you must override `hashCode()` as well"); DataCamp Q74. Not in GFG's 29. | important |
| 14 | **Immutability** | DataCamp Q28, Q29, Q75; Oracle's 4-rule strategy (no setters; `private final` fields; `final` class or private constructor + factory; defensive copies) (https://docs.oracle.com/javase/tutorial/essential/concurrency/imstrat.html) | important |
| 15 | **friend; operator overloading (C++)** | GFG Q26 (friend); LearnCpp Ch15, Ch21; CS50P and MIT teach operator overloading in Python | important |
| 16 | **Comparable / Comparator** | AKTU syllabus, Collections unit (named explicitly). I found no interview-frequency page. | important |
| 17 | **Generics / templates** | Anna U4; NPTEL C++ W8; LearnCpp 26. Not in the GFG/TCS lists. | important (light) |
| 18 | **Design patterns** | Tutorialspoint's 50 design-pattern questions: Singleton gets 5 (Q7–Q11: create, static vs singleton, cloning), Factory 3 (Q5, Q6, Q13), Observer 2, Builder 1, Strategy 1 (https://www.tutorialspoint.com/design_pattern/design_pattern_interview_questions.htm). Hello Interview: Strategy, Observer, State Machine and Factory "cover 90% of what you'll encounter"; Builder, Singleton, Decorator and Facade are "situational" (https://www.hellointerview.com/blog/how-to-prepare-lld). GFG's OOP list has patterns only as resource links. **SNIPPET:** Naukri's fresher list starts with Singleton, then Factory. | important for Singleton + Factory; awareness for Strategy/Observer/Builder |
| 19 | **UML class-diagram basics** | awesome-LLD lists UML among the fundamentals; needed to explain LLD answers. Not in any of the 4 Indian syllabi I opened. | important (reading level) |
| 20 | **LLD mini-problems** | Hello Interview calls Parking Lot "the classic starter problem". awesome-LLD: Easy = parking lot, vending machine, logging, task manager; Medium = ATM, tic-tac-toe, elevator, library. ByteByteGo's OOD course chapters: parking lot, movie tickets, file search, vending machine, elevator, grocery, tic-tac-toe, blackjack, locker, ATM, restaurant (https://bytebytego.com/courses/object-oriented-design-interview/what-is-an-object-oriented-design-interview). ByteByteGo names Amazon, Bloomberg and Uber, and says strong OOD helps "intermediate and senior engineers stand out". → For service-company freshers, this is a bonus. | awareness → important for product-company targets |
| 21 | **SOLID** | DataCamp Q41–Q47 (7 of 80), in the part it says moves toward senior level. GFG: resource link only. **SNIPPET:** Packt says the usual SOLID question is "What is …?" (e.g. what "S" stands for). | awareness (names + one-liners + an SRP example) |

**Conclusion:** the top 8 (pillars, constructors, overloading/overriding, abstract class vs interface, access/encapsulation, inheritance/super/final, virtual functions, exceptions) dominate fresher service-company lists. SOLID, patterns beyond Singleton/Factory, and LLD are mainly senior or product-company topics. Teach them lightly, at the end.

---

## 5. Project shortlist (each one exercises the pillars)

| # | Project | Recommended by | What it demonstrates |
|---|---|---|---|
| P1 | **Bank Account / ATM simulator** | DataCamp Q61 "Design a BankAccount class"; awesome-LLD "Design ATM" (Medium); ByteByteGo ch.13 "Design an ATM System". **SNIPPET:** upGrad says a bank app "introduces OOP concepts such as classes and objects". | Encapsulation (private `balance`, validated `deposit`/`withdraw`); custom exception `InsufficientFundsException`; inheritance (`Account` → `SavingsAccount`/`CurrentAccount`); runtime polymorphism (`calculateInterest()`); static account-number generator; immutable `Transaction`. |
| P2 | **Library Management System** | DataCamp Java projects: library system teaches "inheritance, encapsulation, and polymorphism" (https://www.datacamp.com/blog/java-projects-for-all-levels); awesome-LLD (Medium); Baeldung splits a library system into book / library / checkout classes. **SNIPPET:** typical scenarios are borrow, return, reserve and late fines. | Abstract `LibraryItem` → `Book`/`DVD`; composition (Library has Items, Member has Loans); interface `Searchable`; `equals`/`hashCode` on ISBN; `Comparator` sort by title/date; exception for "item not available". |
| P3 | **Parking Lot** | Hello Interview ("the classic starter problem"); awesome-LLD (Easy); ByteByteGo ch.4 | Abstract `Vehicle`; enum spot sizes; composition (Lot → Floors → Spots); a Strategy interface for fee rules; Singleton discussion (and why to be careful); a UML class diagram. |
| P4 | **Tic-Tac-Toe** | awesome-LLD (Medium); ByteByteGo ch.10; "Design Tic Tac Toe" is Hello Interview's example prompt. **SNIPPET:** keep the board, move validator and win check separate from players and the game loop. | Single responsibility; encapsulated `Board`; `Player` interface with `HumanPlayer`/`ComputerPlayer` (polymorphism); exception for an invalid move. |
| P5 | **Vending Machine** | awesome-LLD (Easy); ByteByteGo ch.7; Baeldung's vending-machine example uses an abstract base class with concrete subclasses | Abstraction (abstract `Product`); state as an enum (or the State pattern as awareness); encapsulated inventory and cash; exceptions (sold out, insufficient money). |
| P6 (in-lesson mini) | **Shape hierarchy / Employee payroll** | DataCamp Q62 "Model employees with different compensation rules"; Q63 "Implement a shape hierarchy" | Fastest demo of an abstract class + overriding + an array of base references (runtime polymorphism). Use as lesson exercises, not portfolio projects. |

**Suggested path:** build P6 during Modules 4–6, P1 as the main build after Module 7 (it covers every "must" skill), then P2 or P3 as the "explain in interview" project with a UML diagram. P4 and P5 are optional practice.

---

## 6. Proposed module → lesson outline (40 lessons)

**Language plan (suggested, based on the evidence):**

- **Java is the main language.** All four Indian university OOP syllabi I opened (AKTU, VTU, Mumbai, Anna) and NPTEL Java use it.
- **C++ gets callout lessons** where interviews require it. The GFG list has C++-only items: Q16 virtual, Q20 struct vs class, Q22 constructor types, Q23/Q25 destructors, Q26 friend, Q27 diamond problem.
- **Python appears only as a one-line contrast** where it helps (e.g. M13).

**Tags:**

- Priority: **must / important / awareness / govt-exam?**. `govt-exam?` is provisional and needs confirmation from the exam-syllabus research. One **SNIPPET** to check: GATE CS lists "Programming in C" under Programming and Data Structures, so OOP may not be a GATE topic at all.
- Language: **[N]** = language-neutral, **[J]** = Java-specific, **[C]** = C++-specific.

### Module 1: Thinking in objects (5)

| # | Lesson | Tag | Lang | Reason |
|---|---|---|---|---|
| 1 | Why OOP? Procedural vs object-oriented (one-screen preview of the 4 pillars) | must | N | Every source opens with it (CS50P, LearnCpp 14.1, VTU M1, Anna U1, Mumbai 1.1); GFG Q1 |
| 2 | Objects: state + behaviour | must | N | Oracle object.html (bicycle/lamp); it is the base for everything else |
| 3 | Class as blueprint: one class, many objects | must | N | Oracle, CS50P, Py4E; pre-empts M1/M3 |
| 4 | Your first class: fields, methods, `new` | must | J (C note: stack objects) | Oracle "Classes" order; VTU M2 |
| 5 | References and memory: stack vs heap, aliasing, `null` | must | J + C contrast | Python 9.1 aliasing; Sorva (Ma 2007); fixes M5/M6 |

### Module 2: Building good classes (6)

| # | Lesson | Tag | Lang | Reason |
|---|---|---|---|---|
| 6 | Constructors: default, parameterised, overloaded, `this(...)` chaining | must, govt-exam? | N | All syllabi; GFG Q21, Q22, Q24 |
| 7 | The `this` reference | must | N | Oracle "Using this"; VTU M2; LearnCpp 15.1 |
| 8 | static members: class vs instance (static ≠ constant) | must, govt-exam? | J/N | Oracle classvars; fixes M9; DataCamp Q25 |
| 9 | Passing objects to methods: Java is pass-by-value | important | J | Oracle `moveCircle`; fixes M7 |
| 10 | Access modifiers: private / default / protected / public (C++: struct vs class) | must, govt-exam? | J + C note | GFG Q10, Q20; DataCamp Q9, Q54, Q60 |
| 11 | Encapsulation: private fields + validated getters/setters | must | N | Oracle "data encapsulation"; LearnCpp 14.8; GFG Q6 |

### Module 3: Abstraction (2)

| # | Lesson | Tag | Lang | Reason |
|---|---|---|---|---|
| 12 | Abstraction vs encapsulation: the classic mix-up | must | N | Baeldung; DataCamp Q14; fixes M11 |
| 13 | Immutable objects and `final` fields | important | J | Oracle 4-rule strategy; DataCamp Q28, Q29, Q75 |

### Module 4: C++ object lifecycle (4)

| # | Lesson | Tag | Lang | Reason |
|---|---|---|---|---|
| 14 | Destructors and object lifetime (Java: GC, no destructor) | must, govt-exam? | C | GFG Q23, Q25; LearnCpp 15.4; output-order questions |
| 15 | Copy constructor; shallow vs deep copy | must | C (+J copy note) | GFG Q22, Q28; LearnCpp 14.14; builds on M6 |
| 16 | friend functions and friend classes | important, govt-exam? | C | GFG Q26; LearnCpp 15.8–15.9 |
| 17 | Operator overloading | important | C (+Python `__add__` note) | LearnCpp Ch21; CS50P and MIT also teach it |

### Module 5: Relationships and inheritance (5)

| # | Lesson | Tag | Lang | Reason |
|---|---|---|---|---|
| 18 | Has-a: association, aggregation, composition (+ the first UML boxes) | must | N | LearnCpp Ch23 comes before inheritance; GFG Q29 |
| 19 | Is-a: inheritance basics (`extends`, what is and isn't inherited) | must, govt-exam? | J (+C syntax) | Oracle; every syllabus |
| 20 | Types of inheritance and the diamond problem (C++ virtual base; Java uses interfaces) | must, govt-exam? | C + J | GFG Q13, Q27; LearnCpp 24.9, 25.8; Oracle "multiple inheritance of state, implementation, and type" |
| 21 | `super` and constructor order in inheritance | must, govt-exam? | J (+C init list) | VTU M3; LearnCpp 24.3–24.4; output questions |
| 22 | Composition vs inheritance: when to use which | important | N | Wikipedia; DataCamp Q33–Q36, Q40; fixes M12 |

### Module 6: Polymorphism (5)

| # | Lesson | Tag | Lang | Reason |
|---|---|---|---|---|
| 23 | Compile-time polymorphism: method overloading | must, govt-exam? | N | VTU M2; Anna U2; GFG Q9 |
| 24 | Runtime polymorphism: overriding, upcasting, dynamic dispatch | must | J | Oracle polymorphism; VTU/Anna "dynamic method dispatch"; fixes M8 |
| 25 | Overloading vs overriding; static methods are hidden; `@Override` | must, govt-exam? | J | Oracle override page; GFG Q11; DataCamp Q39, Q56; fixes M10 |
| 26 | Virtual and pure virtual functions; the vtable, animated | must, govt-exam? | C | GFG Q16; TCS Q30; LearnCpp 25.2, 25.6 |
| 27 | Virtual destructors and object slicing | important | C | LearnCpp 25.4, 25.9 |

### Module 7: Abstract classes, interfaces, final, packages (5)

| # | Lesson | Tag | Lang | Reason |
|---|---|---|---|---|
| 28 | Abstract classes and abstract methods | must | J (C = pure virtual) | Oracle; every syllabus; GFG Q17 |
| 29 | Interfaces: contract, multiple interfaces, default/static methods | must | J | Oracle interfaces; VTU M3; DataCamp Q15 |
| 30 | Abstract class vs interface: a decision table | must, govt-exam? | J | GFG Q15; DataCamp Q38, Q53; TCS Q38 |
| 31 | `final`: variable, method, class | must, govt-exam? | J | Oracle final; DataCamp Q55; TCS snippets |
| 32 | Packages and access across packages | important, govt-exam? | J | Oracle; VTU M4; Anna U2; Mumbai 2.5 |

### Module 8: Everyday Java OOP (4)

| # | Lesson | Tag | Lang | Reason |
|---|---|---|---|---|
| 33 | The Object class: `toString`, `equals` vs `==`, the `hashCode` contract | important | J | Oracle Object page; DataCamp Q74; fixes M2 |
| 34 | Comparable vs Comparator | important | J | AKTU Collections unit; natural follow-on to `equals` |
| 35 | Exceptions as objects: hierarchy, checked/unchecked, custom exceptions | must, govt-exam? | J (+C note) | VTU M4, Anna U3, Mumbai Ch5, AKTU; TCS Q15 |
| 36 | Generics (Java) and templates (C++), basics only | important | J + C | Anna U4; NPTEL C++ W8; LearnCpp 26 |

### Module 9: Design for freshers (4)

| # | Lesson | Tag | Lang | Reason |
|---|---|---|---|---|
| 37 | Reading and drawing UML class diagrams | important | N | Wikipedia notation; awesome-LLD; needed to explain projects |
| 38 | Design patterns freshers meet: Singleton and Factory (Strategy/Observer/Builder as awareness) | important / awareness | J | Tutorialspoint counts; Hello Interview's "90%" list |
| 39 | SOLID in one lesson | awareness | N | DataCamp Q41–Q47, in its senior-leaning part |
| 40 | LLD walkthrough: requirements → classes → UML → code (Parking Lot) | important | N | Hello Interview "classic starter problem"; awesome-LLD Easy; ByteByteGo ch.4; DataCamp Q32 |

**Totals:** 40 lessons in 9 modules (5 + 6 + 2 + 4 + 5 + 5 + 5 + 4 + 4).

- 26 must
- 12 important
- 1 shared important/awareness (Lesson 38)
- 1 awareness only (Lesson 39, SOLID)
- 15 carry a provisional `govt-exam?` tag

**Language split:**

- C++-specific: 7 (Lessons 14, 15, 16, 17, 26, 27, plus the C++ half of 20)
- Java-specific: 14 (Lessons 8, 9, 13, 24, 25, 28, 29, 30, 31, 32, 33, 34, 35, plus the Java half of 36)
- Language-neutral: the rest

Projects P1–P5 sit outside the 40 lessons as labs. P6 is used inside Lessons 24 and 28.

/*
 * Course outline (from the research in notes/research/ and the plan in notes/01_ROADMAP.md).
 * Teaching language: Python. Short "In Java / In C++" notes only where interview or exam questions need them.
 * ready: true once lessons/NN-<id>/ exists · q: number of questions in its bank · keys: extra search words.
 * priority: must | imp | aware | gate. Modules with projects: true are listed on the Projects page (blurb, uses).
 */
const COURSE = {
  intro: 'Learn Object-Oriented Programming from zero, in Python, one idea at a time. Every concept is a short animation with voice narration, real Python code that was run and checked, the interview answer to say, and a question bank built from 25 interview lists, company interview experiences and past government exam papers. Where interviews or exams ask it the Java or C++ way, a short note shows that too.',
  modules: [
    { id: 'foundations', title: 'Foundations', icon: '🧱', blurb: 'What OOP is, classes and objects, self, and what really happens in memory.', lessons: [
      { n: 1, id: 'what-is-oop', title: 'Why OOP? Procedural vs Object-Oriented Programming', priority: 'must', ready: true, q: 44, keys: 'oops meaning need advantages disadvantages paradigm four pillars features' },
      { n: 2, id: 'class-and-object', title: 'Class and Object', priority: 'must', ready: true, q: 46, keys: 'blueprint instance state behaviour class vs object memory' },
      { n: 3, id: 'first-class', title: 'Your First Class: Attributes, Methods and self', priority: 'must', ready: true, q: 44, keys: 'self instance attribute method dot this' },
      { n: 4, id: 'objects-in-memory', title: 'Objects in Memory: References, id(), is vs ==', priority: 'must', ready: true, q: 51, keys: 'reference name binding aliasing mutable immutable identity equality' },
    ]},
    { id: 'building-classes', title: 'Building Classes', icon: '🏗️', blurb: 'Constructors, class vs instance data, access control, encapsulation and abstraction.', lessons: [
      { n: 5, id: 'constructors', title: 'Constructors: __init__, Default Values and Alternative Constructors', priority: 'must', ready: true, q: 50, keys: 'init constructor default parameterised __new__ overloading constructors' },
      { n: 6, id: 'class-vs-instance', title: 'Class Attributes vs Instance Attributes', priority: 'must', ready: true, q: 48, keys: 'static variable class variable shared counter' },
      { n: 7, id: 'classmethod-staticmethod', title: '@classmethod vs @staticmethod', priority: 'must', ready: true, q: 48, keys: 'static method class method cls factory' },
      { n: 8, id: 'access-control', title: 'Access Control: Public, _Protected and __Private', priority: 'must', ready: true, q: 45, keys: 'access modifiers specifiers name mangling private protected public java c++' },
      { n: 9, id: 'encapsulation', title: 'Encapsulation: Getters, Setters and @property', priority: 'must', ready: true, q: 45, keys: 'data hiding property validation pillar' },
      { n: 10, id: 'abstraction', title: 'Abstraction, and Abstraction vs Encapsulation', priority: 'must', ready: true, q: 43, keys: 'hide details pillar data abstraction how achieved' },
    ]},
    { id: 'special-methods', title: 'Special Methods and Object Lifecycle', icon: '🪄', blurb: 'Dunder methods, operators, object lifetime and copying.', lessons: [
      { n: 11, id: 'dunder-methods', title: 'Magic (Dunder) Methods: __str__, __repr__, __len__ and More', priority: 'must', ready: true, q: 47, keys: 'magic methods special methods str repr len eq' },
      { n: 12, id: 'operator-overloading', title: 'Operator Overloading', priority: 'imp', ready: true, q: 52, keys: 'operator overloading add eq lt c++ friend cannot be overloaded' },
      { n: 13, id: 'object-lifetime', title: 'Object Lifetime: __del__, Destructors and Garbage Collection', priority: 'must', ready: true, q: 50, keys: 'destructor del garbage collection reference counting finalize c++ destructor order' },
      { n: 14, id: 'copying-objects', title: 'Copying Objects: Shallow Copy vs Deep Copy', priority: 'imp', ready: true, q: 49, keys: 'copy deepcopy copy constructor assignment' },
    ]},
    { id: 'inheritance', title: 'Inheritance', icon: '🧬', blurb: 'IS-A and HAS-A: reusing and combining classes.', lessons: [
      { n: 15, id: 'inheritance', title: 'Inheritance: IS-A, Parent and Child Classes', priority: 'must', ready: true, q: 52, keys: 'base class derived class superclass subclass reuse limitations isinstance issubclass' },
      { n: 16, id: 'super-function', title: 'super() and the Order of __init__ Calls', priority: 'must', ready: true, q: 45, keys: 'super parent constructor call order' },
      { n: 17, id: 'inheritance-types-mro', title: 'Types of Inheritance, the Diamond Problem and MRO', priority: 'must', ready: true, q: 54, keys: 'single multilevel hierarchical multiple hybrid diamond mro method resolution order java c++' },
      { n: 18, id: 'relationships', title: 'Association, Aggregation and Composition (HAS-A)', priority: 'imp', ready: true, q: 45, keys: 'has-a is-a composition vs inheritance aggregation association' },
    ]},
    { id: 'polymorphism', title: 'Polymorphism', icon: '🎭', blurb: 'One name, many forms: overriding, duck typing and overloading.', lessons: [
      { n: 19, id: 'polymorphism-overriding', title: 'Polymorphism and Method Overriding', priority: 'must', ready: true, q: 53, keys: 'runtime polymorphism override dynamic dispatch' },
      { n: 20, id: 'duck-typing', title: 'Duck Typing: Polymorphism the Python Way', priority: 'imp', ready: true, q: 45, keys: 'duck typing eafp interface protocol' },
      { n: 21, id: 'overloading', title: 'Method Overloading, and Compile-Time vs Run-Time Polymorphism', priority: 'must', keys: 'overloading vs overriding default arguments args singledispatch static polymorphism' },
      { n: 22, id: 'binding-virtual', title: 'Static vs Dynamic Binding, and Virtual Functions', priority: 'imp', keys: 'early late binding virtual function pure virtual vtable c++ virtual destructor slicing' },
    ]},
    { id: 'abstract-interfaces', title: 'Abstract Classes and Interfaces', icon: '📐', blurb: 'Contracts and partial blueprints.', lessons: [
      { n: 23, id: 'abstract-classes', title: 'Abstract Base Classes: abc and @abstractmethod', priority: 'must', keys: 'abstract class abstract method abc instantiate' },
      { n: 24, id: 'interfaces', title: 'Interfaces in Python: Pure ABCs and Protocols', priority: 'must', keys: 'interface protocol contract java interface implements' },
      { n: 25, id: 'abstract-vs-interface', title: 'Abstract Class vs Interface', priority: 'must', keys: 'difference when to use java' },
      { n: 26, id: 'immutability', title: 'Constants and Immutable Objects', priority: 'imp', keys: 'final constant immutable frozen read only property java final' },
    ]},
    { id: 'real-code', title: 'OOP in Real Code', icon: '⚙️', blurb: 'Exceptions, dataclasses, comparing languages, design principles and UML.', lessons: [
      { n: 27, id: 'exceptions', title: 'Exceptions as Classes: try, except, raise and Custom Exceptions', priority: 'must', keys: 'exception handling error try except finally raise custom exception hierarchy' },
      { n: 28, id: 'dataclasses', title: 'Dataclasses: Classes for Data with Less Code', priority: 'imp', keys: 'dataclass field frozen eq repr' },
      { n: 29, id: 'oop-languages', title: 'OOP in Python vs Java vs C++, and Class vs Structure', priority: 'imp', keys: 'pure object oriented language struct c vs c++ vs java python everything is an object' },
      { n: 30, id: 'coupling-cohesion-solid', title: 'Coupling, Cohesion and SOLID Principles', priority: 'imp', keys: 'solid single responsibility open closed liskov interface segregation dependency inversion' },
      { n: 31, id: 'design-patterns', title: 'Design Patterns for Freshers: Singleton and Factory', priority: 'imp', keys: 'singleton factory pattern design pattern' },
      { n: 32, id: 'uml-class-diagrams', title: 'Reading and Drawing UML Class Diagrams', priority: 'imp', keys: 'uml class diagram arrows notation' },
    ]},
    { id: 'projects', title: 'Projects', icon: '🔨', projects: true, blurb: 'Build it, then explain it: four small Python programs that use every idea together.', lessons: [
      { n: 33, id: 'project-payroll', title: 'Project 1: Employee Payroll', priority: 'must', keys: 'project employee salary abstract polymorphism', blurb: 'The smallest program that shows all four pillars: an abstract Employee, two kinds of employees, and one loop that pays everyone.', uses: 'abstraction, inheritance, polymorphism, encapsulation' },
      { n: 34, id: 'project-bank', title: 'Project 2: Bank Account System', priority: 'must', keys: 'project bank account deposit withdraw exception', blurb: 'Accounts that protect their balance, two account types with different rules, and custom exceptions for bad withdrawals.', uses: 'encapsulation, @property, inheritance, exceptions' },
      { n: 35, id: 'project-library', title: 'Project 3: Library Management System', priority: 'imp', keys: 'project library book member issue return composition', blurb: 'Books, members and loans: how objects hold other objects, and how to model a small system with clean classes.', uses: 'composition, aggregation, dunder methods, exceptions' },
      { n: 36, id: 'project-parking-lot', title: 'Project 4: Parking Lot (a Low-Level Design walkthrough)', priority: 'imp', keys: 'project parking lot lld low level design', blurb: 'The classic design interview starter: from requirements to classes, a UML diagram and working code.', uses: 'design, abstract classes, composition, polymorphism' },
    ]},
    { id: 'revision', title: 'Revision', icon: '🎯', blurb: 'Everything in one place before the interview or exam.', lessons: [
      { n: 37, id: 'final-revision', title: 'Final Revision: Top Questions, Exam Patterns and Your Project Story', priority: 'must', keys: 'revision top questions mcq interview checklist' },
    ]},
  ],
};

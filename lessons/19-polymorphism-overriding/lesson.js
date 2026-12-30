/* Lesson 19: Polymorphism and Method Overriding.
 * Sources: notes/research/R2 (What is polymorphism? on 14 of 16 general lists, GeeksforGeeks Q9 "What is Polymorphism? and
 * types of Polymorphism?"; method overriding on 7 of 16 general lists and 14 of 25 in all, Edureka Q22; Java lists: static
 * methods, reduced visibility, private methods, covariant return), R1 (polymorphism asked at 7 of 10 companies: TCS NQT
 * "Definition of Polymorphism with real-life examples", Wipro NTH "Explain the types of polymorphism", Cognizant GenC Next
 * "Type of Polymorphism with example", HCLTech GET "Explanation of Polymorphism in Java"; Infosys SP 2022 "Explain the
 * method of overriding and overloading"), R3 (UGC NET June 2025 Q79, IBPS SO 2025 Q23, SEBI Grade A 2025 sample, GATE 2005;
 * patterns P2 and P15), R4 (M8 reference type vs object type, M10 static methods are hidden, not overridden).
 * Official texts opened on 2026-12-30: Python tutorial 9.5 "Inheritance" (override, "all methods in Python are effectively
 * virtual", extend rather than replace); Oracle Java tutorial "Overriding and Hiding Methods" and "Polymorphism"; JLS SE 21
 * chapter 8 (8.2: private members are not inherited; 8.4: a final method cannot be hidden or overridden).
 * Every program here was run (Python 3.14, g++ 14.2, Java 21) by tools/check-code.mjs.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));

const ALL = ['title',
  'c1', 'od1d', 'od1c', 'od1w', 'ar1d', 'ar1c', 'ar1w', 'o1d', 'o1c', 'o1w', 'poly1', 't1',
  'an2', 'dg2', 'x2', 'c2a', 'c2b', 'pk2', 'k2a', 'k2b', 'k2c', 'k2d', 't2',
  'code3', 'od3d', 'od3c', 'od3w', 'o3d', 'o3c', 'o3w', 'pk3', 'k3', 't3',
  'em4', 'mg4', 'x4', 'c4', 'k4', 'pk4', 'aOut4', 'o41', 'o42', 't4',
  'sh5', 'ci5', 're5', 'x5a', 'x5b', 'o5c', 'o5r', 't5',
  'g6', 'j6a', 'j6b',
  'an7', 'dg7', 'x7', 'c7', 'pk7', 'm7a', 'm7b', 'm7c', 'm7d', 'm7e', 'm7f', 't7',
  'say8', 'st1', 'st2', 'st3', 'st4', 'sayTip',
  'q9', 'g9', 'qa9', 'aCp', 'aJv', 'cp1', 'cp2', 'jv1', 'jv2',
  'rc', 'rD', 'rC', 'rW', 'sum', 'next'];
const PARTS = ['an2.m0', 'an2.m1', 'dg2.m0', 'em4.m0', 'mg4.m0', 'sh5.m0', 'ci5.m0', 're5.m0', 'an7.m0', 'dg7.m0',
  'g6.0', 'g6.1', 'g6.2', 'g6.3', 'g6.4', 'g6.5', 'g6.6', 'g6.7', 'g9.0', 'g9.1', 'g9.2', 'g9.3'];
const HL = ['od1d', 'od1c', 'od1w', 'od3d', 'od3c', 'od3w'];
function reset(s, title) {
  ALL.forEach(i => { s.hide(i); s.mark(i, null); });
  PARTS.forEach(p => s.mark(p, null));
  HL.forEach(i => s.hl(i, false));
  s.line('code3', null);
  if (title) { s.setText('title', title); s.show('title'); }
}

const IF_CHAIN = [
  'def speak(kind):',
  '    if kind == "dog":',
  '        return "Woof"',
  '    elif kind == "cat":',
  '        return "Meow"',
  '    elif kind == "cow":',
  '        return "Moo"',
  '',
  'for kind in ["dog", "cat", "cow"]:',
  '    print(speak(kind))',
];
const OVERRIDE = [
  'class Animal:',
  '    def eat(self):',
  '        print("Eating")',
  '',
  '    def speak(self):',
  '        print("Some sound")',
  '',
  'class Dog(Animal):',
  '    def speak(self):    # overrides',
  '        print("Woof")',
  '',
  'd = Dog()',
  'd.speak()           # Dog\u2019s own',
  'd.eat()             # inherited',
  'Animal().speak()    # parent unchanged',
];
const LOOP = [
  'class Animal:',
  '    def speak(self):',
  '        return "..."',
  '',
  'class Dog(Animal):',
  '    def speak(self):',
  '        return "Woof"',
  '',
  'class Cat(Animal):',
  '    def speak(self):',
  '        return "Meow"',
  '',
  'class Cow(Animal):',
  '    def speak(self):',
  '        return "Moo"',
  '',
  'for a in [Dog(), Cat(), Cow()]:',
  '    print(a.speak())',
];
const CHORUS = [
  'class Animal:',
  '    def speak(self):',
  '        return "..."',
  '',
  'class Dog(Animal):',
  '    def speak(self):',
  '        return "Woof"',
  '',
  'class Cat(Animal):',
  '    def speak(self):',
  '        return "Meow"',
  '',
  'def chorus(animals):',
  '    for a in animals:',
  '        print(a.speak())',
  '',
  'chorus([Dog(), Cat()])',
  '',
  'class Cow(Animal):      # added later',
  '    def speak(self):',
  '        return "Moo"',
  '',
  'chorus([Dog(), Cat(), Cow()])',
];
const PAYROLL = [
  'class Employee:',
  '    def __init__(self, name, salary):',
  '        self.name = name',
  '        self.salary = salary',
  '',
  '    def monthly_pay(self):',
  '        return self.salary',
  '',
  'class Manager(Employee):',
  '    def __init__(self, name, salary,',
  '                 bonus):',
  '        super().__init__(name, salary)',
  '        self.bonus = bonus',
  '',
  '    def monthly_pay(self):  # extends',
  '        base = super().monthly_pay()',
  '        return base + self.bonus',
  '',
  'staff = [Employee("Aarav", 40000),',
  '         Manager("Diya", 60000, 15000)]',
  'for e in staff:',
  '    pay = e.monthly_pay()',
  '    print(f"{e.name}: Rs.{pay}")',
];
const SHAPES = [
  'import math',
  '',
  'class Shape:',
  '    name = "Shape"',
  '',
  '    def area(self):',
  '        return 0',
  '',
  'class Circle(Shape):',
  '    name = "Circle"',
  '',
  '    def __init__(self, r):',
  '        self.r = r',
  '',
  '    def area(self):',
  '        return math.pi * self.r ** 2',
  '',
  'class Rectangle(Shape):',
  '    name = "Rectangle"',
  '',
  '    def __init__(self, w, h):',
  '        self.w = w',
  '        self.h = h',
  '',
  '    def area(self):',
  '        return self.w * self.h',
  '',
  'shapes = [Circle(7), Rectangle(4, 5)]',
  'for s in shapes:',
  '    print(s.name, round(s.area(), 2))',
  'total = sum(s.area() for s in shapes)',
  'print("Total:", round(total, 2))',
];
const PAYMENT = [
  'class Payment:',
  '    def pay(self, amt):',
  '        print(f"Paying Rs.{amt}")',
  '',
  'class UPI(Payment):',
  '    def pay(self, amt):',
  '        print(f"UPI app: Rs.{amt}")',
  '',
  'class Card(Payment):',
  '    def pay(self, amt):',
  '        print(f"Card + OTP: Rs.{amt}")',
  '',
  'class Wallet(Payment):',
  '    def pay(self, amt):',
  '        print(f"Wallet: Rs.{amt}")',
  '',
  'def checkout(method, amt):',
  '    method.pay(amt)   # one Pay button',
  '',
  'checkout(UPI(), 499)',
  'checkout(Card(), 1299)',
  'checkout(Wallet(), 250)',
];
const JAVA_OVERRIDE = [
  'class Animal {',
  '    void speak() {',
  '        System.out.println("...");',
  '    }',
  '}',
  '',
  'class Dog extends Animal {',
  '    @Override',
  '    void speak() {',
  '        System.out.println("Woof");',
  '    }',
  '}',
  '',
  'class Cat extends Animal {',
  '    @Override',
  '    void speak() {',
  '        System.out.println("Meow");',
  '    }',
  '}',
  '',
  'public class Main {',
  '    public static void main(',
  '            String[] args) {',
  '        Animal[] zoo = {',
  '            new Dog(), new Cat() };',
  '        for (Animal a : zoo) a.speak();',
  '    }',
  '}',
];
const JAVA_WEAKER = [
  'class Animal {',
  '    public void speak() { }',
  '}',
  '',
  'class Dog extends Animal {',
  '    @Override',
  '    void speak() { }  // not public',
  '}',
  '',
  'public class Main {',
  '    public static void main(',
  '            String[] args) { }',
  '}',
];
const JAVA_FINAL = [
  'class Animal {',
  '    final void speak() { }',
  '}',
  '',
  'class Dog extends Animal {',
  '    void speak() { }',
  '}',
  '',
  'public class Main {',
  '    public static void main(',
  '            String[] args) { }',
  '}',
];
const TYPO = [
  'class Animal:',
  '    def speak(self):',
  '        return "..."',
  '',
  'class Dog(Animal):',
  '    def speek(self):     # typo!',
  '        return "Woof"',
  '',
  'print(Dog().speak())',
];
const PARAMS = [
  'class Animal:',
  '    def speak(self):',
  '        return "..."',
  '',
  'class Dog(Animal):',
  '    def speak(self, times):',
  '        return "Woof!" * times',
  '',
  'print(Dog().speak(2))',
  'try:',
  '    print(Dog().speak())',
  'except TypeError as e:',
  '    print("Error:", e)',
];
const JAVA_TYPO = [
  'class Animal {',
  '    void speak() { }',
  '}',
  '',
  'class Dog extends Animal {',
  '    @Override',
  '    void speak(int times) { }',
  '}',
  '',
  'public class Main {',
  '    public static void main(',
  '            String[] args) { }',
  '}',
];
const CPP_VIRTUAL = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'struct Animal {',
  '    virtual void speak() {',
  '        cout << "... ";',
  '    }',
  '};',
  'struct Dog : Animal {',
  '    void speak() override {',
  '        cout << "Woof ";',
  '    }',
  '};',
  'struct Cat : Animal {',
  '    void speak() override {',
  '        cout << "Meow ";',
  '    }',
  '};',
  '',
  'int main() {',
  '    Dog d;',
  '    Cat c;',
  '    Animal* zoo[] = { &d, &c };',
  '    for (Animal* a : zoo) a->speak();',
  '}',
];
const JAVA_STATIC = [
  'class Animal {',
  '    static void who() {',
  '        System.out.println("Animal");',
  '    }',
  '    void me() {',
  '        System.out.println("Animal");',
  '    }',
  '}',
  '',
  'class Cat extends Animal {',
  '    static void who() {',
  '        System.out.println("Cat");',
  '    }',
  '    @Override',
  '    void me() {',
  '        System.out.println("Cat");',
  '    }',
  '}',
  '',
  'public class Main {',
  '    public static void main(',
  '            String[] args) {',
  '        Animal a = new Cat();',
  '        a.who();   // hidden: Animal\u2019s',
  '        a.me();    // overridden: Cat\u2019s',
  '    }',
  '}',
];

OOP.lesson({
  id: 'polymorphism-overriding',
  summary: 'Polymorphism lets one call, like `speak()` or `area()`, behave differently for each object. Learn what it means and its two types, how a child class overrides a parent method, how one loop runs each object\u2019s own version at run time, how to extend a method with `super()`, and the Java `@Override` rules that interviews and exams ask.',
  minutes: 15,
  askedAs: [
    { q: '"What is Polymorphism? and types of Polymorphism?"', src: 'GeeksforGeeks OOP Interview Questions Q9; polymorphism is on 14 of 16 general lists' },
    { q: '"Definition of Polymorphism with real-life examples."', src: 'TCS NQT interview, 2020-21 (GeeksforGeeks interview experience); polymorphism was asked at 7 of 10 companies' },
    { q: '"What is method overriding?"', src: 'Edureka Top 50 OOPs Interview Questions Q22; on 7 of 16 general lists, 14 of 25 in all' },
    { q: '"Explain the method of overriding and overloading."', src: 'Infosys Specialist Programmer interview, 2022 (GeeksforGeeks interview experience)' },
  ],
  goals: [
    { text: 'What polymorphism is, its two types, and a real-life example', step: 1 },
    { text: 'Method overriding: the child\u2019s version is found first', step: 2 },
    { text: 'Run-time polymorphism: one loop, each object\u2019s own method', step: 3 },
    { text: 'Extending a parent method with `super()` instead of replacing it', step: 4 },
    { text: 'Java `@Override` and the overriding rules', step: 6 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // step 1: one call fans out to three objects
    s.tag('c1', 400, 105, 'speak()', 'code');
    s.obj('od1d', 170, 265, { name: 'd', cls: 'Dog', fields: [['name', '"Tommy"']], w: 150 });
    s.obj('od1c', 400, 265, { name: 'c', cls: 'Cat', fields: [['name', '"Kitty"']], w: 150 });
    s.obj('od1w', 630, 265, { name: 'w', cls: 'Cow', fields: [['name', '"Gauri"']], w: 150 });
    s.arrow('ar1d', 'c1', 'od1d', { kind: 'flow' });
    s.arrow('ar1c', 'c1', 'od1c', { kind: 'flow' });
    s.arrow('ar1w', 'c1', 'od1w', { kind: 'flow' });
    s.tag('o1d', 170, 355, '"Woof"', 'good');
    s.tag('o1c', 400, 355, '"Meow"', 'good');
    s.tag('o1w', 630, 355, '"Moo"', 'good');
    s.tag('poly1', 400, 435, 'poly = many · morph = forms', 'note');
    s.tag('t1', 400, 500, 'One call, many forms: each object answers in its own way', 'accent');
    // step 2: lookup finds the child's speak() first
    s.cls('an2', 250, 150, { name: 'Animal', methods: ['+ eat()', '+ speak()'], w: 170 });
    s.cls('dg2', 250, 390, { name: 'Dog', methods: ['+ speak()'], w: 170 });
    s.arrow('x2', 'dg2', 'an2', { kind: 'extends' });
    s.tag('c2a', 85, 250, 'd.speak()', 'code');
    s.tag('c2b', 85, 300, 'd.eat()', 'code');
    s.packet('pk2', 'speak?');
    s.tag('k2a', 585, 400, 'speak() found in Dog: the search stops', 'good');
    s.tag('k2b', 585, 185, 'Animal.speak() is never reached for a dog', 'bad');
    s.tag('k2c', 585, 120, 'eat() not in Dog \u2192 found in Animal', 'note');
    s.tag('k2d', 585, 290, 'Animal().speak() \u2192 "Some sound": parent unchanged', 'plain');
    s.tag('t2', 400, 505, 'Overriding: same name, same parameters, redefined in the child', 'accent');
    // step 3: one loop, dynamic dispatch
    s.code('code3', 205, 285, { lines: LOOP, title: 'loop.py', size: 12.5 });
    s.obj('od3d', 560, 135, { name: 'a', cls: 'Dog', w: 120 });
    s.obj('od3c', 560, 245, { name: 'a', cls: 'Cat', w: 120 });
    s.obj('od3w', 560, 355, { name: 'a', cls: 'Cow', w: 120 });
    s.tag('o3d', 710, 135, 'Woof', 'good');
    s.tag('o3c', 710, 245, 'Meow', 'good');
    s.tag('o3w', 710, 355, 'Moo', 'good');
    s.packet('pk3', 'a.speak()');
    s.tag('k3', 590, 440, 'type(a) picks the method, at run time', 'note');
    s.tag('t3', 400, 522, 'The loop never names a class: a new animal needs no change', 'accent');
    // step 4: extend with super()
    s.cls('em4', 230, 150, { name: 'Employee', fields: ['+ name', '+ salary'], methods: ['+ monthly_pay()'], w: 200 });
    s.cls('mg4', 230, 390, { name: 'Manager', fields: ['+ bonus'], methods: ['+ monthly_pay()'], w: 200 });
    s.arrow('x4', 'mg4', 'em4', { kind: 'extends' });
    s.tag('c4', 590, 85, 'diya.monthly_pay()', 'code');
    s.tag('k4', 590, 170, '', 'note');
    s.packet('pk4', 'super()');
    s.area('aOut4', 590, 330, 270, 120, 'OUTPUT');
    s.tag('o41', 590, 325, 'Aarav: Rs.40000', 'code');
    s.tag('o42', 590, 360, 'Diya: Rs.75000', 'code');
    s.tag('t4', 400, 505, 'Extend: call super(), then add only what is new', 'accent');
    // step 5: shapes
    s.cls('sh5', 400, 120, { name: 'Shape', methods: ['+ area()'], w: 150 });
    s.cls('ci5', 200, 310, { name: 'Circle', fields: ['+ r'], methods: ['+ area()'], w: 150 });
    s.cls('re5', 600, 310, { name: 'Rectangle', fields: ['+ w', '+ h'], methods: ['+ area()'], w: 150 });
    s.arrow('x5a', 'ci5', 'sh5', { kind: 'extends' });
    s.arrow('x5b', 're5', 'sh5', { kind: 'extends' });
    s.tag('o5c', 200, 420, 'Circle(7).area() \u2192 153.94', 'code');
    s.tag('o5r', 600, 420, 'Rectangle(4, 5).area() \u2192 20', 'code');
    s.tag('t5', 400, 500, 'One loop adds every area: Total 173.94, no if-elif', 'good');
    // step 6: Java rules
    s.grid('g6', 400, 72, { cols: ['Java overriding rule', 'Result'], w: [370, 260], rh: 33, rows: [
      ['Same name, same parameter list', 'required'],
      ['Return type: same, or a subtype', 'required (covariant)'],
      ['Access: same or wider', 'narrower \u2718 compile error'],
      ['static method', 'hidden, not overridden'],
      ['final method', '\u2718 cannot be overridden'],
      ['private method', 'not inherited: no override'],
      ['Constructor', 'not inherited: no override'],
      ['@Override', 'optional; javac checks it'],
    ] });
    s.tag('j6a', 400, 420, 'Animal a = new Dog();   a.speak();', 'code');
    s.tag('j6b', 400, 470, 'Reference type Animal, object Dog: the object decides \u2192 Dog\u2019s speak()', 'good');
    // step 7: mistakes
    s.cls('an7', 160, 140, { name: 'Animal', methods: ['+ speak()'], w: 160 });
    s.cls('dg7', 160, 360, { name: 'Dog', methods: ['+ speek()'], w: 160 });
    s.arrow('x7', 'dg7', 'an7', { kind: 'extends' });
    s.tag('c7', 160, 470, 'Dog().speak()', 'code');
    s.packet('pk7', 'speak?');
    s.tag('m7a', 540, 105, 'def speek(self) \u2718 a typo makes a new method', 'bad');
    s.tag('m7b', 540, 145, 'Dog().speak() \u2192 "..." with no error', 'note');
    s.tag('m7c', 540, 225, 'def speak(self, times) \u2718 replaces speak()', 'bad');
    s.tag('m7d', 540, 265, 'Dog().speak() \u2192 TypeError: times missing', 'note');
    s.tag('m7e', 540, 345, 'Java speak(int times) \u2718 an overload, not an override', 'bad');
    s.tag('m7f', 540, 385, '@Override turns it into a javac error', 'good');
    s.tag('t7', 400, 520, 'Python matches by name only · Java by name and parameters', 'accent');
    // step 8: interview staircase
    s.tag('say8', 400, 110, '"Same call, different behaviour, decided by the object"', 'big');
    s.block('st1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Define', size: 20 });
    s.block('st2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'Types', size: 20 });
    s.block('st3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'Override', size: 20 });
    s.block('st4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'Example', size: 20 });
    s.tag('sayTip', 400, 515, 'Many forms · compile-time vs run-time · child redefines · Pay button or shapes', 'plain');
    // step 9: exam corner
    s.tag('q9', 400, 62, 'UGC NET June 2025 Q79: match each term with its property', 'title');
    s.grid('g9', 400, 92, { cols: ['Term', 'Matches'], w: [250, 300], rh: 34, rows: [
      ['A. Method overloading', 'III. compile-time polymorphism'],
      ['B. Early binding', 'II. fast, at compile time'],
      ['C. Method overriding', 'I. slower, at run time'],
      ['D. Late binding', 'IV. run-time polymorphism'],
    ] });
    s.tag('qa9', 400, 300, 'Answer: option 1 (A-III, B-II, C-I, D-IV)', 'big');
    s.area('aCp', 245, 425, 290, 120, 'C++');
    s.area('aJv', 555, 425, 290, 120, 'JAVA');
    s.tag('cp1', 245, 420, 'virtual void speak()', 'code');
    s.tag('cp2', 245, 458, 'needs virtual (Lesson 22)', '');
    s.tag('jv1', 555, 420, 'Animal a = new Dog();', 'code');
    s.tag('jv2', 555, 458, 'the object decides: Dog\u2019s speak()', '');
    // recap
    s.tag('rc', 400, 120, 'a.speak()', 'code');
    s.block('rD', 220, 300, { w: 110, d: 70, h: 40, label: 'Woof', size: 15, side: 'Dog', sideSize: 14 });
    s.block('rC', 400, 300, { w: 110, d: 70, h: 40, tone: 'accent', label: 'Meow', size: 15, side: 'Cat', sideSize: 14 });
    s.block('rW', 580, 300, { w: 110, d: 70, h: 40, label: 'Moo', size: 15, side: 'Cow', sideSize: 14 });
    s.tag('sum', 400, 430, 'Child redefines the method · the object decides at run time', 'big');
    s.tag('next', 400, 500, 'Next: Lesson 20, duck typing: polymorphism the Python way', 'accent');
  },
  steps: [
    { short: 'Many forms', kind: 'concept',
      title: 'Polymorphism: one call, many forms',
      body: [
        'Polymorphism means "many forms". The same method call behaves differently depending on the object it is called on. Ask a dog, a cat and a cow to `speak()`, and you hear "Woof", "Meow" and "Moo": one call, three behaviours.',
        'Without it, code checks the type in long chains of `if` and `elif`, and every new animal means editing them. With polymorphism, each class carries its own version, and the calling code never changes.',
      ],
      say: 'Polymorphism means many forms. The same method call behaves differently depending on the object it is called on. Ask a dog, a cat and a cow to speak, and you hear woof, meow and moo: one call, three behaviours. Without it, code checks the type in long if, elif chains, and every new animal means editing them. With polymorphism, each class carries its own version, and the calling code never changes.',
      blocks: [
        { type: 'code', file: 'without.py', lines: IF_CHAIN, output: ['Woof', 'Meow', 'Moo'],
          caption: 'It works, but this function must know every kind. Add a duck, and this function, and every other function that checks `kind`, must be edited. Steps 2 and 3 replace the chain with classes.' },
        { type: 'table', head: ['Type', 'How it is done', 'Lesson'], rows: [
          ['Compile-time (static)', 'Overloading: methods, operators', '12, 21'],
          ['Run-time (dynamic)', 'Overriding a parent method', 'this one'],
        ], caption: 'Name both types in an interview. Lesson 21 compares them in depth.' },
        { type: 'callout', tone: 'real', title: 'Real life: one Pay button', text: 'A shopping app shows one **Pay** button. With UPI it opens your UPI app, with a card it asks for the OTP, with a wallet it deducts the balance. The app sends the same request, `pay(amount)`; each payment method does it its own way. Step 5 writes it in code.' },
        { type: 'callout', tone: 'note', title: 'From the Oracle Java tutorial', text: '"The dictionary definition of polymorphism refers to a principle in biology in which an organism or species can have many different forms or stages." In OOP, the forms are the classes, and each one answers the same call in its own way.' },
      ],
      async run(s, a) {
        reset(s, 'One call, three answers');
        s.show('c1');
        await s.wait(600, a);
        const trio = [['ar1d', 'od1d', 'o1d'], ['ar1c', 'od1c', 'o1c'], ['ar1w', 'od1w', 'o1w']];
        for (const [ar, od, o] of trio) {
          ON(s, [ar, od]);
          s.hl(od, true);
          await s.wait(500, a);
          s.show(o);
          await s.wait(400, a);
          s.hl(od, false);
        }
        s.show('poly1');
        await s.wait(600, a);
        s.show('t1');
      } },
    { short: 'Overriding', kind: 'concept',
      title: 'Method overriding: the child redefines a parent method',
      body: [
        '**Method overriding** means a child class defines a method with the same name and the same parameters as a method it inherits. Remember the search from Lesson 15: Python looks in the object\u2019s class first. So `d.speak()` finds `speak()` in `Dog` and stops there.',
        'The parent\u2019s version is not deleted. A plain `Animal` still uses it, and methods that `Dog` did not override, like `eat()`, are still inherited.',
      ],
      say: 'Method overriding means a child class defines a method with the same name and the same parameters as a method it inherits. Remember the search from Lesson 15: Python looks in the object\u2019s class first. So d dot speak finds speak in Dog, and stops there. The parent\u2019s version is not deleted. A plain Animal still uses it, and methods that Dog did not override, like eat, are still inherited.',
      blocks: [
        { type: 'code', file: 'override.py', lines: OVERRIDE, output: ['Woof', 'Eating', 'Some sound'],
          caption: '`Dog` overrides `speak()` and inherits `eat()` unchanged. The parent class itself is not changed.' },
        { type: 'formula', text: 'override = same name + same parameters, in the child class', note: 'The search starts at the object\u2019s own class, so the child\u2019s version always wins for a child object.' },
        { type: 'callout', tone: 'python', title: 'From the Python tutorial (9.5)', text: '"Derived classes may override methods of their base classes." And: "For C++ programmers: all methods in Python are effectively `virtual`." Every Python method is looked up on the object when it is called.' },
      ],
      async run(s, a) {
        reset(s, 'd.speak(): which speak() runs?');
        ON(s, ['an2', 'dg2', 'x2', 'c2a']);
        await s.wait(600, a);
        s.at('pk2', [130, 250]); s.setText('pk2', 'speak?'); s.show('pk2');
        await s.move('pk2', [[130, 250], [250, 250], [250, 400]], 1000, a);
        s.hide('pk2');
        s.mark('dg2.m0', 'good');
        s.show('k2a');
        await s.wait(700, a);
        s.mark('an2.m1', 'dim');
        s.show('k2b');
        await s.wait(800, a);
        s.show('c2b');
        s.at('pk2', [130, 300]); s.setText('pk2', 'eat?'); s.show('pk2');
        await s.move('pk2', [[130, 300], [250, 300], [250, 400], [250, 140]], 1300, a);
        s.hide('pk2');
        s.mark('an2.m0', 'good');
        s.show('k2c');
        await s.wait(700, a);
        s.show('k2d');
        await s.wait(600, a);
        s.show('t2');
      } },
    { short: 'Run time', kind: 'how',
      title: 'Run-time polymorphism: one loop, each object\u2019s own version',
      body: [
        'Put a dog, a cat and a cow in one list and loop: `for a in animals`, then `a.speak()`. The line is the same every time, but each turn runs a different method, because Python looks up `speak()` on the object\u2019s own class while the program runs.',
        'This is **run-time polymorphism**, also called dynamic dispatch. Add a new animal class later, and the loop works with no change at all.',
      ],
      say: 'Put a dog, a cat and a cow in one list and loop: for a in animals, then a dot speak. The line is the same every time, but each turn runs a different method, because Python looks up speak on the object\u2019s own class while the program runs. This is run-time polymorphism, also called dynamic dispatch. Add a new animal class later, and the loop works with no change at all.',
      blocks: [
        { type: 'code', file: 'chorus.py', lines: CHORUS, output: ['Woof', 'Meow', 'Woof', 'Meow', 'Moo'],
          caption: '`chorus()` was written before `Cow` existed, yet it runs `Cow.speak()` correctly. The function depends only on "it has a `speak()`", never on a class name.' },
        { type: 'steps', items: [
          'The loop gives `a` the next object.',
          '`a.speak()` asks: what is `type(a)`? `Dog`, `Cat` or `Cow`.',
          'Python searches that class first and runs the `speak()` it finds.',
          'The choice is made at run time, for each object separately.',
        ] },
        { type: 'callout', tone: 'java', title: 'Java calls it the same thing', text: 'Oracle: "The Java virtual machine (JVM) calls the appropriate method for the object that is referred to in each variable. It does not call the method that is defined by the variable\u2019s type." Indian syllabi (VTU, Anna University) name it **dynamic method dispatch**.' },
      ],
      async run(s, a) {
        reset(s, 'Same line, a different method each turn');
        s.show('code3');
        await s.wait(500, a);
        const turns = [['od3d', 'o3d', [6, 7], 135], ['od3c', 'o3c', [10, 11], 245], ['od3w', 'o3w', [14, 15], 355]];
        for (const [od, o, ln, y] of turns) {
          s.line('code3', [17, 18]);
          s.show(od);
          s.at('pk3', [370, 440]); s.show('pk3');
          await s.move('pk3', [[370, 440], [460, y]], 700, a);
          s.hide('pk3');
          s.hl(od, true);
          s.line('code3', ln, 'good');
          await s.wait(500, a);
          s.show(o);
          await s.wait(400, a);
          s.hl(od, false);
        }
        s.line('code3', null);
        s.show('k3');
        await s.wait(600, a);
        s.show('t3');
      } },
    { short: 'Extend', kind: 'how',
      title: 'Extend, don\u2019t replace: `super().method()`',
      body: [
        'A plain override replaces the parent\u2019s code completely. Often the child wants the parent\u2019s result plus a little more. A manager is paid the normal salary plus a bonus, so `Manager.monthly_pay()` calls `super().monthly_pay()` and adds the bonus.',
        'You saw `super()` in Lesson 16. Here it keeps the salary rule in one place, while the loop still treats every employee the same way.',
      ],
      say: 'A plain override replaces the parent\u2019s code completely. Often the child wants the parent\u2019s result plus a little more. A manager is paid the normal salary plus a bonus, so the manager\u2019s monthly pay method calls super dot monthly pay, and adds the bonus. You saw super in Lesson 16. Here it keeps the salary rule in one place, while the loop still treats every employee the same way.',
      blocks: [
        { type: 'code', file: 'payroll.py', lines: PAYROLL, output: ['Aarav: Rs.40000', 'Diya: Rs.75000'],
          caption: 'One loop, two classes: `Employee` runs its own `monthly_pay()`; `Manager` runs its override, which reuses the parent\u2019s through `super()`.' },
        { type: 'compare',
          left: { title: 'Replace (plain override)', items: ['Only the child\u2019s code runs', 'Use it when the behaviour is really different: "Woof" vs "Meow"'] },
          right: { title: 'Extend (`super()` + more)', items: ['The parent\u2019s code runs, then the child adds', 'Use it when the child does the same thing and a bit more: salary + bonus'] } },
      ],
      async run(s, a) {
        reset(s, 'Manager: salary from the parent, plus a bonus');
        ON(s, ['em4', 'mg4', 'x4', 'c4', 'aOut4']);
        await s.wait(600, a);
        s.show('o41');
        await s.wait(500, a);
        s.mark('mg4.m0', 'hl');
        s.setText('k4', '1 · Manager.monthly_pay() runs: it overrides');
        s.show('k4');
        await s.wait(800, a);
        s.at('pk4', [230, 422]); s.show('pk4');
        await s.move('pk4', [[230, 422], [230, 192]], 900, a);
        s.hide('pk4');
        s.mark('em4.m0', 'good');
        s.setText('k4', '2 · super().monthly_pay() \u2192 60000');
        await s.wait(900, a);
        s.mark('em4.m0', null);
        s.setText('k4', '3 · back in Manager: 60000 + 15000 bonus');
        await s.wait(700, a);
        s.show('o42');
        await s.wait(500, a);
        s.show('t4');
      } },
    { short: 'Example', kind: 'example',
      title: 'Real examples: `area()` for shapes, `pay()` for payments',
      body: [
        'Every shape has an area, but each computes it differently. `Circle` overrides `area()` with pi r squared, and `Rectangle` with width times height. A drawing app can now add up all the areas in one loop.',
        'The payment button is the same idea: `checkout()` calls `pay(amount)`, and UPI, card and wallet each override it. A new payment method is one new class, not an edit to checkout.',
      ],
      say: 'Every shape has an area, but each computes it differently. Circle overrides area with pi r squared, and Rectangle with width times height. A drawing app can now add up all the areas in one loop. The payment button is the same idea: checkout calls pay, with the amount, and UPI, card and wallet each override it. A new payment method is one new class, not an edit to checkout.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Shapes', file: 'shapes.py', lines: SHAPES, output: ['Circle 153.94', 'Rectangle 20', 'Total: 173.94'],
            caption: '`Shape.area()` is only a default. Lesson 23 makes it abstract, so every shape is forced to override it.' },
          { label: 'Payments', file: 'payments.py', lines: PAYMENT, output: ['UPI app: Rs.499', 'Card + OTP: Rs.1299', 'Wallet: Rs.250'],
            caption: '`checkout()` is the one Pay button. It never asks which method it got.' },
        ] },
        { type: 'callout', tone: 'interview', title: 'Say it in an interview', text: '"A payment app has one Pay button. `checkout()` calls `pay(amount)` on whatever method the user chose. UPI, Card and Wallet each override `pay()`. Adding a new method means adding one class; checkout does not change."' },
      ],
      async run(s, a) {
        reset(s, 'One area() call, two formulas');
        s.show('sh5');
        await s.wait(500, a);
        ON(s, ['ci5', 'x5a']);
        s.mark('ci5.m0', 'good');
        await s.wait(600, a);
        s.show('o5c');
        await s.wait(600, a);
        ON(s, ['re5', 'x5b']);
        s.mark('re5.m0', 'good');
        await s.wait(600, a);
        s.show('o5r');
        await s.wait(700, a);
        s.show('t5');
      } },
    { short: 'Java rules', kind: 'compare',
      title: 'Java: `@Override` and the overriding rules',
      body: [
        'Java interviews ask the rules. An override needs the same name and parameter list, and the same return type or a subtype. It may widen access, never narrow it. `static` methods are hidden, not overridden; `final` methods cannot be overridden; `private` methods and constructors are not inherited at all.',
        'Write `@Override` above every override: if nothing is overridden, javac reports an error.',
      ],
      say: 'Java interviews ask the rules. An override needs the same name and parameter list, and the same return type or a subtype. It may widen access, never narrow it. Static methods are hidden, not overridden; final methods cannot be overridden; private methods and constructors are not inherited at all. Write at Override above every override: if nothing is overridden, java C reports an error.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Override', lang: 'java', file: 'Main.java', lines: JAVA_OVERRIDE, output: ['Woof', 'Meow'],
            caption: 'The array holds `Animal` references, but each object is a `Dog` or a `Cat`. The object\u2019s class decides which `speak()` runs.' },
          { label: 'Narrower access', lang: 'java', file: 'Main.java', lines: JAVA_WEAKER, expect: 'compile-error', errorHas: 'weaker access',
            caption: 'javac 21: "attempting to assign weaker access privileges; was public". Oracle: an override "can allow more, but not less, access".' },
          { label: 'final', lang: 'java', file: 'Main.java', lines: JAVA_FINAL, expect: 'compile-error', errorHas: 'overridden method is final',
            caption: 'javac 21: "speak() in Dog cannot override speak() in Animal; overridden method is final". Lesson 26 covers `final`.' },
          { label: 'static: hidden', lang: 'java', file: 'Main.java', lines: JAVA_STATIC, output: ['Animal', 'Cat'],
            caption: 'Oracle\u2019s demo, shortened. A static method is chosen by the reference type (`Animal`), an instance method by the object (`Cat`). Putting `@Override` on a static method is an error: "static methods cannot be annotated with @Override".' },
        ] },
        { type: 'callout', tone: 'java', title: 'Oracle Java tutorial, "Overriding and Hiding Methods"', text: 'An override has "the same signature (name, plus the number and the type of its parameters) and return type". It "can also return a subtype", a **covariant return type**. A static method with the same signature "*hides*" the parent\u2019s. JLS 8.2: "Members of a class that are declared `private` are not inherited by subclasses."' },
      ],
      async run(s, a) {
        reset(s, 'When does Java accept an override?');
        s.show('g6');
        for (const r of [0, 1]) { s.mark('g6.' + r, 'good'); await s.wait(450, a); }
        s.mark('g6.2', 'hl');
        await s.wait(450, a);
        for (const r of [3, 4, 5, 6]) { s.mark('g6.' + r, 'bad'); await s.wait(400, a); }
        s.mark('g6.7', 'hl');
        await s.wait(600, a);
        s.show('j6a');
        await s.wait(600, a);
        s.show('j6b');
      } },
    { short: 'Mistakes', kind: 'mistake',
      title: 'Mistakes: when it is not really an override',
      body: [
        'Python matches methods by name only. A typo like `speek` creates a second method, so `speak()` silently runs the parent\u2019s version. Change the parameters, and the child\u2019s method still replaces the parent\u2019s, so the old call fails with a `TypeError`.',
        'In Java, different parameters make an overload, not an override. `@Override` catches both mistakes at compile time.',
      ],
      say: 'Python matches methods by name only. A typo like speek, spelt S P E E K, creates a second method, so speak silently runs the parent\u2019s version. Change the parameters, and the child\u2019s method still replaces the parent\u2019s, so the old call fails with a type error. In Java, different parameters make an overload, not an override. At Override catches both mistakes at compile time.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Typo', file: 'typo.py', lines: TYPO, output: ['...'],
            caption: 'No error at all: `Dog` now has `speek()` and inherits `speak()`. The bug shows only as wrong output.' },
          { label: 'New parameters', file: 'params.py', lines: PARAMS, output: ['Woof!Woof!', "Error: Dog.speak() missing 1 required positional argument: 'times'"],
            caption: 'One name, one method: `Dog.speak(self, times)` hides `Animal.speak(self)`. Python has no overloading by parameters (Lesson 21).' },
          { label: 'Java + @Override', lang: 'java', file: 'Main.java', lines: JAVA_TYPO, expect: 'compile-error', errorHas: 'does not override',
            caption: 'javac 21: "method does not override or implement a method from a supertype". Without `@Override` this compiles as a new, overloaded method.' },
        ] },
        { type: 'table', head: ['Mistake', 'What happens'], rows: [
          ['Python: name misspelt', 'Parent\u2019s method runs, no error'],
          ['Python: parameters changed', 'Old calls raise `TypeError`'],
          ['Java: parameters changed', 'Overload; `@Override` gives an error'],
        ] },
      ],
      async run(s, a) {
        reset(s, 'Looks like an override, but is not');
        ON(s, ['an7', 'dg7', 'x7', 'c7']);
        s.mark('dg7.m0', 'bad');
        await s.wait(500, a);
        s.at('pk7', [160, 445]); s.show('pk7');
        await s.move('pk7', [[160, 445], [160, 370], [160, 150]], 1100, a);
        s.hide('pk7');
        s.mark('an7.m0', 'good');
        ON(s, ['m7a']);
        await s.wait(600, a);
        s.show('m7b');
        await s.wait(800, a);
        s.show('m7c');
        await s.wait(600, a);
        s.show('m7d');
        await s.wait(800, a);
        s.show('m7e');
        await s.wait(600, a);
        s.show('m7f');
        await s.wait(600, a);
        s.show('t7');
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "What is polymorphism?"',
      body: [
        'Answer in four parts: define it as many forms of one call, name the two types, explain overriding as the way to get run-time polymorphism, and give one real example. Interviewers at many companies asked for a real-life example.',
        'Then expect Java follow-ups: static and private methods, changing access, `@Override`, and the difference from overloading.',
      ],
      say: 'Answer in four parts: define it as many forms of one call, name the two types, explain overriding as the way to get run-time polymorphism, and give one real example. Interviewers at many companies asked for a real-life example. Then expect Java follow-ups: static and private methods, changing access, at Override, and the difference from overloading.',
      blocks: [
        { type: 'say', title: 'Definition', text: 'Polymorphism means "many forms": the same method call behaves differently depending on the object it is called on. Method overriding means a child class redefines a method of its parent with the same name and parameters, so that the child\u2019s version runs for child objects.' },
        { type: 'say', title: '30-second answer', text: 'Polymorphism lets one interface work for many types. There are two types: compile-time polymorphism, done by method and operator overloading, and run-time polymorphism, done by method overriding. For example, Dog and Cat both override speak() from Animal; a loop over animals calls a.speak(), and each object runs its own version, chosen at run time. In real life, one Pay button calls pay(), and UPI, card and wallet each pay their own way. A new payment type needs no change to the button.' },
        { type: 'qa', items: [
          { q: 'Can we override a static method in Java?', a: 'No. A static method with the same signature hides the parent\u2019s; which one runs depends on the reference type, not the object (Oracle).' },
          { q: 'Can we override a private method?', a: 'No. Private methods are not inherited (JLS 8.2), so a child method with the same name is a new method.' },
          { q: 'Can an override change the access modifier?', a: 'Only to wider access: protected can become public. Narrower access is a compile error ("weaker access privileges").' },
          { q: 'Can a constructor be overridden?', a: 'No. Constructors are not inherited, so there is nothing to override. The child calls the parent\u2019s with `super(...)` (Lesson 16).' },
          { q: 'What does `@Override` do?', a: 'It asks javac to check that the method really overrides one. A typo or wrong parameters become a compile error. It is optional, but always recommended.' },
          { q: 'Overloading vs overriding in one line?', a: 'Overloading: same name, different parameters, in one class, chosen at compile time. Overriding: same name and parameters, in a child class, chosen at run time. Lesson 21.' },
          { q: 'Does Python support overriding?', a: 'Yes. Any method can be overridden, and the Python tutorial says all methods are "effectively virtual". Python matches by name only.' },
        ] },
      ],
      async run(s, a) {
        reset(s, null);
        s.show('say8');
        for (const b of ['st1', 'st2', 'st3', 'st4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: overriding, binding and C++ `virtual`',
      body: [
        'Exams link overriding to binding. Overloading is resolved at compile time, called early binding. Overriding is resolved at run time, called late binding, which is why it gives run-time polymorphism. UGC NET asked exactly this as a matching question in 2025.',
        'C++ exams add one rule: a call through a base pointer runs the child\u2019s version only if the base method is `virtual`. Lesson 22 explains why.',
      ],
      say: 'Exams link overriding to binding. Overloading is resolved at compile time, called early binding. Overriding is resolved at run time, called late binding, which is why it gives run-time polymorphism. U G C net asked exactly this as a matching question in 2025. C plus plus exams add one rule: a call through a base pointer runs the child\u2019s version only if the base method is virtual. Lesson 22 explains why.',
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where it is tested (research, Dec 2026)', text: '**UGC NET CS** June 2025 Q79: match overloading, early binding, overriding and late binding (answer: option 1). **IBPS SO IT Officer** 2025 cycle Q23 (memory-based): method binding in Java; static binding is faster, and dynamic binding does not apply to overloading. **SEBI Grade A (IT) 2025**: "Polymorphism" is in the official syllabus, and its sample question asks how C++ gets compile-time polymorphism. **GATE CS 2005** (practice only): polymorphism with inheritance is an essential OOP feature. All are in the question bank, with patterns P2 and P15 from research R3.' },
        { type: 'code', lang: 'cpp', file: 'zoo.cpp', lines: CPP_VIRTUAL, output: ['Woof Meow'],
          caption: '`virtual` in the base lets `a->speak()` run the object\u2019s own version. C++11 `override` asks the compiler to check, like Java\u2019s `@Override`. Without `virtual`, both calls would print "...": exam pattern P2, Lesson 22.' },
      ],
      async run(s, a) {
        reset(s, null);
        s.show('q9');
        await s.wait(700, a);
        s.show('g9');
        for (const r of [0, 1, 2, 3]) { s.mark('g9.' + r, r < 2 ? 'hl' : 'good'); await s.wait(500, a); }
        s.show('qa9');
        await s.wait(700, a);
        ON(s, ['aCp', 'cp1', 'cp2']);
        await s.wait(600, a);
        ON(s, ['aJv', 'jv1', 'jv2']);
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'Polymorphism means one call, many forms. Its two types are compile-time, by overloading, and run-time, by overriding. Overriding is a child redefining a parent method with the same name and parameters, and the object decides which version runs.',
        'Use `super()` to extend instead of replace, and `@Override` in Java. Next, Lesson 20: duck typing, polymorphism without inheritance.',
      ],
      say: 'Polymorphism means one call, many forms. Its two types are compile-time, by overloading, and run-time, by overriding. Overriding is a child redefining a parent method with the same name and parameters, and the object decides which version runs. Use super to extend instead of replace, and at Override in Java. Next, Lesson 20: duck typing, polymorphism without inheritance.',
      blocks: [
        { type: 'checklist', items: [
          '**Polymorphism** = "many forms": the same call (`speak()`, `area()`, `pay()`) behaves differently for each object. It replaces chains of `if` and `elif` on the type.',
          'Two types: **compile-time** (overloading of methods and operators, Lesson 21) and **run-time** (overriding).',
          '**Overriding**: the child redefines an inherited method with the same name and parameters. The search starts at the object\u2019s class, so the child\u2019s version wins; the parent is unchanged.',
          '**Run-time polymorphism / dynamic dispatch**: `for a in animals: a.speak()` runs each object\u2019s own method. `super().method()` extends instead of replacing.',
          '**Java**: `@Override` checks it; same signature, access not narrower; `static` is hidden; `final`, `private` and constructors are not overridden. **C++** needs `virtual`.',
        ] },
      ],
      run(s) {
        reset(s, 'Recap');
        ON(s, ['rc', 'rD', 'rC', 'rW', 'sum', 'next']);
      } },
  ],
});
})();

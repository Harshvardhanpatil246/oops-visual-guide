/* Lesson 16: super() and the Order of __init__ Calls.
 * Sources: notes/research/R2 (super keyword on 5 of 16 general lists, both Python lists and 3 of 4 Java lists, 10 of 25
 * in all; Simplilearn B6 "What is the function of a super keyword?"; constructor chaining Tpoint Tech Q25 and 3 Java
 * lists), R1 (HCLTech GET 2023: "Super function in Java"), R3 (UGC NET Dec 2023 Q48; exam patterns P1 C++
 * constructor/destructor order and P16 Java constructor chaining), R4 (row 21: super and constructor order, VTU M3).
 * Official texts opened on 2026-12-30: Python built-in functions (super), Python data model 3.3.1 (object.__init__:
 * "must explicitly call it"), Oracle Java tutorial "Using the Keyword super", Oracle Java SE 25 language guide
 * "Flexible Constructor Bodies", cppreference "Constructors and member initializer lists" (initialization order).
 * Every program here was run (Python 3.14, g++ 14.2, Java 21) by tools/check-code.mjs.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));

const OUT6 = ['o61', 'o62', 'o63', 'o64'];
const STAIR = ['say8', 'st1', 'st2', 'st3', 'st4', 'sayTip'];
// every stage item that some step shows; each step hides them all first, so replaying is always clean
const ALL = ['title',
  'an1', 'dg1', 'x1', 'call1', 'pk1', 'od1', 'k1a', 'k1b', 'tMiss', 't1Fix',
  'an2', 'dg2', 'x2', 'tSup', 'f1', 'f2', 'od2', 'f3', 'f4',
  'code3', 'od3a', 'od3b', 'od3c', 'k3', 'bA3', 'bD3', 't3',
  'bk4', 'sv4', 'x4', 'acc4', 'p4a', 'p4b', 'p4o', 'p4r',
  'an5', 'dg5', 'x5', 'aOut5', 'o51', 'o52', 'k5', 'c5', 't5', 'pk5',
  'code6', 'bA6', 'bD6', 'bP6', 'tCall', 'tDone', 'aOut6', ...OUT6,
  'od7', 'm7a', 'm7b', 'm7ar', 'm7c', 'm7d', 'm7e', 'm7f',
  ...STAIR,
  'q9', 'qa9', 'cPy', 'cJv', 'cCp', 'py1', 'py2', 'py3', 'jv1', 'jv2', 'jv3', 'cp1', 'cp2', 'cp3', 'n9a', 'n9b',
  'rA', 'rD', 'rP', 'sum', 'next'];
// rows and parts that steps mark
const PARTS = ['an1.m0', 'dg1.m0', 'an2.m0', 'dg2.m0', 'od2.name', 'od2.breed', 'od3b.name', 'od3c.breed',
  'bk4.f0', 'bk4.f1', 'sv4.f0', 'acc4.holder', 'acc4.balance', 'acc4.rate', 'an5.m0', 'dg5.m0'];
function reset(s, title) {
  ALL.forEach(i => { s.hide(i); s.mark(i, null); });
  PARTS.forEach(p => s.mark(p, null));
  ['code3', 'code6'].forEach(c => s.line(c, null));
  if (title) { s.setText('title', title); s.show('title'); }
}

const FORGOT = [
  'class Animal:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  'class Dog(Animal):',
  '    def __init__(self, name, breed):',
  '        self.breed = breed  # name?',
  '',
  'd = Dog("Tommy", "Pug")',
  'print(d.__dict__)',
];
const SUPER_INIT = [
  'class Animal:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  'class Dog(Animal):',
  '    def __init__(self, name, breed):',
  '        super().__init__(name)',
  '        self.breed = breed',
  '',
  'd = Dog("Tommy", "Pug")',
  'print(d.name, d.breed)',
  'print(d.__dict__)',
];
const SAVINGS = [
  'class BankAccount:',
  '    def __init__(self, holder, amount):',
  '        if amount < 0:',
  '            raise ValueError("negative")',
  '        self.holder = holder',
  '        self.balance = amount',
  '',
  'class SavingsAccount(BankAccount):',
  '    def __init__(self, holder, amount,',
  '                 rate):',
  '        super().__init__(holder, amount)',
  '        self.rate = rate',
  '',
  '    def add_interest(self):',
  '        self.balance *= 1 + self.rate',
  '',
  'p = SavingsAccount("Priya", 5000, 0.04)',
  'p.add_interest()',
  'print(p.holder, p.balance)',
  'try:',
  '    SavingsAccount("Rahul", -50, 0.04)',
  'except ValueError as e:',
  '    print("Rejected:", e)',
];
const DESCRIBE_PY = [
  'class Animal:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  '    def describe(self):',
  '        print("Name:", self.name)',
  '',
  'class Dog(Animal):',
  '    def __init__(self, name, breed):',
  '        super().__init__(name)',
  '        self.breed = breed',
  '',
  '    def describe(self):     # overrides',
  '        super().describe()  # parent',
  '        print("Breed:", self.breed)',
  '',
  'Dog("Tommy", "Pug").describe()',
];
const DESCRIBE_JAVA = [
  'class Animal {',
  '    String name;',
  '    Animal(String name) {',
  '        this.name = name;',
  '    }',
  '    void describe() {',
  '        System.out.println(',
  '            "Name: " + name);',
  '    }',
  '}',
  '',
  'class Dog extends Animal {',
  '    String breed;',
  '    Dog(String name, String breed) {',
  '        super(name);   // first line',
  '        this.breed = breed;',
  '    }',
  '    @Override',
  '    void describe() {',
  '        super.describe();',
  '        System.out.println(',
  '            "Breed: " + breed);',
  '    }',
  '}',
  '',
  'public class Main {',
  '    public static void main(',
  '            String[] args) {',
  '        Dog d = new Dog("Tommy", "Pug");',
  '        d.describe();',
  '    }',
  '}',
];
const CHAIN = [
  'class Animal:',
  '    def __init__(self, name):',
  '        self.name = name',
  '        print("Animal part ready")',
  '',
  'class Dog(Animal):',
  '    def __init__(self, name, breed):',
  '        super().__init__(name)',
  '        self.breed = breed',
  '        print("Dog part ready")',
  '',
  'class Puppy(Dog):',
  '    def __init__(self, name, breed):',
  '        super().__init__(name, breed)',
  '        self.trained = False',
  '        print("Puppy part ready")',
  '',
  'p = Puppy("Tommy", "Pug")',
  'print(p.name, p.breed, p.trained)',
];
const CHAIN_LATE = [
  'class Animal:',
  '    def __init__(self):',
  '        print("start Animal")',
  '',
  'class Dog(Animal):',
  '    def __init__(self):',
  '        print("start Dog")',
  '        super().__init__()',
  '',
  'class Puppy(Dog):',
  '    def __init__(self):',
  '        print("start Puppy")',
  '        super().__init__()',
  '',
  'Puppy()',
];
const LATER = [
  'class Animal:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  '    def describe(self):',
  '        print("Name:", self.name)',
  '',
  'class Dog(Animal):',
  '    def __init__(self, name, breed):',
  '        self.breed = breed  # forgot!',
  '',
  'd = Dog("Tommy", "Pug")  # no error',
  'print("created", d.breed)',
  'try:',
  '    d.describe()        # fails here',
  'except AttributeError as e:',
  '    print("Error:", e)',
];
const TWICE = [
  'class Animal:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  'class Dog(Animal):',
  '    def __init__(self, name, breed):',
  '        super().__init__(self, name)',
  '        self.breed = breed',
  '',
  'try:',
  '    Dog("Tommy", "Pug")',
  'except TypeError as e:',
  '    print("Error:", e)',
];
const MISSING = [
  'class Animal:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  'class Dog(Animal):',
  '    def __init__(self, name, breed):',
  '        Animal.__init__(name)',
  '        self.breed = breed',
  '',
  'try:',
  '    Dog("Tommy", "Pug")',
  'except TypeError as e:',
  '    print("Error:", e)',
];
const JAVA_CHAIN = [
  'class A {',
  '    A() { System.out.print("A "); }',
  '}',
  '',
  'class B extends A {',
  '    B() { System.out.print("B "); }',
  '}',
  '',
  'class C extends B {',
  '    C() { System.out.print("C "); }',
  '}',
  '',
  'public class Main {',
  '    public static void main(',
  '            String[] args) {',
  '        new C();',
  '    }',
  '}',
];
const JAVA_LATE = [
  'class Animal {',
  '    Animal(String n) { }',
  '}',
  '',
  'class Dog extends Animal {',
  '    Dog(String n) {',
  '        System.out.println(n);',
  '        super(n);   // too late',
  '    }',
  '}',
  '',
  'public class Main {',
  '    public static void main(',
  '            String[] args) { }',
  '}',
];
const CPP_ORDER = [
  '#include <iostream>',
  '#include <string>',
  'using namespace std;',
  '',
  'struct Animal {',
  '    Animal(string n) {',
  '        cout << "Animal ";',
  '    }',
  '    ~Animal() { cout << "~Animal "; }',
  '};',
  '',
  'struct Dog : Animal {',
  '    Dog(string n) : Animal(n) {',
  '        cout << "Dog ";',
  '    }',
  '    ~Dog() { cout << "~Dog "; }',
  '};',
  '',
  'int main() {',
  '    Dog d("Tommy");',
  '    cout << "| ";',
  '}',
];

OOP.lesson({
  id: 'super-function',
  summary: 'When a child class writes its own `__init__`, the parent\u2019s no longer runs by itself. Learn `super().__init__(...)`, what goes wrong if you forget it, how to extend a parent method with `super()`, the order of `__init__` calls in a chain, and the Java and C++ constructor-order rules that exams ask.',
  minutes: 14,
  askedAs: [
    { q: '"What is the function of a super keyword?"', src: 'Simplilearn OOPs Interview Questions B6; super is on 5 of 16 general lists, both Python lists and 3 of 4 Java lists' },
    { q: '"Super function in Java"', src: 'HCLTech GET interview, 2023 (GeeksforGeeks interview experience)' },
    { q: '"What is constructor chaining?"', src: 'Tpoint Tech Top 40 OOPs Interview Questions Q25; also on 3 Java lists' },
  ],
  goals: [
    { text: 'Why a child\u2019s `__init__` must call the parent\u2019s', step: 1 },
    { text: 'What `super()` is, and `super().__init__(...)` step by step', step: 3 },
    { text: 'Extending a parent method with `super().method()`', step: 5 },
    { text: 'The order of `__init__` calls in a chain, and the mistakes', step: 6 },
    { text: 'The Java and C++ constructor-order rules for exams', step: 9 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // step 1: the child's own __init__ hides the parent's
    s.cls('an1', 430, 150, { name: 'Animal', fields: ['+ name'], methods: ['+ __init__(name)'], w: 210 });
    s.cls('dg1', 430, 370, { name: 'Dog', fields: ['+ breed'], methods: ['+ __init__(name, breed)'], w: 210 });
    s.arrow('x1', 'dg1', 'an1', { kind: 'extends' });
    s.tag('call1', 140, 250, 'Dog("Tommy", "Pug")', 'code');
    s.packet('pk1', '__init__?');
    s.tag('k1a', 655, 402, 'found in Dog: search stops', 'good');
    s.tag('k1b', 655, 182, 'Animal\u2019s __init__ never runs', 'bad');
    s.obj('od1', 140, 400, { name: 'd', cls: 'Dog', fields: [['breed', '"Pug"']], w: 150 });
    s.tag('tMiss', 140, 470, 'name: never set', 'bad');
    s.tag('t1Fix', 400, 520, 'Fix: let Dog\u2019s __init__ call Animal\u2019s __init__', 'accent');
    // step 2: what super() is
    s.cls('an2', 230, 150, { name: 'Animal', fields: ['+ name'], methods: ['+ __init__(name)'], w: 200 });
    s.cls('dg2', 230, 370, { name: 'Dog', fields: ['+ breed'], methods: ['+ __init__(name, breed)'], w: 200 });
    s.arrow('x2', 'dg2', 'an2', { kind: 'extends' });
    s.tag('tSup', 335, 262, 'super() = the parent', 'accent');
    s.tag('f1', 590, 120, 'super().__init__(name)', 'code');
    s.tag('f2', 590, 170, 'runs Animal.__init__(self, name)', 'note');
    s.obj('od2', 590, 290, { name: 'd', cls: 'Dog', fields: [['name', '"Tommy"'], ['breed', '"Pug"']], w: 200 });
    s.tag('f3', 590, 385, 'same self: no extra Animal object', 'plain');
    s.tag('f4', 400, 500, 'One parent: super() is that parent · several parents: Lesson 17 (MRO)', 'plain');
    // step 3: the object built layer by layer
    s.code('code3', 215, 250, { lines: SUPER_INIT, title: 'super_init.py', size: 13 });
    s.obj('od3a', 600, 150, { name: 'self', cls: 'Dog', fields: [], w: 200 });
    s.obj('od3b', 600, 150, { name: 'self', cls: 'Dog', fields: [['name', '"Tommy"']], w: 200 });
    s.obj('od3c', 600, 150, { name: 'self', cls: 'Dog', fields: [['name', '"Tommy"'], ['breed', '"Pug"']], w: 200 });
    s.tag('k3', 600, 262, '', 'note');
    s.block('bA3', 600, 440, { w: 140, d: 80, h: 30, side: 'Animal part: name', sideSize: 12 });
    s.block('bD3', 600, 410, { w: 140, d: 80, h: 30, tone: 'accent', side: 'Dog part: breed', sideSize: 12 });
    s.tag('t3', 400, 522, 'One object: Animal\u2019s code set name, Dog\u2019s code set breed', 'good');
    // step 4: savings account
    s.cls('bk4', 220, 140, { name: 'BankAccount', fields: ['+ holder', '+ balance'], methods: ['+ __init__(holder, amount)'], w: 250 });
    s.cls('sv4', 220, 390, { name: 'SavingsAccount', fields: ['+ rate'], methods: ['+ __init__(holder, amount, rate)', '+ add_interest()'], w: 250 });
    s.arrow('x4', 'sv4', 'bk4', { kind: 'extends' });
    s.obj('acc4', 590, 140, { name: 'p', cls: 'SavingsAccount', fields: [['holder', '"Priya"'], ['balance', '5000'], ['rate', '0.04']], w: 220 });
    s.tag('p4a', 590, 240, 'holder, balance: set by BankAccount', '');
    s.tag('p4b', 590, 282, 'rate: set by SavingsAccount', 'accent');
    s.tag('p4o', 590, 340, 'add_interest() \u2192 balance 5200.0', 'code');
    s.tag('p4r', 590, 420, 'Rahul with -50: rejected by the parent\u2019s check', 'bad');
    // step 5: super().describe()
    s.cls('an5', 220, 150, { name: 'Animal', fields: ['+ name'], methods: ['+ describe()'], w: 190 });
    s.cls('dg5', 220, 380, { name: 'Dog', fields: ['+ breed'], methods: ['+ describe()'], w: 190 });
    s.arrow('x5', 'dg5', 'an5', { kind: 'extends' });
    s.tag('c5', 590, 90, 'Dog("Tommy", "Pug").describe()', 'code');
    s.area('aOut5', 590, 205, 260, 130, 'OUTPUT');
    s.tag('o51', 590, 205, 'Name: Tommy', 'code');
    s.tag('o52', 590, 245, 'Breed: Pug', 'code');
    s.tag('k5', 590, 320, '', 'note');
    s.packet('pk5', 'super()');
    s.tag('t5', 400, 500, 'Override + super(): extend the parent\u2019s method, do not rewrite it', 'accent');
    // step 6: the chain Animal -> Dog -> Puppy
    s.code('code6', 200, 300, { lines: CHAIN, title: 'chain.py', size: 12 });
    s.tag('tCall', 600, 78, 'calls go up: Puppy \u2192 Dog \u2192 Animal', 'note');
    s.tag('tDone', 600, 116, 'built from the base: Animal \u2192 Dog \u2192 Puppy', 'good');
    s.block('bA6', 600, 305, { w: 140, d: 80, h: 32, side: 'Animal: name', sideSize: 13 });
    s.block('bD6', 600, 273, { w: 140, d: 80, h: 32, side: 'Dog: breed', sideSize: 13 });
    s.block('bP6', 600, 241, { w: 140, d: 80, h: 32, tone: 'accent', side: 'Puppy: trained', sideSize: 13 });
    s.area('aOut6', 600, 452, 260, 150, 'OUTPUT');
    ['Animal part ready', 'Dog part ready', 'Puppy part ready', 'Tommy Pug False'].forEach((t, k) => s.tag(OUT6[k], 600, 420 + k * 28, t, 'code'));
    // step 7: mistakes
    s.obj('od7', 140, 150, { name: 'd', cls: 'Dog', fields: [['breed', '"Pug"']], w: 150 });
    s.tag('m7a', 480, 95, 'd = Dog("Tommy", "Pug") \u2714 no error yet', 'good');
    s.tag('m7b', 480, 195, 'd.describe() \u2718 AttributeError: no name', 'bad');
    s.arrow('m7ar', 'm7a', 'm7b', { kind: 'flow', label: 'later' });
    s.tag('m7c', 480, 252, 'The bug is in __init__; the error shows up later', 'note');
    s.tag('m7d', 400, 345, 'super().__init__(self, name) \u2718 self passed twice: TypeError', 'bad');
    s.tag('m7e', 400, 395, 'Animal.__init__(name) \u2718 self missing: TypeError', 'bad');
    s.tag('m7f', 400, 465, 'super().__init__(name) \u2714 the right call', 'good');
    // step 8: interview staircase
    s.tag('say8', 400, 110, '"super() sets up the parent\u2019s part; the child adds its own"', 'big');
    s.block('st1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Define', size: 20 });
    s.block('st2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'Why', size: 20 });
    s.block('st3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'Order', size: 20 });
    s.block('st4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'Java', size: 20 });
    s.tag('sayTip', 400, 515, 'What super() gives · why call the parent\u2019s __init__ · the order · Java\u2019s super', 'plain');
    // step 9: exam corner
    s.tag('q9', 400, 66, 'Exam pattern: B extends A, C extends B. What does new C() print?', 'title');
    s.tag('qa9', 400, 112, 'A B C: the parent always finishes first', 'big');
    s.area('cPy', 150, 300, 230, 190, 'PYTHON');
    s.area('cJv', 400, 300, 230, 190, 'JAVA');
    s.area('cCp', 650, 300, 230, 190, 'C++');
    s.tag('py1', 150, 255, 'super().__init__(...)', 'code');
    s.tag('py2', 150, 305, 'runs where you call it', '');
    s.tag('py3', 150, 355, 'convention: first line', 'good');
    s.tag('jv1', 400, 255, 'super(...);', 'code');
    s.tag('jv2', 400, 305, 'must be the first line', '');
    s.tag('jv3', 400, 355, 'missing? javac adds super()', 'good');
    s.tag('cp1', 650, 255, ': Animal(n)', 'code');
    s.tag('cp2', 650, 305, 'base built before body', '');
    s.tag('cp3', 650, 355, 'destroyed in reverse', 'good');
    s.tag('n9a', 400, 455, 'Java and C++: the parent constructor runs first, always', 'accent');
    s.tag('n9b', 400, 500, 'C++ destructors: child first, then parent (Lesson 13)', 'plain');
    // recap
    s.block('rA', 400, 330, { w: 160, d: 90, h: 34, side: 'Animal: name', sideSize: 14 });
    s.block('rD', 400, 296, { w: 160, d: 90, h: 34, side: 'Dog: breed', sideSize: 14 });
    s.block('rP', 400, 262, { w: 160, d: 90, h: 34, tone: 'accent', label: 'one object', size: 14, side: 'Puppy: trained', sideSize: 14 });
    s.tag('sum', 400, 450, 'Child __init__: super().__init__(...) first, then its own part', 'big');
    s.tag('next', 400, 500, 'Next: Lesson 17, types of inheritance, the diamond problem and MRO', 'accent');
  },
  steps: [
    { short: 'Why', kind: 'why',
      title: 'Why: the child\u2019s own `__init__` hides the parent\u2019s',
      body: [
        'In Lesson 15, `Dog` had no `__init__`, so a new dog used the one in `Animal`. Now every dog also needs a breed, so `Dog` writes its own `__init__`. Python finds it first and stops searching, so the `__init__` of `Animal` never runs.',
        'The dog gets a breed but **no name**. Copying `self.name = name` into `Dog` would repeat the parent\u2019s work. We need a way to run the parent\u2019s setup from inside the child.',
      ],
      say: 'In Lesson 15, Dog had no dunder init, so a new dog used the one in Animal. Now every dog also needs a breed, so Dog writes its own dunder init. Python finds it first and stops searching, so the dunder init of Animal never runs. The dog gets a breed but no name. Copying the line, self dot name equals name, into Dog would repeat the parent\u2019s work. We need a way to run the parent\u2019s setup from inside the child.',
      blocks: [
        { type: 'code', file: 'forgot.py', lines: FORGOT, output: ["{'breed': 'Pug'}"],
          caption: 'No error, yet the object holds only `breed`. `__dict__` (Lesson 2) shows what an object holds. Using `d.name` later raises `AttributeError` (step 7).' },
        { type: 'compare',
          left: { title: 'Copy the parent\u2019s lines into `Dog`', items: ['`self.name = name` is written twice', 'A later change in `Animal.__init__` (a check, a new attribute) never reaches `Dog`'] },
          right: { title: 'Call the parent\u2019s `__init__` from `Dog`', items: ['The parent\u2019s setup stays in one place', 'Every change to `Animal.__init__` reaches `Dog` at once', 'This is what `super()` does (next step)'] } },
        { type: 'callout', tone: 'python', title: 'From the Python data model docs', text: '"If a base class has an `__init__()` method, the derived class\u2019s `__init__()` method, if any, must explicitly call it to ensure proper initialization of the base class part of the instance; for example: `super().__init__([args...])`."' },
      ],
      async run(s, a) {
        reset(s, 'Dog has its own __init__: which one runs?');
        ON(s, ['an1', 'dg1', 'x1', 'call1']);
        await s.wait(700, a);
        s.at('pk1', [140, 290]); s.show('pk1');
        await s.move('pk1', [[140, 290], [430, 290], [430, 402]], 1100, a);
        s.hide('pk1');
        s.mark('dg1.m0', 'good');
        s.show('k1a');
        await s.wait(700, a);
        s.mark('an1.m0', 'dim');
        s.show('k1b');
        await s.wait(800, a);
        s.show('od1');
        await s.wait(500, a);
        s.show('tMiss');
        await s.wait(700, a);
        s.show('t1Fix');
      } },
    { short: 'super()', kind: 'concept',
      title: '`super()` means "my parent class"',
      body: [
        '`super()` is a built-in function. Inside a method, it gives you the parent class, already tied to the same object, `self`. So `super().__init__(name)` runs the `__init__` of `Animal` on the dog being built, and then the dog\u2019s own `__init__` sets the breed.',
        'With one parent, `super()` simply means that parent. With several parents it means the next class in the MRO, the topic of Lesson 17.',
      ],
      say: 'Super is a built-in function. Inside a method, it gives you the parent class, already tied to the same object, self. So super, dot, dunder init, with name, runs the dunder init of Animal on the dog being built, and then the dog\u2019s own dunder init sets the breed. With one parent, super simply means that parent. With several parents it means the next class in the MRO, the topic of Lesson 17.',
      blocks: [
        { type: 'formula', text: '`super().__init__(name)` \u2192 `Animal.__init__(self, name)`', note: 'With one parent, both run the same code. `super()` finds the parent for you and passes `self` for you.' },
        { type: 'compare',
          left: { title: 'New style: `super()`', items: ['Does not name the parent', '`self` is passed for you', 'Rename or change the parent: nothing to edit here', 'Correct with several parents too (Lesson 17)'] },
          right: { title: 'Old style: name the parent', items: ['Still works, as in the formula above', 'You must pass `self` yourself', 'Change the parent: edit every call', 'With several parents, a shared class can run twice (Lesson 17)'] } },
        { type: 'callout', tone: 'python', title: 'From the Python docs (super)', text: '"In a class hierarchy with single inheritance, super can be used to refer to parent classes without naming them explicitly, thus making the code more maintainable." The docs define `super()` as returning "a proxy object that delegates method calls to a parent or sibling class".' },
        { type: 'callout', tone: 'java', title: 'Java and C++', text: 'Java writes `super(name);` as the first line of the child\u2019s constructor. C++ names the base class in the initializer list: `Dog(string n) : Animal(n) {}`. Both come back in step 9.' },
      ],
      async run(s, a) {
        reset(s, 'super() gives the parent, with the same self');
        ON(s, ['an2', 'dg2', 'x2']);
        await s.wait(600, a);
        s.mark('dg2.m0', 'hl');
        s.show('f1');
        await s.wait(700, a);
        s.show('tSup');
        s.mark('an2.m0', 'good');
        await s.wait(600, a);
        s.show('f2');
        await s.wait(700, a);
        s.show('od2');
        s.mark('od2.name', 'hl');
        await s.wait(500, a);
        s.mark('od2.breed', 'new');
        s.show('f3');
        await s.wait(700, a);
        s.show('f4');
      } },
    { short: 'Step by step', kind: 'how',
      title: 'How `Dog("Tommy", "Pug")` is built, layer by layer',
      body: [
        'Follow the call. Python first makes an empty `Dog` object. `Dog.__init__` starts, and its first line, `super().__init__(name)`, jumps to the `__init__` of `Animal`, which sets the name on that same object. Then control comes back to `Dog`, which sets the breed.',
        'There is only **one** object. The parent\u2019s code fills the parent\u2019s part, and the child\u2019s code adds its own part on top.',
      ],
      say: 'Follow the call. Python first makes an empty Dog object. Dog\u2019s dunder init starts, and its first line, super dot dunder init with name, jumps to the dunder init of Animal, which sets the name on that same object. Then control comes back to Dog, which sets the breed. There is only one object. The parent\u2019s code fills the parent\u2019s part, and the child\u2019s code adds its own part on top.',
      blocks: [
        { type: 'code', file: 'super_init.py', lines: SUPER_INIT, output: ['Tommy Pug', "{'name': 'Tommy', 'breed': 'Pug'}"],
          caption: 'The object holds both attributes: `name` from the parent\u2019s `__init__`, `breed` from the child\u2019s.' },
        { type: 'steps', items: [
          '`Dog("Tommy", "Pug")`: Python makes an empty object (`__new__`, Lesson 5).',
          '`Dog.__init__` starts; `self` is that object.',
          '`super().__init__(name)` runs `Animal.__init__`: `self.name` is set.',
          'Back in `Dog.__init__`: `self.breed` is set.',
          'The finished object is stored in `d`.',
        ] },
        { type: 'callout', tone: 'tip', text: 'Pass the parent exactly the arguments its `__init__` needs (`name`), and keep the rest (`breed`) for the child.' },
      ],
      async run(s, a) {
        reset(s, 'One object, built layer by layer');
        s.show('code3');
        await s.wait(500, a);
        s.line('code3', 10);
        s.setText('k3', '1 · Python makes an empty Dog object');
        ON(s, ['od3a', 'k3']);
        await s.wait(900, a);
        s.line('code3', 6);
        s.setText('k3', '2 · Dog.__init__ starts');
        await s.wait(800, a);
        s.line('code3', 7);
        s.setText('k3', '3 · super().__init__(name) \u2192 Animal.__init__');
        await s.wait(900, a);
        s.line('code3', 3, 'good');
        s.hide('od3a'); s.show('od3b');
        s.mark('od3b.name', 'new');
        s.show('bA3');
        await s.wait(900, a);
        s.line('code3', 8, 'good');
        s.setText('k3', '4 · back in Dog: self.breed');
        s.hide('od3b'); s.show('od3c');
        s.mark('od3c.breed', 'new');
        s.show('bD3');
        await s.wait(900, a);
        s.line('code3', [11, 12]);
        s.setText('k3', '5 · d is ready');
        await s.wait(600, a);
        s.line('code3', null);
        s.show('t3');
      } },
    { short: 'Example', kind: 'example',
      title: 'Real example: a savings account reuses the account setup',
      body: [
        'A `SavingsAccount` is a `BankAccount` with an interest rate. Its `__init__` passes the holder and the amount up to `BankAccount.__init__`, which also checks that the amount is not negative. Then it adds the one new attribute, `rate`.',
        'The check lives only in the parent, yet it protects every child: Rahul\u2019s account with a negative amount is rejected by the parent\u2019s code.',
      ],
      say: 'A Savings Account is a Bank Account with an interest rate. Its dunder init passes the holder and the amount up to the dunder init of Bank Account, which also checks that the amount is not negative. Then it adds the one new attribute, rate. The check lives only in the parent, yet it protects every child: Rahul\u2019s account with a negative amount is rejected by the parent\u2019s code.',
      blocks: [
        { type: 'code', file: 'savings.py', lines: SAVINGS, output: ['Priya 5200.0', 'Rejected: negative'],
          caption: '`SavingsAccount` wrote one line of setup of its own (`self.rate`). Holder, balance and the check come from `BankAccount`.' },
        { type: 'callout', tone: 'real', title: 'The same pattern everywhere', text: '`Manager(Employee)` adds a team, `Car(Vehicle)` adds a boot size, `GraduateStudent(Student)` adds a thesis. Each child\u2019s `__init__` calls `super().__init__(...)` with the shared part, then sets only what is new.' },
      ],
      async run(s, a) {
        reset(s, 'SavingsAccount: the parent sets up the account');
        ON(s, ['bk4', 'sv4', 'x4']);
        await s.wait(700, a);
        s.show('acc4');
        await s.wait(500, a);
        ['bk4.f0', 'bk4.f1', 'acc4.holder', 'acc4.balance'].forEach(r => s.mark(r, 'hl'));
        s.show('p4a');
        await s.wait(800, a);
        ['sv4.f0', 'acc4.rate'].forEach(r => s.mark(r, 'new'));
        s.show('p4b');
        await s.wait(800, a);
        s.setField('acc4', 'balance', '5200.0');
        s.show('p4o');
        await s.wait(800, a);
        s.show('p4r');
      } },
    { short: 'Parent method', kind: 'how',
      title: 'Calling a parent method: `super().describe()`',
      body: [
        '`super()` works for any method, not only `__init__`. Here `Dog` overrides `describe()`, but instead of rewriting the parent\u2019s line, it calls `super().describe()` first and then prints the breed.',
        'This is the usual way to **extend** a parent method instead of replacing it. Java writes `super.describe()`, with no brackets after `super`. Lesson 19 covers overriding in full.',
      ],
      say: 'Super works for any method, not only dunder init. Here Dog overrides describe, but instead of rewriting the parent\u2019s line, it calls super dot describe first, and then prints the breed. This is the usual way to extend a parent method instead of replacing it. Java writes super dot describe, with no brackets after super. Lesson 19 covers overriding in full.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Python', file: 'describe.py', lines: DESCRIBE_PY, output: ['Name: Tommy', 'Breed: Pug'],
            caption: '`Dog.describe()` runs first (it overrides), and its first line hands over to `Animal.describe()`.' },
          { label: 'Java', lang: 'java', file: 'Main.java', lines: DESCRIBE_JAVA, output: ['Name: Tommy', 'Breed: Pug'],
            caption: 'Java\u2019s `super` has three uses: `super(...)` calls the parent\u2019s constructor, `super.describe()` a parent method, and `super.name` a parent field.' },
        ] },
        { type: 'callout', tone: 'tip', text: 'Without the `super().describe()` line, `Dog`\u2019s version would replace the parent\u2019s completely, and "Name: Tommy" would not print.' },
      ],
      async run(s, a) {
        reset(s, 'super() works for any method');
        ON(s, ['an5', 'dg5', 'x5', 'c5', 'aOut5']);
        await s.wait(600, a);
        s.mark('dg5.m0', 'hl');
        s.setText('k5', '1 · Dog.describe() runs: it overrides');
        s.show('k5');
        await s.wait(800, a);
        s.at('pk5', [220, 412]); s.show('pk5');
        await s.move('pk5', [[220, 412], [220, 182]], 900, a);
        s.hide('pk5');
        s.mark('an5.m0', 'good');
        s.setText('k5', '2 · super().describe(): the parent\u2019s part');
        s.show('o51');
        await s.wait(900, a);
        s.mark('an5.m0', null);
        s.setText('k5', '3 · back in Dog: the extra line');
        s.show('o52');
        await s.wait(700, a);
        s.show('t5');
      } },
    { short: 'Order', kind: 'how',
      title: 'The order of `__init__` calls in a chain',
      body: [
        'Now three levels: `Puppy` inherits from `Dog`, and `Dog` from `Animal`. Creating a puppy calls the `__init__` of `Puppy` first, but its first line calls up to `Dog`, and `Dog` calls up to `Animal`. The calls go up, and the parts are finished from the base: `Animal`, then `Dog`, then `Puppy`.',
        'In Python, the parent runs exactly where you write `super()`. Put a print above it, and that print comes first.',
      ],
      say: 'Now three levels: Puppy inherits from Dog, and Dog from Animal. Creating a puppy calls the dunder init of Puppy first, but its first line calls up to Dog, and Dog calls up to Animal. The calls go up, and the parts are finished from the base: Animal, then Dog, then Puppy. In Python, the parent runs exactly where you write super. Put a print above it, and that print comes first.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'super() first', file: 'chain.py', lines: CHAIN, output: ['Animal part ready', 'Dog part ready', 'Puppy part ready', 'Tommy Pug False'],
            caption: 'Each class prints after its `super().__init__(...)` returns, so the parent\u2019s message comes first.' },
          { label: 'print before super()', file: 'chain_late.py', lines: CHAIN_LATE, output: ['start Puppy', 'start Dog', 'start Animal'],
            caption: 'The calls still go Puppy, Dog, Animal; only the prints moved above `super()`. Java and C++ give you no such choice (step 9).' },
        ] },
        { type: 'callout', tone: 'tip', text: 'Make `super().__init__(...)` the **first line** of the child\u2019s `__init__`, so the parent\u2019s attributes exist before the child uses them. Java forces this; Python leaves it to you.' },
      ],
      async run(s, a) {
        reset(s, 'Puppy \u2192 Dog \u2192 Animal: who runs first?');
        ON(s, ['code6', 'aOut6']);
        await s.wait(500, a);
        s.line('code6', 18);
        s.show('tCall');
        await s.wait(800, a);
        s.line('code6', 14);
        await s.wait(600, a);
        s.line('code6', 8);
        await s.wait(600, a);
        s.line('code6', [3, 4], 'good');
        s.show('bA6'); s.show('o61');
        await s.wait(800, a);
        s.line('code6', [9, 10], 'good');
        s.show('bD6'); s.show('o62');
        await s.wait(800, a);
        s.line('code6', [15, 16], 'good');
        s.show('bP6'); s.show('o63');
        await s.wait(800, a);
        s.line('code6', 19);
        s.show('o64');
        await s.wait(600, a);
        s.line('code6', null);
        s.show('tDone');
      } },
    { short: 'Mistakes', kind: 'mistake',
      title: 'Mistakes: a forgotten or wrong `super()` call',
      body: [
        'The worst mistake is forgetting `super().__init__(...)`. Nothing fails when the dog is created. The error comes later, when some method uses `self.name`, far away from the real cause.',
        'Two more traps raise a `TypeError` at once: passing `self` to `super().__init__`, which already passes it, and the old style `Animal.__init__(name)`, which forgets `self`.',
      ],
      say: 'The worst mistake is forgetting to call super dot dunder init. Nothing fails when the dog is created. The error comes later, when some method uses self dot name, far away from the real cause. Two more traps raise a type error at once: passing self to super dot dunder init, which already passes it, and the old style, Animal dot dunder init with only the name, which forgets self.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Forgot it', file: 'later.py', lines: LATER, output: ['created Pug', "Error: 'Dog' object has no attribute 'name'"],
            caption: 'The object was created without complaint; the `AttributeError` appears only in `describe()`.' },
          { label: 'self twice', file: 'twice.py', lines: TWICE, output: ['Error: Animal.__init__() takes 2 positional arguments but 3 were given'],
            caption: '`super()` already passes `self`, so `Animal.__init__` receives self, self and name.' },
          { label: 'self missing', file: 'missing.py', lines: MISSING, output: ["Error: Animal.__init__() missing 1 required positional argument: 'name'"],
            caption: 'Called on the class, `__init__` is a plain function: `"Tommy"` lands in `self`, and `name` is missing.' },
        ] },
        { type: 'table', head: ['Mistake', 'What you see'], rows: [
          ['No `super().__init__(...)`', '`AttributeError` later, when `self.name` is used'],
          ['`super().__init__(self, name)`', '`TypeError`: 3 arguments given, 2 expected'],
          ['`Animal.__init__(name)`', '`TypeError`: `name` is missing'],
        ] },
      ],
      async run(s, a) {
        reset(s, 'Three ways to get super() wrong');
        s.show('od7');
        await s.wait(500, a);
        s.show('m7a');
        await s.wait(800, a);
        s.show('m7ar');
        await s.wait(500, a);
        s.show('m7b');
        await s.wait(800, a);
        s.show('m7c');
        await s.wait(900, a);
        s.show('m7d');
        await s.wait(700, a);
        s.show('m7e');
        await s.wait(700, a);
        s.show('m7f');
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "What is super()?"',
      body: [
        'Answer in three parts: what `super()` gives you, why the child calls the parent\u2019s `__init__`, and the order of the calls. Add one line on Java, because interviewers often ask about Java\u2019s `super` keyword.',
        'Then expect follow-ups: forgetting the call, `super()` versus naming the parent, constructor chaining, and what changes with multiple inheritance.',
      ],
      say: 'Answer in three parts: what super gives you, why the child calls the parent\u2019s dunder init, and the order of the calls. Add one line on Java, because interviewers often ask about Java\u2019s super keyword. Then expect follow-ups: forgetting the call, super versus naming the parent, constructor chaining, and what changes with multiple inheritance.',
      blocks: [
        { type: 'say', title: 'Definition', text: 'super() is a built-in function that returns a proxy object for the parent class, bound to the current object. A child class uses it to call the parent\u2019s methods, most often super().__init__(...), without naming the parent.' },
        { type: 'say', title: '30-second answer', text: 'When a child class has its own __init__, the parent\u2019s __init__ no longer runs by itself. So the child calls super().__init__(...) to set up the parent\u2019s part, then adds its own attributes. For example, SavingsAccount passes the holder and amount to BankAccount and then sets the rate. In a chain the calls go up, and the top parent\u2019s part is finished first. Java has the same idea in super(...), which must be the first statement. With multiple inheritance, super() follows the MRO.' },
        { type: 'qa', items: [
          { q: 'What happens if you forget `super().__init__()`?', a: 'The parent\u2019s `__init__` never runs, so its attributes are never set. There is no error at creation; you get an `AttributeError` later, when the code uses one of them.' },
          { q: 'Why `super()` and not `Animal.__init__(self, ...)`?', a: 'It does not hard-code the parent\u2019s name, passes `self` for you, and works correctly with multiple inheritance, where naming parents can run a shared class twice.' },
          { q: 'Must `super().__init__()` be the first line?', a: 'Python: no, it runs where you call it, but first is the usual choice. Java: `super(...)` must be the first statement (until Java 25 relaxed it).' },
          { q: 'What is constructor chaining?', a: 'One constructor calling another. In a hierarchy, each child constructor calls its parent\u2019s, all the way up (in Java, to `Object`). Java\u2019s `this(...)` also chains constructors inside one class.' },
          { q: 'What are the uses of `super` in Java?', a: '`super(...)` calls the parent\u2019s constructor, `super.method()` calls the parent\u2019s version of an overridden method, and `super.field` reads a hidden parent field.' },
          { q: '`this` vs `super` in Java?', a: '`this` refers to the current object and its own members; `super` refers to the parent-class part of the same object. `this(...)` calls another constructor of the same class; `super(...)` calls the parent\u2019s.' },
          { q: 'What does `super()` call with multiple inheritance?', a: 'The next class in the method resolution order (MRO), which may be a sibling, not the parent. Lesson 17.' },
        ] },
      ],
      async run(s, a) {
        reset(s, null);
        s.show('say8');
        for (const b of ['st1', 'st2', 'st3', 'st4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: constructor order in Java and C++',
      body: [
        'Exams ask the order of constructor calls in Java and C++. The rule in both: the parent\u2019s constructor finishes before the child\u2019s body runs. In Java, `super(...)` must be the first statement, and if you leave it out, the compiler adds `super()` for you. So creating a `C` prints A, B, C.',
        'In C++, the base class is built from the initializer list before the body, and destructors run in reverse (Lesson 13).',
      ],
      say: 'Exams ask the order of constructor calls in Java and C++. The rule in both: the parent\u2019s constructor finishes before the child\u2019s body runs. In Java, super must be the first statement, and if you leave it out, the compiler adds a call to super for you. So creating a C prints A, B, C. In C++, the base class is built from the initializer list before the body, and destructors run in reverse, as in Lesson 13.',
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where it is tested (research, Dec 2026)', text: '**UGC NET CS** Dec 2023 Q48: a constructor is not inherited, "though a derived class can call the base class constructor". Exam and placement-test patterns in research R3: **P16** Java constructor chaining (`new C()` prints `A B C`) and **P1** C++ constructor and destructor order (`A B C | ~C ~B ~A`, Lesson 13). Both are in the question bank, with variations.' },
        { type: 'tabs', items: [
          { label: 'Java order', lang: 'java', file: 'Main.java', lines: JAVA_CHAIN, output: ['A B C'],
            caption: 'No constructor writes `super()`, so javac adds it as the first line of each. `C()` calls `B()`, which calls `A()`: A prints first. Oracle calls this "constructor chaining".' },
          { label: 'Java rule', lang: 'java', file: 'Main.java', lines: JAVA_LATE, expect: 'compile-error', errorHas: 'first statement',
            caption: 'javac 21: "call to super must be first statement in constructor". Oracle: "Invocation of a superclass constructor must be the first line in the subclass constructor."' },
          { label: 'C++ order', lang: 'cpp', file: 'order.cpp', lines: CPP_ORDER, output: ['Animal Dog | ~Dog ~Animal'],
            caption: '`: Animal(n)` builds the base part before the body of `Dog` runs (cppreference: direct bases first, then members, "finally, the body"). Destruction runs the other way.' },
        ] },
        { type: 'callout', tone: 'java', title: 'Newer Java', text: 'Java 25 relaxed the first-line rule (Oracle\u2019s Java SE 25 guide, "Flexible Constructor Bodies"): statements that do not use the object may come before `super(...)`. Exams, and the Java 21 used here, follow the classic rule.' },
      ],
      async run(s, a) {
        reset(s, null);
        s.show('q9');
        await s.wait(900, a);
        ON(s, ['cJv', 'jv1', 'jv2', 'jv3']);
        await s.wait(800, a);
        s.show('qa9');
        await s.wait(800, a);
        ON(s, ['cCp', 'cp1', 'cp2', 'cp3']);
        await s.wait(700, a);
        ON(s, ['cPy', 'py1', 'py2', 'py3']);
        await s.wait(700, a);
        s.show('n9a');
        await s.wait(500, a);
        s.show('n9b');
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'A child with its own `__init__` must call `super().__init__(...)`, or the parent\u2019s attributes are never set. `super()` gives the parent with the same `self`, and also extends parent methods, like `super().describe()`.',
        'In a chain the calls go up and the parts finish from the base. Java and C++ always run the parent first. Next, Lesson 17: several parents and the MRO.',
      ],
      say: 'A child with its own dunder init must call super dot dunder init, or the parent\u2019s attributes are never set. Super gives the parent with the same self, and also extends parent methods, like super dot describe. In a chain the calls go up and the parts finish from the base. Java and C++ always run the parent first. Next, Lesson 17: several parents and the MRO.',
      blocks: [
        { type: 'checklist', items: [
          'A child\u2019s own `__init__` hides the parent\u2019s: call **`super().__init__(...)`** with the parent\u2019s arguments, then set the child\u2019s own attributes.',
          'Forget it and nothing fails at creation; an **`AttributeError`** comes later. `super().__init__(self, ...)` and `Animal.__init__(name)` raise `TypeError`.',
          '`super()` = the parent, bound to the same `self` (one object, no extra parent object). Prefer it to `Animal.__init__(self, ...)`. Several parents: next in the **MRO** (Lesson 17).',
          '`super().describe()` **extends** an overridden method instead of rewriting it (Lesson 19).',
          'Order: calls go up (`Puppy` \u2192 `Dog` \u2192 `Animal`), parts finish from the base. **Java**: `super(...)` first, added by javac if missing. **C++**: base before derived, destructors in reverse.',
        ] },
      ],
      run(s) {
        reset(s, 'Recap');
        ON(s, ['rA', 'rD', 'rP', 'sum', 'next']);
      } },
  ],
});
})();

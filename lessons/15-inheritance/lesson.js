/* Lesson 15: Inheritance: IS-A, Parent and Child Classes.
 * Sources: notes/research/R2 ("What is inheritance?" on 14 of 16 general lists and on all 3 C++ and both Python lists;
 * limitations on 11; superclass on 8; subclass on 7; base class vs superclass on 5; IS-A vs HAS-A DataCamp Q34; constructor
 * inherited? Tpoint Tech Q20; isinstance() vs type() PYnative Q18), R1 (inheritance asked at 7 of 10 companies; Infosys DSE
 * 2021 "explain it with real life examples", "Write down a code using inheritance and overriding"), R3 (IBPS SO 2022 Q17,
 * 2023 Q27, 2025 Q24, wording read from the Adda247 PDFs on 2026-12-30; UGC NET Dec 2023 Q48; ISRO CSE 2026 Q21, wording
 * opened on GATE Overflow on 2026-12-30), R4 (M12: inheritance used for code reuse everywhere).
 * Official texts opened on 2026-12-30: Python tutorial 9.5 and 9.6; Python built-in functions (isinstance, issubclass,
 * object, type); Oracle Java tutorial "Inheritance" (subclasses.html). Every program here was run (Python 3.14, g++ 14.2,
 * Java 21) by tools/check-code.mjs.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));

const OUT3 = ['o31', 'o32', 'o33', 'o34'];
const STAIR = ['say8', 'st1', 'st2', 'st3', 'st4', 'sayTip'];
const OPTS = ['oa', 'ob', 'oc', 'od', 'oe'];
// every stage item that some step shows; each step hides them all first, so replaying is always clean
const ALL = ['title',
  'dog1', 'cat1', 'tSame', 't1a', 't1b', 't1c',
  'an', 'dg', 'ct', 'e1', 'e2', 'tPar', 'tChi', 'tInh', 'tIsA',
  'code3', 'od3', 'oc3', 'aOut', ...OUT3, 't3',
  'an4', 'dg4', 'od4', 'i4', 'x4', 'call4', 'k1', 'k2', 'k5', 'k6', 'k3', 'k4', 'pk4',
  'an5', 'dg5', 'x5', 'od5', 'g1', 'g2', 'g3', 'g4',
  'sA', 'sD', 'tA6', 'fP', 'fC', 'fA', 'tF6', 'cE', 'cC', 'cH', 'tC6', 'tIs', 'tIs2',
  'lP', 'lC1', 'lC2', 'lC3', 'la1', 'la2', 'la3', 'lT', 'lB', 'lM',
  ...STAIR,
  'q9', 'q9t', ...OPTS, 'qa9', 'qb9', 'qc9', 'qd9', 'qe9',
  'sum', 'next'];
// rows and parts that steps mark
const PARTS = ['dog1.f0', 'dog1.m0', 'cat1.f0', 'cat1.m0', 'an4.m0', 'an4.m1', 'an4.m2', 'dg4.m0',
  'an5.f0', 'an5.f1', 'an5.f2', 'an5.m0', 'an5.m1', 'od5._Animal__chip'];
function reset(s, title) {
  ALL.forEach(i => { s.hide(i); s.mark(i, null); });
  PARTS.forEach(p => s.mark(p, null));
  s.line('code3', null);
  if (title) { s.setText('title', title); s.show('title'); }
}

const DUP = [
  'class Dog:',
  '    def __init__(self, name):  # same',
  '        self.name = name',
  '',
  '    def eat(self):             # same',
  '        print(self.name, "eats")',
  '',
  '    def bark(self):',
  '        print(self.name, "says Woof")',
  '',
  'class Cat:',
  '    def __init__(self, name):  # same',
  '        self.name = name',
  '',
  '    def eat(self):             # same',
  '        print(self.name, "eats")',
  '',
  '    def meow(self):',
  '        print(self.name, "says Meow")',
  '',
  'Dog("Tommy").eat()',
  'Cat("Kitty").eat()',
];
const PY_SYNTAX = [
  'class Animal:                # parent',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  '    def eat(self):',
  '        print(self.name, "eats")',
  '',
  'class Dog(Animal):           # child',
  '    def bark(self):',
  '        print(self.name, "says Woof")',
  '',
  'class Cat(Animal):           # child',
  '    def meow(self):',
  '        print(self.name, "says Meow")',
  '',
  'd = Dog("Tommy")  # Animal\'s __init__',
  'd.eat()           # from Animal',
  'd.bark()          # Dog\'s own',
  'c = Cat("Kitty")',
  'c.eat()',
  'c.meow()',
];
const JAVA_SYNTAX = [
  'class Animal {',
  '    String name;',
  '    Animal(String n) { name = n; }',
  '    void eat() {',
  '        String s = name + " eats";',
  '        System.out.println(s);',
  '    }',
  '}',
  '',
  'class Dog extends Animal {',
  '    Dog(String n) { super(n); }',
  '    void bark() {',
  '        String s = name + " says Woof";',
  '        System.out.println(s);',
  '    }',
  '}',
  '',
  'public class Main {',
  '    public static void main(',
  '            String[] args) {',
  '        Dog d = new Dog("Tommy");',
  '        d.eat();',
  '        d.bark();',
  '    }',
  '}',
];
const CPP_SYNTAX = [
  '#include <iostream>',
  '#include <string>',
  'using namespace std;',
  '',
  'class Animal {',
  'public:',
  '    string name;',
  '    Animal(string n) : name(n) {}',
  '    void eat() {',
  '        cout << name << " eats\\n";',
  '    }',
  '};',
  '',
  'class Dog : public Animal {',
  'public:',
  '    Dog(string n) : Animal(n) {}',
  '    void bark() {',
  '        cout << name << " says Woof\\n";',
  '    }',
  '};',
  '',
  'int main() {',
  '    Dog d("Tommy");',
  '    d.eat();',
  '    d.bark();',
  '}',
];
const LOOKUP = [
  'class Animal:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  '    def eat(self):',
  '        print(self.name, "eats")',
  '',
  '    def speak(self):',
  '        print(self.name, "makes noise")',
  '',
  'class Dog(Animal):',
  '    def speak(self):         # overrides',
  '        print(self.name, "says Woof")',
  '',
  'd = Dog("Tommy")',
  'd.eat()      # not in Dog: Animal\'s',
  'd.speak()    # found in Dog: stops',
  'Animal("Moti").speak()',
];
const INHERITED = [
  'class Animal:',
  '    legs = 4',
  '    def __init__(self, name):',
  '        self.name = name',
  '        self.__chip = "A-101"',
  '',
  'class Dog(Animal):',
  '    def show(self):',
  '        print(self.name, self.legs)',
  '        try:',
  '            print(self.__chip)',
  '        except AttributeError as e:',
  '            print("Error:", e)',
  '',
  'd = Dog("Tommy")',
  'd.show()',
  'print(d._Animal__chip)',
];
const ISA = [
  'class Animal:',
  '    pass',
  '',
  'class Dog(Animal):',
  '    pass',
  '',
  'd = Dog()',
  'a = Animal()',
  'print(isinstance(d, Dog))       # True',
  'print(isinstance(d, Animal))    # True',
  'print(isinstance(a, Dog))       # False',
  'print(issubclass(Dog, Animal))  # True',
  'print(issubclass(Animal, Dog))  # False',
  'print(issubclass(bool, int))    # True',
  'print(type(d) == Animal)        # False',
];
const BEFORE = [
  'class BankAccount:',
  '    def __init__(self, holder, amount):',
  '        self.holder = holder',
  '        self.balance = amount',
  '',
  'class SavingsAccount(BankAccount):',
  '    def add_interest(self):',
  '        self.balance *= 1.04',
  '',
  'acc = SavingsAccount("Priya", 5000)',
  'acc.add_interest()',
  'print(acc.balance)',
];
const AFTER = [
  'class BankAccount:',
  '    def __init__(self, holder, amount):',
  '        self.holder = holder',
  '        # renamed from balance:',
  '        self._balance = amount',
  '',
  'class SavingsAccount(BankAccount):',
  '    def add_interest(self):  # unchanged',
  '        self.balance *= 1.04',
  '',
  'acc = SavingsAccount("Priya", 5000)',
  'try:',
  '    acc.add_interest()',
  'except AttributeError as e:',
  '    print("Broken:", e)',
];
const PRIV_CPP = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'class Base {',
  '    int secret = 7;      // private',
  'protected:',
  '    int shared = 5;',
  '};',
  '',
  'class Derived : public Base {',
  'public:',
  '    void show() {',
  '        cout << shared;  // fine',
  '        cout << secret;  // error',
  '    }',
  '};',
  '',
  'int main() {',
  '    Derived d;',
  '    d.show();',
  '}',
];

OOP.lesson({
  id: 'inheritance',
  summary: 'Inheritance lets a child class reuse a parent class. Learn the names (superclass, base class, subclass, derived class), the Python, Java and C++ syntax, how Python finds an inherited method, what is and is not inherited, the IS-A test with `isinstance()` and `issubclass()`, and the limitations interviewers ask about.',
  minutes: 14,
  askedAs: [
    { q: '"What is Inheritance? What is its purpose?"', src: 'GeeksforGeeks OOP Interview Questions Q8; on 14 of 16 general interview lists' },
    { q: '"What are inheritance and its types? explain it with real life examples?"', src: 'Infosys Digital Specialist Engineer interview, 2021 (GeeksforGeeks interview experience)' },
    { q: '"Are there any limitations on Inheritance?"', src: 'GeeksforGeeks OOP Interview Questions Q12; on 11 of 16 lists' },
    { q: '"What is the difference between a base class and a superclass?"', src: 'Tpoint Tech Top 40 OOPs Interview Questions Q34; on 5 of 16 lists' },
  ],
  goals: [
    { text: 'What inheritance is, and its names: parent, superclass, base class', step: 2 },
    { text: 'Writing it in Python, Java and C++', step: 3 },
    { text: 'How Python finds an inherited method, and what is inherited', step: 4 },
    { text: 'The IS-A test, `isinstance()` and `issubclass()`', step: 6 },
    { text: 'The limitations of inheritance, and the interview and exam answers', step: 7 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // step 1: the same code in two classes
    s.cls('dog1', 230, 235, { name: 'Dog', fields: ['+ name'], methods: ['+ eat()', '+ bark()'], w: 170 });
    s.cls('cat1', 570, 235, { name: 'Cat', fields: ['+ name'], methods: ['+ eat()', '+ meow()'], w: 170 });
    s.tag('tSame', 400, 242, 'same code, twice', 'bad');
    s.tag('t1a', 400, 360, 'Fix a bug in eat()? Fix it in two places', 'note');
    s.tag('t1b', 400, 410, 'Every new animal means one more copy', 'note');
    s.tag('t1c', 400, 480, 'Inheritance: write the shared part once', 'good');
    // step 2 (and recap): parent and children
    s.cls('an', 400, 140, { name: 'Animal', fields: ['+ name'], methods: ['+ eat()'], w: 180 });
    s.cls('dg', 230, 350, { name: 'Dog', methods: ['+ bark()'], w: 170 });
    s.cls('ct', 570, 350, { name: 'Cat', methods: ['+ meow()'], w: 170 });
    s.arrow('e1', 'dg', 'an', { kind: 'extends' });
    s.arrow('e2', 'ct', 'an', { kind: 'extends' });
    s.tag('tPar', 640, 140, 'parent · superclass · base class', 'accent');
    s.tag('tChi', 400, 440, 'child · subclass · derived class', 'accent');
    s.tag('tInh', 400, 262, 'arrow = inherits from', 'plain');
    s.tag('tIsA', 400, 495, 'Dog IS-A Animal · Cat IS-A Animal', 'good');
    // step 3: the code, two objects and the output
    s.code('code3', 205, 296, { lines: PY_SYNTAX, title: 'animals.py', size: 12 });
    s.obj('od3', 610, 112, { name: 'd', cls: 'Dog', fields: [['name', '"Tommy"']], w: 180 });
    s.obj('oc3', 610, 205, { name: 'c', cls: 'Cat', fields: [['name', '"Kitty"']], w: 180 });
    s.area('aOut', 610, 365, 230, 180, 'OUTPUT');
    ['Tommy eats', 'Tommy says Woof', 'Kitty eats', 'Kitty says Meow'].forEach((t, k) => s.tag(OUT3[k], 610, 322 + k * 34, t, 'code'));
    s.tag('t3', 610, 495, 'Each child wrote 1 method and can use 3', 'good');
    // step 4: the lookup
    s.cls('an4', 430, 150, { name: 'Animal', fields: ['+ name'], methods: ['+ __init__(name)', '+ eat()', '+ speak()'], w: 200 });
    s.cls('dg4', 430, 380, { name: 'Dog', methods: ['+ speak()'], w: 200 });
    s.obj('od4', 140, 380, { name: 'd', cls: 'Dog', fields: [['name', '"Tommy"']], w: 150 });
    s.arrow('i4', 'od4', 'dg4', { kind: 'uses' });
    s.arrow('x4', 'dg4', 'an4', { kind: 'extends' });
    s.tag('call4', 140, 300, 'd.eat()', 'code');
    s.tag('k1', 655, 380, '1 · look in Dog: no eat()', 'note');
    s.tag('k2', 655, 182, '2 · look in Animal: found', 'good');
    s.tag('k5', 655, 380, '1 · look in Dog: found, stop', 'good');
    s.tag('k6', 655, 215, 'never reached', 'plain');
    s.tag('k3', 430, 470, 'speak() is in Dog, so the search stops there', 'accent');
    s.tag('k4', 430, 515, 'The child\u2019s version wins: overriding (Lesson 19)', 'plain');
    s.packet('pk4', 'eat?');
    // step 5: what is inherited
    s.cls('an5', 195, 215, { name: 'Animal', fields: [{ t: '+ legs = 4', st: true }, '+ name', '- __chip'], methods: ['+ __init__(name)', '+ eat()'], w: 190 });
    s.cls('dg5', 195, 440, { name: 'Dog', methods: ['+ show()'], w: 190 });
    s.arrow('x5', 'dg5', 'an5', { kind: 'extends' });
    s.obj('od5', 565, 160, { name: 'd', cls: 'Dog', fields: [['name', '"Tommy"'], ['_Animal__chip', '"A-101"']], w: 240 });
    s.tag('g1', 565, 255, 'Dog gets: legs · name · __init__ · eat()', 'good');
    s.tag('g2', 565, 320, 'Inside Dog, self.__chip means self._Dog__chip', 'bad');
    s.tag('g3', 565, 375, 'Python stored it as _Animal__chip (Lesson 8)', 'note');
    s.tag('g4', 565, 450, 'Java and C++: constructors are not inherited', 'plain');
    // step 6: the IS-A test (a kind-of stack, a family, a car with an engine)
    s.block('sA', 150, 310, { w: 120, d: 80, h: 30, side: 'Animal', sideSize: 13 });
    s.block('sD', 150, 280, { w: 80, d: 56, h: 26, tone: 'accent', label: 'Dog', size: 15 });
    s.tag('tA6', 150, 395, 'A Dog IS-A Animal \u2714', 'good');
    s.node('fP', 345, 255, '\u{1F9D4}', 'parent', { w: 70, h: 58, iconSize: 34 });
    s.node('fC', 455, 255, '\u{1F467}', 'child', { w: 70, h: 58, iconSize: 24 });
    s.arrow('fA', 'fP', 'fC', { kind: 'flow' });
    s.tag('tF6', 400, 345, 'A child is not a kind of its parent \u2718', 'bad');
    s.block('cE', 650, 140, { w: 60, d: 44, h: 22, tone: 'dark', label: 'Engine', size: 11 });
    s.block('cC', 650, 300, { w: 90, d: 70, h: 30, label: 'Car', size: 15 });
    s.arrow('cH', 'cC', 'cE', { kind: 'owns', label: 'has an' });
    s.tag('tC6', 650, 395, 'Car IS-A Engine? \u2718 It HAS-A engine', 'bad');
    s.tag('tIs', 400, 455, 'isinstance(d, Animal) \u2192 True · issubclass(Dog, Animal) \u2192 True', 'code');
    s.tag('tIs2', 400, 500, 'isinstance(Animal(), Dog) \u2192 False: an animal is not always a dog', 'plain');
    // step 7: one change in the parent reaches every child
    s.block('lP', 400, 200, { w: 150, d: 80, h: 30, label: 'BankAccount', dir: 'fall', size: 14 });
    s.block('lC1', 170, 400, { w: 120, d: 70, h: 26, label: 'Savings', dir: 'fall', size: 14 });
    s.block('lC2', 400, 400, { w: 120, d: 70, h: 26, label: 'Current', dir: 'fall', size: 14 });
    s.block('lC3', 630, 400, { w: 120, d: 70, h: 26, label: 'Salary', dir: 'fall', size: 14 });
    s.arrow('la1', 'lC1', 'lP', { kind: 'extends' });
    s.arrow('la2', 'lC2', 'lP', { kind: 'extends' });
    s.arrow('la3', 'lC3', 'lP', { kind: 'extends' });
    s.tag('lT', 400, 72, 'The parent renames balance \u2192 _balance', 'note');
    s.tag('lB', 400, 478, 'Every child that used balance breaks: tight coupling', 'bad');
    s.tag('lM', 400, 515, 'Also: long chains are hard to follow · misuse without IS-A', 'plain');
    // step 8: interview staircase
    s.tag('say8', 400, 110, '"A child class reuses its parent and adds its own"', 'big');
    s.block('st1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Define', size: 20 });
    s.block('st2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'Example', size: 20 });
    s.block('st3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'Purpose', size: 20 });
    s.block('st4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'Limits', size: 20 });
    s.tag('sayTip', 400, 515, 'Define it · a real-life example · reuse and IS-A · one honest limitation', 'plain');
    // step 9: exam corner
    s.tag('q9', 400, 66, 'IBPS SO IT Officer, 2023 cycle, Q27 (memory-based):', 'title');
    s.tag('q9t', 400, 110, 'Which is the most fundamental benefit provided by inheritance in OOP?');
    s.tag('oa', 190, 170, '(a) Faster execution');
    s.tag('ob', 400, 170, '(b) Code readability');
    s.tag('oc', 610, 170, '(c) Code reusability');
    s.tag('od', 290, 220, '(d) Simpler debugging');
    s.tag('oe', 510, 220, '(e) Memory management');
    s.tag('qa9', 400, 285, 'Answer: (c) Increased code reusability', 'big');
    s.tag('qb9', 400, 360, 'IBPS SO 2022 Q17: one type defined based on another \u2192 Inheritance', 'good');
    s.tag('qc9', 400, 405, 'IBPS SO 2025 Q24: a subclass inherits all members except \u2192 private ones', 'good');
    s.tag('qd9', 400, 450, 'UGC NET Dec 2023 Q48: constructors are not inherited', 'good');
    s.tag('qe9', 400, 495, 'ISRO 2026 Q21: virtual public Base solves the diamond problem (Lesson 17)', 'plain');
    // recap
    s.tag('sum', 400, 450, 'A child IS-A parent: reuse what it has, add what is new', 'big');
    s.tag('next', 400, 500, 'Next: Lesson 16, super() and the order of __init__ calls', 'accent');
  },
  steps: [
    { short: 'Why', kind: 'why',
      title: 'Why inheritance: stop writing the same code twice',
      body: [
        'Picture a pet-care app with a `Dog` class and a `Cat` class. Both keep a name, and both have an `eat()` method with exactly the same code. Only `bark()` and `meow()` are different.',
        'Copying code like this is risky. When you fix a bug in one `eat()`, you must remember the other one too, and every new animal means one more copy. **Inheritance** lets you write the shared part once.',
      ],
      blocks: [
        { type: 'code', file: 'duplicate.py', lines: DUP, output: ['Tommy eats', 'Kitty eats'],
          caption: 'The lines marked `# same` are copies: one idea, written twice.' },
        { type: 'callout', tone: 'insight', text: 'The idea of inheritance: put what several classes share into **one parent class**, and let each child class add only what is different.' },
      ],
      async run(s, a) {
        reset(s, 'Two classes, the same code');
        ON(s, ['dog1', 'cat1']);
        await s.wait(700, a);
        ['dog1.f0', 'dog1.m0', 'cat1.f0', 'cat1.m0'].forEach(r => s.mark(r, 'bad'));
        s.show('tSame');
        await s.wait(800, a);
        s.show('t1a');
        await s.wait(600, a);
        s.show('t1b');
        await s.wait(600, a);
        s.show('t1c');
      } },
    { short: 'Parent & child', kind: 'concept',
      title: 'Inheritance: a child class gets its parent\u2019s members',
      body: [
        '**Inheritance** lets a new class reuse an existing class. The existing class is the **parent**, and the new one is the **child**. The child automatically gets the parent\u2019s attributes and methods, and adds its own. Here `Animal` keeps the name and `eat()`, while `Dog` adds only `bark()`.',
        'A real-life example: a savings account is a bank account. It has everything an account has, plus interest.',
      ],
      blocks: [
        { type: 'table', head: ['', 'The class you reuse', 'The new class'], rows: [
          ['Everyday word', 'parent class', 'child class'],
          ['Java word', 'superclass', 'subclass'],
          ['C++ and Python docs', 'base class', 'derived class'],
          ['In this lesson', '`Animal`', '`Dog`, `Cat`'],
        ], caption: 'In UML the arrow with a hollow triangle points from the child to the parent and reads "inherits from".' },
        { type: 'callout', tone: 'interview', title: 'Base class vs superclass?', text: 'A trick question: they are the **same thing**, named by different languages. Oracle\u2019s Java tutorial says a subclass is "also a derived class, extended class, or child class", and a superclass is "also a base class or a parent class".' },
        { type: 'callout', tone: 'real', title: 'Real-life examples', text: 'A **savings account** is a bank account (holder, balance, deposit, withdraw) plus interest. A **car** is a vehicle (brand, start, stop) plus a boot. A **manager** is an employee (name, salary) plus a team to lead.' },
      ],
      async run(s, a) {
        reset(s, 'Parent and child classes');
        s.show('an');
        await s.wait(600, a);
        ON(s, ['dg', 'e1', 'ct', 'e2', 'tInh']);
        await s.wait(700, a);
        s.show('tPar');
        await s.wait(500, a);
        s.show('tChi');
        await s.wait(500, a);
        s.show('tIsA');
      } },
    { short: 'Syntax', kind: 'code',
      title: 'In code: `class Dog(Animal):`',
      body: [
        'In Python, you write the parent\u2019s name in brackets after the class name: `class Dog(Animal):`. `Dog` defines only `bark()`, yet `d.eat()` works, and `Dog("Tommy")` works too, because `Dog` uses the `__init__` of `Animal`.',
        'Java writes `class Dog extends Animal`, and C++ writes `class Dog : public Animal`. Those two languages do not inherit constructors, so `Dog` writes a short one that passes the name up to the parent.',
      ],
      say: 'In Python, you write the parent\u2019s name in brackets after the class name: class Dog, with Animal in brackets. Dog defines only bark, yet d dot eat works, and creating a Dog works too, because Dog uses the dunder init of Animal. Java writes class Dog extends Animal, and C plus plus writes class Dog, colon, public Animal. These two languages do not inherit constructors, so Dog writes a short one that passes the name to the parent.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Python', file: 'animals.py', lines: PY_SYNTAX, output: ['Tommy eats', 'Tommy says Woof', 'Kitty eats', 'Kitty says Meow'],
            caption: '`Dog` and `Cat` contain no `__init__` and no `eat()`: both come from `Animal`. Each child adds one method of its own.' },
          { label: 'Java', lang: 'java', file: 'Main.java', lines: JAVA_SYNTAX, output: ['Tommy eats', 'Tommy says Woof'],
            caption: '`extends` names the parent. `super(n)` calls the parent\u2019s constructor (Lesson 16). Without the `Dog(String n)` line, javac stops: "constructor Animal in class Animal cannot be applied to given types".' },
          { label: 'C++', lang: 'cpp', file: 'animals.cpp', lines: CPP_SYNTAX, output: ['Tommy eats', 'Tommy says Woof'],
            caption: '`: public Animal` names the parent, and `: Animal(n)` calls its constructor. Write `public`: with `class`, leaving it out makes the inheritance private, and g++ rejects `d.eat()` ("\'Animal\' is not an accessible base of \'Dog\'").' },
        ] },
      ],
      async run(s, a) {
        reset(s, 'class Dog(Animal): the parent goes in brackets');
        ON(s, ['code3', 'aOut']);
        await s.wait(500, a);
        s.line('code3', [8, 12]);
        await s.wait(900, a);
        s.line('code3', 16);
        s.show('od3');
        await s.wait(700, a);
        for (const [n, o] of [[17, 'o31'], [18, 'o32']]) { s.line('code3', n); s.show(o); await s.wait(600, a); }
        s.line('code3', 19);
        s.show('oc3');
        await s.wait(600, a);
        for (const [n, o] of [[20, 'o33'], [21, 'o34']]) { s.line('code3', n); s.show(o); await s.wait(600, a); }
        s.line('code3', null);
        s.show('t3');
      } },
    { short: 'Lookup', kind: 'how',
      title: 'How Python finds `d.eat()`',
      body: [
        'Nothing is copied into `Dog`. When you call `d.eat()`, Python first looks for `eat` in the object\u2019s class, `Dog`. It is not there, so the search moves up to the parent, `Animal`, and finds it. `Dog("Tommy")` finds the `__init__` of `Animal` in the same way.',
        'If `Dog` defines its own `speak()`, the search stops at `Dog`, and the parent\u2019s `speak()` is never reached. That is **method overriding**, the topic of Lesson 19.',
      ],
      say: 'Nothing is copied into Dog. When you call d dot eat, Python first looks for eat in the object\u2019s class, Dog. It is not there, so the search moves up to the parent, Animal, and finds it. Creating a Dog finds the dunder init of Animal in the same way. If Dog defines its own speak, the search stops at Dog, and the parent\u2019s speak is never reached. That is method overriding, the topic of Lesson 19.',
      blocks: [
        { type: 'code', file: 'lookup.py', lines: LOOKUP, output: ['Tommy eats', 'Tommy says Woof', 'Moti makes noise'],
          caption: '`d.eat()` runs the method of `Animal`, with `self` being the Dog. `d.speak()` runs the Dog\u2019s own version; a plain `Animal` still uses its own.' },
        { type: 'callout', tone: 'python', title: 'From the Python tutorial (9.5)', text: '"If a requested attribute is not found in the class, the search proceeds to look in the base class. This rule is applied recursively if the base class itself is derived from some other class."' },
        { type: 'callout', tone: 'insight', text: 'Because nothing is copied, a fix to `Animal.eat()` reaches every `Dog` and `Cat` at once. The search ends at `object`, the class that every Python class inherits from.' },
      ],
      async run(s, a) {
        reset(s, 'How Python finds d.eat()');
        ON(s, ['an4', 'dg4', 'x4', 'od4', 'i4']);
        s.setText('call4', 'd.eat()'); s.show('call4');
        await s.wait(700, a);
        s.setText('pk4', 'eat?');
        s.at('pk4', [140, 330]); s.show('pk4');
        await s.move('pk4', [[140, 330], [430, 330]], 900, a);
        s.mark('dg4.m0', 'dim');
        s.show('k1');
        await s.wait(700, a);
        await s.move('pk4', [[430, 330], [430, 182]], 900, a);
        s.hide('pk4');
        s.mark('an4.m1', 'good');
        s.show('k2');
        await s.wait(1100, a);
        // now speak(): found in Dog first
        ['k1', 'k2'].forEach(i => s.hide(i));
        s.mark('an4.m1', null); s.mark('dg4.m0', null);
        s.setText('call4', 'd.speak()');
        s.setText('pk4', 'speak?');
        s.at('pk4', [140, 330]); s.show('pk4');
        await s.move('pk4', [[140, 330], [430, 330], [430, 402]], 1000, a);
        s.hide('pk4');
        s.mark('dg4.m0', 'good');
        s.show('k5');
        await s.wait(600, a);
        s.mark('an4.m2', 'dim');
        s.show('k6');
        await s.wait(600, a);
        ON(s, ['k3', 'k4']);
      } },
    { short: 'Inherited?', kind: 'how',
      title: 'What a child gets, and the one Python twist',
      body: [
        'A child gets everything its parent defines: methods, class attributes such as `legs`, the attributes the parent\u2019s `__init__` sets, and that `__init__` itself when the child has none. If the child writes its own `__init__`, the parent\u2019s one no longer runs by itself; Lesson 16 fixes that with `super()`.',
        'The one twist is private names. Python stores `self.__chip` as `_Animal__chip`, so code inside `Dog` cannot use `self.__chip`.',
      ],
      say: 'A child gets everything its parent defines: methods, class attributes such as legs, the attributes the parent\u2019s dunder init sets, and that dunder init itself when the child has none. If the child writes its own dunder init, the parent\u2019s no longer runs by itself; Lesson 16 fixes that with super. The one twist is private names. Python stores self dot double underscore chip as underscore Animal double underscore chip, so code inside Dog cannot use it by that name.',
      blocks: [
        { type: 'table', head: ['From Animal', 'Does a Dog get it?'], rows: [
          ['methods: `eat()`', 'Yes'],
          ['class attribute: `legs = 4`', 'Yes, shared with the parent'],
          ['`self.name`, set in `__init__`', 'Yes, because `Animal.__init__` runs'],
          ['`__init__` itself', 'Yes, if `Dog` has no `__init__`'],
          ['private `self.__chip`', 'Kept as `_Animal__chip`; `Dog` code cannot say `self.__chip`'],
        ] },
        { type: 'code', file: 'inherited.py', lines: INHERITED, output: ['Tommy 4', "Error: 'Dog' object has no attribute '_Dog__chip'", 'A-101'],
          caption: 'Inside `Dog`, `self.__chip` is renamed to `self._Dog__chip`, which does not exist. Name mangling (Lesson 8) keeps the private names of parent and child apart. If children need the value, use one underscore: `_chip`.' },
        { type: 'callout', tone: 'java', title: 'Java and C++: what is not inherited', text: '**Constructors** are not inherited. Oracle: "Constructors are not members, so they are not inherited by subclasses, but the constructor of the superclass can be invoked from the subclass." **Private members**: "A subclass does not inherit the private members of its parent class" (Java). In C++ the private part is still inside the object, but the derived class cannot use it (step 9).' },
      ],
      async run(s, a) {
        reset(s, 'What does a Dog get from Animal?');
        ON(s, ['an5', 'dg5', 'x5']);
        await s.wait(600, a);
        for (const r of ['an5.f0', 'an5.f1', 'an5.m0', 'an5.m1']) { s.mark(r, 'good'); await s.wait(350, a); }
        s.show('g1');
        await s.wait(700, a);
        s.show('od5');
        await s.wait(500, a);
        s.mark('an5.f2', 'bad');
        s.show('g2');
        await s.wait(800, a);
        s.mark('od5._Animal__chip', 'hl');
        s.show('g3');
        await s.wait(600, a);
        s.show('g4');
      } },
    { short: 'IS-A test', kind: 'example',
      title: 'The IS-A test, in words and in code',
      body: [
        'Use inheritance only when the sentence *the child IS-A parent* is true. A dog is an animal, and a savings account is a bank account, so inheritance fits. A car is not an engine: a car **has** an engine. That is a HAS-A relationship, built by keeping one object inside another (Lesson 18).',
        'In code, `isinstance(d, Animal)` asks the IS-A question about an object, and `issubclass(Dog, Animal)` asks it about a class.',
      ],
      say: 'Use inheritance only when the sentence, the child IS-A parent, is true. A dog is an animal, and a savings account is a bank account, so inheritance fits. A car is not an engine: a car has an engine. That is a HAS-A relationship, the topic of Lesson 18. In code, is instance of d and Animal asks the IS-A question about an object, and is subclass of Dog and Animal asks it about a class.',
      blocks: [
        { type: 'code', file: 'isa.py', lines: ISA, output: ['True', 'True', 'False', 'True', 'False', 'True', 'False'],
          caption: 'A Dog is an Animal, but an Animal is not always a Dog. `bool` is a subclass of `int` (the Python tutorial\u2019s own example). `type()` checks only the exact class; the docs recommend `isinstance()` "because it takes subclasses into account".' },
        { type: 'table', head: ['Parent', 'Child', 'Child IS-A parent?'], rows: [
          ['Vehicle', 'Car, Bike', '\u2714 inherit'],
          ['BankAccount', 'SavingsAccount', '\u2714 inherit'],
          ['Employee', 'Manager', '\u2714 inherit'],
          ['Engine', 'Car', '\u2718 a car HAS-A engine'],
        ] },
        { type: 'callout', tone: 'warning', title: 'Where the family picture misleads', text: 'The words *parent* and *child* come from families, and they get one thing right: the child receives things without defining them again. Two things are different. A real child is not *a kind of* its parent, but a `Dog` *is* a kind of `Animal`. And inheritance links **classes**, not objects: `Dog("Tommy")` makes one object, of class `Dog`; no separate `Animal` object is made or copied.' },
      ],
      async run(s, a) {
        reset(s, 'The IS-A test');
        ON(s, ['sA', 'sD']);
        await s.wait(500, a);
        s.show('tA6');
        await s.wait(800, a);
        ON(s, ['fP', 'fC', 'fA']);
        await s.wait(500, a);
        s.show('tF6');
        await s.wait(800, a);
        ON(s, ['cC', 'cE', 'cH']);
        await s.wait(500, a);
        s.show('tC6');
        await s.wait(800, a);
        s.show('tIs');
        await s.wait(600, a);
        s.show('tIs2');
      } },
    { short: 'Limits', kind: 'mistake',
      title: 'Limitations of inheritance',
      body: [
        'Inheritance has costs, and 11 of 16 interview lists ask about them. Parent and child are **tightly coupled**: the child depends on the parent\u2019s details, so one change in the parent can break every child. Long chains are hard to follow: to understand one method, you may read several classes.',
        'The classic misuse is inheriting only to reuse code when there is no IS-A, like `class Car(Engine)`. Composition, in Lesson 18, is the better tool there.',
      ],
      say: 'Inheritance has costs, and 11 of 16 interview lists ask about them. Parent and child are tightly coupled: the child depends on the parent\u2019s details, so one change in the parent can break every child. Long chains are hard to follow: to understand one method, you may read several classes. The classic misuse is inheriting only to reuse code when there is no IS-A, like Car inheriting from Engine. Composition, in Lesson 18, is the better tool there.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Before', file: 'savings.py', lines: BEFORE, output: ['5200.0'],
            caption: 'The child uses the parent\u2019s attribute `balance` directly.' },
          { label: 'After the parent changes', file: 'savings.py', lines: AFTER, output: ["Broken: 'SavingsAccount' object has no attribute 'balance'"],
            caption: 'Only the parent changed, yet the child broke. With many child classes, one rename in the parent breaks all of them.' },
        ] },
        { type: 'table', head: ['Limitation', 'What it means'], rows: [
          ['Tight coupling', 'The child depends on the parent\u2019s details'],
          ['Fragile parent', 'A change in the parent can break every child'],
          ['Deep chains', 'To understand one class, you read all its parents'],
          ['Misuse', 'Inheriting only to reuse code, with no IS-A'],
          ['Hard to change', 'A wrong hierarchy is hard to redesign later'],
        ] },
        { type: 'callout', tone: 'tip', text: 'Use inheritance for a true IS-A and keep hierarchies shallow. When the honest sentence is "X **has** a Y", give X a Y object instead (composition, Lesson 18).' },
      ],
      async run(s, a) {
        reset(s, 'One change in the parent reaches every child');
        ON(s, ['lP', 'lC1', 'lC2', 'lC3', 'la1', 'la2', 'la3']);
        await s.wait(700, a);
        s.show('lT');
        s.mark('lP', 'bad');
        await s.wait(800, a);
        for (const c of ['lC1', 'lC2', 'lC3']) { s.mark(c, 'bad'); await s.wait(400, a); }
        s.show('lB');
        await s.wait(700, a);
        s.show('lM');
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "What is inheritance?"',
      body: [
        'Answer in four parts: the definition, a real-life example, the purpose, and one honest limitation. In the interview reports researched, inheritance came up at seven of the ten companies, and interviewers often asked for a real-life example.',
        'Then expect follow-ups: superclass and subclass, base class versus superclass, what is inherited, and the types of inheritance, which Lesson 17 covers.',
      ],
      blocks: [
        { type: 'say', title: 'Definition', text: 'Inheritance is the mechanism by which one class, the child or subclass, acquires the attributes and methods of another class, the parent or superclass, and can add or change its own. It models an IS-A relationship and lets us reuse code.' },
        { type: 'say', title: '30-second answer', text: 'Inheritance lets a new class reuse an existing one. For example, a SavingsAccount is a BankAccount: it inherits the holder, the balance, deposit and withdraw, and adds interest. In Python I write class SavingsAccount(BankAccount); in Java I use extends. The main benefit is code reuse: shared code lives in one place. Its limitation is tight coupling: a change in the parent can break the children, so I use it only for a true IS-A relationship and prefer composition otherwise.' },
        { type: 'qa', items: [
          { q: 'What are a superclass and a subclass?', a: 'The superclass (parent, base class) is the class that is inherited from; the subclass (child, derived class) inherits its members and adds its own. In `class Dog(Animal)`, `Animal` is the superclass and `Dog` the subclass.' },
          { q: 'Base class vs superclass?', a: 'The same thing. Java says superclass; C++ and the Python docs say base class.' },
          { q: 'Is a constructor inherited?', a: 'Python: `__init__` is inherited like any method if the child has none. Java and C++: no; the child\u2019s constructor calls the parent\u2019s (`super(...)`, or `: Base(...)` in C++).' },
          { q: 'Are private members inherited?', a: 'Java: no. C++: they are inside the object but the derived class cannot use them. Python: `__x` is mangled to `_Parent__x`, so child code cannot use `self.__x`.' },
          { q: 'What are the limitations of inheritance?', a: 'Tight coupling, a fragile parent (a change can break every child), deep chains that are hard to follow, and misuse when there is no IS-A.' },
          { q: 'Inheritance vs polymorphism?', a: 'Inheritance is about classes: a child reuses a parent. Polymorphism is about calls: the same call, such as `speak()`, behaves differently for different objects (Lesson 19).' },
          { q: 'What are the types of inheritance?', a: 'Single, multilevel, hierarchical, multiple and hybrid. Lesson 17 explains each, with the diamond problem.' },
        ] },
      ],
      async run(s, a) {
        reset(s, null);
        s.show('say8');
        for (const b of ['st1', 'st2', 'st3', 'st4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: IBPS SO, UGC NET and ISRO',
      body: [
        'Inheritance is the second most tested OOP topic in the past papers researched. IBPS SO asks one-line definitions: defining one type based on another is inheritance, and its most basic benefit is code reusability.',
        'The favourite trap is what is *not* inherited: private members in Java, and constructors in Java and C++. ISRO also asks which problem a virtual base class solves; that is the diamond problem of Lesson 17.',
      ],
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where it is tested (research, Dec 2026)', text: '**IBPS SO IT Officer** Mains, memory-based papers (Adda247): 2022 cycle Q17 (one type defined based on another: inheritance), 2023 cycle Q27 (most basic benefit: reusability), 2025 cycle Q24 (a subclass inherits all members except the private ones). **UGC NET CS** Dec 2023 Q48: constructors are not inherited. **ISRO CSE 2026** Q21: `virtual public Base` solves the diamond problem. **SEBI Grade A (IT) 2025** lists Inheritance in its official syllabus. **GATE CSE 2005** called polymorphism with inheritance an essential OOP feature (practice only).' },
        { type: 'code', lang: 'cpp', file: 'access.cpp', lines: PRIV_CPP, expect: 'compile-error', errorHas: 'private',
          caption: 'g++: "\'int Base::secret\' is private within this context". The protected member `shared` is fine in the derived class; the private one is not.' },
        { type: 'callout', tone: 'tip', text: 'Keyword test. *Reusability*, *one class based on another*, *IS-A*, *base and derived* point to inheritance. In "inherits everything except" questions, the answer is **private** members (and, for constructors, "not inherited").' },
      ],
      async run(s, a) {
        reset(s, null);
        ON(s, ['q9', 'q9t', ...OPTS]);
        await s.wait(1000, a);
        s.mark('oc', 'good');
        ['oa', 'ob', 'od', 'oe'].forEach(o => s.mark(o, 'dim'));
        s.show('qa9');
        await s.wait(800, a);
        for (const t of ['qb9', 'qc9', 'qd9', 'qe9']) { s.show(t); await s.wait(450, a); }
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'Inheritance lets a child class reuse a parent class and add its own members. Parent, superclass and base class mean the same; so do child, subclass and derived class. Python finds inherited methods by searching up the chain.',
        'Use it only for a true IS-A, check it with `isinstance()` and `issubclass()`, and remember its cost: tight coupling. Next, Lesson 16 shows `super()`.',
      ],
      say: 'Inheritance lets a child class reuse a parent class and add its own members. Parent, superclass and base class mean the same; so do child, subclass and derived class. Python finds inherited methods by searching up the chain. Use it only for a true IS-A, check it with is instance and is subclass, and remember its cost: tight coupling. Next, Lesson 16 shows super.',
      blocks: [
        { type: 'checklist', items: [
          '**Inheritance** = a child class gets the attributes and methods of a parent class, and adds or changes its own. Purpose: code reuse, and modelling IS-A.',
          'Names: parent = **superclass** = **base class**; child = **subclass** = **derived class**. Python `class Dog(Animal):`, Java `extends`, C++ `: public Animal`.',
          'Python **searches** `Dog`, then `Animal`, then `object`; the first match wins, so a child\u2019s method **overrides** the parent\u2019s (Lesson 19).',
          'Inherited: methods, class attributes, `__init__` (if the child has none). `__x` becomes `_Parent__x`. Java and C++: constructors are not inherited; Java: private members are not.',
          '**IS-A test**, in code `isinstance()` and `issubclass()`. Limitations: tight coupling, a fragile parent, deep chains, misuse without IS-A.',
        ] },
      ],
      run(s) {
        reset(s, 'Recap');
        ON(s, ['an', 'dg', 'ct', 'e1', 'e2', 'tPar', 'tInh', 'sum', 'next']);
      } },
  ],
});
})();

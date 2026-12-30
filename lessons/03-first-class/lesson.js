/* Lesson 3: Your First Class: Attributes, Methods and self.
 * Sources: notes/research/R2 ("What is self in Python classes?": both Python lists, P01 Q5, P02 Q3; "this keyword": 4 of 16
 * general lists, all 4 Java lists, 10 of 25 lists; "types of variables in OOP": 4 of 16, mostly Tpoint Tech wording;
 * "What is a method?": DataCamp Q7), R1 (Cognizant GenC Next 2021: "Write a program for the Fibonacci series using objects
 * and classes"), R3 (IBPS SO 2025 Q26 "C++ this points to", UGC NET Dec 2025 Q17 statement V, SEBI 2025 "Scope of
 * variables"), R4 (M4: the dot works on attributes too; LearnCpp you.eat(apple) picture).
 * Python tutorial (docs.python.org/3/tutorial/classes.html, opened Dec 2026): 9.3.4 "the call x.f() is exactly equivalent
 * to MyClass.f(x)"; 9.4 self "is nothing more than a convention". Every program here was run.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));
const OFF = (s, ids) => ids.forEach(i => s.hide(i));
const S1 = ['clsD', 'code1', 'tAttr', 'tMeth', 't1'];
const S2 = ['code2', 'a1', 'tRead', 'a2', 'tWrite', 't2'];
const S3 = ['code3', 'm1', 'm2', 'o1', 'o2', 'o3', 't3'];
const S4 = ['call', 'meth', 's1c', 's2c', 'sSelf', 'r1', 'r2', 'res', 'rule4'];
const S5 = ['cc', 'tIns', 'fr', 'fSelf', 'fStep', 'rF', 'tLoc', 't5'];
const S6 = ['bad1', 'e1', 'bad2', 'e2', 'fix'];
const S7 = ['bPy', 'bJv', 'bCp', 'tPy', 'tJv', 'tCp', 't7', 't7b'];
const S8 = ['say', 'st1', 'st2', 'st3', 'st4', 'sayTip'];
const OPTS = ['x1', 'x2', 'x3', 'x4', 'x5'];
const S9 = ['eq', ...OPTS, 'xAns', 'xTrap', 'xWhere'];

const CLASS_ONLY = [
  'class Dog:',
  '    def __init__(self, name, age):',
  '        self.name = name',
  '        self.age = age',
  '',
  '    def speak(self):',
  '        return f"{self.name} says Woof"',
  '',
  '    def birthday(self):',
  '        self.age += 1',
];
const ATTR = [
  'class Dog:',
  '    def __init__(self, name, age):',
  '        self.name = name',
  '        self.age = age',
  '',
  'd1 = Dog("Tommy", 3)',
  'd2 = Dog("Bruno", 5)',
  'print(d1.name, d2.name)',
  'd2.age = 6',
  'print(d2.age, d1.age)',
];
const DOG = [
  ...CLASS_ONLY,
  '',
  'd1 = Dog("Tommy", 3)',
  'd2 = Dog("Bruno", 5)',
  'print(d1.speak())',
  'print(d2.speak())',
  'd1.birthday()',
  'print(d1.age, d2.age)',
];
const SELF = [
  'class Dog:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  '    def speak(self):',
  '        return f"{self.name} says Woof"',
  '',
  'd1 = Dog("Tommy")',
  'd2 = Dog("Bruno")',
  'print(d1.speak())',
  'print(Dog.speak(d1))',
  'print(Dog.speak(d2))',
];
const COUNTER = [
  'class Counter:',
  '    def __init__(self):',
  '        self.count = 0',
  '',
  '    def tick(self):',
  '        step = 1          # local',
  '        self.count += step',
  '',
  'c = Counter()',
  'c.tick()',
  'c.tick()',
  'print(c.count)',
  'print(c.__dict__)',
];
const MISTAKES = [
  'class Dog:',
  '    def speak():        # no self',
  '        return "Woof"',
  '',
  'try:',
  '    Dog().speak()',
  'except TypeError as e:',
  '    print(type(e).__name__)',
  '',
  'class Cat:',
  '    def __init__(self, name):',
  '        name = name     # no self.',
  '',
  'try:',
  '    print(Cat("Kitty").name)',
  'except AttributeError as e:',
  '    print(type(e).__name__)',
];
const TAB_PY = [
  'class Dog:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  '    def speak(self):',
  '        return self.name + ": Woof"',
  '',
  'd1 = Dog("Tommy")',
  'print(d1.speak())',
];
const TAB_JAVA = [
  'class Dog {',
  '    String name;',
  '',
  '    Dog(String name) {',
  '        this.name = name;',
  '    }',
  '',
  '    String speak() {',
  '        return this.name + ": Woof";',
  '    }',
  '}',
  '',
  'public class Main {',
  '    public static void main(String[] args) {',
  '        Dog d1 = new Dog("Tommy");',
  '        System.out.println(d1.speak());',
  '    }',
  '}',
];
const TAB_CPP = [
  '#include <iostream>',
  '#include <string>',
  'using namespace std;',
  '',
  'class Dog {',
  '    string name;',
  'public:',
  '    Dog(string name) {',
  '        this->name = name;',
  '    }',
  '    string speak() {',
  '        return this->name + ": Woof";',
  '    }',
  '};',
  '',
  'int main() {',
  '    Dog d1("Tommy");',
  '    cout << d1.speak() << endl;',
  '    return 0;',
  '}',
];

OOP.lesson({
  id: 'first-class',
  summary: 'Write a class step by step: attributes hold each object\u2019s data, methods are functions inside the class, and `self` is the object a method was called on. See `d1.speak()` turn into `Dog.speak(d1)`, tell instance attributes from local variables, fix the two classic `self` mistakes, and compare `self` with `this` in Java and C++.',
  minutes: 13,
  askedAs: [
    { q: '"What is self in Python classes?"', src: 'GeeksforGeeks Python OOP Interview Questions Q5; also PYnative Python OOP list Q3 (both Python lists opened)' },
    { q: '"What is the purpose of \'this\' keyword?"', src: 'Simplilearn OOPs Interview Questions B10; on 4 of 16 general lists and all 4 Java lists' },
    { q: '"What are the types of variables in OOP?"', src: 'Tpoint Tech Top 40 OOPs Interview Questions Q37; on 4 of 16 general lists' },
    { q: '"Write a program for the Fibonacci series using objects and classes"', src: 'Cognizant GenC Next interview experience (GeeksforGeeks, 2021)' },
  ],
  goals: [
    { text: 'What attributes and methods are: the members of a class', step: 1 },
    { text: 'How instance attributes and the dot operator work', step: 2 },
    { text: 'What `self` is, and why `d1.speak()` runs as `Dog.speak(d1)`', step: 4 },
    { text: 'Instance attributes vs local variables', step: 5 },
    { text: 'How `self` compares with `this` in Java and C++', step: 7 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // 1. anatomy: the UML card and the code side by side
    s.cls('clsD', 175, 285, { name: 'Dog', fields: ['+ name', '+ age'], methods: ['+ speak()', '+ birthday()'], w: 190 });
    s.code('code1', 535, 285, { lines: CLASS_ONLY, title: 'dog.py', size: 12.5 });
    s.tag('tAttr', 175, 180, 'Attributes = what it has', 'accent');
    s.tag('tMeth', 175, 395, 'Methods = what it does', 'accent');
    s.tag('t1', 400, 480, 'Members of a class = its attributes + its methods', 'note');
    // 2. instance attributes and the dot
    s.code('code2', 225, 290, { lines: ATTR, title: 'attributes.py', size: 12.5 });
    s.obj('a1', 600, 175, { name: 'd1', cls: 'Dog', fields: [['name', '"Tommy"'], ['age', '3']], w: 180 });
    s.tag('tRead', 600, 258, 'd1.name\u00a0\u00a0\u2192\u00a0\u00a0"Tommy"', 'code');
    s.obj('a2', 600, 340, { name: 'd2', cls: 'Dog', fields: [['name', '"Bruno"'], ['age', '5']], w: 180 });
    s.tag('tWrite', 600, 425, 'd2.age = 6 changed only d2', 'good');
    s.tag('t2', 400, 500, 'self.name = name stores the value inside the new object', 'note');
    // 3. methods
    s.code('code3', 230, 296, { lines: DOG, title: 'dog.py', size: 12.5 });
    s.obj('m1', 615, 140, { name: 'd1', cls: 'Dog', fields: [['name', '"Tommy"'], ['age', '3']], w: 180 });
    s.obj('m2', 615, 255, { name: 'd2', cls: 'Dog', fields: [['name', '"Bruno"'], ['age', '5']], w: 180 });
    s.tag('o1', 615, 345, 'Tommy says Woof', 'code');
    s.tag('o2', 615, 390, 'Bruno says Woof', 'code');
    s.tag('o3', 615, 435, '4 5', 'code');
    s.tag('t3', 615, 495, 'birthday() changed only d1', 'good');
    // 4. self: d1.speak() becomes Dog.speak(d1)   (also the recap picture)
    s.tag('call', 400, 96, 'd1.speak()', 'big');
    s.code('meth', 260, 225, { lines: ['def speak(self):', '    return f"{self.name} says Woof"'], title: 'inside class Dog', size: 13 });
    s.obj('s1c', 640, 200, { name: 'd1', cls: 'Dog', fields: [['name', '"Tommy"']], w: 170 });
    s.obj('s2c', 640, 330, { name: 'd2', cls: 'Dog', fields: [['name', '"Bruno"']], w: 170 });
    s.slot('sSelf', 260, 340, 'self', '', { ref: true });
    s.arrow('r1', 'sSelf.v', 's1c', { kind: 'ref' });
    s.arrow('r2', 'sSelf.v', 's2c', { kind: 'ref' });
    s.tag('res', 260, 420, 'returns "Tommy says Woof"', 'good');
    s.tag('rule4', 400, 505, 'Same method code; self decides whose data it uses', 'plain');
    s.packet('pk', 'd1');
    // 5. instance attribute vs local variable
    s.area('fr', 240, 250, 300, 180, 'WHILE c.tick() RUNS');
    s.slot('fSelf', 240, 225, 'self', '', { ref: true });
    s.slot('fStep', 240, 285, 'step', '1');
    s.obj('cc', 615, 250, { name: 'c', cls: 'Counter', fields: [['count', '0']], w: 180 });
    s.arrow('rF', 'fSelf.v', 'cc', { kind: 'ref' });
    s.tag('tIns', 615, 322, 'count: instance attribute, stays', 'good');
    s.tag('tLoc', 240, 378, 'step: local, gone when tick() returns', 'bad');
    s.tag('t5', 400, 470, 'self.x is kept in the object; a plain x lives only inside the call', 'note');
    // 6. the two classic mistakes
    s.code('bad1', 400, 132, { lines: ['class Dog:', '    def speak():          # no self', '        return "Woof"', '', 'Dog().speak()'], title: 'mistake_1.py', size: 12.5 });
    s.tag('e1', 400, 228, 'TypeError: Dog.speak() takes 0 positional arguments but 1 was given', 'bad');
    s.code('bad2', 400, 365, { lines: ['class Cat:', '    def __init__(self, name):', '        name = name       # no self.', '', 'k = Cat("Kitty")', 'print(k.name)'], title: 'mistake_2.py', size: 12.5 });
    s.tag('e2', 400, 472, "AttributeError: 'Cat' object has no attribute 'name'", 'bad');
    s.tag('fix', 400, 516, 'Fix: self in every def, and self.x for the object\u2019s data', 'good');
    // 7. self in Python, this in Java and C++
    s.block('bPy', 150, 260, { w: 130, d: 110, h: 34, tone: 'accent', label: 'self.name', size: 15, side: 'Python' });
    s.block('bJv', 400, 260, { w: 130, d: 110, h: 34, label: 'this.name', size: 15, side: 'Java' });
    s.block('bCp', 650, 260, { w: 130, d: 110, h: 34, tone: 'dark', label: 'this->name', size: 15, side: 'C++' });
    s.tag('tPy', 150, 365, 'a parameter you write', 'accent');
    s.tag('tJv', 400, 365, 'keyword, passed silently', 'plain');
    s.tag('tCp', 650, 365, 'keyword, a hidden pointer', 'plain');
    s.tag('t7', 400, 440, 'All three mean: the object the method was called on', 'good');
    s.tag('t7b', 400, 490, 'Java and C++ need it when a parameter has the same name: this.name = name', 'plain');
    // 8. interview staircase
    s.tag('say', 400, 170, '"self is the object the method was called on"', 'big');
    s.block('st1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Define', size: 20 });
    s.block('st2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'How', size: 20 });
    s.block('st3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'Example', size: 20 });
    s.block('st4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'vs this', size: 20 });
    s.tag('sayTip', 400, 522, 'Define it, say how Python passes it, show d1.speak(), then link it to this', 'plain');
    // 9. exam corner: IBPS SO 2025
    s.tag('eq', 400, 72, 'IBPS SO 2025: in C++, the this pointer points to:', 'title');
    s.tag('x1', 400, 128, '(a) the base class');
    s.tag('x2', 400, 174, '(b) null');
    s.tag('x3', 400, 220, '(c) the current object');
    s.tag('x4', 400, 266, '(d) a static member');
    s.tag('x5', 400, 312, '(e) the class name');
    s.tag('xAns', 400, 376, 'Answer: (c), the object whose member function is running', 'big');
    s.tag('xTrap', 400, 428, 'Trap: a static member function has no this at all', 'plain');
    s.tag('xWhere', 400, 500, 'UGC NET CS Dec 2025 also used "this holds the object\u2019s address" (true)', 'good');
    // 10. recap
    s.tag('sum', 400, 52, 'Attributes = data \u00b7 methods = behaviour \u00b7 self = this object', 'big');
    s.tag('next', 400, 520, 'Next: Lesson 4, Objects in Memory', 'accent');
  },
  steps: [
    { short: 'Members', kind: 'concept',
      title: 'A class is made of attributes and methods',
      body: [
        'In Lesson 2 you saw that a class describes what its objects **have** and what they **do**. Now we write one. What an object has is stored in **attributes**: variables that belong to the object, like a dog\u2019s `name` and `age`.',
        'What an object does is written as **methods**: functions defined inside the class, like `speak()` and `birthday()`. Together, attributes and methods are called the **members** of the class.',
      ],
      blocks: [
        { type: 'table', head: ['Member', 'What it is', 'In `Dog`'], rows: [
          ['**Attribute**', 'data each object keeps', '`name`, `age`'],
          ['**Method**', 'a function defined in the class', '`speak()`, `birthday()`'],
        ] },
        { type: 'callout', tone: 'note', title: 'Other names you will hear', text: 'Attributes are also called **instance variables** or **fields**, and C++ books call them **data members**. Methods are **member functions** in C++. Exams use all of these words.' },
      ],
      async run(s, a) {
        s.setText('title', 'Anatomy of a class'); s.show('title');
        ['f0', 'f1', 'm0', 'm1'].forEach(r => s.mark('clsD.' + r, null));
        s.show('code1');
        s.line('code1', 1);
        await s.wait(800, a);
        s.show('clsD');
        await s.wait(700, a);
        s.line('code1', [2, 3, 4]); s.mark('clsD.f0', 'hl'); s.mark('clsD.f1', 'hl'); s.show('tAttr');
        await s.wait(1300, a);
        s.mark('clsD.f0', null); s.mark('clsD.f1', null);
        s.line('code1', [6, 7, 9, 10]); s.mark('clsD.m0', 'hl'); s.mark('clsD.m1', 'hl'); s.show('tMeth');
        await s.wait(1300, a);
        s.show('t1');
      } },
    { short: 'Attributes', kind: 'how',
      title: 'Instance attributes: each object stores its own data',
      body: [
        'Attributes are usually created in `__init__`, the method that runs when an object is made; Lesson 5 covers it fully. The line `self.name = name` means: store this value inside the new object, under the name `name`. Every object gets its own.',
        'Outside the class, the **dot** reaches an attribute. `d1.name` reads Tommy\u2019s name, and `d2.age = 6` changes only Bruno\u2019s age. The dot works the same way for attributes and for methods.',
      ],
      say: 'Attributes are usually created in dunder init, the method that runs when an object is made; Lesson 5 covers it fully. The line self dot name equals name means: store this value inside the new object, under the name name. Every object gets its own. Outside the class, the dot reaches an attribute. d1 dot name reads Tommy\u2019s name, and d2 dot age equals 6 changes only Bruno\u2019s age. The dot works the same way for attributes and for methods.',
      blocks: [
        { type: 'code', file: 'attributes.py', lines: ATTR, output: ['Tommy Bruno', '6 3'], caption: 'Changing `d2.age` leaves `d1.age` at 3: each object holds its own attributes.' },
        { type: 'callout', tone: 'tip', text: 'Read the dot as "belonging to": `d1.name` is "the name belonging to `d1`".' },
      ],
      async run(s, a) {
        ['f0', 'f1', 'm0', 'm1'].forEach(r => s.mark('clsD.' + r, null));
        s.line('code1', null);
        OFF(s, S1);
        s.setText('title', 'Each object gets its own attributes');
        s.setField('a2', 'age', '5');
        s.show('code2');
        s.line('code2', [2, 3, 4]);
        await s.wait(1000, a);
        s.line('code2', 6); s.show('a1');
        await s.wait(800, a);
        s.line('code2', 7); s.show('a2');
        await s.wait(800, a);
        s.line('code2', 8); s.show('tRead');
        await s.wait(900, a);
        s.line('code2', 9); s.setField('a2', 'age', '6'); s.show('tWrite');
        await s.wait(900, a);
        s.line('code2', 10); s.show('t2');
      } },
    { short: 'Methods', kind: 'code',
      title: 'Methods: functions that use the object\u2019s own data',
      body: [
        'A method is written with `def` inside the class, and its first parameter is `self`. Inside the method, `self.name` and `self.age` mean the data of the object the method is working on.',
        'You call a method with the dot and brackets: `d1.speak()`. The same `speak` code gives "Tommy says Woof" for `d1` and "Bruno says Woof" for `d2`. And `d1.birthday()` changes only Tommy\u2019s age.',
      ],
      say: 'A method is written with def inside the class, and its first parameter is self. Inside the method, self dot name and self dot age mean the data of the object the method is working on. You call a method with the dot and brackets: d1 dot speak. The same speak code gives Tommy says Woof for d1 and Bruno says Woof for d2. And d1 dot birthday changes only Tommy\u2019s age.',
      blocks: [
        { type: 'code', file: 'dog.py', lines: DOG, output: ['Tommy says Woof', 'Bruno says Woof', '4 5'], caption: 'Each method is written once, in the class. Each object brings its own data to it.' },
      ],
      async run(s, a) {
        s.line('code2', null);
        OFF(s, S2);
        s.setText('title', 'Methods work on the object\u2019s own data');
        s.setField('m1', 'age', '3');
        s.show('code3');
        s.line('code3', [6, 7]);
        await s.wait(900, a);
        s.line('code3', [9, 10]);
        await s.wait(900, a);
        s.line('code3', 12); s.show('m1');
        await s.wait(700, a);
        s.line('code3', 13); s.show('m2');
        await s.wait(700, a);
        s.line('code3', 14); s.show('o1');
        await s.wait(800, a);
        s.line('code3', 15); s.show('o2');
        await s.wait(800, a);
        s.line('code3', 16); s.setField('m1', 'age', '4');
        await s.wait(900, a);
        s.line('code3', 17); s.show('o3'); s.show('t3');
      } },
    { short: 'self', kind: 'concept',
      title: '`self` is the object the method was called on',
      body: [
        'How does `speak()` know which dog it is talking about? When you write `d1.speak()`, Python turns it into `Dog.speak(d1)`. It finds `speak` in the class and passes the object before the dot as the first argument. That argument is `self`.',
        'So during `d1.speak()`, `self` is `d1`, and during `d2.speak()`, `self` is `d2`. You never pass it yourself: Python does it on every method call.',
      ],
      say: 'How does speak know which dog it is talking about? When you write d1 dot speak, Python turns it into Dog dot speak of d1. It finds speak in the class and passes the object before the dot as the first argument. That argument is self. So during d1 dot speak, self is d1, and during d2 dot speak, self is d2. You never pass it yourself: Python does it on every method call.',
      blocks: [
        { type: 'code', file: 'self_demo.py', lines: SELF, output: ['Tommy says Woof', 'Tommy says Woof', 'Bruno says Woof'], caption: '`d1.speak()` and `Dog.speak(d1)` give the same result: they are the same call.' },
        { type: 'callout', tone: 'python', title: 'What the Python docs say', text: 'The official tutorial says "the call `x.f()` is exactly equivalent to `MyClass.f(x)`". It also says the name `self` is "nothing more than a convention": it is not a keyword. Use it anyway; every Python programmer expects it.' },
      ],
      async run(s, a) {
        s.line('code3', null);
        OFF(s, S3);
        s.setText('title', 'self = the object before the dot');
        s.setText('call', 'd1.speak()'); s.mark('call', null);
        s.setText('res', 'returns "Tommy says Woof"');
        s.line('meth', null); s.hide('pk');
        ON(s, ['meth', 's1c', 's2c']);
        await s.wait(700, a);
        s.show('call');
        await s.wait(1000, a);
        s.setText('call', 'd1.speak()\u00a0\u00a0\u2192\u00a0\u00a0Dog.speak(d1)'); s.mark('call', 'new');
        await s.wait(1000, a);
        s.at('pk', [400, 118]); s.show('pk');
        await s.move('pk', [[400, 118], [226, 228]], 1100, a);
        s.hide('pk');
        s.line('meth', 1);
        ON(s, ['sSelf', 'r1']);
        await s.wait(900, a);
        s.line('meth', 2); s.show('res');
        await s.wait(1400, a);
        s.setText('call', 'd2.speak()\u00a0\u00a0\u2192\u00a0\u00a0Dog.speak(d2)');
        s.hide('r1'); s.show('r2');
        s.setText('res', 'returns "Bruno says Woof"');
        await s.wait(700, a);
        s.show('rule4');
      } },
    { short: 'Local vs instance', kind: 'compare',
      title: 'Instance attributes vs local variables',
      body: [
        'Inside a method you can make two kinds of variable. `self.count` is an **instance attribute**: it is stored in the object, so it is still there after the method ends, and every method can use it.',
        'A plain name like `step` is a **local variable**. It exists only while that one call runs, and it disappears when the method returns. Use `self.` for what the object must remember, and locals for temporary work.',
      ],
      blocks: [
        { type: 'table', head: ['', 'Instance attribute', 'Local variable'], rows: [
          ['Written as', '`self.count = 0`', '`step = 1`'],
          ['Stored in', 'the object', 'the method call'],
          ['Lasts', 'as long as the object', 'until the method returns'],
          ['Used from', 'any method, and outside: `c.count`', 'only inside that method'],
        ], caption: 'A third kind, the **class attribute**, is shared by all objects of a class: Lesson 6.' },
        { type: 'code', file: 'counter.py', lines: COUNTER, output: ['2', "{'count': 2}"], caption: '`count` survives both calls. `__dict__` (Lesson 2) shows what the object holds: no `step`, because it was only a local variable. Asking for `c.step` raises an AttributeError.' },
      ],
      async run(s, a) {
        s.line('meth', null); s.mark('call', null);
        OFF(s, S4);
        s.setText('title', 'Kept in the object vs gone after the call');
        s.setField('cc', 'count', '0'); s.mark('fStep', null);
        s.show('cc');
        await s.wait(700, a);
        for (const n of ['1', '2']) {
          ON(s, ['fr', 'fSelf', 'rF', 'fStep']);
          await s.wait(900, a);
          s.setField('cc', 'count', n);
          await s.wait(900, a);
          if (n === '1') { OFF(s, ['fr', 'fSelf', 'rF', 'fStep']); await s.wait(600, a); }
        }
        s.mark('fStep', 'bad');
        ON(s, ['tIns', 'tLoc']);
        await s.wait(700, a);
        s.show('t5');
      } },
    { short: 'Forgot self', kind: 'mistake',
      title: 'Two classic mistakes with `self`',
      body: [
        'The first mistake is leaving `self` out of the `def` line. Python still passes the object, so the method gets one argument it never asked for, and you see a TypeError. That error is the proof that the object is passed automatically.',
        'The second mistake is writing `name = name` instead of `self.name = name`. That only makes a local variable, so the object never gets a `name`, and reading it later raises an AttributeError.',
      ],
      say: 'The first mistake is leaving self out of the def line. Python still passes the object, so the method gets one argument it never asked for, and you see a type error. That error is the proof that the object is passed automatically. The second mistake is writing name equals name instead of self dot name equals name. That only makes a local variable, so the object never gets a name, and reading it later raises an attribute error.',
      blocks: [
        { type: 'code', file: 'mistakes.py', lines: MISTAKES, output: ['TypeError', 'AttributeError'], caption: 'Each error is caught and its type printed. The picture shows the full messages Python gives.' },
        { type: 'callout', tone: 'tip', text: 'If a method call says "takes 0 positional arguments but 1 was given", look for a missing `self` in its `def` line first.' },
      ],
      async run(s, a) {
        s.mark('fStep', null);
        OFF(s, S5);
        s.setText('title', 'Two classic self mistakes');
        s.line('bad1', null); s.line('bad2', null);
        s.show('bad1');
        await s.wait(600, a);
        s.line('bad1', 2, 'bad');
        await s.wait(800, a);
        s.show('e1');
        await s.wait(1200, a);
        s.show('bad2');
        await s.wait(600, a);
        s.line('bad2', 3, 'bad');
        await s.wait(800, a);
        s.show('e2');
        await s.wait(900, a);
        s.show('fix');
      } },
    { short: 'self vs this', kind: 'compare',
      title: '`self` in Python, `this` in Java and C++',
      body: [
        'Java and C++ have the same idea under another name: **`this`**, the current object. The difference is that `this` is a keyword and never appears in the parameter list; the language passes it silently. In C++, `this` is a pointer, so you write `this->name`.',
        'In Python, `self` is an ordinary first parameter that you write yourself, and you must always use `self.` to reach the object\u2019s data.',
      ],
      say: 'Java and C++ have the same idea under another name: this, the current object. The difference is that this is a keyword and never appears in the parameter list; the language passes it silently. In C plus plus, this is a pointer, so you write this arrow name. In Python, self is an ordinary first parameter that you write yourself, and you must always use self dot to reach the object\u2019s data.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Python', lang: 'python', file: 'dog.py', lines: TAB_PY, output: ['Tommy: Woof'] },
          { label: 'Java', lang: 'java', file: 'Main.java', lines: TAB_JAVA, output: ['Tommy: Woof'] },
          { label: 'C++', lang: 'cpp', file: 'dog.cpp', lines: TAB_CPP, output: ['Tommy: Woof'] },
        ] },
        { type: 'callout', tone: 'java', text: 'In Java you may leave `this` out: `return name;` works. You need it when a parameter has the same name as a field: `this.name = name;` means "the field gets the parameter". That is the usual answer to "What is the purpose of the `this` keyword?"' },
      ],
      async run(s, a) {
        s.line('bad1', null); s.line('bad2', null);
        OFF(s, S6);
        s.setText('title', 'One idea, three languages');
        for (const [b, t] of [['bPy', 'tPy'], ['bJv', 'tJv'], ['bCp', 'tCp']]) { s.show(b); await s.wait(500, a); s.show(t); await s.wait(500, a); }
        s.show('t7');
        await s.wait(700, a);
        s.show('t7b');
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "What is self?"',
      body: [
        'Start with one line: `self` refers to the object a method was called on. Then say how it arrives: Python passes it automatically as the first argument, so `d1.speak()` runs as `Dog.speak(d1)`.',
        'Give the Dog example, add that `self` is a convention and not a keyword, and if the interviewer works in Java or C++, connect it to `this`. Then stop.',
      ],
      say: 'Start with one line: self refers to the object a method was called on. Then say how it arrives: Python passes it automatically as the first argument, so d1 dot speak runs as Dog dot speak of d1. Give the Dog example, add that self is a convention and not a keyword, and if the interviewer works in Java or C plus plus, connect it to this. Then stop.',
      blocks: [
        { type: 'say', title: 'Definition', text: '`self` is the first parameter of an instance method. It refers to the object the method was called on, so `self.name` means that object\u2019s name. Python passes it automatically: `d1.speak()` runs as `Dog.speak(d1)`.' },
        { type: 'say', title: '30-second answer', text: 'In Python, every instance method receives the object as its first parameter, and by convention we call it self. When I write d1.speak(), Python finds speak in the Dog class and calls Dog.speak(d1), so inside the method self is d1 and self.name is Tommy. That is how one method, written once, works for every object. self is not a keyword, only a convention. Java and C++ have the same idea in the keyword this, which is passed silently.' },
        { type: 'qa', items: [
          { q: 'Is `self` a keyword in Python?', a: 'No. It is an ordinary parameter name used by convention: `keyword.iskeyword("self")` is `False`, and any name would work. Always write `self` anyway.' },
          { q: 'What does `d1.speak()` do under the hood?', a: 'Python finds `speak` in the class of `d1` and calls `Dog.speak(d1)`. The object before the dot becomes the first argument, `self`.' },
          { q: 'What happens if you forget `self`?', a: 'Left out of the `def` line: the call raises `TypeError: ... takes 0 positional arguments but 1 was given`. Left out of `self.name = name`: you only make a local variable, and reading `obj.name` later raises `AttributeError`.' },
          { q: 'What are the types of variables in OOP?', a: 'Instance variables (one copy per object, `self.x`), class or static variables (one copy shared by all objects; Lesson 6), and local variables (inside a method, gone when it returns).' },
          { q: 'What is the purpose of `this` in Java and C++?', a: 'It refers to the current object. It is needed to reach a field when a parameter has the same name (`this.name = name;`), and it can be passed to another method or returned. In C++ `this` is a pointer: `this->name`.' },
          { q: 'What is the difference between `self` and `this`?', a: 'Same meaning: the current object. Python\u2019s `self` is written as the first parameter and must be used to reach attributes. Java and C++ `this` is a keyword passed silently, and it can usually be left out.' },
        ] },
      ],
      async run(s, a) {
        OFF(s, S7);
        s.setText('title', 'The interview answer');
        s.show('say');
        for (const b of ['st1', 'st2', 'st3', 'st4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: the `this` pointer',
      body: [
        'Government and bank exams ask this topic in C++ or Java. The IBPS SO 2025 paper asked what the `this` pointer points to in C++. The answer is the current object: the one whose member function is running.',
        'Watch for two traps. `this` is not the class and not the base class. And a static member function has no `this` at all, because it runs without any object.',
      ],
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where this is tested (research, Dec 2026)', text: '**IBPS SO IT Officer 2025** (memory-based paper, Q26) asked what the C++ `this` pointer points to: the current object. **UGC NET CS Dec 2025** (Q17) had the true statement that `this` holds the address of the object. **SEBI Grade A (IT) 2025** lists "Scope of variables" in its Phase I syllabus: the local vs instance idea from step 5.' },
        { type: 'callout', tone: 'tip', text: 'A **static** member function belongs to the class, not to one object, so using `this` inside it is a compile error (static methods are Lesson 7). The bank has the checked program.' },
      ],
      async run(s, a) {
        OFF(s, [...S8, 'title']);
        ON(s, ['eq', ...OPTS]);
        await s.wait(900, a);
        s.mark('x3', 'good');
        ['x1', 'x2', 'x4', 'x5'].forEach(o => s.mark(o, 'dim'));
        ON(s, ['xAns', 'xTrap']);
        await s.wait(600, a);
        s.show('xWhere');
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'A class is made of attributes, which hold each object\u2019s data, and methods, which are functions that work on that data. The dot reaches both. Every method receives the object it was called on as its first parameter, `self`, so one method written once works for every object.',
        'Use `self.` for what the object must remember, and plain local variables for temporary work. In Java and C++ the same idea is called `this`.',
      ],
      blocks: [
        { type: 'checklist', items: [
          '**Attributes** = an object\u2019s data (`self.name`); **methods** = functions in the class (`def speak(self)`).',
          'The **dot** reaches both: `d1.name` reads an attribute, `d1.speak()` calls a method.',
          '**`self`** = the object the method was called on: `d1.speak()` runs as `Dog.speak(d1)`.',
          '`self.x` is kept in the object; a plain `x` inside a method is a **local** variable, gone after the call.',
          '`self` is a convention, not a keyword. Java and C++ call it **`this`** (a hidden reference / pointer).',
        ] },
      ],
      run(s) {
        OPTS.forEach(o => s.mark(o, null));
        OFF(s, S9);
        s.setText('call', 'd1.speak()\u00a0\u00a0\u2192\u00a0\u00a0Dog.speak(d1)'); s.mark('call', null);
        s.setText('res', 'returns "Tommy says Woof"');
        s.line('meth', 1);
        s.hide('r2');
        ON(s, ['sum', 'call', 'meth', 's1c', 'sSelf', 'r1', 'res', 'next']);
      } },
  ],
});
})();

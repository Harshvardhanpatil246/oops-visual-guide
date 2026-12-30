/* Lesson 2: Class and Object.
 * Sources: notes/research/R2 (What is a class / an object / class vs object: 11 of 16 lists each; "How much memory does a
 * class occupy?" and "Is it always necessary to create objects from a class?": 5 of 16, mostly InterviewBit wording),
 * R1 (Tech Mahindra fresher asked "What is a class?"; real-life examples demanded at 7 of 10 companies),
 * R3 (IBPS SO 2025 Q49 definition of a class; SEBI Grade A and UGC NET syllabus rows; C++ sizeof pattern P14),
 * R4 (misconceptions M1 class = object, M2 same values = same object, M3 objects are parts of the class; blueprint and
 * cookie-cutter analogies). Every program here was run.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));
const OFF = (s, ids) => ids.forEach(i => s.hide(i));
const S1 = ['bp', 'aBuild', 'h1', 'h2', 'h3', 'tCls', 'tObj', 'tVals'];
const S2 = ['car', 'lState', 'lkS', 'mStart', 'mAcc', 'mBrake', 'lkM1', 'lkM2', 'lkM3', 'lBeh', 'carRule', 'lId', 'lkI'];
const S3 = ['clsS', 'o1', 'o2', 'o3', 'i1', 'i2', 'i3', 'tInst', 'tInst2'];
const S4 = ['code', 'c1', 'c2', 'c3', 'cType', 'cIs'];
const S5 = ['arL', 'arR', 'cmd1', 'p1', 'p2', 'own1', 'pa', 'pb', 'isab', 'idt'];
const S6 = ['cmp', 'cmpNote', 'cmpMis'];
const S7 = ['mA', 'mCls', 'mO1', 'mO2', 'mL1', 'mL2', 'mT', 'oA', 'taxC', 'oc1', 'oc2', 'oc3'];
const S8 = ['say', 'st1', 'st2', 'st3', 'st4', 'sayTip'];
const S9 = ['eq', 'e1', 'e2', 'e3', 'e4', 'e5', 'eAns', 'eTrap', 'eWhere'];
const OPTS = ['e1', 'e2', 'e3', 'e4', 'e5'];

const SCHOOL = [
  'class Student:',
  '    def __init__(self, name, marks):',
  '        self.name = name',
  '        self.marks = marks',
  '',
  '    def result(self):',
  '        if self.marks >= 40:',
  '            return "Pass"',
  '        return "Fail"',
  '',
  's1 = Student("Aarav", 72)',
  's2 = Student("Diya", 35)',
  's3 = Student("Kabir", 88)',
  'print(s1.name, s1.result())',
  'print(s2.name, s2.result())',
  'print(type(s3))',
  'print(isinstance(s3, Student))',
];
const OWN = [
  'class Student:',
  '    def __init__(self, name, marks):',
  '        self.name = name',
  '        self.marks = marks',
  '',
  's1 = Student("Aarav", 72)',
  's2 = Student("Diya", 35)',
  's1.marks = 90',
  'print(s1.marks, s2.marks)',
  '',
  'a = Student("Aarav", 72)',
  'b = Student("Aarav", 72)',
  'print(a.name == b.name)',
  'print(a is b)',
];
const MEMORY = [
  'class Student:',
  '    def __init__(self, name, marks):',
  '        self.name = name',
  '        self.marks = marks',
  '',
  '    def result(self):',
  '        if self.marks >= 40:',
  '            return "Pass"',
  '        return "Fail"',
  '',
  's1 = Student("Aarav", 72)',
  'print(type(Student))',
  'print(s1.__dict__)',
  'print("result" in Student.__dict__)',
];
const NO_OBJECT = [
  'class Tax:',
  '    rate = 18          # class data',
  '',
  '    @staticmethod',
  '    def gst(amount):',
  '        return amount * Tax.rate // 100',
  '',
  'print(Tax.rate, Tax.gst(500))',
];

OOP.lesson({
  id: 'class-and-object',
  summary: 'What a class and an object are, using the blueprint picture: state, behaviour and identity, one class making many objects in Python, class vs object, and the two classic follow-ups about memory and "must we create objects?".',
  minutes: 13,
  askedAs: [
    { q: '"What is a Class?"', src: 'GeeksforGeeks OOP Interview Questions Q3; on 11 of 16 general lists. Asked directly in a Tech Mahindra fresher interview (GeeksforGeeks, 2022).' },
    { q: '"What is an Object?"', src: 'GeeksforGeeks OOP Interview Questions Q4; on 11 of 16 lists' },
    { q: '"What is the difference between a class and an object?"', src: 'Edureka Top 50 OOPs Interview Questions Q9; on 11 of 16 lists' },
    { q: '"How much memory does a class occupy?"', src: 'GeeksforGeeks Q16 and InterviewBit Q17; on 5 of 16 lists' },
  ],
  goals: [
    { text: 'What a class is: a blueprint, with real-life examples', step: 1 },
    { text: 'What an object is: state, behaviour and identity', step: 2 },
    { text: 'How one class makes many objects in Python', step: 4 },
    { text: 'Class vs object, and why changing one object leaves the others alone', step: 6 },
    { text: 'The follow-ups: does a class take memory, and must we create objects?', step: 7 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // 1. one blueprint, many houses
    s.block('bp', 200, 330, { w: 170, d: 170, h: 6, tone: 'blueprint', label: 'class House', size: 18 });
    s.block('h1', 470, 250, { w: 80, d: 64, h: 40, label: 'h1', size: 15, side: '1 floor' });
    s.block('h2', 590, 320, { w: 80, d: 64, h: 70, tone: 'accent', label: 'h2', size: 15, side: '2 floors' });
    s.block('h3', 710, 390, { w: 80, d: 64, h: 100, tone: 'dark', label: 'h3', size: 15, side: '3 floors' });
    s.arrow('aBuild', 'bp', 'h2', { kind: 'flow', label: 'build' });
    s.tag('tCls', 200, 462, 'Class: the plan, drawn once', 'note');
    s.tag('tObj', 590, 470, 'Objects: real houses built from it', 'accent');
    s.tag('tVals', 400, 522, 'Same plan, different values: floors and colour', 'plain');
    // 2. one object: state, behaviour, identity
    s.obj('car', 400, 215, { name: 'car1', cls: 'Car', fields: [['colour', '"Red"'], ['speed', '0'], ['fuel', '30']], w: 230 });
    s.tag('lState', 152, 215, 'STATE: attribute values', 'accent');
    s.link('lkS', [252, 215], [284, 215], { dashed: true });
    s.tag('lId', 648, 215, 'IDENTITY: this one car', 'accent');
    s.link('lkI', [516, 215], [553, 215], { dashed: true });
    s.tag('mStart', 285, 340, 'start()', 'code');
    s.tag('mAcc', 400, 340, 'accelerate()', 'code');
    s.tag('mBrake', 515, 340, 'brake()', 'code');
    s.link('lkM1', [330, 270], [292, 324], { dashed: true });
    s.link('lkM2', [400, 270], [400, 324], { dashed: true });
    s.link('lkM3', [470, 270], [508, 324], { dashed: true });
    s.tag('lBeh', 400, 395, 'BEHAVIOUR: methods it can run', 'accent');
    s.tag('carRule', 400, 470, 'accelerate() changed speed: behaviour changes state', 'good');
    // 3 (and recap). one class, many objects
    s.cls('clsS', 400, 150, { name: 'Student', fields: ['+ name: str', '+ marks: int'], methods: ['+ result()'], w: 170 });
    s.obj('o1', 160, 390, { name: 's1', cls: 'Student', fields: [['name', '"Aarav"'], ['marks', '72']], w: 170 });
    s.obj('o2', 400, 390, { name: 's2', cls: 'Student', fields: [['name', '"Diya"'], ['marks', '35']], w: 170 });
    s.obj('o3', 640, 390, { name: 's3', cls: 'Student', fields: [['name', '"Kabir"'], ['marks', '88']], w: 170 });
    s.arrow('i1', 'o1', 'clsS', { kind: 'uses' });
    s.arrow('i2', 'o2', 'clsS', { kind: 'uses', label: 'instance of' });
    s.arrow('i3', 'o3', 'clsS', { kind: 'uses' });
    s.tag('tInst', 400, 482, 'Same attributes, different values in each object', 'note');
    s.tag('tInst2', 400, 524, 'Objects are made from the class, not stored inside it', 'plain');
    // 4. the code, with the objects appearing
    s.code('code', 222, 300, { lines: SCHOOL, title: 'school.py', size: 12.5 });
    s.obj('c1', 615, 150, { name: 's1', cls: 'Student', fields: [['name', '"Aarav"'], ['marks', '72']], w: 190 });
    s.obj('c2', 615, 270, { name: 's2', cls: 'Student', fields: [['name', '"Diya"'], ['marks', '35']], w: 190 });
    s.obj('c3', 615, 390, { name: 's3', cls: 'Student', fields: [['name', '"Kabir"'], ['marks', '88']], w: 190 });
    s.tag('cType', 615, 478, "type(s3) \u2192 <class '__main__.Student'>", 'code');
    s.tag('cIs', 615, 520, 'isinstance(s3, Student) \u2192 True', 'good');
    // 5. own state, own identity
    s.area('arL', 205, 300, 350, 360, 'OWN STATE');
    s.area('arR', 595, 300, 350, 360, 'OWN IDENTITY');
    s.tag('cmd1', 205, 172, 's1.marks = 90', 'code');
    s.obj('p1', 205, 262, { name: 's1', cls: 'Student', fields: [['name', '"Aarav"'], ['marks', '72']], w: 190 });
    s.obj('p2', 205, 377, { name: 's2', cls: 'Student', fields: [['name', '"Diya"'], ['marks', '35']], w: 190 });
    s.tag('own1', 205, 450, 'Only s1 changed', 'good');
    s.obj('pa', 595, 200, { name: 'a', cls: 'Student', fields: [['name', '"Aarav"'], ['marks', '72']], w: 190 });
    s.obj('pb', 595, 312, { name: 'b', cls: 'Student', fields: [['name', '"Aarav"'], ['marks', '72']], w: 190 });
    s.tag('isab', 595, 398, 'a is b  \u2192  False', 'code');
    s.tag('idt', 595, 450, 'Same values, two objects', 'good');
    // 6. class vs object
    s.grid('cmp', 400, 80, { cols: ['', 'Class', 'Object'], w: [130, 280, 280], rh: 36, rows: [
      ['What it is', 'a blueprint (template)', 'an instance built from it'],
      ['How many', 'defined once', 'as many as you create'],
      ['Holds', 'the design: attributes + methods', 'its own attribute values'],
      ['Created with', 'the class keyword', 'calling it: Student("Aarav", 72)'],
      ['Real life', 'house plan, cookie cutter', 'a house, a cookie'],
      ['Memory', 'one copy of the methods', 'its own space for its data'],
    ] });
    s.tag('cmpNote', 400, 392, 'Class = the type \u00b7 Object = a value of that type', 'big');
    s.tag('cmpMis', 400, 452, 'Common mistake: objects are NOT parts of the class', 'bad');
    // 7. two follow-ups
    s.area('mA', 205, 300, 350, 380, 'DOES A CLASS TAKE MEMORY?');
    s.block('mCls', 205, 255, { w: 130, d: 90, h: 44, tone: 'dark', label: 'Student', size: 16, side: 'methods, once' });
    s.block('mO1', 125, 408, { w: 92, d: 56, h: 24, label: 's1', size: 15, side: 'own data', sideSize: 12 });
    s.block('mO2', 285, 408, { w: 92, d: 56, h: 24, label: 's2', size: 15, side: 'own data', sideSize: 12 });
    s.arrow('mL1', 'mO1', 'mCls', { kind: 'uses' });
    s.arrow('mL2', 'mO2', 'mCls', { kind: 'uses' });
    s.tag('mT', 205, 468, "type(Student) \u2192 <class 'type'>", 'code');
    s.area('oA', 595, 300, 350, 380, 'MUST WE CREATE OBJECTS?');
    s.cls('taxC', 595, 225, { name: 'Tax', fields: [{ t: '+ rate = 18', st: true }], methods: [{ t: '+ gst(amount)', st: true }], w: 180 });
    s.tag('oc1', 595, 330, 'Tax.gst(500)  \u2192  90', 'code');
    s.tag('oc2', 595, 385, 'No object was created', 'good');
    s.tag('oc3', 595, 440, 'Class-level data and methods: Lessons 6, 7', 'plain');
    // 8. interview staircase
    s.tag('say', 400, 170, '"A class is a blueprint; an object is an instance of it"', 'big');
    s.block('st1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Class', size: 20 });
    s.block('st2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'Object', size: 20 });
    s.block('st3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'Example', size: 20 });
    s.block('st4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'Difference', size: 20 });
    s.tag('sayTip', 400, 522, 'Define both, give one example, state the difference, then stop', 'plain');
    // 9. exam corner: IBPS SO 2025
    s.tag('eq', 400, 72, 'IBPS SO 2025: which is the correct definition of a class?', 'title');
    s.tag('e1', 400, 128, '(a) An instance');
    s.tag('e2', 400, 174, '(b) A type that defines properties and behaviours');
    s.tag('e3', 400, 220, '(c) A collection of functions only');
    s.tag('e4', 400, 266, '(d) A set of method signatures only');
    s.tag('e5', 400, 312, '(e) A holder for variables only');
    s.tag('eAns', 400, 376, 'Answer: (b), a type with properties and behaviours', 'big');
    s.tag('eTrap', 400, 428, 'Trap: "an instance" describes an object, not a class', 'plain');
    s.tag('eWhere', 400, 500, 'Also in the syllabus of SEBI Grade A (IT) and UGC NET CS', 'good');
    // 10. recap
    s.tag('sum', 400, 52, 'Class = blueprint \u00b7 Object = instance with its own values', 'big');
    s.tag('next', 400, 528, 'Next: Lesson 3, Your First Class', 'accent');
  },
  steps: [
    { short: 'Blueprint', kind: 'concept',
      title: 'A class is a blueprint; objects are built from it',
      body: [
        'Before houses are built, an architect draws one **blueprint**: how many floors, where the doors go. The blueprint is not a house, and nobody can live in it. But from that one plan, a builder can make many real houses.',
        'In programming, a **class** is that blueprint. It describes what every object of its kind will have and what it can do. An **object** is one real thing built from the class.',
      ],
      blocks: [
        { type: 'table', head: ['Class (the plan)', 'Objects (real things built from it)'], rows: [
          ['`Car`', 'your red Swift, my white Nexon'],
          ['`Student`', 'Aarav, Diya, Kabir'],
          ['`BankAccount`', 'Priya\u2019s account, Rahul\u2019s account'],
          ['`House` plan', 'house no. 1, house no. 2, house no. 3'],
        ], caption: 'Interviewers usually ask for a real-life example. Keep one ready.' },
        { type: 'callout', tone: 'real', title: 'Another picture: a cookie cutter', text: 'One **cookie cutter** (the class) makes many **cookies** (the objects). Every cookie has the same shape, but each can get its own icing: same design, different values.' },
      ],
      async run(s, a) {
        s.setText('title', 'One blueprint, many houses'); s.show('title');
        s.show('bp');
        await s.wait(700, a);
        s.show('aBuild');
        for (const h of ['h1', 'h2', 'h3']) { await s.wait(450, a); s.show(h); }
        await s.wait(400, a);
        ON(s, ['tCls', 'tObj', 'tVals']);
      } },
    { short: 'Object', kind: 'concept',
      title: 'An object has state, behaviour and identity',
      body: [
        'Think of one real car. It has **state**: its colour, its speed, the fuel left. It has **behaviour**: it can start, speed up and brake. And it has **identity**: it is *this* car, not the one parked next to it, even if both are red.',
        'Every object in a program has the same three things. Its state is kept in **attributes**, which are the object\u2019s own variables. Its behaviour comes from **methods**, which are functions that belong to the object.',
      ],
      blocks: [
        { type: 'table', head: ['Part', 'Meaning', 'Car example'], rows: [
          ['State', 'the values it holds now (attributes)', 'colour = "Red", speed = 0'],
          ['Behaviour', 'what it can do (methods)', '`start()`, `brake()`'],
          ['Identity', 'which one it is; unique to each object', 'this car, not the next one'],
        ] },
        { type: 'callout', tone: 'insight', text: 'Calling a method can change the state: after `accelerate()`, the speed is no longer 0. Behaviour acts on the object\u2019s own data.' },
      ],
      async run(s, a) {
        OFF(s, S1);
        s.setText('title', 'An object: state + behaviour + identity');
        s.setField('car', 'speed', '0'); s.hl('mAcc', false);
        s.show('car');
        await s.wait(700, a);
        ON(s, ['lState', 'lkS']);
        await s.wait(700, a);
        ON(s, ['mStart', 'mAcc', 'mBrake', 'lkM1', 'lkM2', 'lkM3', 'lBeh']);
        await s.wait(800, a);
        s.hl('mAcc');
        s.setField('car', 'speed', '40');
        s.show('carRule');
        await s.wait(700, a);
        ON(s, ['lId', 'lkI']);
      } },
    { short: 'Many objects', kind: 'how',
      title: 'One class, many objects',
      body: [
        'Now take a school. The class `Student` says that every student has a `name` and `marks`, and can give a `result`. It is written once, and it can make as many students as we need.',
        'Making an object from a class is called **instantiation**, and the object is an **instance** of that class. Aarav, Diya and Kabir are three instances. They share one design, but each one holds its own values.',
      ],
      blocks: [
        { type: 'callout', tone: 'note', title: 'Words to know', text: '**Instantiate**: create an object from a class. **Instance**: an object of a class. "`s1` is an instance of `Student`" simply means `s1` is a `Student` object.' },
        { type: 'callout', tone: 'insight', text: 'Notice the picture: the objects are drawn *outside* the class, each with an arrow back to it. The class only describes them; it does not hold them.' },
      ],
      async run(s, a) {
        s.hl('mAcc', false);
        OFF(s, S2);
        s.setText('title', 'One class, many objects');
        s.show('clsS');
        await s.wait(700, a);
        for (const [o, i] of [['o1', 'i1'], ['o2', 'i2'], ['o3', 'i3']]) { s.show(o); s.show(i); await s.wait(600, a); }
        ON(s, ['tInst', 'tInst2']);
      } },
    { short: 'In Python', kind: 'code',
      title: 'Classes and objects in Python',
      body: [
        'In Python you write a class with the `class` keyword. Inside it, a special method called `__init__` runs each time an object is made, and stores that object\u2019s values. `self` means "this object". Lesson 3 explains `self`, and Lesson 5 explains `__init__`.',
        'To make an object, call the class like a function. Each call builds a new object. Use a dot to reach its values and methods, and `type()` or `isinstance()` to check which class it came from.',
      ],
      blocks: [
        { type: 'code', file: 'school.py', lines: SCHOOL, output: ['Aarav Pass', 'Diya Fail', "<class '__main__.Student'>", 'True'], caption: '`__main__` is the name Python gives the file you run, so `__main__.Student` means "the `Student` class from this file".' },
        { type: 'callout', tone: 'java', text: 'Java creates an object with `new`: `Student s1 = new Student("Aarav", 72);`. C++ can simply write `Student s1("Aarav", 72);`. Python has no `new` keyword: you call the class directly.' },
      ],
      async run(s, a) {
        OFF(s, S3);
        s.setText('title', 'The Student class in Python');
        s.show('code');
        for (const [ln, card] of [[1, null], [[2, 3, 4], null], [[6, 7, 8, 9], null], [11, 'c1'], [12, 'c2'], [13, 'c3'], [[14, 15], null], [16, 'cType'], [17, 'cIs']]) {
          s.line('code', ln);
          if (card) s.show(card);
          await s.wait(1000, a);
        }
      } },
    { short: 'Own data', kind: 'example',
      title: 'Each object keeps its own data and its own identity',
      body: [
        'Because every object holds its own values, changing one object does not touch the others. If Aarav\u2019s marks become 90, Diya still has 35. The class did not change; only that one object did.',
        'Identity works the same way. Make two students who are both called Aarav, with 72 marks. Their values match, yet they are two separate objects. Python\u2019s `is` checks whether two names point to the very same object; Lesson 4 covers it.',
      ],
      blocks: [
        { type: 'code', file: 'own_data.py', lines: OWN, output: ['90 35', 'True', 'False'], caption: 'Equal values (`True`) but not the same object (`False`).' },
        { type: 'callout', tone: 'mistake', text: '"Changing one object changes all objects of that class." No: attributes set through `self` belong to one object only. (Attributes shared by the whole class exist too; Lesson 6 covers them.)' },
      ],
      async run(s, a) {
        s.line('code', null);
        OFF(s, S4);
        s.setText('title', 'Own state, own identity');
        s.setField('p1', 'marks', '72'); s.mark('p2', null); s.mark('isab', null);
        ON(s, ['arL', 'arR', 'p1', 'p2']);
        await s.wait(700, a);
        s.show('cmd1');
        await s.wait(700, a);
        s.setField('p1', 'marks', '90');
        s.mark('p2', 'good');
        s.show('own1');
        await s.wait(900, a);
        ON(s, ['pa', 'pb']);
        await s.wait(800, a);
        s.show('isab'); s.mark('isab', 'bad');
        s.show('idt');
      } },
    { short: 'Class vs object', kind: 'compare',
      title: 'Class vs object',
      body: [
        'A class is a **plan**: it is written once, and it says which attributes and methods its objects will have. An object is a **real thing made from that plan**: you can make as many as you need, and each one holds its own values.',
        'A short way to remember it: the class is the type, and the object is a value of that type. `Student` is a class; `s1` is an object.',
      ],
      blocks: [
        { type: 'table', head: ['', 'Class', 'Object'], rows: [
          ['What it is', 'A blueprint or template', 'An instance built from the class'],
          ['How many', 'Defined once', 'As many as you create'],
          ['Holds', 'The design: attribute names and methods', 'Its own attribute values (state)'],
          ['Created with', 'The `class` keyword', 'Calling the class: `Student("Aarav", 72)`'],
          ['Real life', 'House plan, cookie cutter', 'A house, a cookie'],
          ['Memory', 'Methods stored once', 'Each object gets space for its own data'],
        ] },
        { type: 'callout', tone: 'mistake', text: '"An object is a part of its class." No. The class only describes objects; it does not contain them. Each object is separate and remembers which class made it.' },
      ],
      run(s) {
        s.mark('p2', null); s.mark('isab', null);
        OFF(s, S5);
        s.setText('title', 'Class vs object');
        ON(s, S6);
      } },
    { short: 'Follow-ups', kind: 'concept',
      title: 'Two follow-ups: memory, and "must we create objects?"',
      body: [
        '**Does a class occupy memory?** The usual C++ and Java answer: a class is only a plan, so no memory is set aside for its data until you create objects. In Python the class is itself an object, made once when the `class` line runs. It stores the methods; each instance stores only its own data.',
        '**Must we create objects?** No. Data and methods that belong to the class can be used without any object.',
      ],
      blocks: [
        { type: 'code', file: 'memory.py', lines: MEMORY, output: ["<class 'type'>", "{'name': 'Aarav', 'marks': 72}", 'True'], caption: 'The class `Student` is an object of type `type`. `s1` stores only its own data (`__dict__` holds an object\u2019s attributes); the method `result` lives once, in the class.' },
        { type: 'code', file: 'no_object.py', lines: NO_OBJECT, output: ['18 90'], caption: 'No object is made: `rate` and `gst()` belong to the class itself (Lessons 6 and 7). Java\u2019s `Math.sqrt()` works the same way.' },
        { type: 'callout', tone: 'cpp', text: 'Exams ask the memory question in C++ with `sizeof`: an object holds only its data members, so member functions add nothing to its size. One `int` plus three functions gives 4 on g++; an empty class gives 1. Both programs are in the bank.' },
      ],
      async run(s, a) {
        OFF(s, S6);
        s.setText('title', 'Two classic follow-up questions');
        ON(s, ['mA', 'mCls']);
        await s.wait(600, a);
        ON(s, ['mO1', 'mO2', 'mL1', 'mL2']);
        await s.wait(700, a);
        s.show('mT');
        await s.wait(700, a);
        ON(s, ['oA', 'taxC']);
        await s.wait(700, a);
        ON(s, ['oc1', 'oc2', 'oc3']);
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "What is a class?" and "What is an object?"',
      body: [
        'Answer each one in a sentence or two, then add an example. A class is a blueprint that groups attributes and methods. An object is an instance of a class, with its own state. Then give the blueprint and houses, or the Student example.',
        'If they ask for the difference, say that the class is defined once, objects are created from it as many times as needed, and each object holds its own values.',
      ],
      blocks: [
        { type: 'say', title: 'Definition: class', text: 'A class is a user-defined blueprint, or template, that describes the attributes (data) and methods (behaviour) its objects will have. It is defined once, with the class keyword.' },
        { type: 'say', title: 'Definition: object', text: 'An object is an instance of a class: one real entity created from it, with its own state, the behaviour defined by the class, and its own identity.' },
        { type: 'say', title: '30-second answer', text: 'A class is a blueprint, and an object is a thing built from it. For example, Student is a class that says every student has a name and marks and can give a result. Aarav and Diya are objects of Student: the same structure with different values, and changing Aarav\u2019s marks does not change Diya\u2019s. The class is written once, and we can create as many objects as we need. In Python we create one by calling the class, like Student("Aarav", 72).' },
        { type: 'qa', items: [
          { q: 'Give a real-life example of a class and an object.', a: '`Car` is a class: every car has a colour, a speed and fuel, and can start and brake. My red Swift and your white Nexon are objects. Others: a house plan and the houses; `BankAccount` and Priya\u2019s account.' },
          { q: 'Does a class occupy memory?', a: 'The usual C++/Java answer: no memory is set aside for a class\u2019s data until objects are created; each object then gets its own. In Python the class is itself an object, created once, holding the methods; each instance holds its own attributes.' },
          { q: 'Is it always necessary to create objects from a class?', a: 'No. Class-level data and methods (static in Java and C++, class attributes and `@staticmethod` in Python) are used through the class name with no object, like Java\u2019s `Math.sqrt()`. Abstract classes cannot be instantiated at all (Lesson 23).' },
          { q: 'What are state, behaviour and identity?', a: 'State: the current values of its attributes. Behaviour: what its methods do. Identity: what makes it one particular object, separate from all others, even ones with the same values.' },
          { q: 'What is an instance? What is instantiation?', a: 'An instance is an object made from a class. Instantiation is the act of creating it; in Python you call the class: `Student("Aarav", 72)`.' },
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
      title: 'Exam corner: class and object in govt and bank exams',
      body: [
        'Government and bank IT exams test this topic with one-line definitions. The IBPS SO 2025 paper asked which option correctly defines a class. The answer is a type that defines properties and behaviours.',
        'The trap is the option "an instance": that describes an object, not a class. Exam options often swap the two words, so read each one slowly.',
      ],
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where this is tested (research, Dec 2026)', text: '**SEBI Grade A (IT) 2025** syllabus lists "Class and object" under Programming Concepts. **UGC NET CS** Unit 3 lists "Class, Object" (OOP) and "Class and Objects" (C++). **IBPS SO IT Officer 2025** (memory-based paper) asked for the definition of a class. Capgemini\u2019s online test pattern (PrepInsta) has a "Classes and Objects" topic with 0 to 5 questions.' },
        { type: 'callout', tone: 'tip', text: 'Keep one exam line for each. **Class**: a user-defined type (blueprint) with data members and member functions. **Object**: an instance of a class, a variable of that type.' },
      ],
      async run(s, a) {
        OFF(s, [...S8, 'title']);
        ON(s, ['eq', ...OPTS]);
        await s.wait(900, a);
        s.mark('e2', 'good');
        ['e1', 'e3', 'e4', 'e5'].forEach(o => s.mark(o, 'dim'));
        ON(s, ['eAns', 'eTrap']);
        await s.wait(600, a);
        s.show('eWhere');
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'A class is a blueprint that describes attributes and methods. An object is an instance built from it, with its own state, the class\u2019s behaviour, and its own identity. One class can make many objects, and changing one does not change the others.',
        'In Python you create an object by calling the class, and check its class with `type()` or `isinstance()`. Remember that a Python class is an object too.',
      ],
      blocks: [
        { type: 'checklist', items: [
          '**Class** = blueprint: defines attributes (data) and methods (behaviour), written once.',
          '**Object** = instance of a class: its own **state**, the class\u2019s **behaviour**, its own **identity**.',
          'One class, many objects; each keeps **its own values**. Objects are not parts of the class.',
          'Python: create with `Student("Aarav", 72)`; check with `type(s1)` and `isinstance(s1, Student)`.',
          'Memory: methods live once in the class; each object stores only its own data. Class-level members need no object.',
        ] },
      ],
      run(s) {
        OPTS.forEach(o => s.mark(o, null));
        OFF(s, S9);
        ON(s, ['sum', ...S3.filter(i => i !== 'tInst' && i !== 'tInst2'), 'next']);
      } },
  ],
});
})();

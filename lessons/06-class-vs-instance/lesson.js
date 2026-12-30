/* Lesson 6: Class Attributes vs Instance Attributes.
 * Sources: notes/research/R2 (static vs instance members: 4 of 16 general lists, 3 of 3 C++ lists, 3 of 4 Java lists,
 * both Python lists; types of variables: 4 of 16), R3 (UGC NET Dec 2025 Q17 and Jan 2025 Q21 on static members;
 * C++ pattern P5, static counter with a destructor), R4 (misconception M9 "static means constant"; M3 draw the class
 * once and the objects separately). The shared-list trap follows the Python tutorial's Dog / tricks example.
 * Every program here was run.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));
const OFF = (s, ids) => ids.forEach(i => s.hide(i));
/* change the text of a row in a class card (cls rows have no setter in the engine) */
const setRow = (s, part, text) => { s.items[part].g.querySelector('text').textContent = text; s.flash(part); };

const S1 = ['o1', 'o2', 'o3', 'w1', 'w2', 'w3'];
const S2 = ['cS', 'i1', 'i2', 'i3', 'ar1', 'ar2', 'ar3'];
const S2T = ['tCls', 'tObj'];
const S3T = ['l1', 'l2', 'l3'];
const S4 = ['code4', 'cCnt', 'n1', 'n2', 'n3', 'ar4a', 'ar4b', 'ar4c', 'cnt4', 'out4'];
const S5 = ['code5', 'c5', 'a5pre', 'd5pre', 'a5', 'd5', 'ar5a', 'ar5b', 't5a', 't5b', 't5c'];
const S6 = ['c6', 'dg1', 'dg2', 'ar6a', 'ar6b', 'rd6', 't6a', 't6b'];
const S7 = ['g7', 'g7b', 't7'];
const S8 = ['say8', 'clsB', 'obB1', 'obB2', 'obB3', 'lk8a', 'lk8b', 'lk8c', 'tag8a', 'tag8b'];
const S9 = ['code9', 'x1', 'x2', 'x3', 'x4', 'x5'];

const SHARED = [
  'class Student:',
  '    school = "Green Valley"',
  '',
  '    def __init__(self, name, marks):',
  '        self.name = name',
  '        self.marks = marks',
  '',
  'a = Student("Aarav", 72)',
  'd = Student("Diya", 85)',
  'print(a.school, "|", d.school)',
  'print(a.name, "|", d.name)',
  'print(Student.school)',
];
const COUNT = [
  'class Student:',
  '    count = 0',
  '',
  '    def __init__(self, name):',
  '        self.name = name',
  '        Student.count += 1',
  '',
  'a = Student("Aarav")',
  'd = Student("Diya")',
  'k = Student("Kabir")',
  'print(Student.count)',
];
const BUG = [
  'class Student:',
  '    count = 0',
  '',
  '    def __init__(self, name):',
  '        self.name = name',
  '        self.count += 1    # bug',
  '',
  'a = Student("Aarav")',
  'd = Student("Diya")',
  'print(Student.count)',
  'print(a.count, d.count)',
];
const CPP = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'class Obj {',
  'public:',
  '    static int n;      // one shared n',
  '    Obj()  { ++n; }    // made: +1',
  '    ~Obj() { --n; }    // destroyed: -1',
  '};',
  'int Obj::n = 0;        // defined once',
  '',
  'int main() {',
  '    Obj a, b;',
  '    {',
  '        Obj c;',
  '        cout << Obj::n << " ";',
  '    }   // c is destroyed here',
  '    cout << Obj::n << endl;',
  '    return 0;',
  '}',
];

OOP.lesson({
  id: 'class-vs-instance',
  summary: 'Where an attribute lives: in each object (instance attribute) or once on the class (class attribute, called static in Java and C++). Counting objects, how Python looks attributes up, and the two classic traps.',
  minutes: 14,
  askedAs: [
    { q: '"What is the difference between static and instance members in OOP?"', src: 'GUVI OOP Interview Questions Q12. Static vs instance members are on 4 of 16 general lists, 3 of 3 C++ lists, 3 of 4 Java lists and both Python lists.' },
    { q: '"What are the types of variables in OOP?"', src: 'Tpoint Tech "Top 40 OOPs Interview Questions" Q37; on 4 of 16 general lists' },
  ],
  goals: [
    { text: 'Why some data should be stored once, on the class', step: 1 },
    { text: 'Class attributes vs instance attributes, and how Python finds them', step: 3 },
    { text: 'Counting objects with a class attribute', step: 4 },
    { text: 'The two traps: assigning through self, and a shared list', step: 5 },
    { text: 'static in Java and C++, and why static does not mean constant', step: 7 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // 1: the same value copied into every object
    s.obj('o1', 150, 225, { name: 'a', cls: 'Student', fields: [['name', '"Aarav"'], ['marks', '72'], ['school', '"Green Valley"']] });
    s.obj('o2', 400, 225, { name: 'd', cls: 'Student', fields: [['name', '"Diya"'], ['marks', '85'], ['school', '"Green Valley"']] });
    s.obj('o3', 650, 225, { name: 'k', cls: 'Student', fields: [['name', '"Kabir"'], ['marks', '64'], ['school', '"Green Valley"']] });
    s.tag('w1', 400, 345, 'The same value is stored three times', 'bad');
    s.tag('w2', 400, 400, 'School renamed: updated in two objects, the third was missed', 'bad');
    s.tag('w3', 400, 470, 'Data that is the same for all objects belongs in ONE place', 'accent');
    // 2-3: one class attribute on the class, instance attributes in each object
    s.cls('cS', 400, 130, { name: 'Student', fields: [{ t: 'school = "Green Valley"', st: true }], methods: ['__init__(self, name, marks)'] });
    s.obj('i1', 150, 330, { name: 'a', cls: 'Student', fields: [['name', '"Aarav"'], ['marks', '72']] });
    s.obj('i2', 400, 330, { name: 'd', cls: 'Student', fields: [['name', '"Diya"'], ['marks', '85']] });
    s.obj('i3', 650, 330, { name: 'k', cls: 'Student', fields: [['name', '"Kabir"'], ['marks', '64']] });
    s.arrow('ar1', 'i1', 'cS', { kind: 'uses' });
    s.arrow('ar2', 'i2', 'cS', { kind: 'uses' });
    s.arrow('ar3', 'i3', 'cS', { kind: 'uses' });
    s.tag('tCls', 645, 130, 'Stored once, on the class', 'accent');
    s.tag('tObj', 400, 430, 'name and marks: stored in each object', 'plain');
    s.packet('pkA', 'a.school ?');
    s.tag('l1', 150, 425, '1. Not in a', 'bad');
    s.tag('l2', 645, 130, '2. Found in Student', 'good');
    s.tag('l3', 420, 480, 'Student.school = "Blue Hills"  ->  every object sees it', 'good');
    // 4: counting objects
    s.code('code4', 190, 290, { lines: COUNT, title: 'count.py', size: 12.5 });
    s.cls('cCnt', 560, 115, { name: 'Student', fields: [{ t: 'count = 0', st: true }], methods: ['__init__(self, name)'] });
    s.obj('n1', 410, 300, { name: 'a', cls: 'Student', fields: [['name', '"Aarav"']] });
    s.obj('n2', 560, 300, { name: 'd', cls: 'Student', fields: [['name', '"Diya"']] });
    s.obj('n3', 710, 300, { name: 'k', cls: 'Student', fields: [['name', '"Kabir"']] });
    s.arrow('ar4a', 'n1', 'cCnt', { kind: 'uses' });
    s.arrow('ar4b', 'n2', 'cCnt', { kind: 'uses' });
    s.arrow('ar4c', 'n3', 'cCnt', { kind: 'uses' });
    s.tag('cnt4', 560, 395, 'One counter on the class, shared by all', 'accent');
    s.tag('out4', 560, 450, 'print(Student.count)  ->  3', 'code');
    // 5: the self.count trap (two versions of each object card: before and after the bad line)
    s.code('code5', 190, 290, { lines: BUG, title: 'bug.py', size: 12.5 });
    s.cls('c5', 575, 110, { name: 'Student', fields: [{ t: 'count = 0', st: true }], methods: ['__init__(self, name)'] });
    s.obj('a5', 470, 320, { name: 'a', cls: 'Student', fields: [['name', '"Aarav"'], ['count', '1']] });
    s.obj('d5', 680, 320, { name: 'd', cls: 'Student', fields: [['name', '"Diya"'], ['count', '1']] });
    s.obj('a5pre', 470, 309.5, { name: 'a', cls: 'Student', fields: [['name', '"Aarav"']] });
    s.obj('d5pre', 680, 309.5, { name: 'd', cls: 'Student', fields: [['name', '"Diya"']] });
    s.arrow('ar5a', 'a5', 'c5', { kind: 'uses' });
    s.arrow('ar5b', 'd5', 'c5', { kind: 'uses' });
    s.packet('pk5', 'reads 0', 'cream');
    s.tag('t5a', 575, 420, 'self.count += 1 reads 0 from the class ...', '');
    s.tag('t5b', 575, 462, '... then writes a NEW count = 1 into the object', 'bad');
    s.tag('t5c', 575, 510, 'Fix: change it through the class: Student.count += 1', 'good');
    // 6: the shared list trap (card built with its longest text, then reset)
    s.cls('c6', 400, 115, { name: 'Dog', fields: [{ t: "tricks = ['roll over', 'play dead']", st: true }], methods: ['add_trick(self, trick)'] });
    s.obj('dg1', 200, 300, { name: 'd1', cls: 'Dog', fields: [['name', '"Tommy"']] });
    s.obj('dg2', 600, 300, { name: 'd2', cls: 'Dog', fields: [['name', '"Bruno"']] });
    s.arrow('ar6a', 'dg1', 'c6', { kind: 'uses' });
    s.arrow('ar6b', 'dg2', 'c6', { kind: 'uses' });
    s.packet('pk6a', 'roll over');
    s.packet('pk6b', 'play dead');
    s.tag('rd6', 400, 390, 'd1.tricks is d2.tricks  ->  True', 'code');
    s.tag('t6a', 400, 440, 'One list on the class: every dog shares it', 'bad');
    s.tag('t6b', 400, 495, 'Fix: self.tricks = [] inside __init__ gives each dog its own list', 'good');
    // 7: comparison grid + "static is not constant" grid
    s.grid('g7', 400, 66, { cols: ['', 'Class attribute (static)', 'Instance attribute'], w: [140, 290, 290], rh: 31, rows: [
      ['Defined', 'in the class body', 'with self.x = ... (in __init__)'],
      ['Stored', 'once, on the class', 'in every object'],
      ['Shared?', 'yes, by all objects', 'no, each has its own'],
      ['Read with', 'Student.count or self.count', 'self.name or a.name'],
      ['Change with', 'Student.count = ...', 'self.name = ...'],
      ['Use for', 'counters, constants, defaults', 'each object\u2019s own data'],
    ] });
    s.grid('g7b', 400, 345, { title: 'Java: static does not mean constant', cols: ['', 'can change', 'cannot change (final)'], w: [190, 230, 260], rh: 33, rows: [
      ['one per object', 'double balance', 'final String holder'],
      ['one per class (static)', 'static int count', 'static final double RATE'],
    ] });
    s.tag('t7', 400, 485, 'static asks "whose is it?"  \u00b7  final asks "can it change?"', 'note');
    // 8: interview picture
    s.tag('say8', 400, 82, '"One copy on the class, or one copy per object"', 'big');
    s.block('clsB', 400, 265, { w: 190, d: 110, h: 44, tone: 'accent', label: 'Student', size: 19, side: 'count, school' });
    s.block('obB1', 170, 435, { w: 110, d: 80, h: 26, label: 'Aarav', size: 15, side: 'name, marks' });
    s.block('obB2', 400, 435, { w: 110, d: 80, h: 26, label: 'Diya', size: 15, side: 'name, marks' });
    s.block('obB3', 630, 435, { w: 110, d: 80, h: 26, label: 'Kabir', size: 15, side: 'name, marks' });
    s.link('lk8a', [400, 265], [170, 435], { dashed: true });
    s.link('lk8b', [400, 265], [400, 435], { dashed: true });
    s.link('lk8c', [400, 265], [630, 435], { dashed: true });
    s.tag('tag8a', 650, 215, 'class attributes: 1 shared copy', 'accent');
    s.tag('tag8b', 400, 515, 'instance attributes: a copy in every object', 'plain');
    // 9: exam corner, C++ static data member
    s.code('code9', 215, 290, { lines: CPP, lang: 'cpp', title: 'static_count.cpp', size: 12.5 });
    s.tag('x1', 590, 120, 'Output: 3 2', 'big');
    s.tag('x2', 590, 190, 'Inside { }: a, b, c alive  ->  n = 3', '');
    s.tag('x3', 590, 240, 'At }: c is destroyed  ->  n = 2', '');
    s.tag('x4', 590, 310, 'One n for the whole class', 'accent');
    s.tag('x5', 590, 400, 'UGC NET 2025: true / false on static members', 'note');
    // 10: recap
    s.tag('sum', 400, 445, 'Class attribute: one shared copy  \u00b7  Instance attribute: one per object', 'accent');
    s.tag('next', 400, 505, 'Next: Lesson 7, @classmethod vs @staticmethod', 'plain');
  },
  steps: [
    { short: 'Shared data', kind: 'why',
      title: 'Some data is the same for every object',
      body: [
        'Each student has their own name and marks. But Aarav, Diya and Kabir all study at the same school. If we store `school` inside every object, the same value is copied into each one.',
        'Now the school changes its name. We must update every object, and if we miss one, the data disagrees. Data that is the same for all objects should live in **one place**.',
      ],
      blocks: [
        { type: 'code', file: 'copies.py', lines: ['class Student:', '    def __init__(self, name, school):', '        self.name = name', '        self.school = school', '', 'a = Student("Aarav", "Green Valley")', 'd = Student("Diya", "Green Valley")', 'a.school = "Blue Hills"  # only a', 'print(a.school, "|", d.school)'], output: ['Blue Hills | Green Valley'], caption: 'Each object has its own copy of `school`, so a change to one copy does not reach the others.' },
        { type: 'callout', tone: 'insight', text: 'The attributes you set with `self` in `__init__` (Lessons 3 and 5) are stored **per object**. This lesson adds the other kind: an attribute stored **once, on the class**, and shared by all its objects.' },
      ],
      async run(s, a) {
        s.setText('title', 'Every object stores its own copy of school');
        ON(s, ['title', 'o1', 'o2', 'o3']);
        ['o1', 'o2', 'o3'].forEach(o => s.mark(o + '.school', 'hl'));
        await s.wait(700, a);
        s.show('w1');
        await s.wait(900, a);
        s.setField('o1', 'school', '"Blue Hills"');
        s.setField('o2', 'school', '"Blue Hills"');
        s.mark('o3.school', 'bad');
        s.show('w2');
        await s.wait(900, a);
        s.show('w3');
      } },
    { short: 'Class attribute', kind: 'concept',
      title: 'A class attribute is stored once, on the class',
      body: [
        'A **class attribute** is a variable written directly in the class body, outside every method. Python stores it **once, on the class**, and every object can read it.',
        'An **instance attribute** is set through `self`, usually in `__init__`, so each object gets its own copy. Here `school` is a class attribute shared by all students, while `name` and `marks` belong to each student.',
      ],
      blocks: [
        { type: 'code', file: 'shared.py', lines: SHARED, output: ['Green Valley | Green Valley', 'Aarav | Diya', 'Green Valley'], caption: 'Both objects read the one `school`. It can also be read through the class itself: `Student.school`.' },
        { type: 'callout', tone: 'note', title: 'Other names for it', text: '**Class variable**, and in Java or C++ a **static** member. In UML class diagrams a class attribute is **underlined**, as on the stage.' },
      ],
      async run(s, a) {
        OFF(s, S1);
        s.setText('title', 'One class attribute, shared by every object');
        ON(s, ['cS']);
        await s.wait(600, a);
        for (const k of ['1', '2', '3']) { ON(s, ['i' + k, 'ar' + k]); await s.wait(400, a); }
        s.mark('cS.f0', 'hl');
        ON(s, S2T);
      } },
    { short: 'Lookup', kind: 'how',
      title: 'Python looks in the object first, then in the class',
      body: [
        'When you write `a.school`, Python first looks in the object `a` itself. Each object keeps its own attributes in a dictionary called `__dict__`. `school` is not there, so Python looks next in the class, finds it, and returns it.',
        'Because there is only one copy, changing it **through the class**, as in `Student.school = "Blue Hills"`, changes what every object sees, all at once.',
      ],
      blocks: [
        { type: 'code', file: 'lookup.py', lines: ['class Student:', '    school = "Green Valley"', '', '    def __init__(self, name, marks):', '        self.name = name', '        self.marks = marks', '', 'a = Student("Aarav", 72)', 'print(a.__dict__)', 'print("school" in a.__dict__)', 'print("school" in Student.__dict__)', 'Student.school = "Blue Hills"', 'print(a.school)'], output: ["{'name': 'Aarav', 'marks': 72}", 'False', 'True', 'Blue Hills'], caption: '`a.__dict__` holds only the instance attributes. `school` lives in the class\u2019s own `__dict__`.' },
        { type: 'steps', items: ['Look in the object\u2019s own `__dict__`.', 'Not found? Look in its class.', 'Still not found? `AttributeError` (with inheritance, the parent classes are searched first: Lesson 15).'] },
      ],
      async run(s, a) {
        OFF(s, S2T);
        s.mark('cS.f0', null);
        s.setText('title', 'Finding a.school: the object first, then the class');
        s.at('pkA', [150, 480]); s.show('pkA');
        await s.move('pkA', [[150, 480], [150, 330]], 900, a);
        s.mark('i1.name', 'dim'); s.mark('i1.marks', 'dim');
        s.show('l1');
        await s.wait(800, a);
        await s.move('pkA', [[150, 330], [400, 130]], 1100, a);
        s.hide('pkA');
        s.mark('i1.name', null); s.mark('i1.marks', null);
        s.mark('cS.f0', 'good');
        s.show('l2');
        await s.wait(1000, a);
        setRow(s, 'cS.f0', 'school = "Blue Hills"');
        s.mark('cS.f0', 'hl');
        s.show('l3');
      } },
    { short: 'Counting', kind: 'code',
      title: 'Counting objects with a class attribute',
      body: [
        'A classic use is counting how many objects have been made. `count` starts at zero on the class, and `__init__` adds one every time a new student is created.',
        'Notice the line `Student.count += 1`. It names the **class**, so it changes the one shared counter. After three students, `Student.count` is 3, and any object, like `a.count`, reads the same 3.',
      ],
      blocks: [
        { type: 'code', file: 'count.py', lines: ['class Student:', '    count = 0', '', '    def __init__(self, name):', '        self.name = name', '        Student.count += 1', '', 'print(Student.count)', 'a = Student("Aarav")', 'd = Student("Diya")', 'k = Student("Kabir")', 'print(Student.count)', 'print(a.count)'], output: ['0', '3', '3'], caption: 'The class attribute exists before any object is made, so `Student.count` prints 0 first.' },
        { type: 'callout', tone: 'real', text: 'Real code uses the same idea for an **account number generator**: each new `BankAccount` takes the next number from a counter kept on the class.' },
      ],
      async run(s, a) {
        OFF(s, [...S2, ...S3T, 'pkA']);
        s.setText('title', 'count lives on the class; __init__ adds one');
        setRow(s, 'cCnt.f0', 'count = 0');
        ON(s, ['code4', 'cCnt']);
        s.line('code4', [1, 2]);
        await s.wait(900, a);
        const objs = [['n1', 'ar4a', 8], ['n2', 'ar4b', 9], ['n3', 'ar4c', 10]];
        for (let k = 0; k < objs.length; k++) {
          const [o, ar, ln] = objs[k];
          s.line('code4', ln);
          await s.wait(600, a);
          s.line('code4', 6);
          ON(s, [o, ar]);
          setRow(s, 'cCnt.f0', 'count = ' + (k + 1));
          await s.wait(800, a);
        }
        s.line('code4', 11, 'good');
        s.mark('cCnt.f0', 'hl');
        ON(s, ['cnt4', 'out4']);
      } },
    { short: 'self trap', kind: 'mistake',
      title: 'The trap: assigning through self creates a new attribute',
      body: [
        'Here is the classic bug: `self.count += 1` instead of `Student.count += 1`. Python first **reads** `self.count`, finds 0 on the class, and adds 1. Then it **assigns** the result to `self.count`, and assigning through an object always creates an attribute **on that object**.',
        'So every student gets its own `count` of 1, which hides the class attribute, and `Student.count` stays 0.',
      ],
      blocks: [
        { type: 'code', file: 'bug.py', lines: [...BUG, 'print(a.__dict__)'], output: ['0', '1 1', "{'name': 'Aarav', 'count': 1}"], caption: '`count` is now inside `a.__dict__`: an instance attribute that **shadows** (hides) the class attribute.' },
        { type: 'callout', tone: 'mistake', text: '**Read** a class attribute through `self` if you like, but **change** it through the class name: `Student.count += 1`.' },
        { type: 'callout', tone: 'tip', title: 'When hiding is useful', text: 'A class attribute can act as a **default**: `Account.rate = 4` for everyone, and one senior-citizen account sets its own `senior.rate = 4.5`. Only that object changes. `del senior.rate` brings back the class value.' },
      ],
      async run(s, a) {
        OFF(s, S4);
        s.line('code4', null);
        s.setText('title', 'self.count += 1 makes a new count in each object');
        ON(s, ['code5', 'c5', 'a5pre', 'd5pre', 'ar5a', 'ar5b']);
        s.line('code5', 6, 'bad');
        await s.wait(800, a);
        s.at('pk5', s.p('c5.f0')); s.show('pk5');
        s.mark('c5.f0', 'hl');
        s.show('t5a');
        await s.move('pk5', [s.p('c5.f0'), [470, 290]], 1000, a);
        s.hide('pk5');
        OFF(s, ['a5pre', 'd5pre']);
        ON(s, ['a5', 'd5']);
        s.mark('a5.count', 'new'); s.mark('d5.count', 'new');
        s.show('t5b');
        await s.wait(900, a);
        s.line('code5', [10, 11], 'bad');
        s.mark('c5.f0', 'bad');
        s.show('t5c');
      } },
    { short: 'Shared list', kind: 'mistake',
      title: 'The trap with lists: a mutable class attribute is shared',
      body: [
        'A list as a class attribute causes a different bug. `tricks = []` sits on the class, so there is **one list** for all dogs. Calling `append` on `self.tricks` does not assign anything; it changes that shared list in place.',
        'Tommy learns "roll over", Bruno learns "play dead", and both dogs now know both tricks. The fix is to create the list in `__init__`, with `self.tricks = []`, so each dog gets its own.',
      ],
      blocks: [
        { type: 'code', file: 'tricks_bug.py', lines: ['class Dog:', '    tricks = []      # ONE list for all', '', '    def __init__(self, name):', '        self.name = name', '', '    def add_trick(self, trick):', '        self.tricks.append(trick)', '', 'd1 = Dog("Tommy")', 'd2 = Dog("Bruno")', 'd1.add_trick("roll over")', 'd2.add_trick("play dead")', 'print(d1.tricks)', 'print(d1.tricks is d2.tricks)'], output: ["['roll over', 'play dead']", 'True'] },
        { type: 'code', file: 'tricks_fixed.py', lines: ['class Dog:', '    def __init__(self, name):', '        self.name = name', '        self.tricks = []  # one per dog', '', '    def add_trick(self, trick):', '        self.tricks.append(trick)', '', 'd1 = Dog("Tommy")', 'd2 = Dog("Bruno")', 'd1.add_trick("roll over")', 'd2.add_trick("play dead")', 'print(d1.tricks)', 'print(d2.tricks)'], output: ["['roll over']", "['play dead']"] },
        { type: 'callout', tone: 'insight', text: 'Compare with the last step. **Assigning** through `self` creates a new instance attribute. **Changing** a mutable object in place (`append`) changes the one shared object.' },
      ],
      async run(s, a) {
        OFF(s, S5);
        s.line('code5', null);
        ['c5.f0', 'a5.count', 'd5.count'].forEach(p => s.mark(p, null));
        s.setText('title', 'tricks = [] on the class: one list for all dogs');
        setRow(s, 'c6.f0', 'tricks = []');
        ON(s, ['c6', 'dg1', 'dg2', 'ar6a', 'ar6b']);
        await s.wait(700, a);
        s.at('pk6a', [200, 300]); s.show('pk6a');
        await s.move('pk6a', [[200, 300], s.p('c6.f0')], 1100, a);
        s.hide('pk6a');
        setRow(s, 'c6.f0', "tricks = ['roll over']");
        await s.wait(500, a);
        s.at('pk6b', [600, 300]); s.show('pk6b');
        await s.move('pk6b', [[600, 300], s.p('c6.f0')], 1100, a);
        s.hide('pk6b');
        setRow(s, 'c6.f0', "tricks = ['roll over', 'play dead']");
        s.mark('c6.f0', 'bad');
        ON(s, ['rd6', 't6a']);
        await s.wait(900, a);
        s.show('t6b');
      } },
    { short: 'Compare', kind: 'compare',
      title: 'Class vs instance attributes, and static in Java and C++',
      body: [
        'Side by side: an instance attribute is set through `self` and stored in every object; a class attribute is written in the class body and stored once. Use class attributes for counters, constants and shared defaults.',
        'Java and C++ call this a **static** member. Static means "belongs to the class", not "cannot change": a static counter changes all the time. A constant in Java is **static final**.',
      ],
      blocks: [
        { type: 'table', head: ['', 'Class attribute (static)', 'Instance attribute'], rows: [
          ['Defined', 'In the class body', 'Through `self`, in `__init__`'],
          ['Stored', 'Once, on the class', 'In every object'],
          ['Shared?', 'Yes, by all objects', 'No, each object has its own'],
          ['Change it', 'Through the class name', 'Through `self` or the object'],
          ['Use for', 'Counters, constants, shared defaults', 'Each object\u2019s own data'],
        ] },
        { type: 'tabs', items: [
          { label: 'Python', file: 'count.py', lines: ['class Student:', '    count = 0               # shared', '', '    def __init__(self, name):', '        self.name = name    # per object', '        Student.count += 1', '', 'Student("Aarav")', 'Student("Diya")', 'print(Student.count)'], output: ['2'] },
          { label: 'Java', lang: 'java', file: 'Main.java', lines: ['class Student {', '    static int count = 0; // shared', '    String name;          // per object', '', '    Student(String name) {', '        this.name = name;', '        count++;', '    }', '}', '', 'public class Main {', '    public static void main(String[] a) {', '        new Student("Aarav");', '        new Student("Diya");', '        int n = Student.count;', '        System.out.println(n);', '    }', '}'], output: ['2'] },
          { label: 'C++', lang: 'cpp', file: 'count.cpp', lines: ['#include <iostream>', '#include <string>', 'using namespace std;', '', 'class Student {', 'public:', '    static int count;    // declared', '    string name;', '    Student(string n) : name(n) {', '        count++;', '    }', '};', 'int Student::count = 0;  // defined', '', 'int main() {', '    Student a("Aarav"), d("Diya");', '    cout << Student::count << endl;', '    return 0;', '}'], output: ['2'], caption: 'In C++ a static data member is declared in the class and defined once outside it.' },
        ] },
        { type: 'callout', tone: 'java', title: 'static does not mean constant', text: '**static** answers "whose is it?": the class\u2019s. **final** answers "can it change?": no. So `static int count` keeps changing, `final String holder` is fixed per object, and `static final double RATE = 0.04` is a true constant. In C++ a constant is `static const` or `constexpr`.' },
      ],
      run(s) {
        OFF(s, S6);
        s.mark('c6.f0', null);
        s.setText('title', 'Class attribute vs instance attribute');
        ON(s, S7);
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "static vs instance members"',
      body: [
        'Interviewers ask this as "static versus instance members" or "class versus instance variables". Start with where each one is stored, give the student counter as the example, and end with the trap: change a class attribute through the class, not through `self`.',
        'If the interview is in Java or C++, say that the keyword is **static**, and that static does not mean constant.',
      ],
      blocks: [
        { type: 'say', title: 'Definition', text: 'A class attribute, called a static member in Java and C++, is defined in the class body and stored once, on the class, so all objects share it. An instance attribute is set on self, usually in __init__, and every object has its own copy.' },
        { type: 'say', title: '30-second answer', text: 'Instance attributes hold each object\u2019s own data, like a student\u2019s name and marks; they are set with self in __init__, so every object has its own copy. Class attributes are defined once in the class body, like the school name or a counter of students; there is one copy, shared by all objects. You can read a class attribute through the class or through any object, but you change it through the class, Student.count += 1, because assigning through self creates a new instance attribute that hides the class one. In Java and C++ this is the static keyword.' },
        { type: 'qa', items: [
          { q: 'Can you use a class attribute without creating an object?', a: 'Yes. It exists as soon as the class is defined: `Student.count` works before any student is made.' },
          { q: 'What happens if you write `a.count = 5`?', a: 'Python creates an instance attribute `count` on `a` only. It hides the class attribute for `a`; the class and other objects are unchanged. `del a.count` brings back the class value.' },
          { q: 'Where are they stored?', a: 'Instance attributes in each object\u2019s own `__dict__`; class attributes in the class\u2019s `__dict__`. Python looks in the object first, then in the class.' },
          { q: 'What are the types of variables in OOP?', a: 'Instance variables (one per object), class or static variables (one per class, shared), and local variables (inside a method, gone when it returns).' },
          { q: 'Why is a list as a class attribute risky?', a: 'All objects share that one list, so `append` through one object shows up in every object. Create mutable data in `__init__` instead.' },
          { q: 'Does static mean constant?', a: 'No. Static means one copy that belongs to the class; it can change, like a counter. A Java constant is `static final`; in C++ `static const` or `constexpr`.' },
        ] },
      ],
      async run(s, a) {
        OFF(s, S7);
        s.setText('title', 'The 30-second answer');
        ON(s, ['say8', 'clsB']);
        await s.wait(600, a);
        for (const k of ['a', 'b', 'c']) { ON(s, ['lk8' + k, 'obB' + { a: 1, b: 2, c: 3 }[k]]); await s.wait(350, a); }
        ON(s, ['tag8a', 'tag8b']);
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: static data members in C++',
      body: [
        'Government exams ask this in **C++**, as **static data members**. One is declared inside the class with the word static and defined once outside it. All objects share that single copy.',
        'This program adds one in the constructor and subtracts one in the destructor, which runs when an object goes out of scope. Inside the braces three objects are alive, so it prints 3. At the closing brace `c` is destroyed, so the last line prints 2.',
      ],
      blocks: [
        { type: 'code', lang: 'cpp', file: 'static_count.cpp', lines: CPP, output: ['3 2'], caption: 'The destructor `~Obj()` runs when an object is destroyed (Lesson 13). This counter pattern appears in placement and exam MCQs.' },
        { type: 'callout', tone: 'exam', title: 'Where it is tested (research, Dec 2026)', text: '**UGC NET CS** asks true / false statements on C++ members, including whether a static member is shared by all objects (December 2025 Q17, January 2025 Q21). **IBPS SO IT Officer** asked which Java keyword makes a member belong to the class (2022 cycle, memory-based; it is in Lesson 7\u2019s bank). The UGC NET questions are in this lesson\u2019s bank.' },
        { type: 'callout', tone: 'tip', text: 'A static data member is **not** part of each object\u2019s size: `sizeof` of an object counts only its instance data.' },
      ],
      async run(s, a) {
        OFF(s, S8);
        s.setText('title', 'Exam corner: a static data member in C++');
        s.show('code9');
        s.line('code9', [6, 10]);
        await s.wait(1000, a);
        s.line('code9', [7, 8]);
        await s.wait(1000, a);
        s.line('code9', [13, 15, 16]);
        ON(s, ['x2']);
        await s.wait(1000, a);
        s.line('code9', [17, 18]);
        ON(s, ['x3']);
        await s.wait(800, a);
        ON(s, ['x1', 'x4', 'x5']);
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'An instance attribute is stored in each object; a class attribute is stored once, on the class, and shared by all objects. Python looks in the object first, then in the class.',
        'Change shared data through the class name, never through `self`, and create lists inside `__init__`. In Java and C++ this is the static keyword, and static does not mean constant.',
      ],
      blocks: [
        { type: 'checklist', items: [
          '**Instance attribute**: set with `self.x` in `__init__`; every object has its own copy.',
          '**Class attribute**: written in the class body; **one copy**, shared by all objects; usable without any object (`Student.count`).',
          'Lookup order: the object\u2019s `__dict__` first, then the class.',
          'Traps: `self.count += 1` creates a new instance attribute; a list on the class is shared by every object.',
          'Java / C++: **static** member = class attribute. static \u2260 constant (constant = `static final`).',
        ] },
      ],
      run(s) {
        s.line('code9', null);
        OFF(s, S9);
        setRow(s, 'cS.f0', 'school = "Green Valley"');
        s.mark('cS.f0', 'hl');
        s.setText('title', 'Recap: where does the attribute live?');
        ON(s, [...S2, 'sum', 'next']);
      } },
  ],
});
})();

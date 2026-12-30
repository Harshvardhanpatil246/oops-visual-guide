/* Lesson 4: Objects in Memory: References, id(), is vs ==.
 * Sources: notes/research/R2 (identity vs equality: DataCamp Q74 + 3 language lists; garbage collection on 9 of 16 lists;
 * initial value of an object reference: GfG Java Q69, Tpoint Tech Core Java Q26), R4 (misconceptions M6 "objects are copied
 * on assignment" and M7 "Java passes objects by reference"), R3 (SEBI syllabus "Parameter passing").
 * Quotes opened on 2026-12-30: Python Language Reference 3.1, Python tutorial 4.8 and 9.1, Python Programming FAQ,
 * built-in id(), PEP 8, Oracle Java tutorial (via R4). Every program here was run.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));
const STUDENT = [
  'class Student:',
  '    def __init__(self, name, marks):',
  '        self.name = name',
  '        self.marks = marks',
  '',
];
const ACCOUNT = [
  'class BankAccount:',
  '    def __init__(self, holder, balance):',
  '        self.holder = holder',
  '        self.balance = balance',
  '',
];
// every stage item that some step shows; each step hides them all first, so replaying is always clean
const ALL = ['cl', 'aN', 'aO', 'vS1', 'vS2', 'oA', 'rA1', 'rA2', 'tType', 'tVal', 'tId', 'note1', 'out2', 'note2',
  'vN', 'vO', 'oL', 'rN', 'rO', 'vX', 'vY', 'oI10', 'oI11', 'rX', 'rY1', 'rY2', 'tMut', 'tImm',
  'vP', 'vQ', 'vR', 'oP', 'oQ', 'rP', 'rQ', 'rR', 'lP', 'lQ', 'tEq', 'tIs', 'tIsZ', 'tIdZ',
  'vDa', 'vDb', 'oDa', 'oDb', 'rDa', 'rDb', 'tEq5', 'tIs5', 'tName5', 'tNote5',
  'vAcc1', 'aF', 'vAcc', 'oPr', 'oRa', 'rPr1', 'rPr2', 'rRa', 't6a', 't6b',
  'oNone', 'rN1', 'rN2', 't7a', 't7b', 't7c', 't8a', 't8b', 't8c',
  'say', 'bName', 'bObj', 'rBig', 'sayIs', 'sayEq', 'sayTip', 'tRec', 'next'];
// set a field only when it really changes (setField flashes the row)
const setF = (s, id, k, v) => { if (s.items[id + '.' + k].val.textContent !== v) s.setField(id, k, v); };
function reset(s, title) {
  ALL.forEach(i => { s.hide(i); s.mark(i, null); });
  setF(s, 'oA', 'marks', '72');
  setF(s, 'oL', 'value', '[1, 2]');
  setF(s, 'oPr', 'balance', '5000');
  if (title) { s.setText('title', title); s.show('title'); } else s.hide('title');
}
const AREAS = ['aN', 'aO'];

OOP.lesson({
  id: 'objects-in-memory',
  summary: 'What a Python variable really is (a name that refers to an object), why `b = a` never copies, mutable vs immutable objects, identity vs equality (`id()`, `is` and `==`), what a function receives when you pass it an object, `None`, and when an object becomes garbage.',
  minutes: 14,
  askedAs: [
    { q: '"What is the difference between object identity and object equality?"', src: 'DataCamp OOP Interview Questions Q74; the same idea (== vs equals(), identity vs equality) is on the upGrad Java, HowToDoInJava and PYnative lists' },
    { q: '"What is meant by Garbage Collection in OOPs world?"', src: 'InterviewBit OOPs Interview Questions Q39; garbage collection is on 9 of 16 general lists (Lesson 13 covers it fully)' },
    { q: '"What will be the initial value of an object reference that is defined as an instance variable?"', src: 'GeeksforGeeks Java Interview Questions Q69 = Tpoint Tech Core Java Q26' },
  ],
  goals: [
    { text: 'A variable is a name that refers to an object', step: 1 },
    { text: '`b = a` makes a second name (an alias), not a copy', step: 2 },
    { text: 'Mutable vs immutable objects', step: 3 },
    { text: 'Identity vs equality: `id()`, `is` and `==`', step: 4 },
    { text: 'Passing objects to functions, `None`, and garbage', step: 8 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    s.tag('cl', 400, 82, '', 'code');
    s.area('aN', 160, 285, 230, 290, 'NAMES (variables)');
    s.area('aO', 530, 285, 400, 290, 'OBJECTS IN MEMORY');
    // a student object with one name, then two names (steps 1, 2, 7, 8, 10)
    s.obj('oA', 540, 220, { cls: 'Student', fields: [['name', '"Aarav"'], ['marks', '72']], w: 190 });
    s.slot('vS1', 160, 220, 's1', '', { ref: true });
    s.slot('vS2', 160, 330, 's2', '', { ref: true });
    s.arrow('rA1', 'vS1.v', 'oA', { kind: 'ref' });
    s.arrow('rA2', 'vS2.v', 'oA', { kind: 'ref' });
    s.tag('tType', 540, 310, 'type: Student');
    s.tag('tVal', 540, 350, 'value: name "Aarav", marks 72');
    s.tag('tId', 540, 390, 'identity: id(s1), fixed while it lives');
    s.tag('note1', 400, 478, 'The name holds a reference (the arrow), not the object itself', 'note');
    s.tag('out2', 540, 300, 'print(s1.marks)  \u2192  90', 'good');
    s.tag('note2', 400, 478, 'Two names, ONE object: assignment never copies', 'accent');
    // mutable list vs immutable int (step 3)
    s.obj('oL', 530, 210, { cls: 'list', fields: [['value', '[1, 2]']], w: 170 });
    s.slot('vN', 160, 185, 'nums', '', { ref: true });
    s.slot('vO', 160, 235, 'other', '', { ref: true });
    s.arrow('rN', 'vN.v', 'oL', { kind: 'ref' });
    s.arrow('rO', 'vO.v', 'oL', { kind: 'ref' });
    s.obj('oI10', 470, 325, { cls: 'int', fields: [['value', '10']], w: 110 });
    s.obj('oI11', 630, 395, { cls: 'int', fields: [['value', '11']], w: 110 });
    s.slot('vX', 160, 325, 'x', '', { ref: true });
    s.slot('vY', 160, 385, 'y', '', { ref: true });
    s.arrow('rX', 'vX.v', 'oI10', { kind: 'ref' });
    s.arrow('rY1', 'vY.v', 'oI10', { kind: 'ref' });
    s.arrow('rY2', 'vY.v', 'oI11', { kind: 'ref' });
    s.tag('tMut', 400, 470, 'list is mutable: append() changed the one shared list', 'good');
    s.tag('tImm', 400, 506, 'int is immutable: y = y + 1 made a NEW int; x still names 10', 'note');
    // identity vs equality (step 4)
    s.obj('oP', 520, 200, { cls: 'list', fields: [['value', '[1, 2]']], w: 160 });
    s.obj('oQ', 520, 345, { cls: 'list', fields: [['value', '[1, 2]']], w: 160 });
    s.tag('lP', 665, 200, 'object 1', 'plain');
    s.tag('lQ', 665, 345, 'object 2', 'plain');
    s.slot('vP', 160, 200, 'x', '', { ref: true });
    s.slot('vQ', 160, 345, 'y', '', { ref: true });
    s.slot('vR', 160, 262, 'z', '', { ref: true });
    s.arrow('rP', 'vP.v', 'oP', { kind: 'ref' });
    s.arrow('rQ', 'vQ.v', 'oQ', { kind: 'ref' });
    s.arrow('rR', 'vR.v', 'oP', { kind: 'ref' });
    s.tag('tEq', 170, 470, 'x == y  \u2192  True', 'good');
    s.tag('tIs', 400, 470, 'x is y  \u2192  False', 'bad');
    s.tag('tIsZ', 630, 470, 'x is z  \u2192  True', 'good');
    s.tag('tIdZ', 400, 506, 'id(x) == id(z) is True: x and z are one object', 'plain');
    // your own class without __eq__ (step 5)
    s.obj('oDa', 530, 215, { cls: 'Student', fields: [['name', '"Diya"'], ['marks', '81']], w: 180 });
    s.obj('oDb', 530, 355, { cls: 'Student', fields: [['name', '"Diya"'], ['marks', '81']], w: 180 });
    s.slot('vDa', 160, 215, 'a', '', { ref: true });
    s.slot('vDb', 160, 355, 'b', '', { ref: true });
    s.arrow('rDa', 'vDa.v', 'oDa', { kind: 'ref' });
    s.arrow('rDb', 'vDb.v', 'oDb', { kind: 'ref' });
    s.tag('tEq5', 165, 470, 'a == b  \u2192  False', 'bad');
    s.tag('tIs5', 385, 470, 'a is b  \u2192  False', 'bad');
    s.tag('tName5', 615, 470, 'a.name == b.name  \u2192  True', 'good');
    s.tag('tNote5', 400, 506, 'No __eq__ method yet, so == falls back to identity (Lesson 11)', 'note');
    // passing an object to a function (step 6)
    s.area('aF', 160, 362, 204, 118, 'INSIDE add_bonus()');
    s.obj('oPr', 530, 215, { cls: 'BankAccount', fields: [['holder', '"Priya"'], ['balance', '5000']], w: 200 });
    s.obj('oRa', 530, 372, { cls: 'BankAccount', fields: [['holder', '"Rahul"'], ['balance', '0']], w: 200 });
    s.slot('vAcc1', 160, 215, 'a1', '', { ref: true });
    s.slot('vAcc', 160, 380, 'acc', '', { ref: true });
    s.arrow('rPr1', 'vAcc1.v', 'oPr', { kind: 'ref' });
    s.arrow('rPr2', 'vAcc.v', 'oPr', { kind: 'ref' });
    s.arrow('rRa', 'vAcc.v', 'oRa', { kind: 'ref' });
    s.tag('t6a', 400, 470, 'Changing the object through acc: the caller sees 5500', 'good');
    s.tag('t6b', 400, 506, 'Re-binding acc to a new object: the caller\u2019s a1 is not affected', 'note');
    // None and garbage (steps 7, 8)
    s.obj('oNone', 540, 365, { name: 'None', cls: 'NoneType', w: 150 });
    s.arrow('rN1', 'vS1.v', 'oNone', { kind: 'ref' });
    s.arrow('rN2', 'vS2.v', 'oNone', { kind: 'ref' });
    s.tag('t7c', 540, 296, 'print(s1.name)  \u2192  Aarav', 'plain');
    s.tag('t7a', 400, 470, 's2 is None  \u2192  True', 'good');
    s.tag('t7b', 400, 506, 'Test with "is None", not "== None" (PEP 8)', 'note');
    s.tag('t8a', 540, 296, 'no name refers to it: garbage', 'bad');
    s.tag('t8b', 400, 470, 'Python frees unreachable objects for you: garbage collection', 'good');
    s.tag('t8c', 400, 506, '"del s1" removes only the name. Lesson 13 covers the details.', 'plain');
    // interview picture
    s.tag('say', 400, 118, '"A variable is a name that refers to an object"', 'big');
    s.block('bName', 190, 352, { w: 110, d: 80, h: 30, label: 's1', size: 20, side: 'NAME' });
    s.block('bObj', 575, 352, { w: 160, d: 110, h: 60, tone: 'accent', label: 'object', size: 18, side: 'id \u00b7 type \u00b7 value' });
    s.arrow('rBig', 'bName', 'bObj', { kind: 'ref', label: 'reference' });
    s.tag('sayIs', 270, 470, 'is: the same object?', 'accent');
    s.tag('sayEq', 530, 470, '==: the same value?', 'accent');
    s.tag('sayTip', 400, 510, 'Define, draw two names and one object, give one example, then stop', 'plain');
    // recap
    s.tag('tRec', 400, 470, 'Assignment and function calls share objects; they never copy them', 'accent');
    s.tag('next', 400, 508, 'Next: Lesson 5, Constructors', 'accent');
  },
  steps: [
    { short: 'Names', kind: 'concept',
      title: 'A variable is a name that refers to an object',
      body: [
        'When Python runs `s1 = Student("Aarav", 72)`, it first builds a **Student object** in memory. Then it ties the name `s1` to that object. The variable does not hold the object; it holds a **reference**, which you can picture as an arrow.',
        'Every object has three things: a **type** (here `Student`), a **value** (its data), and an **identity**, a number that stays the same while the object lives. `id()` gives it to you.',
      ],
      say: 'When Python runs s1 equals Student of Aarav and 72, it first builds a Student object in memory. Then it ties the name s1 to that object. The variable does not hold the object; it holds a reference, which you can picture as an arrow. Every object has three things: a type, here Student, a value, its data, and an identity, a number that stays the same while the object lives. The I D function gives it to you.',
      blocks: [
        { type: 'code', file: 'names.py', lines: [...STUDENT, 's1 = Student("Aarav", 72)', 'print(type(s1).__name__)', 'print(s1.name, s1.marks)', 'print(type(id(s1)).__name__)'], output: ['Student', 'Aarav 72', 'int'],
          caption: '`id(s1)` is a large whole number that is different on every run, so this program prints only its type. `__init__` sets the attributes (Lesson 3); Lesson 5 explains it fully.' },
        { type: 'callout', tone: 'note', title: 'From the Python docs', text: '"Every object has an identity, a type and a value. An object\u2019s *identity* never changes once it has been created; you may think of it as the object\u2019s address in memory." (Python Language Reference, 3.1). The Python FAQ puts it simply: "Variables are simply names that refer to objects."' },
      ],
      async run(s, a) {
        reset(s, 'A variable is a name that refers to an object');
        s.setText('cl', 's1 = Student("Aarav", 72)');
        ON(s, ['cl', ...AREAS]);
        await s.wait(500, a);
        s.show('oA');
        await s.wait(700, a);
        ON(s, ['vS1', 'rA1']);
        await s.wait(900, a);
        for (const t of ['tType', 'tVal', 'tId']) { s.show(t); await s.wait(450, a); }
        s.show('note1');
      } },
    { short: 'Aliasing', kind: 'how',
      title: 'Assignment shares the object; it never copies it',
      body: [
        'Now write `s2 = s1`. Python does **not** copy the student. It only adds a second name, so two arrows point at the **same** object. This is called **aliasing**.',
        'So a change made through one name shows through the other. After `s2.marks = 90`, printing `s1.marks` gives 90, and `s1 is s2` is `True`. Believing that assignment makes a copy is one of the most common beginner mistakes.',
      ],
      say: 'Now write s2 equals s1. Python does not copy the student. It only adds a second name, so two arrows point at the same object. This is called aliasing. So a change made through one name shows through the other. After s2 dot marks equals 90, printing s1 dot marks gives 90, and s1 is s2 is True. Believing that assignment makes a copy is one of the most common beginner mistakes.',
      blocks: [
        { type: 'code', file: 'alias.py', lines: [...STUDENT, 's1 = Student("Aarav", 72)', 's2 = s1          # no copy: same object', 's2.marks = 90', 'print(s1.marks)', 'print(s1 is s2)'], output: ['90', 'True'] },
        { type: 'callout', tone: 'mistake', title: 'Assignment is not a copy', text: '`s2 = s1` never copies an object, in Python or for Java objects. If you need a separate copy you must ask for one, for example `marks.copy()` for a list, or the `copy` module (Lesson 14).' },
      ],
      async run(s, a) {
        reset(s, 'Two names, one object (aliasing)');
        s.setText('cl', 's2 = s1');
        ON(s, ['cl', ...AREAS, 'oA', 'vS1', 'rA1']);
        await s.wait(600, a);
        ON(s, ['vS2', 'rA2']);
        await s.wait(1000, a);
        s.setText('cl', 's2.marks = 90');
        s.hl('rA2');
        s.setField('oA', 'marks', '90');
        await s.wait(900, a);
        s.hl('rA2', false);
        s.show('out2');
        await s.wait(500, a);
        s.show('note2');
      } },
    { short: 'Mutable', kind: 'how',
      title: 'Mutable vs immutable: changed in place, or a new object',
      body: [
        'A **mutable** object can be changed in place: lists, dictionaries and most objects of your own classes. When `other` and `nums` name the same list, `other.append(3)` changes that one list, and both names see it.',
        'An **immutable** object can never change: numbers, strings and tuples. `y = y + 1` cannot change the 10, so Python makes a **new** object, 11, and moves the name `y` to it. `x` still names 10.',
      ],
      say: 'A mutable object can be changed in place: lists, dictionaries and most objects of your own classes. When other and nums name the same list, other dot append 3 changes that one list, and both names see it. An immutable object can never change: numbers, strings and tuples. y equals y plus 1 cannot change the 10, so Python makes a new object, 11, and moves the name y to it. x still names 10.',
      blocks: [
        { type: 'code', file: 'mutable.py', lines: ['nums = [1, 2]', 'other = nums', 'other.append(3)     # changes the list', 'print(nums)', '', 'x = 10', 'y = x', 'y = y + 1           # y gets a new int', 'print(x, y)'], output: ['[1, 2, 3]', '10 11'] },
        { type: 'table', head: ['Type', 'Mutable?', 'So "changing" it…'], rows: [
          ['`list`, `dict`, `set`', 'yes', 'changes the same object'],
          ['objects of your classes', 'yes (usually)', 'changes the same object'],
          ['`int`, `float`, `bool`', 'no', 'makes a new object'],
          ['`str`, `tuple`', 'no', 'makes a new object'],
        ], caption: 'Python Language Reference 3.1: "numbers, strings and tuples are immutable, while dictionaries and lists are mutable."' },
      ],
      async run(s, a) {
        reset(s, 'Mutable vs immutable');
        s.setText('cl', 'other = nums');
        ON(s, ['cl', ...AREAS, 'oL', 'vN', 'rN']);
        await s.wait(500, a);
        ON(s, ['vO', 'rO']);
        await s.wait(800, a);
        s.setText('cl', 'other.append(3)');
        s.setField('oL', 'value', '[1, 2, 3]');
        await s.wait(700, a);
        s.show('tMut');
        await s.wait(700, a);
        s.setText('cl', 'y = x');
        ON(s, ['oI10', 'vX', 'rX', 'vY', 'rY1']);
        await s.wait(900, a);
        s.setText('cl', 'y = y + 1');
        s.hide('rY1');
        ON(s, ['oI11', 'rY2']);
        s.mark('oI11', 'new');
        await s.wait(700, a);
        s.show('tImm');
        s.setText('cl', 'other.append(3); y = y + 1');
      } },
    { short: 'is vs ==', kind: 'concept',
      title: 'Identity vs equality: `id()`, `is` and `==`',
      body: [
        'Python can ask two different questions about two names. `==` asks: do the objects have the **same value**? `is` asks: are both names pointing at the **same object**, that is, the same identity?',
        'Here `x` and `y` are two separate lists with the same items, so `x == y` is `True` but `x is y` is `False`. `z` is an alias of `x`, so `x is z` is `True`: they have the same `id()`.',
      ],
      blocks: [
        { type: 'code', file: 'identity.py', lines: ['x = [1, 2]', 'y = [1, 2]', 'z = x', 'print(x == y)     # same value?', 'print(x is y)     # same object?', 'print(x is z)', 'print(id(x) == id(z))'], output: ['True', 'False', 'True', 'True'] },
        { type: 'callout', tone: 'tip', title: 'When to use "is"', text: 'Use `is` to check for one special object, mostly `None`. Do not use it to compare numbers or strings: the Python FAQ warns that `int` and `str` values "aren\u2019t guaranteed to be singletons", so `is` may give a different answer from `==`.' },
        { type: 'callout', tone: 'note', title: 'About id()', text: 'The docs: `id()` is "unique and constant for this object during its lifetime. Two objects with non-overlapping lifetimes may have the same `id()` value." In CPython it is the object\u2019s memory address.' },
      ],
      async run(s, a) {
        reset(s, 'Identity vs equality');
        s.setText('cl', 'x = [1, 2]; y = [1, 2]; z = x');
        ON(s, ['cl', ...AREAS, 'oP', 'lP', 'vP', 'rP']);
        await s.wait(600, a);
        ON(s, ['oQ', 'lQ', 'vQ', 'rQ']);
        await s.wait(700, a);
        ON(s, ['vR', 'rR']);
        await s.wait(800, a);
        for (const t of ['tEq', 'tIs', 'tIsZ', 'tIdZ']) { s.show(t); await s.wait(500, a); }
      } },
    { short: 'Own objects', kind: 'compare',
      title: '`is` vs `==`, and objects of your own class',
      body: [
        'Your own classes hold a surprise. Two `Student` objects with the same name and marks are still two objects, and by default `==` falls back to identity. So `a == b` is `False` until the class says how to compare values, with the `__eq__` method of Lesson 11.',
        'Java works the same way: `==` on two objects compares references, like Python\u2019s `is`, and `.equals()` compares content.',
      ],
      blocks: [
        { type: 'table', head: ['', '`is`', '`==`'], rows: [
          ['Asks', 'same object?', 'same value?'],
          ['Compares', 'identity (`id()`)', 'values (`__eq__`)'],
          ['Two equal lists', '`False`', '`True`'],
          ['Own class, no `__eq__`', 'identity', 'identity too'],
          ['Use it for', '`None` checks', 'comparing data'],
          ['In Java', '`==` on objects', '`.equals()`'],
        ] },
        { type: 'code', file: 'own_class.py', lines: [...STUDENT, 'a = Student("Diya", 81)', 'b = Student("Diya", 81)', 'print(a == b)', 'print(a is b)', 'print(a.name == b.name)'], output: ['False', 'False', 'True'] },
        { type: 'code', lang: 'java', file: 'Equals.java', lines: ['public class Equals {', '    public static void main(String[] a) {', '        String x = new String("Diya");', '        String y = new String("Diya");', '        System.out.println(x == y);', '        System.out.println(x.equals(y));', '    }', '}'], output: ['false', 'true'],
          caption: 'Java: `new String(...)` makes two separate objects, so `x == y` is `false`, while `equals()` compares the characters.' },
      ],
      async run(s, a) {
        reset(s, 'Equal values, but two objects');
        s.setText('cl', 'a = Student("Diya", 81); b = Student("Diya", 81)');
        ON(s, ['cl', ...AREAS, 'oDa', 'vDa', 'rDa']);
        await s.wait(600, a);
        ON(s, ['oDb', 'vDb', 'rDb']);
        await s.wait(800, a);
        for (const t of ['tEq5', 'tIs5', 'tName5', 'tNote5']) { s.show(t); await s.wait(500, a); }
      } },
    { short: 'Functions', kind: 'how',
      title: 'Passing an object to a function',
      body: [
        'When you call `add_bonus(a1)`, the parameter `acc` becomes one more name for the **same** account object. Nothing is copied. So `acc.balance += 500` changes that object, and the caller sees 5500.',
        'But giving `acc` a new object only moves the local name. The caller\u2019s `a1` still points at Priya. The Python tutorial calls this **call by object reference**: the function receives a reference, passed by value.',
      ],
      say: 'When you call add bonus of a1, the parameter acc becomes one more name for the same account object. Nothing is copied. So acc dot balance plus equals 500 changes that object, and the caller sees 5500. But giving acc a new object only moves the local name. The caller\u2019s a1 still points at Priya. The Python tutorial calls this call by object reference: the function receives a reference, passed by value.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Python', file: 'pass.py', lines: [...ACCOUNT, 'def add_bonus(acc):', '    acc.balance += 500     # seen', '    acc = BankAccount("Rahul", 0)', '', 'a1 = BankAccount("Priya", 5000)', 'add_bonus(a1)', 'print(a1.holder, a1.balance)'], output: ['Priya 5500'],
            caption: 'The second line of `add_bonus` re-binds only the local name `acc`; the caller never sees Rahul.' },
          { label: 'Java', lang: 'java', file: 'Pass.java', lines: ['class Account {', '    String holder;', '    int balance;', '    Account(String h, int b) {', '        holder = h;', '        balance = b;', '    }', '}', 'public class Pass {', '    static void addBonus(Account acc) {', '        acc.balance += 500;', '        acc = new Account("Rahul", 0);', '    }', '    public static void main(String[] a) {', '        Account a1 =', '            new Account("Priya", 5000);', '        addBonus(a1);', '        System.out.println(a1.holder);', '        System.out.println(a1.balance);', '    }', '}'], output: ['Priya', '5500'] },
        ] },
        { type: 'callout', tone: 'java', title: 'Java is pass-by-value, even for objects', text: 'Oracle\u2019s tutorial: "Reference data type parameters, such as objects, are also passed into methods *by value*." The value passed is the reference, so Java behaves exactly like Python here. "Java passes objects by reference" is a common wrong answer.' },
        { type: 'callout', tone: 'exam', title: 'Where this is tested (research, Dec 2026)', text: '**SEBI Grade A (IT) 2025** lists "Parameter passing" and "Binding of variables & functions" in its official Phase I syllabus. **UGC NET CS** lists "Functions Parameter Passing" under Programming in C++ (call by value vs call by reference; see the bank).' },
      ],
      async run(s, a) {
        reset(s, 'A function gets a reference to the same object');
        s.setText('cl', 'add_bonus(a1)');
        ON(s, ['cl', ...AREAS, 'oPr', 'vAcc1', 'rPr1']);
        await s.wait(600, a);
        ON(s, ['aF', 'vAcc', 'rPr2']);
        await s.wait(900, a);
        s.setText('cl', 'acc.balance += 500');
        s.hl('rPr2');
        s.setField('oPr', 'balance', '5500');
        await s.wait(800, a);
        s.hl('rPr2', false);
        s.show('t6a');
        await s.wait(900, a);
        s.setText('cl', 'acc = BankAccount("Rahul", 0)');
        s.hide('rPr2');
        ON(s, ['oRa', 'rRa']);
        s.mark('oRa', 'new');
        await s.wait(700, a);
        s.show('t6b');
      } },
    { short: 'None', kind: 'concept',
      title: '`None`: a name that refers to no real object',
      body: [
        '`None` is Python\u2019s way of saying "no object here". It is one single object, of type `NoneType`. After `s2 = None`, the name `s2` no longer refers to the student. `s1` still does, so the student object is safe.',
        'Check for it with `is None`, as the official style guide, PEP 8, asks. Using a name that is `None` as if it were an object raises an `AttributeError`.',
      ],
      say: 'None is Python\u2019s way of saying no object here. It is one single object, of type None Type. After s2 is set to None, the name s2 no longer refers to the student. s1 still does, so the student object is safe. Check for it with is None, as the official style guide, P E P 8, asks. Using a name that is None as if it were an object raises an Attribute Error.',
      blocks: [
        { type: 'code', file: 'none.py', lines: [...STUDENT, 's1 = Student("Aarav", 72)', 's2 = s1', 's2 = None', 'print(s1.name)', 'print(s2 is None)', 'try:', '    print(s2.name)', 'except AttributeError as e:', '    print(type(e).__name__)', '    print(e)'], output: ['Aarav', 'True', 'AttributeError', "'NoneType' object has no attribute 'name'"] },
        { type: 'callout', tone: 'java', title: 'Java: null', text: 'Java\u2019s `null` plays the same role. A reference field that you never set starts as `null` (an interview question on two Java lists), and calling a method on it throws a `NullPointerException`.' },
      ],
      async run(s, a) {
        reset(s, 'None means "no object"');
        s.setText('cl', 's2 = s1');
        ON(s, ['cl', ...AREAS, 'oA', 'vS1', 'rA1', 'vS2', 'rA2']);
        await s.wait(800, a);
        s.setText('cl', 's2 = None');
        s.hide('rA2');
        ON(s, ['oNone', 'rN2']);
        await s.wait(800, a);
        s.show('t7c');
        await s.wait(500, a);
        ON(s, ['t7a', 't7b']);
      } },
    { short: 'Garbage', kind: 'concept',
      title: 'No references left: the object becomes garbage',
      body: [
        'Now set `s1 = None` as well. No name refers to the student object any more, so the program can never reach it again. Such an object is **garbage**, and Python frees its memory for you. This is **garbage collection**.',
        'CPython does it mainly by **reference counting**: an object is freed as soon as nothing refers to it. Note that `del s1` removes only the name, not the object. Lesson 13 covers garbage collection in depth.',
      ],
      say: 'Now set s1 to None as well. No name refers to the student object any more, so the program can never reach it again. Such an object is garbage, and Python frees its memory for you. This is garbage collection. C Python does it mainly by reference counting: an object is freed as soon as nothing refers to it. Note that del s1 removes only the name, not the object. Lesson 13 covers garbage collection in depth.',
      blocks: [
        { type: 'code', file: 'garbage.py', lines: ['a = [1, 2, 3]', 'b = a', 'del a          # removes the name a', 'print(b)       # the list is still here', 'b = None       # nothing refers to it', 'print(b)'], output: ['[1, 2, 3]', 'None'] },
        { type: 'callout', tone: 'note', title: 'From the Python docs', text: '"Objects are never explicitly destroyed; however, when they become unreachable they may be garbage-collected." CPython "uses a reference-counting scheme with (optional) delayed detection of cyclically linked garbage" (Python Language Reference, 3.1).' },
      ],
      async run(s, a) {
        reset(s, 'Nothing refers to it: garbage');
        s.setText('cl', 's2 = None');
        ON(s, ['cl', ...AREAS, 'oA', 'vS1', 'rA1', 'vS2', 'oNone', 'rN2']);
        await s.wait(700, a);
        s.setText('cl', 's1 = None');
        s.hide('rA1');
        s.show('rN1');
        await s.wait(800, a);
        s.mark('oA', 'dim');
        s.show('t8a');
        await s.wait(700, a);
        ON(s, ['t8b', 't8c']);
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer: identity, equality and passing',
      body: [
        'This topic is asked in three ways: identity versus equality, `is` versus `==`, and whether Python passes arguments by value or by reference. Picture two names and one object, then answer in a few sentences.',
        'Always add one small example, such as two equal lists that are not the same object.',
      ],
      blocks: [
        { type: 'say', title: 'Definition', text: 'A Python variable is a name that refers to an object. Assignment binds a name to an object; it never copies the object. Identity means "the same object", checked with `is` and shown by `id()`. Equality means "the same value", checked with `==`.' },
        { type: 'say', title: '30-second answer: is vs ==', text: '`==` compares values and `is` compares identity. Two lists `[1, 2]` and `[1, 2]` are equal, so `==` is True, but they are two objects, so `is` is False. If I write `z = x`, then `x is z` is True, because both names refer to one object. I use `is` mainly for `None`, and `==` for comparing data. In Java the same split is `==` for references and `equals()` for content.' },
        { type: 'say', title: 'Pass by value or by reference?', text: 'Python passes object references; the tutorial calls it call by object reference. The function gets a new name for the caller\u2019s object. If it changes a mutable object, the caller sees the change; if it re-binds the parameter to a new object, the caller does not. Java is the same: it is pass-by-value, and for objects the value is the reference.' },
        { type: 'qa', items: [
          { q: 'Does `b = a` copy the object?', a: 'No. It makes `b` a second name for the same object (aliasing). Use `copy()` or the `copy` module for a real copy (Lesson 14).' },
          { q: 'What does `id()` return?', a: 'An integer that is unique and constant for the object during its lifetime. In CPython it is the memory address. Two objects that are not alive at the same time may get the same id.' },
          { q: 'Why `is None` and not `== None`?', a: 'PEP 8 says comparisons to singletons like `None` "should always be done with `is` or `is not`". `None` is one single object, so an identity test is exact and cannot be fooled by a class that defines its own `==`.' },
          { q: 'Why not use `is` to compare numbers or strings?', a: 'Because equal numbers or strings are not guaranteed to be the same object. `is` might be True for some small values and False for others. Compare values with `==`.' },
          { q: 'What is the difference between mutable and immutable objects?', a: 'A mutable object (list, dict, your own objects) can change in place, so every name that refers to it sees the change. An immutable object (int, str, tuple) never changes; an operation that seems to change it creates a new object.' },
          { q: 'Java: what is the initial value of an object reference that is an instance variable?', a: '`null`, if the constructor does not set it. Local variables get no default and must be assigned before use.' },
          { q: 'What happens to an object when nothing refers to it?', a: 'It becomes unreachable, so it is garbage, and the garbage collector frees its memory. CPython frees most such objects at once by reference counting (Lesson 13).' },
        ] },
      ],
      async run(s, a) {
        reset(s, null);
        ON(s, ['say']);
        await s.wait(500, a);
        s.show('bName');
        await s.wait(400, a);
        ON(s, ['bObj', 'rBig']);
        await s.wait(700, a);
        ON(s, ['sayIs', 'sayEq']);
        await s.wait(400, a);
        s.show('sayTip');
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'Names point to objects. Assignment and function calls share objects; they never copy them. Mutable objects change in place, immutable ones are replaced by new objects. `==` compares values and `is` compares identity.',
        'When no name refers to an object any more, Python cleans it up. Next, Lesson 5 shows how a new object gets its first values: the constructor.',
      ],
      blocks: [
        { type: 'checklist', items: [
          'A variable is a **name** holding a **reference** to an object; `b = a` makes an **alias**, never a copy.',
          '**Mutable** objects (list, dict, your objects) change in place; **immutable** ones (int, str, tuple) never change, so "changing" them makes a new object.',
          '`==` asks "same value?"; `is` asks "same object?" (same `id()`). Use `is` for `None`.',
          'A function gets a reference to the caller\u2019s object: changing the object is visible, re-binding the parameter is not. Java: pass-by-value of references.',
          'An object that nothing refers to is **garbage**, and Python frees it (Lesson 13).',
        ] },
      ],
      run(s) {
        reset(s, 'Recap: two names, one object');
        ON(s, [...AREAS, 'oA', 'vS1', 'rA1', 'vS2', 'rA2', 'tRec', 'next']);
      } },
  ],
});
})();

/* Lesson 14: Copying Objects: Shallow Copy vs Deep Copy.
 * Sources: notes/research/R2 (shallow vs deep copy: GeeksforGeeks Q29, GUVI Q25/F10, Guru99 Q29 = 3 of 16 general lists,
 * plus all 3 C++ lists = 7 of 25; "What is a copy constructor?" on 7 of 16 general lists; copy constructor vs assignment
 * operator: Tpoint Tech Q23, Hackr.io Q43; object cloning: Tpoint Tech Core Java Q71 and the GeeksforGeeks Java list),
 * R1 (Cognizant GenC Next 2022 report: "Difference between shallow copy and deep copy."), R3 (UGC NET CS Dec 2008 Q27 and
 * Dec 2025 Q12, answers as checked in R3; MCQ pattern P9), R4 (misconception M6: "objects are copied on assignment").
 * Official texts opened on 2026-12-30: Python `copy` module docs; cppreference "Copy constructors", "Copy assignment
 * operator" and "The rule of three/five/zero"; Oracle Java 21 API, Object.clone(). Every program here was run
 * (Python 3.14, g++ 14.2, Java 21) by tools/check-code.mjs.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));

const COLS = ['h1', 'h2', 'h3', 'bA1', 'bL1', 'bA2', 'bB2', 'bL2', 'bA3', 'bB3', 'bL3a', 'bL3b',
  'k1a', 'k2a', 'k2b', 'k3a', 'k3b', 'c1', 'c2', 'c3'];
const EG_ROWS = [0, 1, 2, 3, 4].map(i => 'eG.' + i);
// every stage item that some step shows; each step hides them all first, so replaying is always clean
const ALL = ['cl', 'aN', 'aO', 'vS1', 'vBk', 'vS2', 'vS3', 'oS1', 'oS2', 'oS3', 'oL1', 'oL2',
  'rS1', 'rBk', 'rS2', 'rS3', 'mS1', 'mS2', 'mS3', 't1a', 't1b', 't2a', 't2b', 't2c', 't3a', 't3b', 't3c',
  'vR', 'vC', 'oR', 'oC', 'oI0', 'oI1', 'rR', 'rC', 'aR0', 'aR1', 'aC0', 'aC1', 't4a', 't4b', 't4c', 't4d',
  ...COLS, 's5a', 's5b',
  'aDef', 'aOwn', 'xa1', 'xb1', 'xh1', 'xm1', 'xm2', 'xa2', 'xb2', 'xh2a', 'xh2b', 'xm3', 'xm4', 'xt1', 'xt2', 'xt3', 'xt4', 'xt5',
  'pCode', 'pk1', 'pk2', 'pk3', 'pf1', 'pf2', 'pf3', 'pOut', 'pRule',
  'eG', ...EG_ROWS, 'eSafe', 'eOut', 'eNote',
  'say', 'st1', 'st2', 'st3', 'st4', 'sayTip', 'next'];
// set a field or a tag only when it really changes (both flash when changed)
const setF = (s, id, k, v) => { if (s.items[id + '.' + k].val.textContent !== v) s.setField(id, k, v); };
const setT = (s, id, t) => { if (s.items[id].g.querySelector('text').textContent !== t) s.setText(id, t); };
function reset(s, title) {
  ALL.forEach(i => { s.hide(i); s.mark(i, null); });
  EG_ROWS.forEach(r => s.mark(r, null));
  s.line('pCode', null);
  setF(s, 'oL1', 'value', '[72, 85]');
  setF(s, 'oL2', 'value', '[72, 85]');
  setF(s, 'oI0', 'value', '[1, 2]');
  setF(s, 'xh1', 'value', '{72, 85, 90}');
  setT(s, 'pOut', 'output:');
  if (title) { s.setText('title', title); s.show('title'); } else s.hide('title');
}

const STU = [
  'class Student:',
  '    def __init__(self, name, marks):',
  '        self.name = name',
  '        self.marks = marks   # a list',
  '',
];
const ALIAS = [...STU,
  's1 = Student("Aarav", [72, 85])',
  'backup = s1           # no copy!',
  'backup.marks.append(90)',
  'print(s1.marks)',
  'print(backup is s1)',
];
const SHALLOW = ['import copy', '', ...STU,
  's1 = Student("Aarav", [72, 85])',
  's2 = copy.copy(s1)      # shallow',
  'print(s2 is s1)',
  'print(s2.marks is s1.marks)',
  'print(id(s2.marks) == id(s1.marks))',
  's2.marks.append(90)',
  'print(s1.marks)         # changed!',
  's2.name = "Diya"',
  'print(s1.name)          # not changed',
];
const DEEP = ['import copy', '', ...STU,
  's1 = Student("Aarav", [72, 85])',
  's3 = copy.deepcopy(s1)  # deep',
  'print(s3 is s1)',
  'print(s3.marks is s1.marks)',
  'print(s3.marks == s1.marks)',
  's3.marks.append(90)',
  'print(s1.marks)',
  'print(s3.marks)',
];
const TRAP = [
  'import copy',
  '',
  'rows = [[1, 2], [3, 4]]',
  'a = rows[:]               # slice',
  'b = list(rows)',
  'c = rows.copy()',
  'd = copy.deepcopy(rows)',
  'print(a is rows, b is rows, c is rows)',
  'print(a[0] is rows[0], d[0] is rows[0])',
  'c[0].append(99)',
  'print(rows)',
  'print(d)',
];
const IMMUTABLE = [
  'import copy',
  '',
  'class Student:',
  '    def __init__(self, name, roll):',
  '        self.name = name',
  '        self.roll = roll',
  '',
  's1 = Student("Aarav", 7)',
  's2 = copy.copy(s1)',
  'print(s2.name is s1.name)  # shared',
  's2.name += " Rao"          # new str',
  'print(s1.name, "|", s2.name)',
];
const CPP_SHALLOW = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'class Report {',
  'public:',
  '    int* marks;           // raw pointer',
  '    Report() {',
  '        marks = new int[3]{72, 85, 90};',
  '    }',
  '    // no copy constructor written,',
  '    // so the default one is used',
  '};',
  '',
  'int main() {',
  '    Report a;',
  '    Report b = a;         // shallow',
  '    b.marks[0] = 99;',
  '    bool same = a.marks == b.marks;',
  '    cout << a.marks[0] << " ";',
  '    cout << same << endl;',
  '}',
];
const CPP_DEEP = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'class Report {',
  'public:',
  '    int* marks;',
  '    Report() {',
  '        marks = new int[3]{72, 85, 90};',
  '    }',
  '    Report(const Report& o) {  // deep',
  '        marks = new int[3];',
  '        for (int i = 0; i < 3; i++)',
  '            marks[i] = o.marks[i];',
  '    }',
  '    ~Report() { delete[] marks; }',
  '};',
  '',
  'int main() {',
  '    Report a;',
  '    Report b = a;    // copy constructor',
  '    b.marks[0] = 99;',
  '    bool same = a.marks == b.marks;',
  '    cout << a.marks[0] << " ";',
  '    cout << same << endl;',
  '}',
];
const CPP_P9 = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'struct T {',
  '    T() {}',
  '    T(const T&) { cout << "copy "; }',
  '    T& operator=(const T&) {',
  '        cout << "assign ";',
  '        return *this;',
  '    }',
  '};',
  '',
  'void take(T t) {}',
  '',
  'int main() {',
  '    T a;',
  '    T b = a;    // b is new',
  '    T c;',
  '    c = a;      // c already exists',
  '    take(a);    // passed by value',
  '}',
];
const CPP_WHEN = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'struct T {',
  '    T() {}',
  '    T(const T&) { cout << "copy "; }',
  '};',
  '',
  'void byValue(T t) {}',
  'void byRef(T& t) {}',
  'T make() { T t; return t; }',
  '',
  'int main() {',
  '    T a;',
  '    cout << "by value: ";',
  '    byValue(a);',
  '    cout << "| by ref: ";',
  '    byRef(a);',
  '    cout << "| return: ";',
  '    T r = make();',
  '    cout << endl;',
  '}',
];
const STAGE_MAIN = [
  'T a;',
  'T b = a;    // b is new',
  'T c;',
  'c = a;      // c already exists',
  'take(a);    // passed by value',
];

OOP.lesson({
  id: 'copying-objects',
  summary: 'Why `b = a` is not a copy, what a shallow copy (`copy.copy`) and a deep copy (`copy.deepcopy`) do to an object that holds a list, why slicing, `list()` and `.copy()` are shallow, when each kind is right, and the C++ notes exams ask: the copy constructor (shallow by default for pointers, deep when you write it) and copy constructor vs assignment operator. Java: `clone()` is shallow.',
  minutes: 14,
  askedAs: [
    { q: '"What is the difference between shallow copy and deep copy?"', src: 'GeeksforGeeks OOP Interview Questions Q29; also GUVI, Guru99 and all 3 C++ lists (7 of 25 lists); asked in a Cognizant GenC Next interview (2022 report)' },
    { q: '"What is a copy constructor?"', src: 'InterviewBit OOPs Interview Questions Q21; on 7 of 16 general lists' },
    { q: '"What are the differences between copy constructor and assignment operator?"', src: 'Tpoint Tech OOPs Interview Questions Q23; also Hackr.io Q43' },
    { q: '"What is object cloning?"', src: 'Tpoint Tech Core Java Interview Questions Q71; also on the GeeksforGeeks Java list' },
  ],
  goals: [
    { text: 'Assignment is not a copy, so you must ask for one', step: 1 },
    { text: 'Shallow copy (`copy.copy`): a new object that shares what is inside', step: 2 },
    { text: 'Deep copy (`copy.deepcopy`): the inner objects are copied too', step: 3 },
    { text: 'Slicing, `list()` and `.copy()` are shallow; when shallow is enough', step: 5 },
    { text: 'C++ copy constructor, and copy constructor vs assignment operator', step: 7 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    s.tag('cl', 400, 82, '', 'code');
    s.area('aN', 100, 270, 160, 290, 'NAMES');
    s.area('aO', 480, 270, 580, 290, 'OBJECTS IN MEMORY');
    // steps 1-3: a Student object that holds a reference to a list
    s.obj('oS1', 320, 190, { cls: 'Student', fields: [['name', '"Aarav"'], ['marks', '\u25cf']], w: 170 });
    s.obj('oS2', 320, 340, { cls: 'Student', fields: [['name', '"Aarav"'], ['marks', '\u25cf']], w: 170 });
    s.obj('oS3', 320, 340, { cls: 'Student', fields: [['name', '"Aarav"'], ['marks', '\u25cf']], w: 170 });
    s.obj('oL1', 640, 190, { cls: 'list', fields: [['value', '[72, 85]']], w: 190 });
    s.obj('oL2', 640, 340, { cls: 'list', fields: [['value', '[72, 85]']], w: 190 });
    s.slot('vS1', 100, 190, 's1', '', { ref: true });
    s.slot('vBk', 100, 340, 'backup', '', { ref: true });
    s.slot('vS2', 100, 340, 's2', '', { ref: true });
    s.slot('vS3', 100, 340, 's3', '', { ref: true });
    s.arrow('rS1', 'vS1.v', 'oS1', { kind: 'ref' });
    s.arrow('rBk', 'vBk.v', 'oS1', { kind: 'ref' });
    s.arrow('rS2', 'vS2.v', 'oS2', { kind: 'ref' });
    s.arrow('rS3', 'vS3.v', 'oS3', { kind: 'ref' });
    s.arrow('mS1', 'oS1.marks', 'oL1', { kind: 'ref' });
    s.arrow('mS2', 'oS2.marks', 'oL1', { kind: 'ref', via: [[455, 366]] });
    s.arrow('mS3', 'oS3.marks', 'oL2', { kind: 'ref' });
    s.tag('t1a', 400, 452, 'backup is s1 \u2192 True', 'bad');
    s.tag('t1b', 400, 494, 'Two names, ONE object: assignment never copies (Lesson 4)', 'accent');
    s.tag('t2a', 220, 452, 's2 is s1 \u2192 False', 'good');
    s.tag('t2b', 560, 452, 's2.marks is s1.marks \u2192 True', 'bad');
    s.tag('t2c', 400, 494, 'ONE shared list: the append shows through s1 too', 'bad');
    s.tag('t3a', 220, 452, 's3 is s1 \u2192 False', 'good');
    s.tag('t3b', 560, 452, 's3.marks is s1.marks \u2192 False', 'good');
    s.tag('t3c', 400, 494, 'Two lists: s1.marks is still [72, 85]', 'good');
    // step 4: a list of lists, copied with .copy()
    s.slot('vR', 100, 190, 'rows', '', { ref: true });
    s.slot('vC', 100, 340, 'c', '', { ref: true });
    s.obj('oR', 320, 190, { cls: 'list', fields: [['[0]', '\u25cf'], ['[1]', '\u25cf']], w: 150 });
    s.obj('oC', 320, 340, { cls: 'list', fields: [['[0]', '\u25cf'], ['[1]', '\u25cf']], w: 150 });
    s.obj('oI0', 640, 178, { cls: 'list', fields: [['value', '[1, 2]']], w: 170 });
    s.obj('oI1', 640, 318, { cls: 'list', fields: [['value', '[3, 4]']], w: 170 });
    s.arrow('rR', 'vR.v', 'oR', { kind: 'ref' });
    s.arrow('rC', 'vC.v', 'oC', { kind: 'ref' });
    s.arrow('aR0', 'oR.[0]', 'oI0', { kind: 'ref' });
    s.arrow('aR1', 'oR.[1]', 'oI1', { kind: 'ref', via: [[425, 216]] });
    s.arrow('aC0', 'oC.[0]', 'oI0', { kind: 'ref', via: [[455, 345]] });
    s.arrow('aC1', 'oC.[1]', 'oI1', { kind: 'ref', via: [[425, 366]] });
    s.tag('t4a', 220, 452, 'c is rows \u2192 False', 'good');
    s.tag('t4b', 560, 452, 'c[0] is rows[0] \u2192 True', 'bad');
    s.tag('t4c', 400, 494, 'rows changed too: a[:], list(rows) and rows.copy() are shallow', 'bad');
    s.tag('t4d', 400, 528, 'Only copy.deepcopy(rows) makes new inner lists', 'plain');
    // step 5 (and recap): the three ways side by side
    s.tag('h1', 140, 104, 'b = a', 'code');
    s.tag('h2', 400, 104, 'b = copy.copy(a)', 'code');
    s.tag('h3', 657, 104, 'b = copy.deepcopy(a)', 'code');
    s.block('bA1', 140, 238, { w: 70, d: 56, h: 30, label: 'a, b', size: 15, side: 'object' });
    s.block('bL1', 140, 368, { w: 70, d: 56, h: 30, label: 'list', size: 15, side: 'inside' });
    s.block('bA2', 340, 238, { w: 70, d: 56, h: 30, label: 'a', size: 18, side: 'object' });
    s.block('bB2', 460, 238, { w: 70, d: 56, h: 30, label: 'b', size: 18, side: 'copy', tone: 'accent' });
    s.block('bL2', 400, 368, { w: 70, d: 56, h: 30, label: 'list', size: 15, side: 'shared' });
    s.block('bA3', 600, 238, { w: 70, d: 56, h: 30, label: 'a', size: 18, side: 'object' });
    s.block('bB3', 714, 238, { w: 70, d: 56, h: 30, label: 'b', size: 18, side: 'copy', tone: 'accent' });
    s.block('bL3a', 600, 368, { w: 70, d: 56, h: 30, label: 'list', size: 15, side: 'inside' });
    s.block('bL3b', 714, 368, { w: 70, d: 56, h: 30, label: 'list', size: 15, side: 'copied', tone: 'accent' });
    s.arrow('k1a', 'bA1', 'bL1', { kind: 'ref' });
    s.arrow('k2a', 'bA2', 'bL2', { kind: 'ref' });
    s.arrow('k2b', 'bB2', 'bL2', { kind: 'ref' });
    s.arrow('k3a', 'bA3', 'bL3a', { kind: 'ref' });
    s.arrow('k3b', 'bB3', 'bL3b', { kind: 'ref' });
    s.tag('c1', 140, 436, 'no new object', 'bad');
    s.tag('c2', 400, 436, 'new object, shared inside', 'note');
    s.tag('c3', 657, 436, 'new object, new inside', 'good');
    s.tag('s5a', 400, 482, 'Change the list through b: a sees it in the first two, not in the third', 'plain');
    s.tag('s5b', 400, 518, 'Deep = fully independent, but slower and uses more memory', 'accent');
    // step 6: C++ default copy (shallow) vs your own copy constructor (deep)
    s.area('aDef', 205, 272, 370, 304, 'DEFAULT COPY: SHALLOW');
    s.area('aOwn', 595, 272, 370, 304, 'YOUR COPY CONSTRUCTOR: DEEP');
    s.obj('xa1', 100, 205, { name: 'a', cls: 'Report', fields: [['marks', '\u25cf']], w: 120 });
    s.obj('xb1', 100, 335, { name: 'b', cls: 'Report', fields: [['marks', '\u25cf']], w: 120 });
    s.obj('xh1', 290, 270, { name: 'heap', cls: 'int[3]', fields: [['value', '{72, 85, 90}']], w: 150 });
    s.arrow('xm1', 'xa1.marks', 'xh1', { kind: 'ref' });
    s.arrow('xm2', 'xb1.marks', 'xh1', { kind: 'ref' });
    s.obj('xa2', 490, 205, { name: 'a', cls: 'Report', fields: [['marks', '\u25cf']], w: 120 });
    s.obj('xb2', 490, 335, { name: 'b', cls: 'Report', fields: [['marks', '\u25cf']], w: 120 });
    s.obj('xh2a', 680, 205, { name: 'heap', cls: 'int[3]', fields: [['value', '{72, 85, 90}']], w: 150 });
    s.obj('xh2b', 680, 335, { name: 'heap', cls: 'int[3]', fields: [['value', '{99, 85, 90}']], w: 150 });
    s.arrow('xm3', 'xa2.marks', 'xh2a', { kind: 'ref' });
    s.arrow('xm4', 'xb2.marks', 'xh2b', { kind: 'ref' });
    s.tag('xt1', 205, 452, 'a.marks[0] is 99 too · same address', 'bad');
    s.tag('xt2', 205, 490, 'two destructors, one array: double delete', 'bad');
    s.tag('xt3', 595, 452, 'a.marks[0] is still 72 · own array', 'good');
    s.tag('xt4', 595, 490, 'each destructor frees its own array', 'good');
    s.tag('xt5', 400, 526, 'The default copies member by member: a pointer gives only its address', 'plain');
    // step 7: copy constructor vs assignment operator
    s.code('pCode', 205, 268, { lines: STAGE_MAIN, lang: 'cpp', title: 'main()', size: 14, w: 270 });
    s.tag('pk1', 590, 200, 'b is NEW \u2192 copy constructor', 'accent');
    s.tag('pk2', 590, 290, 'c already EXISTS \u2192 operator=', 'note');
    s.tag('pk3', 590, 380, 'by value \u2192 copy constructor', 'accent');
    s.arrow('pf1', 'pCode.L2', 'pk1', { kind: 'flow', via: [[380, 258], [440, 200]] });
    s.arrow('pf2', 'pCode.L4', 'pk2', { kind: 'flow', via: [[380, 304], [440, 290]] });
    s.arrow('pf3', 'pCode.L5', 'pk3', { kind: 'flow', via: [[380, 327], [440, 380]] });
    s.tag('pOut', 400, 448, 'output:', 'code');
    s.tag('pRule', 400, 496, 'The = in "T b = a;" builds b: it is NOT an assignment', 'accent');
    // step 9: when is the copy constructor called?
    s.grid('eG', 400, 74, { cols: ['C++ code', 'Copy constructor runs?'], w: [330, 290], rh: 34, hide: [0, 1, 2, 3, 4], rows: [
      ['T b = a; or T b(a);', 'yes: a new object'],
      ['f(a) with void f(T t)', 'yes: passed by value'],
      ['f(a) with void f(T& t)', 'no: a reference, no copy'],
      ['return t; from T make()', 'maybe: often skipped (elision)'],
      ['c = a; (c already exists)', 'no: operator= runs'],
    ] });
    s.tag('eOut', 400, 330, 'by value: copy | by ref: | return:', 'code');
    s.tag('eSafe', 400, 390, 'Safe exam answer: "an argument is passed by value"', 'accent');
    s.tag('eNote', 400, 440, 'g++ skipped the copy on return: copy elision', 'plain');
    // step 8: interview staircase
    s.tag('say', 400, 110, '"Shallow shares what is inside; deep copies it too"', 'big');
    s.block('st1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Define', size: 20 });
    s.block('st2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'Draw it', size: 20 });
    s.block('st3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'Prove with is', size: 20 });
    s.block('st4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'C++ copy ctor', sideSize: 11, size: 20 });
    s.tag('sayTip', 400, 515, 'Define both, draw one list shared or copied, prove it with is, then stop', 'plain');
    // recap
    s.tag('next', 400, 518, 'Next: Lesson 15, Inheritance', 'accent');
  },
  steps: [
    { short: 'Not a copy', kind: 'why',
      title: 'Why copy? Because `b = a` is not a copy',
      body: [
        'Say a teacher wants a backup of Aarav\u2019s report before changing his marks. Writing `backup = s1` looks like a copy, but you saw in Lesson 4 that it only adds a second **name** for the same object. Change the marks through `backup`, and `s1` changes too.',
        'So for a real, separate copy you must ask Python for one. There are two kinds, **shallow** and **deep**, and interviewers ask for the difference.',
      ],
      say: 'Say a teacher wants a backup of Aarav\u2019s report before changing his marks. Writing backup equals s1 looks like a copy, but you saw in Lesson 4 that it only adds a second name for the same object. Change the marks through backup, and s1 changes too. So for a real, separate copy you must ask Python for one. There are two kinds, shallow and deep, and interviewers ask for the difference.',
      blocks: [
        { type: 'code', file: 'alias.py', lines: ALIAS, output: ['[72, 85, 90]', 'True'],
          caption: 'The picture: `s1` and `backup` point at one Student, and its `marks` attribute points at one list.' },
        { type: 'callout', tone: 'note', title: 'From the Python docs', text: '"Assignment statements in Python do not copy objects, they create bindings between a target and an object." The `copy` module gives "generic shallow and deep copy operations". (Python docs, `copy` module)' },
      ],
      async run(s, a) {
        reset(s, 'Assignment is not a copy');
        s.setText('cl', 's1 = Student("Aarav", [72, 85])');
        ON(s, ['cl', 'aN', 'aO', 'oS1', 'vS1', 'rS1']);
        await s.wait(500, a);
        ON(s, ['oL1', 'mS1']);
        await s.wait(800, a);
        s.setText('cl', 'backup = s1');
        ON(s, ['vBk', 'rBk']);
        await s.wait(900, a);
        s.setText('cl', 'backup.marks.append(90)');
        s.hl('rBk');
        s.setField('oL1', 'value', '[72, 85, 90]');
        await s.wait(900, a);
        s.hl('rBk', false);
        s.show('t1a');
        await s.wait(500, a);
        s.show('t1b');
      } },
    { short: 'Shallow', kind: 'concept',
      title: 'Shallow copy: a new object that shares what is inside',
      body: [
        '`copy.copy(s1)` makes a **shallow copy**. Python builds a **new** Student object, then fills its attributes with the **same references** that the original holds. So `s2 is s1` is `False`, but `s2.marks is s1.marks` is `True`: both students share one marks list.',
        'Append to `s2.marks`, and Aarav\u2019s marks change too. Giving `s2` a new name is safe, because that only re-binds the copy\u2019s own attribute.',
      ],
      say: 'copy dot copy of s1 makes a shallow copy. Python builds a new Student object, then fills its attributes with the same references that the original holds. So s2 is s1 is False, but s2 dot marks is s1 dot marks is True: both students share one marks list. Append to s2 dot marks, and Aarav\u2019s marks change too. Giving s2 a new name is safe, because that only re-binds the copy\u2019s own attribute.',
      blocks: [
        { type: 'code', file: 'shallow.py', lines: SHALLOW, output: ['False', 'True', 'True', '[72, 85, 90]', 'Aarav'],
          caption: '`id(x) == id(y)` asks the same thing as `x is y`: are they one object? `s2.name = "Diya"` points the copy\u2019s own attribute at a new string, so `s1` is not affected.' },
        { type: 'callout', tone: 'note', title: 'From the Python docs', text: '"A *shallow copy* constructs a new compound object and then (to the extent possible) inserts *references* into it to the objects found in the original."' },
        { type: 'callout', tone: 'real', title: 'Real life', text: 'A shallow copy is like photocopying a notice that says "marks are in register 7". You get a new sheet, but both sheets point to the same register, so a change in the register is seen from both.' },
      ],
      async run(s, a) {
        reset(s, 'Shallow copy: copy.copy()');
        s.setText('cl', 's2 = copy.copy(s1)');
        ON(s, ['cl', 'aN', 'aO', 'oS1', 'vS1', 'rS1', 'oL1', 'mS1']);
        await s.wait(600, a);
        s.show('oS2');
        s.mark('oS2', 'new');
        ON(s, ['vS2', 'rS2']);
        await s.wait(700, a);
        s.show('mS2');
        s.hl('mS2');
        await s.wait(700, a);
        ON(s, ['t2a', 't2b']);
        await s.wait(900, a);
        s.setText('cl', 's2.marks.append(90)');
        s.setField('oL1', 'value', '[72, 85, 90]');
        s.mark('oL1', 'bad');
        await s.wait(700, a);
        s.hl('mS2', false);
        s.show('t2c');
      } },
    { short: 'Deep', kind: 'concept',
      title: 'Deep copy: the inner objects are copied too',
      body: [
        '`copy.deepcopy(s1)` makes a **deep copy**. It builds a new Student and then, **recursively**, copies every object inside it: here, a new marks list too. So `s3.marks is s1.marks` is `False`, while `s3.marks == s1.marks` is still `True`: the same values, in two different objects.',
        'Now the copy is fully independent. Appending to `s3.marks` leaves Aarav\u2019s list as it was.',
      ],
      say: 'copy dot deep copy of s1 makes a deep copy. It builds a new Student and then, recursively, copies every object inside it: here, a new marks list too. So s3 dot marks is s1 dot marks is False, while s3 dot marks double equals s1 dot marks is still True: the same values, in two different objects. Now the copy is fully independent. Appending to s3 dot marks leaves Aarav\u2019s list as it was.',
      blocks: [
        { type: 'code', file: 'deep.py', lines: DEEP, output: ['False', 'False', 'True', '[72, 85]', '[72, 85, 90]'] },
        { type: 'callout', tone: 'note', title: 'From the Python docs', text: '"A *deep copy* constructs a new compound object and then, recursively, inserts *copies* into it of the objects found in the original."' },
        { type: 'callout', tone: 'tip', title: 'Prove it with is, not ==', text: 'After any copy, `==` only tells you the values match. To see what is **shared**, test the inner objects with `is` (or compare `id()`), as in Lesson 4.' },
      ],
      async run(s, a) {
        reset(s, 'Deep copy: copy.deepcopy()');
        s.setText('cl', 's3 = copy.deepcopy(s1)');
        ON(s, ['cl', 'aN', 'aO', 'oS1', 'vS1', 'rS1', 'oL1', 'mS1']);
        await s.wait(600, a);
        s.show('oS3');
        s.mark('oS3', 'new');
        ON(s, ['vS3', 'rS3']);
        await s.wait(700, a);
        s.show('oL2');
        s.mark('oL2', 'new');
        s.show('mS3');
        await s.wait(700, a);
        ON(s, ['t3a', 't3b']);
        await s.wait(900, a);
        s.setText('cl', 's3.marks.append(90)');
        s.setField('oL2', 'value', '[72, 85, 90]');
        await s.wait(700, a);
        s.mark('oL1', 'good');
        s.show('t3c');
      } },
    { short: 'Hidden trap', kind: 'mistake',
      title: 'The trap: slicing, `list()` and `.copy()` are shallow too',
      body: [
        'Python has quick ways to copy a list or a dictionary: slicing with `rows[:]`, `list(rows)`, `rows.copy()` and `dict.copy()`. All of them are **shallow**. With a list of lists, the new outer list still holds the **same** inner lists.',
        'So `c[0].append(99)` also changes `rows[0]`. Only `copy.deepcopy(rows)` gives new inner lists. This trap is a favourite output question.',
      ],
      say: 'Python has quick ways to copy a list or a dictionary: slicing the whole list, list of rows, rows dot copy, and dict dot copy. All of them are shallow. With a list of lists, the new outer list still holds the same inner lists. So appending 99 to c of 0 also changes rows of 0. Only copy dot deep copy of rows gives new inner lists. This trap is a favourite output question.',
      blocks: [
        { type: 'code', file: 'trap.py', lines: TRAP, output: ['False False False', 'True False', '[[1, 2, 99], [3, 4]]', '[[1, 2], [3, 4]]'],
          caption: 'Each of `a`, `b` and `c` is a new outer list (`is rows` is False), but its items are the same inner lists.' },
        { type: 'table', head: ['Way to copy', 'What you get'], rows: [
          ['`b = a`', 'no copy: an alias'],
          ['`a[:]`, `list(a)`, `a.copy()`', 'shallow copy of a list'],
          ['`d.copy()`, `dict(d)`', 'shallow copy of a dict'],
          ['`copy.copy(x)`', 'shallow copy of any object'],
          ['`copy.deepcopy(x)`', 'deep copy'],
        ], caption: 'The docs: shallow copies of collections can be made with their `copy()` method, "and of sequences ... by making a slice of the entire sequence (`sequence[:]`)".' },
      ],
      async run(s, a) {
        reset(s, 'A list of lists, copied with .copy()');
        s.setText('cl', 'rows = [[1, 2], [3, 4]]');
        ON(s, ['cl', 'aN', 'aO', 'vR', 'rR', 'oR', 'oI0', 'oI1', 'aR0', 'aR1']);
        await s.wait(800, a);
        s.setText('cl', 'c = rows.copy()');
        s.show('oC');
        s.mark('oC', 'new');
        ON(s, ['vC', 'rC']);
        await s.wait(600, a);
        ON(s, ['aC0', 'aC1']);
        s.hl('aC0'); s.hl('aC1');
        await s.wait(800, a);
        ON(s, ['t4a', 't4b']);
        await s.wait(900, a);
        s.setText('cl', 'c[0].append(99)');
        s.setField('oI0', 'value', '[1, 2, 99]');
        s.mark('oI0', 'bad');
        await s.wait(700, a);
        s.hl('aC0', false); s.hl('aC1', false);
        s.show('t4c');
        await s.wait(400, a);
        s.show('t4d');
      } },
    { short: 'Which one?', kind: 'compare',
      title: 'Assignment vs shallow copy vs deep copy',
      body: [
        'Put the three side by side. Assignment makes no new object. A shallow copy makes one new outer object and shares everything inside it. A deep copy makes new objects all the way down.',
        'A shallow copy is faster and uses less memory. It is enough when the inner objects are **immutable**, like strings and numbers, or are meant to be shared. Use a deep copy when the copy must change its inner lists on its own.',
      ],
      blocks: [
        { type: 'table', head: ['', 'Shallow copy', 'Deep copy'], rows: [
          ['Outer', 'new', 'new'],
          ['Inside', 'shared (same references)', 'copied too'],
          ['Change inside', 'the original sees it', 'the original is safe'],
          ['Cost', 'fast, little memory', 'slower, more memory'],
          ['Python', '`copy.copy(x)`', '`copy.deepcopy(x)`'],
          ['Use when', 'inner objects are immutable or shared', 'the copy must be independent'],
        ], caption: 'Assignment (`b = a`) is neither: it makes no new object at all.' },
        { type: 'code', file: 'immutable.py', lines: IMMUTABLE, output: ['True', 'Aarav | Aarav Rao'],
          caption: 'The shallow copy shares the string `"Aarav"`, but a string can never change. `+=` builds a new string for `s2` only, so sharing is harmless here.' },
        { type: 'callout', tone: 'warning', title: 'Deep is not always better', text: 'The docs warn that a deep copy "may copy too much, such as data which is intended to be shared between copies". It also costs time and memory on big objects.' },
        { type: 'callout', tone: 'python', title: 'Your own class can control copying', text: 'A class may define `__copy__(self)` and `__deepcopy__(self, memo)` to decide what `copy.copy` and `copy.deepcopy` do with it. You rarely need them; just know the hooks exist.' },
      ],
      async run(s, a) {
        reset(s, 'No copy, shallow copy, deep copy');
        ON(s, ['h1', 'bA1', 'bL1', 'k1a', 'c1']);
        await s.wait(700, a);
        ON(s, ['h2', 'bA2', 'bB2', 'bL2', 'k2a', 'k2b', 'c2']);
        s.mark('bL2', 'hl');
        await s.wait(700, a);
        ON(s, ['h3', 'bA3', 'bB3', 'bL3a', 'bL3b', 'k3a', 'k3b', 'c3']);
        await s.wait(700, a);
        s.show('s5a');
        await s.wait(400, a);
        s.show('s5b');
      } },
    { short: 'C++ copy ctor', kind: 'how',
      title: 'C++: the copy constructor, shallow by default for pointers',
      body: [
        'In C++, `Report b = a;` really builds a new object `b`, using the **copy constructor**. If you do not write one, the compiler\u2019s default copies member by member. For a raw pointer it copies only the **address**: a shallow copy.',
        'Then both objects point at one array, and when both destructors delete it, that is a **double delete**, which is undefined behaviour. A copy constructor that allocates a new array makes a deep copy.',
      ],
      say: 'In C plus plus, Report b equals a really builds a new object b, using the copy constructor. If you do not write one, the compiler\u2019s default copies member by member. For a raw pointer it copies only the address: a shallow copy. Then both objects point at one array, and when both destructors delete it, that is a double delete, which is undefined behaviour. A copy constructor that allocates a new array makes a deep copy.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Default (shallow)', lang: 'cpp', file: 'shallow.cpp', lines: CPP_SHALLOW, output: ['99 1'],
            caption: '`same` is 1: both pointers hold one address, so `b.marks[0] = 99` changed `a` too. This class has no destructor on purpose: with `~Report() { delete[] marks; }` the program would delete the same array twice at the end of `main`.' },
          { label: 'Your own (deep)', lang: 'cpp', file: 'deep.cpp', lines: CPP_DEEP, output: ['72 0'],
            caption: 'The copy constructor takes `const Report&`, allocates a new array and copies the values. Now each object frees its own array.' },
        ] },
        { type: 'callout', tone: 'cpp', title: 'The rule of three', text: 'cppreference: "If a class requires a user-defined destructor, a user-defined copy constructor, or a user-defined copy assignment operator, it almost certainly requires all three." So the deep class above also needs `operator=` (next step) before it is complete. Members like `std::string` and `std::vector` copy their own data, so the default copy is fine for them.' },
      ],
      async run(s, a) {
        reset(s, 'C++: default copy vs your own copy constructor');
        s.setText('cl', 'Report b = a;');
        ON(s, ['cl', 'aDef', 'xa1', 'xh1', 'xm1']);
        await s.wait(600, a);
        ON(s, ['xb1', 'xm2']);
        s.hl('xm2');
        await s.wait(700, a);
        s.setField('xh1', 'value', '{99, 85, 90}');
        s.mark('xh1', 'bad');
        s.show('xt1');
        await s.wait(700, a);
        s.hl('xm2', false);
        s.show('xt2');
        await s.wait(900, a);
        ON(s, ['aOwn', 'xa2', 'xh2a', 'xm3']);
        await s.wait(600, a);
        ON(s, ['xb2', 'xh2b', 'xm4']);
        s.mark('xh2b', 'new');
        await s.wait(700, a);
        ON(s, ['xt3', 'xt4']);
        await s.wait(500, a);
        s.show('xt5');
      } },
    { short: 'Ctor vs =', kind: 'compare',
      title: 'Copy constructor vs assignment operator (C++)',
      body: [
        'Both copy values, but at different moments. The **copy constructor** builds a **new** object from an existing one: `T b = a;`, `T b(a);`, or passing an object by value. The **copy assignment operator**, `operator=`, overwrites an object that **already exists**: `c = a;`.',
        'So `T b = a;` is not an assignment, even with the equals sign. Exams test exactly that line.',
      ],
      say: 'Both copy values, but at different moments. The copy constructor builds a new object from an existing one: T b equals a, T b of a, or passing an object by value. The copy assignment operator, operator equals, overwrites an object that already exists: c equals a. So T b equals a is not an assignment, even with the equals sign. Exams test exactly that line.',
      blocks: [
        { type: 'code', lang: 'cpp', file: 'count.cpp', lines: CPP_P9, output: ['copy assign copy'],
          caption: 'Three copies, two different functions. `take(a)` gets its own copy because the parameter is passed by value.' },
        { type: 'table', head: ['', 'Copy constructor', 'Assignment operator'], rows: [
          ['Runs when', 'a new object is made', 'an existing object changes'],
          ['Example', '`T b = a;` `f(a)`', '`c = a;`'],
          ['Old contents', 'none yet', 'must be freed first'],
          ['Form', '`T(const T&)`', '`T& operator=(const T&)`'],
          ['Default', 'member-wise copy', 'member-wise assignment'],
        ] },
        { type: 'callout', tone: 'java', title: 'Java: clone() is shallow', text: 'Oracle\u2019s docs for `Object.clone()`: the class must implement `Cloneable` (else `CloneNotSupportedException`), and the fields are copied "as if by assignment; the contents of the fields are not themselves cloned. Thus, this method performs a \u201cshallow copy\u201d of this object, not a \u201cdeep copy\u201d operation." Java has no automatic copy constructor; a class can write one, like `Student(Student other)`.' },
        { type: 'callout', tone: 'python', title: 'And in Python?', text: 'Python has no copy constructor and no copying `=`. Assignment only binds names; copies are always explicit, with the `copy` module or a method such as `list.copy()`.' },
      ],
      async run(s, a) {
        reset(s, 'Copy constructor vs operator=');
        ON(s, ['pCode', 'pOut']);
        const out = ['output:'];
        await s.wait(400, a);
        s.line('pCode', 2);
        ON(s, ['pf1', 'pk1']);
        out.push('copy'); s.setText('pOut', out.join(' '));
        await s.wait(800, a);
        s.line('pCode', 4);
        ON(s, ['pf2', 'pk2']);
        out.push('assign'); s.setText('pOut', out.join(' '));
        await s.wait(800, a);
        s.line('pCode', 5);
        ON(s, ['pf3', 'pk3']);
        out.push('copy'); s.setText('pOut', out.join(' '));
        await s.wait(700, a);
        s.line('pCode', 2, 'good');
        s.show('pRule');
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "shallow copy vs deep copy"',
      body: [
        'Interviewers ask this as shallow copy versus deep copy, often with a follow-up on the C++ copy constructor. Start with the definitions, draw one object holding one list, and prove what is shared with `is`.',
        'If the interview is in C++, add three points: the default copy is member-wise, raw pointers then lead to a double delete, and the rule of three.',
      ],
      blocks: [
        { type: 'say', title: 'Definition', text: 'A shallow copy creates a new object but fills it with references to the same inner objects as the original. A deep copy creates a new object and recursively copies every object inside it, so nothing is shared. Plain assignment creates no copy at all.' },
        { type: 'say', title: '30-second answer', text: 'If a Student holds a marks list, `copy.copy` gives me a new Student whose `marks` is the same list, so appending through the copy changes the original. `copy.deepcopy` also copies the list, so the two are independent; `s2.marks is s1.marks` shows which case I have. Shallow is faster and fine for immutable contents; deep is safer when the copy changes nested data. In C++ the default copy constructor is shallow for raw pointers, so a class that owns memory needs its own copy constructor, assignment operator and destructor.' },
        { type: 'qa', items: [
          { q: 'Does `b = a` make a copy?', a: 'No. It binds a second name to the same object (Lesson 4). Use `copy.copy` or `copy.deepcopy` for a real copy.' },
          { q: 'How do you make each kind of copy in Python?', a: 'Shallow: `copy.copy(x)`, or for built-ins `x.copy()`, `x[:]`, `list(x)`, `dict(x)`. Deep: `copy.deepcopy(x)`.' },
          { q: 'When is a shallow copy enough?', a: 'When the inner objects are immutable (strings, numbers, tuples of immutables) or are meant to be shared. Nobody can change them in place, so sharing is harmless.' },
          { q: 'What is a copy constructor?', a: 'In C++, a constructor that builds a new object from another object of the same class, `Report(const Report& other)`. It runs for `Report b = a;`, `Report b(a);` and when an object is passed by value.' },
          { q: 'Why can the default copy constructor be dangerous?', a: 'It copies member by member. A raw pointer is copied as an address, so two objects share one block of memory and both destructors delete it: a double delete, undefined behaviour. Write a deep copy constructor, or use `std::vector` / `std::string`.' },
          { q: 'Copy constructor vs assignment operator?', a: 'The copy constructor creates a new object (`T b = a;`). The assignment operator overwrites an object that already exists (`c = a;`), so it must deal with its old contents.' },
          { q: 'Is Java\u2019s `clone()` shallow or deep?', a: 'Shallow by default: `Object.clone()` copies the field values "as if by assignment", and the class must implement `Cloneable`. For a deep copy, override `clone()` and copy the mutable fields yourself.' },
        ] },
      ],
      async run(s, a) {
        reset(s, null);
        s.show('say');
        for (const b of ['st1', 'st2', 'st3', 'st4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: when is the copy constructor called?',
      body: [
        'Exams ask one thing most: **when** does C++ call the copy constructor? When a new object is made from another one, as in `T b = a;` or `T b(a);`, and when an object is **passed by value**. Passing by reference makes no copy.',
        'Returning by value may copy, but compilers usually skip that copy; this is called **copy elision**. So "passed by value" is the safe answer.',
      ],
      say: 'Exams ask one thing most: when does C plus plus call the copy constructor? When a new object is made from another one, as in T b equals a, or T b of a, and when an object is passed by value. Passing by reference makes no copy. Returning by value may copy, but compilers usually skip that copy; this is called copy elision. So passed by value is the safe answer.',
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where it is tested (research, Dec 2026)', text: '**UGC NET CS** lists "Constructors and Destructors" under Programming in C++. It asked "A copy constructor is invoked when" (December 2008 Q27) and used the copy-constructor rule as a true statement in December 2025 Q12. Placement tests (R3 pattern P9) count copy-constructor and assignment calls, as in step 7. All are in the question bank.' },
        { type: 'code', lang: 'cpp', file: 'when.cpp', lines: CPP_WHEN, output: ['by value: copy | by ref: | return:'],
          caption: 'Pass by value prints "copy"; pass by reference prints nothing. `make()` also prints nothing: g++ builds `t` directly in `r`, so no copy is made (copy elision). That is why "a function returns by value" is not the safe option.' },
      ],
      async run(s, a) {
        reset(s, 'When does the copy constructor run?');
        s.show('eG');
        for (const r of EG_ROWS) { s.show(r); await s.wait(450, a); }
        s.mark('eG.0', 'good');
        s.mark('eG.1', 'good');
        s.mark('eG.2', 'bad');
        s.mark('eG.3', 'hl');
        s.mark('eG.4', 'bad');
        await s.wait(500, a);
        s.show('eOut');
        await s.wait(500, a);
        ON(s, ['eSafe', 'eNote']);
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'Assignment never copies. A shallow copy makes a new outer object that shares the inner ones; a deep copy copies the inner objects too. Slicing, `list()` and `.copy()` are shallow, and `is` shows what is shared.',
        'In C++ the default copy constructor is member-wise, so a raw pointer needs your own deep copy constructor. Next, Lesson 15 starts a new module: inheritance.',
      ],
      say: 'Assignment never copies. A shallow copy makes a new outer object that shares the inner ones; a deep copy copies the inner objects too. Slicing, list of x, and dot copy are shallow, and the is test shows what is shared. In C plus plus the default copy constructor is member-wise, so a raw pointer needs your own deep copy constructor. Next, Lesson 15 starts a new module: inheritance.',
      blocks: [
        { type: 'checklist', items: [
          '`b = a` makes **no copy**: two names, one object (Lesson 4).',
          '**Shallow copy** (`copy.copy`, `x[:]`, `list(x)`, `x.copy()`, `dict.copy()`): a new outer object whose inner objects are **shared**.',
          '**Deep copy** (`copy.deepcopy`): new objects all the way down, fully independent, but slower. Prove sharing with `is` or `id()`, not `==`.',
          'Shallow is enough when the inner objects are immutable or meant to be shared.',
          '**C++:** the copy constructor `T(const T&)` runs for `T b = a;`, `T b(a);` and pass by value; the default is member-wise (shallow for raw pointers, so a double delete). `c = a;` calls `operator=`. **Java:** `clone()` is shallow.',
        ] },
      ],
      run(s) {
        reset(s, 'Recap: no copy, shallow copy, deep copy');
        ON(s, [...COLS, 'next']);
        s.mark('bL2', 'hl');
      } },
  ],
});
})();

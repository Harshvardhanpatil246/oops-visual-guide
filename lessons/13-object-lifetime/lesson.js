/* Lesson 13: Object Lifetime: __del__, Destructors and Garbage Collection.
 * Sources: notes/research/R2 ("What is a destructor?" on 12 of 16 general lists and all 3 C++ lists; garbage collection
 * on 9 of 16; finalize() on 4; lifecycle of an object on 2; "Can we overload the destructor?" GeeksforGeeks Q23;
 * virtual destructor on 2 C++ lists), R1 (no company report names destructors or GC), R3 (UGC NET syllabus "Constructors
 * and Destructors"; ISRO CSE 2026 Q72; pattern P1 constructor/destructor order, P3 virtual destructor; NIELIT 2017 July
 * Q40, opened on GATE Overflow on 2026-12-30), R4 (misconception M5: objects appear and disappear while the program runs).
 * Official texts opened on 2026-12-30: Python Language Reference 3.1, 3.3.1 (object.__del__) and 7.5 (del), Python glossary
 * ("reference count", "garbage collection"), gc and sys.getrefcount docs; Oracle Java 21 API (Object.finalize, System.gc)
 * and the HotSpot GC tuning guide; cppreference "Destructors"; C++ draft [stmt.jump.general]. Every program here was run
 * (Python 3.14, g++ 14.2, Java 21) by tools/check-code.mjs.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));

const LIFE = ['L1', 'L2', 'L3', 'L4', 'lf1', 'lf2', 'lf3', 'lt1', 'lt2', 'lt3', 'lt4'];
const DG_ROWS = ['dG.0', 'dG.1', 'dG.2'];
const WG_ROWS = [0, 1, 2, 3, 4].map(i => 'wG.' + i);
const LEAK_B = ['mb0', 'mb1', 'mb2', 'mb3', 'mb4'];
const LEAK_M = ['mm0', 'mm1', 'mm2', 'mm3', 'mm4'];
// every stage item that some step shows; each step hides them all first, so replaying is always clean
const ALL = ['cl', ...LIFE, 'lcode', 'lpy', 'lcpp', 'pk',
  'dCls', 'dT1', 'dT2', 'dA1', 'dA2', 'dG', ...DG_ROWS, 'dRule',
  'aN', 'aO', 'rO', 'rS1', 'rS2', 'rA1', 'rA2', 'rBadge', 'rFreed', 'r3a', 'r3b',
  'cSa', 'cSb', 'cRa', 'cRb', 'cGrp', 'cO1', 'cO2', 'cAB', 'cBA', 'cB1', 'cB2', 'gcP', 'c4a', 'c4b', 'c4c',
  'wG', ...WG_ROWS, 'wFix', 'wB1', 'wB2', 'wNote',
  'mS', 'mR', 'mA', ...LEAK_B, 'mRam', ...LEAK_M, 'm6a', 'm6b', 'm6c',
  'kPy', 'kJv', 'kCp', 'kp1', 'kp2', 'kp3', 'kj1', 'kj2', 'kj3', 'kc1', 'kc2', 'kc3', 'kNote', 'kSys',
  'xCode', 'xInh0', 'xInh1', 'xInh2', 'xStk', 'xa', 'xb', 'xc', 'xD1', 'xD2', 'xD3', 'xOut', 'xR1',
  'say', 'st1', 'st2', 'st3', 'st4', 'sayTip', 'sum', 'next'];
const setT = (s, id, t) => { if (s.items[id].g.querySelector('text').textContent !== t) s.setText(id, t); };
function reset(s, title) {
  ALL.forEach(i => { s.hide(i); s.mark(i, null); });
  s.line('xCode', null);
  setT(s, 'rBadge', 'reference count = 1');
  setT(s, 'cB1', 'count = 2');
  setT(s, 'cB2', 'count = 2');
  setT(s, 'xOut', 'output:');
  if (s.items.rS1.tv.textContent !== '\u25cf') s.setSlot('rS1', '\u25cf');
  if (title) { s.setText('title', title); s.show('title'); } else s.hide('title');
}

const LIFE_PY = [
  'class Student:',
  '    def __init__(self, name):',
  '        self.name = name',
  '        print("1 created", name)',
  '',
  '    def __del__(self):',
  '        print("4 freed", self.name)',
  '',
  's = Student("Aarav")       # 1',
  'print("2 used:", s.name)   # 2',
  's = None                   # 3 and 4',
  'print("end")',
];
const DEST_PY = [
  'class BankAccount:',
  '    def __init__(self, holder):',
  '        self.holder = holder',
  '        print("open", holder)',
  '',
  '    def __del__(self):',
  '        print("close", self.holder)',
  '',
  'acc = BankAccount("Priya")',
  'print("using it")',
  'del acc',
  'print("end")',
];
const DEST_CPP = [
  '#include <iostream>',
  '#include <string>',
  'using namespace std;',
  '',
  'class BankAccount {',
  '    string who;',
  'public:',
  '    BankAccount(string h) : who(h) {',
  '        cout << "open " << who << "\\n";',
  '    }',
  '    ~BankAccount() {',
  '        cout << "close " << who << "\\n";',
  '    }',
  '};',
  '',
  'int main() {',
  '    {',
  '        BankAccount acc("Priya");',
  '        cout << "using it\\n";',
  '    }   // acc goes out of scope',
  '    cout << "end\\n";',
  '}',
];
const REFCOUNT = [
  'import sys',
  '',
  'class Student:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  's1 = Student("Aarav")',
  'print(sys.getrefcount(s1))',
  's2 = s1',
  'print(sys.getrefcount(s1))',
  'del s2',
  'print(sys.getrefcount(s1))',
];
const DEL_NAME = [
  'class BankAccount:',
  '    def __init__(self, holder):',
  '        self.holder = holder',
  '        print("open", holder)',
  '',
  '    def __del__(self):',
  '        print("close", self.holder)',
  '',
  'a = BankAccount("Priya")',
  'b = a',
  'del a          # removes the name a',
  'print("name a deleted")',
  'b = None       # last reference gone',
  'print("end")',
];
const CYCLE = [
  'import gc',
  '',
  'class Student:',
  '    def __init__(self, name):',
  '        self.name = name',
  '        self.buddy = None',
  '',
  '    def __del__(self):',
  '        print("freed", self.name)',
  '',
  'a = Student("Aarav")',
  'b = Student("Diya")',
  'a.buddy = b',
  'b.buddy = a        # a cycle',
  'del a, b',
  'print("names deleted")',
  'gc.collect()   # find cycles now',
  'print("end")',
];
const CLEANUP = [
  'class Connection:',
  '    def __init__(self, name):',
  '        self.name = name',
  '        print("connect", name)',
  '',
  '    def close(self):',
  '        print("close", self.name)',
  '',
  'conn = Connection("bank-db")',
  'try:',
  '    print("read balance")',
  'finally:',
  '    conn.close()      # always runs',
];
const LEAK = [
  'history = []           # global list',
  '',
  'def handle(req):',
  '    history.append(req)  # stays',
  '    return "ok"',
  '',
  'for i in range(10000):',
  '    handle(f"req{i}")',
  'print(len(history))',
];
const FIXED = [
  'from collections import deque',
  '',
  'history = deque(maxlen=3)  # last 3',
  '',
  'def handle(req):',
  '    history.append(req)  # drops old',
  '    return "ok"',
  '',
  'for i in range(10000):',
  '    handle(f"req{i}")',
  'print(len(history), list(history))',
];
const JAVA_TWR = [
  'class Account implements AutoCloseable {',
  '    String holder;',
  '    Account(String h) {',
  '        holder = h;',
  '        System.out.println("open " + h);',
  '    }',
  '    public void close() {',
  '        System.out.print("close ");',
  '        System.out.println(holder);',
  '    }',
  '}',
  '',
  'public class Main {',
  '    public static void main(String[] a) {',
  '        try (Account acc =',
  '                 new Account("Priya")) {',
  '            System.out.println("use");',
  '        }',
  '        System.out.println("done");',
  '    }',
  '}',
];
const BOX = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'struct Box {',
  '    char id;',
  '    Box(char c) : id(c) {',
  '        cout << id << " ";',
  '    }',
  '    ~Box() {',
  '        cout << "~" << id << " ";',
  '    }',
  '};',
  '',
];
const HEAP = [...BOX,
  'int main() {',
  '    Box* p = new Box(\'p\');  // heap',
  '    Box* q = new Box(\'q\');  // leak!',
  '    delete p;   // ~p runs now',
  '    cout << "| end";',
  '}',
];
const ORDER = [...BOX,
  'int main() {',
  '    Box a(\'a\');',
  '    Box b(\'b\');',
  '    Box c(\'c\');',
  '    cout << "| ";',
  '}   // c, b, a destroyed here',
];
const INHERIT = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'struct A {',
  '    A() { cout << "A "; }',
  '    ~A() { cout << "~A "; }',
  '};',
  'struct B : A {',
  '    B() { cout << "B "; }',
  '    ~B() { cout << "~B "; }',
  '};',
  'struct C : B {',
  '    C() { cout << "C "; }',
  '    ~C() { cout << "~C "; }',
  '};',
  '',
  'int main() {',
  '    C obj;',
  '    cout << "| ";',
  '}',
];
const STAGE_MAIN = [
  'int main() {',
  '    Box a(\'a\');',
  '    Box b(\'b\');',
  '    Box c(\'c\');',
  '    cout << "| ";',
  '}   // scope ends',
];

OOP.lesson({
  id: 'object-lifetime',
  summary: 'How an object\u2019s life ends: what a destructor is, Python\u2019s `__del__` and why not to rely on it, how CPython frees objects (reference counting plus the cycle collector in `gc`), what a memory leak is in Python, Java\u2019s garbage collector and the deprecated `finalize()`, and the C++ constructor and destructor order that exams ask.',
  minutes: 15,
  askedAs: [
    { q: '"What is a destructor?"', src: 'GeeksforGeeks OOP Interview Questions Q21; on 12 of 16 general lists and all 3 C++ lists' },
    { q: '"What is meant by Garbage Collection in OOPs world?"', src: 'InterviewBit OOPs Interview Questions Q39; garbage collection is on 9 of 16 general lists' },
    { q: '"What is the use of \'finalize\'?"', src: 'Edureka OOPs Interview Questions Q40; finalize() is on 4 of 16 general lists' },
    { q: '"What is the lifecycle of an object in OOP?"', src: 'Guru99 OOPs Interview Questions Q13; also DataCamp Q27' },
  ],
  goals: [
    { text: 'The object lifecycle, and what a destructor is', step: 2 },
    { text: 'Reference counting: `del` removes a name, `__del__` runs at zero', step: 3 },
    { text: 'Reference cycles and the cycle collector (`gc`)', step: 4 },
    { text: 'Why not to rely on `__del__`, and memory leaks in Python', step: 6 },
    { text: 'Java GC and `finalize()`; C++ destructor order (exams)', step: 8 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    s.tag('cl', 400, 82, '', 'code');
    // step 1 (and recap): the lifecycle in four blocks
    s.tag('lcode', 400, 92, 's = Student("Aarav")  \u2192  s.name  \u2192  s = None', 'code');
    s.block('L1', 115, 255, { w: 100, d: 70, h: 40, label: '1', size: 22, side: 'Created' });
    s.block('L2', 305, 255, { w: 100, d: 70, h: 40, label: '2', size: 22, side: 'Used' });
    s.block('L3', 495, 255, { w: 100, d: 70, h: 40, label: '3', size: 22, side: 'Unreachable', sideSize: 12, tone: 'ghost' });
    s.block('L4', 685, 255, { w: 100, d: 70, h: 40, label: '4', size: 22, side: 'Freed', tone: 'dark' });
    s.arrow('lf1', 'L1', 'L2', { kind: 'flow' });
    s.arrow('lf2', 'L2', 'L3', { kind: 'flow' });
    s.arrow('lf3', 'L3', 'L4', { kind: 'flow' });
    s.tag('lt1', 115, 335, '__init__ runs', 'code');
    s.tag('lt2', 305, 335, 'names refer to it');
    s.tag('lt3', 495, 335, 'no references left');
    s.tag('lt4', 685, 335, 'memory reused');
    s.tag('lpy', 400, 430, 'Python and Java: the language frees it for you (garbage collection)', 'good');
    s.tag('lcpp', 400, 470, 'C++: the destructor runs when the scope ends, or on delete', 'note');
    s.packet('pk', 'object');
    // step 2: constructor vs destructor
    s.cls('dCls', 215, 190, { name: 'BankAccount', fields: ['- holder: str'], methods: ['+ __init__(self, holder)', '+ __del__(self)'], w: 240 });
    s.tag('dT1', 585, 172, 'runs when the object is created', 'good');
    s.tag('dT2', 585, 250, 'runs just before it is destroyed', 'accent');
    s.arrow('dA1', 'dCls.m0', 'dT1', { kind: 'flow' });
    s.arrow('dA2', 'dCls.m1', 'dT2', { kind: 'flow' });
    s.grid('dG', 400, 300, { cols: ['Language', 'Destructor', 'It runs'], w: [120, 230, 270], rh: 34, hide: [0, 1, 2], rows: [
      ['C++', '~BankAccount()', 'at scope end, or on delete'],
      ['Python', '__del__(self)', 'when the count reaches 0'],
      ['Java', 'none', 'GC frees memory by itself'],
    ] });
    s.tag('dRule', 400, 488, 'C++: ~ + class name \u00b7 no parameters \u00b7 no return type \u00b7 one per class', 'plain');
    // step 3: reference counting
    s.area('aN', 160, 285, 230, 290, 'NAMES');
    s.area('aO', 530, 285, 400, 290, 'OBJECTS IN MEMORY');
    s.obj('rO', 540, 230, { cls: 'Student', fields: [['name', '"Aarav"']], w: 190 });
    s.slot('rS1', 160, 220, 's1', '', { ref: true });
    s.slot('rS2', 160, 330, 's2', '', { ref: true });
    s.arrow('rA1', 'rS1.v', 'rO', { kind: 'ref' });
    s.arrow('rA2', 'rS2.v', 'rO', { kind: 'ref' });
    s.tag('rBadge', 540, 305, 'reference count = 1', 'accent');
    s.tag('rFreed', 540, 360, 'freed at once; __del__ runs first', 'bad');
    s.tag('r3a', 400, 470, 'del s2 removed only a NAME; the object is still alive', 'note');
    s.tag('r3b', 400, 506, 'Count 0: CPython frees the object at once', 'good');
    // step 4: a reference cycle
    s.slot('cSa', 420, 124, 'a', '', { ref: true });
    s.slot('cSb', 680, 124, 'b', '', { ref: true });
    s.area('cGrp', 550, 252, 460, 170, 'UNREACHABLE GROUP');
    s.obj('cO1', 420, 237, { cls: 'Student', fields: [['name', '"Aarav"']], w: 160 });
    s.obj('cO2', 680, 237, { cls: 'Student', fields: [['name', '"Diya"']], w: 160 });
    s.arrow('cRa', 'cSa.v', 'cO1', { kind: 'ref' });
    s.arrow('cRb', 'cSb.v', 'cO2', { kind: 'ref' });
    s.arrow('cAB', 'cO1', 'cO2', { kind: 'ref', label: 'buddy', via: [[550, 214]] });
    s.arrow('cBA', 'cO2', 'cO1', { kind: 'ref', label: 'buddy', via: [[550, 260]] });
    s.tag('cB1', 420, 306, 'count = 2', 'accent');
    s.tag('cB2', 680, 306, 'count = 2', 'accent');
    s.packet('gcP', 'gc');
    s.tag('c4a', 400, 392, 'No name reaches them, yet each count is 1: reference counting is stuck', 'bad');
    s.tag('c4b', 400, 458, 'The cycle collector finds the unreachable group and frees both', 'good');
    s.tag('c4c', 400, 500, 'gc.collect() runs it now; normally it runs by itself from time to time', 'plain');
    // step 5: when does __del__ run?
    s.grid('wG', 400, 66, { cols: ['When the object becomes garbage', '__del__ runs'], w: [340, 260], rh: 33, hide: [0, 1, 2, 3, 4], rows: [
      ['CPython, last reference removed', 'at once'],
      ['it is part of a reference cycle', 'later, when gc runs'],
      ['another Python implementation', 'maybe later'],
      ['still alive when the program exits', 'not guaranteed'],
      ['an error is raised inside __del__', 'error ignored (a warning)'],
    ] });
    s.tag('wFix', 400, 300, 'Fix: release files and connections yourself, when YOU choose', 'good');
    s.block('wB1', 270, 448, { w: 120, d: 80, h: 40, tone: 'accent', label: 'close()', size: 16, side: 'you call it' });
    s.block('wB2', 530, 448, { w: 120, d: 80, h: 40, label: 'with', size: 18, side: 'closes for you' });
    s.tag('wNote', 400, 522, '__del__ is at most a last safety net', 'plain');
    // step 6: a memory leak
    s.slot('mS', 140, 112, 'history', '', { ref: true });
    s.area('mA', 310, 270, 500, 170, 'GLOBAL LIST \u00b7 LIVES UNTIL THE PROGRAM ENDS');
    s.arrow('mR', 'mS.v', 'mA', { kind: 'ref' });
    ['req1', 'req2', 'req3', 'req4', '...'].forEach((t, k) => s.block('mb' + k, 125 + k * 93, 302, { w: 56, d: 44, h: 28, label: t, size: 12 }));
    s.area('mRam', 680, 290, 160, 250, 'MEMORY USED');
    [0, 1, 2, 3, 4].forEach(k => s.bar('mm' + k, 680, 385 - k * 40, 120, 30, k === 4 ? 'almost full' : '', k === 4 ? 'accent' : 'cream'));
    s.tag('m6a', 310, 398, 'Still referenced, so never garbage: memory keeps growing', 'bad');
    s.tag('m6b', 310, 398, 'Fix: deque(maxlen=3) keeps the last 3; older requests are freed', 'good');
    s.tag('m6c', 400, 462, 'Python leak: a reference you forgot \u00b7 C++ leak: new without delete', 'plain');
    // step 7: Python vs Java vs C++
    s.block('kPy', 160, 238, { w: 130, d: 90, h: 50, tone: 'accent', label: 'Python', size: 18, side: 'refcount + gc' });
    s.block('kJv', 400, 238, { w: 130, d: 90, h: 50, label: 'Java', size: 18, side: 'garbage collector' });
    s.block('kCp', 640, 238, { w: 130, d: 90, h: 50, label: 'C++', size: 18, side: 'destructors' });
    s.tag('kp1', 160, 326, 'count 0: freed at once');
    s.tag('kp2', 160, 363, 'cycles: the gc module');
    s.tag('kp3', 160, 400, '__del__: do not rely on it', 'note');
    s.tag('kj1', 400, 326, 'GC frees when it decides');
    s.tag('kj2', 400, 363, 'no destructor');
    s.tag('kj3', 400, 400, 'finalize(): deprecated', 'bad');
    s.tag('kc1', 640, 326, 'no GC: scope or delete');
    s.tag('kc2', 640, 363, 'destructor runs at once');
    s.tag('kc3', 640, 400, 'new without delete: leak', 'bad');
    s.tag('kNote', 400, 458, 'Files and connections: close them yourself, in every language', 'accent');
    s.tag('kSys', 400, 498, 'Java: System.gc() is only a suggestion to the JVM', 'plain');
    // step 8: the C++ stack
    s.code('xCode', 175, 245, { lines: STAGE_MAIN, lang: 'cpp', title: 'order.cpp', size: 13, w: 230 });
    s.tag('xInh0', 175, 372, 'C derives from B, B from A:', 'plain');
    s.tag('xInh1', 175, 406, 'A B C | ~C ~B ~A', 'code');
    s.tag('xInh2', 175, 442, 'base built first, destroyed last', 'plain');
    s.area('xStk', 550, 298, 270, 326, 'STACK OF main()');
    s.block('xa', 550, 410, { w: 120, d: 80, h: 34, label: 'a', size: 20, side: 'Box a' });
    s.block('xb', 550, 376, { w: 120, d: 80, h: 34, label: 'b', size: 20, side: 'Box b' });
    s.block('xc', 550, 342, { w: 120, d: 80, h: 34, tone: 'accent', label: 'c', size: 20, side: 'Box c' });
    s.tag('xD1', 550, 250, '~c first: it was made last', 'plain');
    s.tag('xD2', 550, 305, '~b second', 'plain');
    s.tag('xD3', 550, 360, '~a last: it was made first', 'plain');
    s.tag('xOut', 400, 486, 'output:', 'code');
    s.tag('xR1', 400, 522, 'Local objects die in REVERSE order of creation: last in, first out', 'accent');
    // step 9: interview staircase
    s.tag('say', 400, 110, '"A destructor cleans up when an object\u2019s life ends"', 'big');
    s.block('st1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Define', size: 20 });
    s.block('st2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'C++ ~Class()', size: 20 });
    s.block('st3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'Python GC', size: 20 });
    s.block('st4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'Java GC', size: 20 });
    s.tag('sayTip', 400, 515, 'Define it, then C++, Python and Java in one sentence each, with an example', 'plain');
    // recap
    s.tag('sum', 400, 100, 'Created \u2192 used \u2192 unreachable \u2192 freed', 'big');
    s.tag('next', 400, 470, 'Next: Lesson 14, Copying Objects (shallow vs deep copy)', 'accent');
  },
  steps: [
    { short: 'Lifecycle', kind: 'why',
      title: 'Every object has a lifetime',
      body: [
        'An object does not live for ever. It is **created** when you call the class, and its constructor from Lesson 5 sets its first values. Then it is **used** through the names that refer to it, as in Lesson 4.',
        'When no name refers to it any more, it is **unreachable**, and its memory is **freed**. That is the **object lifecycle**. Python and Java free it for you; in C++, the object\u2019s scope or a `delete` decides.',
      ],
      blocks: [
        { type: 'code', file: 'lifecycle.py', lines: LIFE_PY, output: ['1 created Aarav', '2 used: Aarav', '4 freed Aarav', 'end'],
          caption: '`__del__` (next step) runs just before the object is freed. In CPython that happens as soon as the last name lets go, here at `s = None`.' },
        { type: 'callout', tone: 'note', title: 'From the Python docs', text: 'Garbage collection is "the process of freeing memory when it is not used anymore. Python performs garbage collection via reference counting and a cyclic garbage collector that is able to detect and break reference cycles." (Python glossary). Steps 3 and 4 show both parts.' },
      ],
      async run(s, a) {
        reset(s, 'Every object has a lifetime');
        s.show('lcode');
        s.at('pk', [115, 142]); s.show('pk');
        const xs = [115, 305, 495, 685];
        for (let k = 0; k < 4; k++) {
          if (k) { s.show('lf' + k); await s.move('pk', [[xs[k - 1], 142], [xs[k], 142]], 600, a); }
          ON(s, ['L' + (k + 1), 'lt' + (k + 1)]);
          await s.wait(450, a);
        }
        s.hide('pk');
        s.mark('L4', 'hl');
        ON(s, ['lpy', 'lcpp']);
      } },
    { short: 'Destructor', kind: 'concept',
      title: 'A destructor runs when an object is destroyed',
      body: [
        'A **destructor** is a special method that runs automatically when an object is destroyed. It is the opposite of the constructor: the constructor sets an object up, and the destructor cleans up, for example by closing a file or a connection that the object opened.',
        'In C++ it is named after the class with a tilde in front, like `~BankAccount()`. Python\u2019s version is `__del__`. Java has no destructor at all.',
      ],
      say: 'A destructor is a special method that runs automatically when an object is destroyed. It is the opposite of the constructor: the constructor sets an object up, and the destructor cleans up, for example by closing a file or a connection that the object opened. In C plus plus it is named after the class with a tilde in front, like tilde Bank Account. Python\u2019s version is dunder del. Java has no destructor at all.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Python', file: 'destructor.py', lines: DEST_PY, output: ['open Priya', 'using it', 'close Priya', 'end'],
            caption: '`del acc` removes the only name, so the object is freed at once and `__del__` runs. Step 3 shows that `del` by itself does not destroy an object.' },
          { label: 'C++', lang: 'cpp', file: 'destructor.cpp', lines: DEST_CPP, output: ['open Priya', 'using it', 'close Priya', 'end'],
            caption: 'Nobody calls `~BankAccount()`: it runs by itself at the closing brace, when `acc` goes out of scope.' },
        ] },
        { type: 'callout', tone: 'cpp', title: 'Rules for a C++ destructor', text: 'Same name as the class with `~` in front; **no parameters** and **no return type**; so a class has only **one** destructor, and it **cannot be overloaded** (g++: "destructors may not have parameters"); it is called automatically; it can be `virtual` (step 8, Lesson 22).' },
        { type: 'callout', tone: 'note', title: 'Python calls it a finalizer', text: 'The docs: `__del__` is "called when the instance is about to be destroyed. This is also called a finalizer or (improperly) a destructor." It runs before the memory is freed, but Python, not your code, decides when.' },
      ],
      async run(s, a) {
        reset(s, 'Constructor at the start, destructor at the end');
        s.show('dCls');
        await s.wait(500, a);
        s.mark('dCls.m0', 'good');
        ON(s, ['dA1', 'dT1']);
        await s.wait(700, a);
        s.mark('dCls.m1', 'hl');
        ON(s, ['dA2', 'dT2']);
        await s.wait(700, a);
        s.show('dG');
        for (const r of DG_ROWS) { s.show(r); await s.wait(450, a); }
        s.show('dRule');
      } },
    { short: 'Ref count', kind: 'how',
      title: 'Reference counting: freed when the count reaches 0',
      body: [
        'How does CPython, the standard Python, know when to free an object? Every object keeps a **reference count**: how many names, list items or attributes refer to it. `s2 = s1` raises it to two. `del s2` removes only the **name** `s2`, so the count drops to one and the object lives on.',
        'When the count reaches **zero**, CPython frees the object at once, and `__del__` runs just before.',
      ],
      say: 'How does C Python, the standard Python, know when to free an object? Every object keeps a reference count: how many names, list items or attributes refer to it. s2 equals s1 raises it to two. del s2 removes only the name s2, so the count drops to one and the object lives on. When the count reaches zero, C Python frees the object at once, and dunder del runs just before.',
      blocks: [
        { type: 'code', file: 'refcount.py', lines: REFCOUNT, output: ['2', '3', '2'],
          caption: '`sys.getrefcount()` shows **one more** than you expect: passing `s1` to it adds a temporary reference. The docs warn that the exact numbers can change between Python versions, so use it only to explore.' },
        { type: 'code', file: 'del_name.py', lines: DEL_NAME, output: ['open Priya', 'name a deleted', 'close Priya', 'end'],
          caption: 'After `del a` the name `b` still refers to the account, so nothing is closed. Only `b = None` removes the last reference.' },
        { type: 'callout', tone: 'mistake', title: 'del deletes a name, not an object', text: '"Deletion of a name removes the binding of that name" (Python Language Reference, 7.5). The data model page adds: "`del x` doesn\u2019t directly call `x.__del__()`". `__del__` runs only when the reference count reaches zero.' },
      ],
      async run(s, a) {
        reset(s, 'Reference counting');
        s.setText('cl', 's1 = Student("Aarav")');
        ON(s, ['cl', 'aN', 'aO', 'rO', 'rS1', 'rA1', 'rBadge']);
        await s.wait(800, a);
        s.setText('cl', 's2 = s1');
        ON(s, ['rS2', 'rA2']);
        s.setText('rBadge', 'reference count = 2');
        await s.wait(900, a);
        s.setText('cl', 'del s2');
        s.hide('rA2'); s.hide('rS2');
        s.setText('rBadge', 'reference count = 1');
        s.show('r3a');
        await s.wait(1000, a);
        s.setText('cl', 's1 = None');
        s.hide('rA1');
        s.setSlot('rS1', 'None');
        s.setText('rBadge', 'reference count = 0');
        s.mark('rBadge', 'bad');
        await s.wait(500, a);
        s.mark('rO', 'dim');
        ON(s, ['rFreed', 'r3b']);
      } },
    { short: 'Cycles', kind: 'how',
      title: 'Reference cycles and the cycle collector (`gc`)',
      body: [
        'Reference counting has one weak spot. If Aarav\u2019s `buddy` is Diya and Diya\u2019s `buddy` is Aarav, the two objects refer to each other: a **reference cycle**. Delete both names and each count is still one, so it never reaches zero.',
        'So CPython has a second helper, the **cycle collector** in the `gc` module. From time to time it finds groups that nothing outside can reach, and frees them. `gc.collect()` runs it now.',
      ],
      say: 'Reference counting has one weak spot. If Aarav\u2019s buddy is Diya and Diya\u2019s buddy is Aarav, the two objects refer to each other: a reference cycle. Delete both names and each count is still one, so it never reaches zero. So C Python has a second helper, the cycle collector in the G C module. From time to time it finds groups that nothing outside can reach, and frees them. G C dot collect runs it now.',
      blocks: [
        { type: 'code', file: 'cycle.py', lines: CYCLE, output: ['names deleted', 'freed Aarav', 'freed Diya', 'end'],
          caption: '`del a, b` prints nothing: the cycle keeps both counts at one. `gc.collect()` finds the pair and frees it. You rarely call it yourself, because the collector also runs automatically.' },
        { type: 'callout', tone: 'note', title: 'From the Python docs', text: 'The `gc` module: "Since the collector supplements the reference counting already used in Python, you can disable the collector if you are sure your program does not create reference cycles." So `gc.disable()` stops only the cycle collector; reference counting still frees objects.' },
      ],
      async run(s, a) {
        reset(s, 'A reference cycle');
        s.setText('cl', 'a.buddy = b; b.buddy = a');
        ON(s, ['cl', 'cSa', 'cSb', 'cO1', 'cO2', 'cRa', 'cRb']);
        await s.wait(600, a);
        ON(s, ['cAB', 'cBA', 'cB1', 'cB2']);
        await s.wait(900, a);
        s.setText('cl', 'del a, b');
        ['cRa', 'cRb', 'cSa', 'cSb'].forEach(i => s.hide(i));
        s.setText('cB1', 'count = 1'); s.setText('cB2', 'count = 1');
        s.mark('cB1', 'bad'); s.mark('cB2', 'bad');
        s.show('cGrp');
        await s.wait(500, a);
        s.show('c4a');
        await s.wait(900, a);
        s.setText('cl', 'gc.collect()');
        s.at('gcP', [330, 252]); s.show('gcP');
        await s.move('gcP', [[330, 252], [770, 252]], 1200, a);
        s.hide('gcP');
        ['cO1', 'cO2', 'cAB', 'cBA'].forEach(i => s.mark(i, 'dim'));
        s.setText('cB1', 'freed'); s.setText('cB2', 'freed');
        ON(s, ['c4b', 'c4c']);
      } },
    { short: 'Don\u2019t rely', kind: 'mistake',
      title: 'Do not rely on `__del__` for clean-up',
      body: [
        'You cannot be sure **when** `__del__` runs. In CPython it is usually at once, but in a cycle it waits for the collector, other Python implementations may run it later, and for objects still alive when the program exits it may not run at all. An error inside it is only printed as a warning.',
        'So release files and connections yourself: call `close()` in a `finally` block, or use `with`.',
      ],
      say: 'You cannot be sure when dunder del runs. In C Python it is usually at once, but in a cycle it waits for the collector, other Python implementations may run it later, and for objects still alive when the program exits it may not run at all. An error inside it is only printed as a warning. So release files and connections yourself: call close in a finally block, or use with.',
      blocks: [
        { type: 'code', file: 'cleanup.py', lines: CLEANUP, output: ['connect bank-db', 'read balance', 'close bank-db'],
          caption: '`finally` runs even if the work in `try` raises an error (Lesson 27), so the connection is always closed, at a moment you choose.' },
        { type: 'callout', tone: 'note', title: 'From the Python docs', text: '"Do not depend on immediate finalization of objects when they become unreachable (so you should always close files explicitly)." And: "It is not guaranteed that `__del__()` methods are called for objects that still exist when the interpreter exits." (Python Language Reference 3.1 and 3.3.1)' },
        { type: 'callout', tone: 'tip', text: 'For files, `with open("marks.txt") as f:` closes the file at the end of the block, even after an error. That is the everyday way to clean up in Python.' },
      ],
      async run(s, a) {
        reset(s, 'When does __del__ run? It depends');
        s.show('wG');
        for (const r of WG_ROWS) { s.show(r); await s.wait(420, a); }
        s.mark('wG.0', 'good');
        s.mark('wG.1', 'hl');
        s.mark('wG.3', 'bad');
        s.mark('wG.4', 'bad');
        await s.wait(500, a);
        s.show('wFix');
        await s.wait(500, a);
        ON(s, ['wB1', 'wB2']);
        await s.wait(400, a);
        s.show('wNote');
      } },
    { short: 'Leak', kind: 'example',
      title: 'Memory leak: objects you keep by mistake',
      body: [
        'A **memory leak** is memory that a program keeps but no longer needs. In C++ it happens when you forget `delete`. In Python the garbage collector frees only **unreachable** objects, so a leak means a reference you forgot: a global list or a cache that only grows.',
        'Picture a server that saves every request in a global list. Every request stays reachable, so memory keeps growing. The fix: remove what you no longer need, or limit the size.',
      ],
      blocks: [
        { type: 'tabs', items: [
          { label: 'Leak', file: 'leak.py', lines: LEAK, output: ['10000'],
            caption: 'All 10,000 request strings stay in memory, because the global list refers to them until the program ends.' },
          { label: 'Fixed', file: 'fixed.py', lines: FIXED, output: ["3 ['req9997', 'req9998', 'req9999']"],
            caption: 'A `deque` with `maxlen=3` drops the oldest item when a new one comes in; the dropped strings have no references left, so they are freed.' },
        ] },
        { type: 'callout', tone: 'real', title: 'Real life', text: 'Caches leak the same way. Give them a limit, for example `functools.lru_cache(maxsize=128)`, so old entries are dropped and freed.' },
      ],
      async run(s, a) {
        reset(s, 'A memory leak: a list that only grows');
        s.setText('cl', 'history.append(req)');
        ON(s, ['cl', 'mS', 'mA', 'mR', 'mRam']);
        await s.wait(500, a);
        for (let k = 0; k < 5; k++) { ON(s, [LEAK_B[k], LEAK_M[k]]); await s.wait(380, a); }
        s.mark('mm4', 'bad');
        s.show('m6a');
        await s.wait(1000, a);
        s.setText('cl', 'history = deque(maxlen=3)');
        s.mark('mb0', 'dim'); s.mark('mb1', 'dim');
        s.hide('mm4'); s.hide('mm3');
        s.hide('m6a');
        await s.wait(500, a);
        ON(s, ['m6b', 'm6c']);
      } },
    { short: 'Java & C++', kind: 'compare',
      title: 'Java and C++: garbage collector vs destructor',
      body: [
        '**Java** has no destructors. Its garbage collector frees an object when no live object can reach it, so cycles are no problem, but you cannot say when it happens. The old `finalize()` method is deprecated and marked for removal; Java code closes resources with try-with-resources instead.',
        '**C++** has no garbage collector. A local object\u2019s destructor runs when its scope ends; an object made with `new` is destroyed only by `delete`.',
      ],
      say: 'Java has no destructors. Its garbage collector frees an object when no live object can reach it, so cycles are no problem, but you cannot say when it happens. The old finalize method is deprecated and marked for removal; Java code closes resources with try with resources instead. C plus plus has no garbage collector. A local object\u2019s destructor runs when its scope ends; an object made with new is destroyed only by delete.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Java', lang: 'java', file: 'Main.java', lines: JAVA_TWR, output: ['open Priya', 'use', 'close Priya', 'done'],
            caption: 'try-with-resources calls `close()` at the end of the `try` block, even after an exception. This replaces `finalize()`.' },
          { label: 'C++', lang: 'cpp', file: 'heap.cpp', lines: HEAP, output: ['p q ~p | end'],
            caption: '`~p` runs at `delete p`. `q` is never deleted, so its destructor never runs and its memory stays taken: a **memory leak**.' },
        ] },
        { type: 'table', head: ['Language', 'Who frees memory', 'Clean-up tool'], rows: [
          ['Python', 'reference counting + `gc`', '`close()`, `with`'],
          ['Java', 'the garbage collector', 'try-with-resources'],
          ['C++', 'you: scope end or `delete`', 'the destructor'],
        ] },
        { type: 'callout', tone: 'java', title: 'finalize() is deprecated', text: 'Oracle\u2019s Java 21 docs mark `Object.finalize()` `@Deprecated(since="9", forRemoval=true)`: "Finalization is deprecated and subject to removal in a future release." The garbage collector called it when it found "no more references to the object", possibly "after an indefinite delay". `System.gc()` only "suggests" a collection.' },
      ],
      async run(s, a) {
        reset(s, 'Python vs Java vs C++');
        for (const [b, t] of [['kPy', ['kp1', 'kp2', 'kp3']], ['kJv', ['kj1', 'kj2', 'kj3']], ['kCp', ['kc1', 'kc2', 'kc3']]]) {
          s.show(b);
          await s.wait(350, a);
          for (const i of t) { s.show(i); await s.wait(250, a); }
        }
        ON(s, ['kNote', 'kSys']);
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: constructor and destructor order in C++',
      body: [
        'The top exam pattern here is the order of constructor and destructor calls in C++. Local objects live on the stack, so they are destroyed in **reverse** order of creation: made a, b, c; destroyed c, b, a. Last made, first destroyed.',
        'With inheritance, the base part is built first and destroyed last. For C derived from B, derived from A, the output is `A B C`, then `~C ~B ~A`.',
      ],
      say: 'The top exam pattern here is the order of constructor and destructor calls in C plus plus. Local objects live on the stack, so they are destroyed in reverse order of creation: made a, b, c; destroyed c, b, a. Last made, first destroyed. With inheritance, the base part is built first and destroyed last. For C derived from B, derived from A, the output is A B C, then tilde C, tilde B, tilde A.',
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where it is tested (research, Dec 2026)', text: '**UGC NET CS** lists "Constructors and Destructors" under Programming in C++ (Unit 3). **NIELIT Scientist-B 2017** (IT) Q40 asks the destructor order with two base classes. **ISRO CSE 2026** Q72 asks final vs finally vs finalize(). Placement tests (Indiabix style) ask "a destructor is preceded by ___" and call-order programs. All are in the question bank.' },
        { type: 'code', lang: 'cpp', file: 'order.cpp', lines: ORDER, output: ['a b c | ~c ~b ~a'],
          caption: 'The C++ standard: objects with automatic storage duration "are destroyed in the reverse order of their construction" when their scope ends.' },
        { type: 'code', lang: 'cpp', file: 'inherit.cpp', lines: INHERIT, output: ['A B C | ~C ~B ~A'],
          caption: 'Building a `C` first builds its `B` part, which first builds its `A` part. Destruction runs the other way (research R3, pattern P1).' },
        { type: 'callout', tone: 'cpp', title: 'Two more rules exams use', text: '**Members** are built in the order they are declared, before the constructor body, and destroyed in reverse order (cppreference). **Virtual destructor:** if you `delete` a derived object through a base pointer, the derived destructor runs only when the base destructor is `virtual`; then the output is `~Derived ~Base`. Without `virtual` it is undefined behaviour (Lesson 22).' },
      ],
      async run(s, a) {
        reset(s, 'C++: destroyed in reverse order');
        ON(s, ['xCode', 'xStk', 'xOut']);
        const out = ['output:'];
        for (const [n, b, t] of [[2, 'xa', 'a'], [3, 'xb', 'b'], [4, 'xc', 'c']]) {
          s.line('xCode', n);
          s.show(b);
          out.push(t); s.setText('xOut', out.join(' '));
          await s.wait(650, a);
        }
        s.line('xCode', 5);
        out.push('|'); s.setText('xOut', out.join(' '));
        await s.wait(600, a);
        s.line('xCode', 6, 'bad');
        for (const [b, t, d] of [['xc', '~c', 'xD1'], ['xb', '~b', 'xD2'], ['xa', '~a', 'xD3']]) {
          s.hide(b);
          s.show(d);
          out.push(t); s.setText('xOut', out.join(' '));
          await s.wait(650, a);
        }
        s.show('xR1');
        await s.wait(400, a);
        ON(s, ['xInh0', 'xInh1', 'xInh2']);
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "What is a destructor?"',
      body: [
        'Give the definition first, then say how each language does it: C++ has real destructors, Python has `__del__` and a garbage collector, and Java has only the garbage collector.',
        'Interviewers then ask about garbage collection, `finalize()`, memory leaks and the order of destructor calls. Keep each answer to two or three sentences, with one example.',
      ],
      blocks: [
        { type: 'say', title: 'Definition', text: 'A destructor is a special member function that runs automatically when an object\u2019s lifetime ends, to release what the object acquired, such as memory, files or connections. In C++ it is `~ClassName()`: no parameters, no return type, one per class.' },
        { type: 'say', title: '30-second answer', text: 'A constructor sets an object up and a destructor cleans it up. In C++ the destructor runs when a local object goes out of scope, in reverse order of creation, or when I call delete. Python has no true destructor: `__del__` is a finalizer, and CPython frees objects by reference counting plus a cycle collector, so I close files with `with` instead of relying on it. Java has no destructor: its garbage collector frees unreachable objects, and `finalize()` is deprecated.' },
        { type: 'qa', items: [
          { q: 'What is garbage collection?', a: 'The automatic freeing of memory used by objects the program can no longer reach. Python: reference counting plus a cycle collector (`gc`). Java: the JVM\u2019s garbage collector. C++ has none: destructors and `delete` free memory.' },
          { q: 'Can a destructor be overloaded?', a: 'No. A C++ destructor takes no parameters, so a class has exactly one. g++ rejects `~Box(int)` with "destructors may not have parameters".' },
          { q: 'What is `finalize()` in Java?', a: 'A method of `Object` that the garbage collector could call before freeing an object. It is deprecated since Java 9 and marked for removal, because it may run late or never. Use `close()` with try-with-resources.' },
          { q: 'Does `del x` delete the object?', a: 'No. It deletes the name `x`. The object is freed only when no reference to it is left (count zero in CPython).' },
          { q: 'What is a memory leak in Python?', a: 'Memory held by objects that are still reachable but no longer needed, such as a global list or a cache that only grows. Fix it by removing the references or limiting the size.' },
          { q: 'In which order are C++ destructors called?', a: 'In reverse order of construction. Local objects: last created, first destroyed. Inheritance: the derived part first, then the base.' },
          { q: 'final vs finally vs finalize() in Java?', a: '`final` is a modifier (a constant, a method that cannot be overridden, a class that cannot be extended). `finally` is a block that runs after `try`/`catch`. `finalize()` is the deprecated clean-up method of `Object`.' },
        ] },
      ],
      async run(s, a) {
        reset(s, null);
        s.show('say');
        for (const b of ['st1', 'st2', 'st3', 'st4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'Every object is created, used, becomes unreachable and is freed. A destructor is the method that runs at the end: `~ClassName()` in C++, `__del__` in Python, and none in Java.',
        'CPython frees objects by reference counting and a cycle collector, so close resources yourself. C++ destroys local objects in reverse order. Next, Lesson 14 shows how to copy objects.',
      ],
      say: 'Every object is created, used, becomes unreachable and is freed. A destructor is the method that runs at the end: tilde class name in C plus plus, dunder del in Python, and none in Java. C Python frees objects by reference counting and a cycle collector, so close resources yourself. C plus plus destroys local objects in reverse order. Next, Lesson 14 shows how to copy objects.',
      blocks: [
        { type: 'checklist', items: [
          '**Lifecycle:** created (constructor) \u2192 used (references) \u2192 unreachable \u2192 freed.',
          '**Destructor** = runs automatically when an object is destroyed, to clean up. C++ `~ClassName()`: no parameters, no return type, one per class. Python `__del__` is a finalizer. Java has none.',
          '**CPython:** reference counting frees an object when its count reaches 0; `del x` removes only the name. The **cycle collector** (`gc`) frees reference cycles.',
          'Do not rely on `__del__`: close resources with `close()` in `finally`, or `with`. A **memory leak** in Python = references you forgot (growing lists, caches).',
          '**Java:** GC frees unreachable objects; `finalize()` is deprecated (since Java 9). **C++:** local objects die in **reverse** order; base built first, destroyed last.',
        ] },
      ],
      run(s) {
        reset(s, null);
        ON(s, ['sum', ...LIFE, 'next']);
      } },
  ],
});
})();

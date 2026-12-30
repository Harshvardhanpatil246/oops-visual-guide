/* Lesson 12: Operator Overloading.
 * Sources: notes/research/R2 ("What is operator overloading?" on 7 of 16 general lists, 12 of 25 in all, all 3 C++ and
 * both Python lists; "Which operators cannot be overloaded?" G03 Q29, G04 A4, G11 Q47; friend functions on 4 general and
 * all 3 C++ lists), R1 (HCLTech GET 2023 "Operation overloading"; Infosys SP 2022 "What is a Friend Function?"; IBM ASE
 * 2022), R3 (SEBI Grade A IT 2025 sample question 1, wording read from the official PDF on 2026-12-30; NIELIT 2021 Q54;
 * UGC NET Jan 2025 Q21 and Dec 2025 Q17). The list of C++ operators that cannot be overloaded was checked with g++ 14.2.
 * Every program here was run (tools/check-code.mjs).
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));
const OFF = (s, ids) => ids.forEach(i => s.hide(i));
const WHY = ['gB', 'bM1', 'bM2', 'bQ', 'sPlus', 'sEq', 'err', 'fix'];
const WHY_ROWS = ['gB.0', 'gB.1', 'gB.2'];
const CALL = ['bigW', 'bigD', 'bigR', 'ba1', 'ba2', 'ops', 'poly', 'rule'];
const OPS_ROWS = [0, 1, 2, 3, 4, 5, 6].map(i => 'ops.' + i);
const ADD = ['addCode', 'o1', 'o2', 'o3', 'a13', 'a23', 'newT', 'same', 'sig'];
const CMP = ['cmpG', 'cA', 'cB', 'gt', 'flip'];
const CMP_ROWS = [0, 1, 2, 3, 4].map(i => 'cmpG.' + i);
const FLOW = ['f0', 'f1', 'f1r', 'f2', 'f2r', 'f3', 'g0', 'g1', 'g2', 'g3', 'g4', 'fNote', 'fNote2'];
const VEC = ['axX', 'axY', 'ax', 'ay', 'va', 'vb', 'vs', 'r1', 'r2', 'r3', 'r4', 'vNote', 'vReal'];
const LANGS = ['lang', 'jv', 'lPy', 'lCpp', 'lJava'];
const LANG_ROWS = [0, 1, 2, 3, 4].map(i => 'lang.' + i);
const NO_OVL = ['n1', 'n2', 'n3', 'n4', 'n5', 'nn1', 'nn2', 'nn3', 'nn4', 'nn5'];
const SEBI_ROWS = [0, 1, 2, 3, 4].map(i => 'sebi.' + i);
const EXAM = ['sebi', 'ans', 'cantT', ...NO_OVL, 'pyqT'];
const STAIR = ['say', 'st1', 'st2', 'st3', 'st4', 'sayTip'];

const ADD_LINES = [
  'class Money:',
  '    def __init__(self, rs):',
  '        self.rs = rs      # rupees',
  '',
  '    def __add__(self, other):',
  '        return Money(self.rs + other.rs)',
  '',
  '    def __repr__(self):',
  '        return f"Money({self.rs})"',
  '',
  'm1 = Money(500)',
  'm2 = Money(300)',
  'm3 = m1 + m2',
  'print(m3)',
  'print(m1, m2)',
];
const WALLET_LINES = [
  'class Money:',
  '    def __init__(self, rs):',
  '        self.rs = rs',
  '',
  '    def __add__(self, other):',
  '        if not isinstance(other, Money):',
  '            return NotImplemented',
  '        return Money(self.rs + other.rs)',
  '',
  '    def __radd__(self, other):',
  '        if other == 0:',
  '            return Money(self.rs)',
  '        return NotImplemented',
  '',
  '    def __repr__(self):',
  '        return f"Money({self.rs})"',
  '',
  'wallet = [Money(500), Money(300),',
  '          Money(200)]',
  'print(sum(wallet))',
  'try:',
  '    Money(500) + "Rs.100"',
  'except TypeError as e:',
  '    print(type(e).__name__, e)',
];
const VEC_LINES = [
  'class Vector:',
  '    def __init__(self, x, y):',
  '        self.x = x',
  '        self.y = y',
  '',
  '    def __add__(self, other):',
  '        return Vector(self.x + other.x,',
  '                      self.y + other.y)',
  '',
  '    def __mul__(self, k):',
  '        return Vector(self.x * k,',
  '                      self.y * k)',
  '',
  '    def __eq__(self, other):',
  '        return (self.x == other.x and',
  '                self.y == other.y)',
  '',
  '    def __repr__(self):',
  '        x, y = self.x, self.y',
  '        return f"Vector({x}, {y})"',
  '',
  'v1 = Vector(3, 1)',
  'v2 = Vector(1, 2)',
  'print(v1 + v2)',
  'print(v1 * 2)',
  'print(v1 + v2 == Vector(4, 3))',
  'try:',
  '    print(2 * v1)',
  'except TypeError as e:',
  '    print(type(e).__name__, e)',
];
const CPP_PLUS = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'class Money {',
  '    int rs;',
  'public:',
  '    Money(int r) : rs(r) {}',
  '    Money operator+(Money o) {',
  '        return Money(rs + o.rs);',
  '    }',
  '    int get() { return rs; }',
  '};',
  '',
  'int main() {',
  '    Money a(500), b(300);',
  '    Money c = a + b;  // a.operator+(b)',
  '    cout << c.get() << endl;',
  '}',
];
const JAVA_ADD = [
  'class Money {',
  '    int rs;',
  '    Money(int rs) { this.rs = rs; }',
  '',
  '    Money add(Money o) {',
  '        return new Money(rs + o.rs);',
  '    }',
  '}',
  '',
  'public class Main {',
  '    public static void main(String[] a) {',
  '        Money x = new Money(500);',
  '        Money y = new Money(300);',
  '        Money z = x.add(y); // not x + y',
  '        String s = "Rs." + z.rs;',
  '        System.out.println(s);',
  '    }',
  '}',
];
const JAVA_PLUS = [
  'class Money {',
  '    int rs;',
  '    Money(int rs) { this.rs = rs; }',
  '}',
  '',
  'public class Main {',
  '    public static void main(String[] a) {',
  '        Money x = new Money(500);',
  '        Money y = new Money(300);',
  '        Money z = x + y;',
  '    }',
  '}',
];
const CPP_STATIC = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'int add(int a, int b) { return a + b; }',
  'double add(double a, double b) {',
  '    return a + b;',
  '}',
  '',
  'struct V {',
  '    int x;',
  '    V operator+(V o) {',
  '        return {x + o.x};',
  '    }',
  '};',
  '',
  'int main() {',
  '    V p{4}, q{5};',
  '    cout << add(2, 3) << " ";',
  '    cout << add(1.5, 2.0) << " ";',
  '    cout << (p + q).x << endl;',
  '}',
];
const CPP_FRIEND = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'class Money {',
  '    int rs;            // private',
  'public:',
  '    Money(int r) : rs(r) {}',
  '    friend ostream& operator<<(',
  '        ostream& out, const Money& m);',
  '};',
  '',
  'ostream& operator<<(ostream& out,',
  '                    const Money& m) {',
  '    return out << "Rs." << m.rs;',
  '}',
  '',
  'int main() {',
  '    Money a(500);',
  '    cout << a << endl;',
  '}',
];

OOP.lesson({
  id: 'operator-overloading',
  summary: 'Operator overloading gives operators like `+`, `==` and `<` a meaning for your own classes: in Python through dunder methods such as `__add__`, in C++ through `operator+` functions, and not at all in Java.',
  minutes: 13,
  askedAs: [
    { q: '"What is operator overloading?"', src: 'Edureka OOPs Interview Questions Q23; on 7 of 16 general lists and 12 of 25 lists in all, including all 3 C++ and both Python lists' },
    { q: '"Name three operators that can\'t be overloaded."', src: 'Simplilearn OOPs Interview Questions A4; also Tpoint Tech Q29 and Hackr.io Q47' },
    { q: '"Compile-time polymorphism in C++ is mainly achieved using ________ and ________."', src: 'SEBI Grade A (IT) 2025, Phase II, official sample question 1' },
    { q: '"What are friend functions and friend classes?"', src: 'GeeksforGeeks OOP Interview Questions Q24; on all 3 C++ lists' },
  ],
  goals: [
    { text: 'What operator overloading is, and why `+` fails on a new class', step: 2 },
    { text: 'Write `__add__` so that `+` returns a new object', step: 3 },
    { text: 'Comparisons, `NotImplemented` and `__radd__`', step: 5 },
    { text: 'Python vs C++ vs Java (Java has none)', step: 7 },
    { text: 'Exam rules: compile-time polymorphism, operators C++ cannot overload, friend `operator<<`', step: 8 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // step 1: + works for built-in types, not for Money
    s.grid('gB', 400, 66, { cols: ['You write', 'Python gives'], w: [240, 240], rh: 32, hide: [0, 1, 2], rows: [
      ['2 + 3', '5 (adds numbers)'],
      ['"Rs." + "500"', '"Rs.500" (joins text)'],
      ['[1, 2] + [3]', '[1, 2, 3] (joins lists)'],
    ] });
    s.block('bM1', 170, 375, { w: 100, d: 80, h: 36, label: 'Rs.500', size: 16, side: 'm1: Money' });
    s.block('bM2', 400, 375, { w: 100, d: 80, h: 36, label: 'Rs.300', size: 16, side: 'm2: Money' });
    s.block('bQ', 630, 375, { w: 100, d: 80, h: 36, tone: 'ghost', label: '?', size: 24, side: 'm1 + m2' });
    s.tag('sPlus', 285, 357, '+', 'title');
    s.tag('sEq', 515, 357, '=', 'title');
    s.tag('err', 400, 468, "TypeError: unsupported operand type(s) for +: 'Money' and 'Money'", 'bad');
    s.tag('fix', 400, 512, 'Fix: write __add__ in Money, and Python calls it for +', 'good');
    // step 2: Python calls a dunder
    s.tag('bigW', 150, 100, 'm1 + m2', 'code');
    s.tag('bigD', 400, 100, 'm1.__add__(m2)', 'code');
    s.tag('bigR', 650, 100, 'Money(800)', 'good');
    s.arrow('ba1', 'bigW', 'bigD', { kind: 'flow', label: 'Python calls' });
    s.arrow('ba2', 'bigD', 'bigR', { kind: 'flow', label: 'returns' });
    s.packet('pk', '+');
    s.grid('ops', 400, 150, { cols: ['Operator', 'Python calls'], w: [220, 260], rh: 31, hide: [0, 1, 2, 3, 4, 5, 6], rows: [
      ['a + b', 'a.__add__(b)'],
      ['a - b', 'a.__sub__(b)'],
      ['a * b', 'a.__mul__(b)'],
      ['a == b', 'a.__eq__(b)'],
      ['a < b', 'a.__lt__(b)'],
      ['a <= b', 'a.__le__(b)'],
      ['a += b', 'a.__iadd__(b), else a + b'],
    ] });
    s.tag('poly', 400, 446, 'One symbol, many meanings: a kind of polymorphism', 'accent');
    s.tag('rule', 400, 490, 'You give existing operators a meaning; you cannot invent new ones', 'plain');
    // step 3: __add__ builds a new object
    s.code('addCode', 215, 300, { lines: ADD_LINES, title: 'money.py', size: 12.5 });
    s.obj('o1', 500, 150, { name: 'm1', cls: 'Money', fields: [['rs', '500']], w: 110 });
    s.obj('o2', 690, 150, { name: 'm2', cls: 'Money', fields: [['rs', '300']], w: 110 });
    s.obj('o3', 595, 320, { name: 'm3', cls: 'Money', fields: [['rs', '800']], w: 110, tone: 'accent' });
    s.arrow('a13', 'o1', 'o3', { kind: 'flow', label: 'self' });
    s.arrow('a23', 'o2', 'o3', { kind: 'flow', label: 'other' });
    s.tag('newT', 595, 400, 'm3 = Money(800): a new object', 'good');
    s.tag('same', 595, 445, 'm1 and m2 are unchanged: 500 and 300', 'note');
    s.tag('sig', 595, 490, 'self = left side · other = right side', 'plain');
    // step 4: comparisons
    s.grid('cmpG', 400, 66, { cols: ['You write', 'Python calls', 'Result'], w: [190, 250, 150], rh: 32, hide: [0, 1, 2, 3, 4], rows: [
      ['a == Money(500)', 'a.__eq__(Money(500))', 'True'],
      ['a != b', 'opposite of a.__eq__(b)', 'True'],
      ['b < a', 'b.__lt__(a)', 'True'],
      ['a > b', 'no __gt__, so b.__lt__(a)', 'True'],
      ['b <= a', 'no __le__ or __ge__', 'TypeError'],
    ] });
    s.tag('flip', 400, 300, 'Only __lt__ written? a > b still works: Python flips it to b < a', 'note');
    s.block('cA', 300, 480, { w: 90, d: 70, h: 75, label: 'a', size: 20, side: 'Rs.500', sideSize: 14, tone: 'accent' });
    s.block('cB', 500, 480, { w: 90, d: 70, h: 45, label: 'b', size: 20, side: 'Rs.300', sideSize: 14 });
    s.tag('gt', 400, 440, '>', 'title');
    // step 5: NotImplemented and __radd__
    s.tag('f0', 250, 84, 'sum(wallet) first does 0 + Money(500)', 'code');
    s.tag('f1', 250, 170, '1. Left side: int.__add__(Money(500))?');
    s.tag('f1r', 600, 170, 'returns NotImplemented', 'note');
    s.tag('f2', 250, 270, '2. Right side: Money(500).__radd__(0)?');
    s.tag('f2r', 600, 270, 'returns Money(500)', 'good');
    s.tag('f3', 250, 370, '3. Both NotImplemented → TypeError', 'bad');
    s.arrow('g0', 'f0', 'f1', { kind: 'flow' });
    s.arrow('g1', 'f1', 'f1r', { kind: 'flow' });
    s.arrow('g2', 'f1', 'f2', { kind: 'flow', label: 'Python tries' });
    s.arrow('g3', 'f2', 'f2r', { kind: 'flow', label: 'yes' });
    s.arrow('g4', 'f2', 'f3', { kind: 'flow', label: 'no' });
    s.tag('fNote', 400, 455, 'Cannot handle the other type? Return NotImplemented; do not raise', 'note');
    s.tag('fNote2', 400, 497, 'Python then asks the other operand, or raises a clear TypeError', 'plain');
    // step 6: 2-D vectors, drawn head to tail (1 unit = 70 px, origin at 110, 470)
    s.link('axX', [110, 470], [470, 470]);
    s.link('axY', [110, 470], [110, 200]);
    s.tag('ax', 486, 470, 'x', 'plain');
    s.tag('ay', 110, 184, 'y', 'plain');
    s.arrow('va', [110, 470], [320, 400], { kind: 'flow', label: 'v1 (3, 1)' });
    s.arrow('vb', [320, 400], [390, 260], { kind: 'flow', label: 'v2 (1, 2)' });
    s.arrow('vs', [110, 470], [390, 260], { kind: 'flow', label: 'v1 + v2 (4, 3)', bend: -8 });
    s.tag('r1', 610, 150, 'v1 + v2 → Vector(4, 3)', 'code');
    s.tag('r2', 610, 205, 'v1 * 2 → Vector(6, 2)', 'code');
    s.tag('r3', 610, 260, 'v1 + v2 == Vector(4, 3) → True', 'code');
    s.tag('r4', 610, 315, '2 * v1 → TypeError: no __rmul__', 'bad');
    s.tag('vNote', 610, 372, 'Precedence is kept: + runs before ==', 'plain');
    s.tag('vReal', 400, 515, 'The standard library does it too: date + timedelta, Fraction + Fraction', 'accent');
    // step 7: Python vs C++ vs Java
    s.grid('lang', 400, 70, { cols: ['', 'Python', 'C++', 'Java'], w: [150, 190, 190, 190], rh: 36, hide: [0, 1, 2, 3, 4], rows: [
      ['Overload +?', 'Yes', 'Yes', 'No'],
      ['Write it as', 'def __add__', 'operator+', 'a method: add()'],
      ['a + b on objects', 'calls __add__', 'calls operator+', 'compile error'],
      ['Built-in + on', 'int, str, list', 'int, double, string', 'numbers, String'],
      ['Chosen', 'when the line runs', 'at compile time', '(not possible)'],
    ] });
    s.tag('jv', 400, 322, "Java's + works on numbers and Strings only, never on your classes", 'note');
    s.block('lPy', 170, 470, { w: 120, d: 80, h: 40, label: 'Python', size: 16, side: '__add__', sideSize: 13 });
    s.block('lCpp', 400, 470, { w: 120, d: 80, h: 40, label: 'C++', size: 17, side: 'operator+', sideSize: 13 });
    s.block('lJava', 630, 470, { w: 120, d: 80, h: 40, label: 'Java', size: 16, side: 'no overloading', sideSize: 13, tone: 'ghost' });
    // step 8: exam corner
    s.grid('sebi', 400, 64, { cols: ['SEBI Grade A (IT) 2025: compile-time polymorphism in C++ uses ___ and ___'], w: [660], rh: 30, rows: [
      ['(1) Inheritance; pointers'],
      ['(2) virtual functions; inheritance'],
      ['(3) function overloading; operator overloading'],
      ['(4) dynamic binding; base class reference'],
      ['(5) Constructors; destructors'],
    ] });
    s.tag('ans', 400, 278, 'Answer (3): the compiler picks the function from the types', 'good');
    s.tag('cantT', 400, 330, 'C++ operators that cannot be overloaded', 'note');
    [['::', 'scope resolution'], ['.', 'member access'], ['.*', 'pointer to member'], ['?:', 'ternary'], ['sizeof', 'size of']].forEach(([op, name], k) => {
      s.tag('n' + (k + 1), 140 + k * 130, 402, op, 'big');
      s.tag('nn' + (k + 1), 140 + k * 130, 444, name, 'plain');
    });
    s.tag('pyqT', 400, 512, 'NIELIT 2021 and UGC NET 2025 ask it: :: cannot be overloaded', 'plain');
    // step 9: interview staircase
    s.tag('say', 400, 110, '"Same operator, a new meaning for my class"', 'big');
    s.block('st1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Define', size: 20 });
    s.block('st2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'Example', size: 20 });
    s.block('st3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'New object', size: 20 });
    s.block('st4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'C++ / Java', size: 20 });
    s.tag('sayTip', 400, 515, 'Define it, show + calling __add__, say it returns a new object, then C++ and Java', 'plain');
    // recap
    s.tag('sum', 400, 100, 'Operator overloading: dunders give operators a meaning', 'big');
    s.tag('next', 400, 470, 'Next: Lesson 13, Object Lifetime (__del__ and destructors)', 'accent');
  },
  steps: [
    { short: 'Why', kind: 'why',
      title: 'Why: `+` does not know your class',
      body: [
        'The plus sign already means different things. For numbers it adds, so `2 + 3` is 5. For strings it joins the text, and for lists it joins the lists. Python picks the meaning from the types on each side.',
        'Now make a `Money` class and add two Money objects. Python has no rule for that, so `m1 + m2` raises a `TypeError`. Your class has to say what plus means for it.',
      ],
      blocks: [
        { type: 'code', file: 'money_problem.py', lines: ['class Money:', '    def __init__(self, rs):', '        self.rs = rs      # rupees', '', 'm1 = Money(500)', 'm2 = Money(300)', 'print(2 + 3, "Rs." + "500", [1] + [2])', 'try:', '    print(m1 + m2)', 'except TypeError as e:', '    print(type(e).__name__)', '    print(e)'], output: ['5 Rs.500 [1, 2]', 'TypeError', "unsupported operand type(s) for +: 'Money' and 'Money'"], caption: 'The same `+` works for numbers, strings and lists, because each built-in type defines it. `Money` does not, yet.' },
      ],
      async run(s, a) {
        s.setText('title', '+ works for built-in types, not yet for Money');
        ON(s, ['title', 'gB']);
        for (const r of WHY_ROWS) { s.show(r); await s.wait(450, a); }
        ON(s, ['bM1', 'sPlus', 'bM2']);
        await s.wait(500, a);
        ON(s, ['sEq', 'bQ']);
        s.mark('bQ', 'bad');
        await s.wait(500, a);
        s.show('err');
        await s.wait(700, a);
        s.show('fix');
      } },
    { short: 'What', kind: 'concept',
      title: 'Operator overloading: give an operator a meaning for your class',
      body: [
        '**Operator overloading** means defining what an existing operator, such as plus, minus or double equals, does when its operands are objects of your class. In Python you do it by writing the matching dunder method from Lesson 11: `__add__` for plus.',
        'When Python sees `m1 + m2`, it calls `m1.__add__(m2)` for you. One symbol now has many meanings, picked by the types of its operands. That is why operator overloading is a kind of **polymorphism**.',
      ],
      blocks: [
        { type: 'table', head: ['You write', 'Python calls'], rows: [
          ['`a + b`', '`a.__add__(b)`'],
          ['`a - b`', '`a.__sub__(b)`'],
          ['`a * b`', '`a.__mul__(b)`'],
          ['`a == b`', '`a.__eq__(b)`'],
          ['`a < b`', '`a.__lt__(b)`'],
          ['`a <= b`', '`a.__le__(b)`'],
          ['`a += b`', '`a.__iadd__(b)`, else `a + b`'],
        ] },
        { type: 'callout', tone: 'insight', text: 'This is **polymorphism**: the same `+` adds numbers, joins strings and, once you write `__add__`, adds Money. C++ calls it **compile-time polymorphism**, because the compiler picks the function (exam corner, step 8).' },
        { type: 'callout', tone: 'note', text: 'You only give **existing** operators a meaning. You cannot invent new symbols, change the precedence (`*` still runs before `+`), or change what `+` does for `int`: Python says "cannot set \'__add__\' attribute of immutable type \'int\'".' },
      ],
      async run(s, a) {
        s.mark('bQ', null);
        OFF(s, [...WHY, ...WHY_ROWS]);
        s.setText('title', 'Operator overloading: Python calls a dunder');
        ON(s, ['bigW', 'bigD']);
        await s.wait(500, a);
        s.show('ba1');
        s.at('pk', [150, 100]); s.show('pk');
        await s.move('pk', [[150, 100], [400, 100]], 1000, a);
        s.hide('pk');
        s.hl('bigD');
        await s.wait(400, a);
        ON(s, ['ba2', 'bigR']);
        s.hl('bigD', false);
        s.show('ops');
        for (const r of OPS_ROWS) { s.show(r); await s.wait(320, a); }
        s.mark('ops.0', 'hl');
        ON(s, ['poly', 'rule']);
      } },
    { short: '__add__', kind: 'how',
      title: '`__add__`: `a + b` becomes `a.__add__(b)`',
      body: [
        'Inside `__add__`, `self` is the object on the left of the plus sign and `other` is the one on the right. Here the method adds the two amounts and builds a fresh `Money` object from the total.',
        'It must **return a new object** and leave both operands alone, just as `2 + 3` gives 5 without changing the 2. After `m3 = m1 + m2`, `m3` holds 800, while `m1` and `m2` still hold 500 and 300.',
      ],
      blocks: [
        { type: 'code', file: 'money.py', lines: ADD_LINES, output: ['Money(800)', 'Money(500) Money(300)'], caption: '`__repr__` (Lesson 11) makes the objects print as `Money(800)`. `rs` stands for rupees.' },
        { type: 'callout', tone: 'mistake', text: 'Changing `self` inside `__add__` (`self.rs += other.rs`, then `return self`). The total looks right, but `m1` changes too, and `m3` is the very same object as `m1`. The question bank shows it.' },
        { type: 'callout', tone: 'note', text: '`m1 += m2` works with only `__add__`: Python runs `m1 = m1 + m2`, so the name `m1` now points to a new object. A class may define `__iadd__` to change the object in place instead.' },
      ],
      async run(s, a) {
        s.mark('ops.0', null);
        s.hide('pk');
        OFF(s, [...CALL, ...OPS_ROWS]);
        s.setText('title', 'm1 + m2 becomes m1.__add__(m2)');
        ON(s, ['addCode', 'o1', 'o2']);
        s.line('addCode', [11, 12]);
        await s.wait(700, a);
        s.line('addCode', 13);
        await s.wait(700, a);
        s.line('addCode', [5, 6], 'good');
        ON(s, ['a13', 'a23']);
        await s.wait(500, a);
        ON(s, ['o3', 'newT']);
        await s.wait(700, a);
        s.line('addCode', [14, 15]);
        ON(s, ['same', 'sig']);
      } },
    { short: '== and <', kind: 'how',
      title: 'Comparison operators: `==` and `<` for Money',
      body: [
        'Comparisons are operators too. You met `__eq__` and `__lt__` in Lesson 11; here they make double equals and less-than compare Money by its rupees. Not-equals comes free: it is the opposite of `__eq__`.',
        'With only `__lt__` written, greater-than still works: Python flips it around and calls `b.__lt__(a)` instead. Less-than-or-equal does not: it raises a `TypeError` until you also write `__le__`, or use the `total_ordering` helper.',
      ],
      blocks: [
        { type: 'code', file: 'compare.py', lines: ['class Money:', '    def __init__(self, rs):', '        self.rs = rs', '', '    def __eq__(self, other):', '        return self.rs == other.rs', '', '    def __lt__(self, other):', '        return self.rs < other.rs', '', 'a, b = Money(500), Money(300)', 'print(a == Money(500), a != b)', 'print(b < a, a > b)', 'try:', '    print(b <= a)', 'except TypeError as e:', '    print(type(e).__name__, e)'], output: ['True True', 'True True', "TypeError '<=' not supported between instances of 'Money' and 'Money'"], caption: '`a > b` has no `__gt__` to call, so Python tries the reflected `b.__lt__(a)`. For `<=` there is no `__le__` and no `__ge__`, so it fails.' },
        { type: 'callout', tone: 'tip', text: 'Put `@total_ordering` (from `functools`) above the class: from `__eq__` and `__lt__` it fills in `<=`, `>` and `>=`.' },
      ],
      async run(s, a) {
        s.line('addCode', null);
        OFF(s, ADD);
        s.setText('title', 'Comparison operators: == and <');
        s.show('cmpG');
        for (const r of CMP_ROWS) { s.show(r); await s.wait(450, a); }
        s.mark('cmpG.3', 'hl');
        s.mark('cmpG.4', 'bad');
        s.show('flip');
        await s.wait(500, a);
        ON(s, ['cA', 'gt', 'cB']);
      } },
    { short: '__radd__', kind: 'how',
      title: 'Other types: `NotImplemented` and `__radd__`',
      body: [
        'What if the right side is not Money? Then `__add__` should return the special value `NotImplemented`. It is not an error: Python then asks the other operand, through its reflected method such as `__radd__`, and raises a clear `TypeError` only if that fails too.',
        'You need `__radd__` for `sum()`, which starts from zero. Zero plus Money makes the integer give up, and `__radd__` on the Money finishes the job.',
      ],
      say: 'What if the right side is not Money? Then dunder add should return the special value Not Implemented. It is not an error: Python then asks the other operand, through its reflected method such as dunder R add, and raises a clear Type Error only if that fails too. You need dunder R add for sum, which starts from zero. Zero plus Money makes the integer give up, and dunder R add on the Money finishes the job.',
      blocks: [
        { type: 'code', file: 'wallet.py', lines: WALLET_LINES, output: ['Money(1000)', "TypeError unsupported operand type(s) for +: 'Money' and 'str'"], caption: '`sum()` first computes `0 + Money(500)`: `int` returns `NotImplemented`, so Python calls `Money(500).__radd__(0)`. Without the `isinstance` check, `"Rs.100"` would fail inside the method with a confusing `AttributeError`.' },
        { type: 'callout', tone: 'tip', text: 'No `__radd__`? `sum(wallet, Money(0))` also works: it starts from a Money instead of 0. Write `__radd__` only when you need it.' },
        { type: 'callout', tone: 'warning', text: '`NotImplemented` is a value you **return** from an operator method. `NotImplementedError` is an exception you **raise**, for example in a method a child class must still write.' },
      ],
      async run(s, a) {
        CMP_ROWS.forEach(r => s.mark(r, null));
        OFF(s, [...CMP, ...CMP_ROWS]);
        s.setText('title', 'When the other side is not Money');
        ON(s, ['f0', 'g0', 'f1']);
        await s.wait(600, a);
        ON(s, ['g1', 'f1r']);
        await s.wait(600, a);
        ON(s, ['g2', 'f2']);
        await s.wait(500, a);
        ON(s, ['g3', 'f2r']);
        await s.wait(500, a);
        ON(s, ['g4', 'f3']);
        await s.wait(500, a);
        ON(s, ['fNote', 'fNote2']);
      } },
    { short: 'Vector', kind: 'example',
      title: 'Example: a 2-D `Vector` with `+`, `*` and `==`',
      body: [
        'Vectors are the classic example. Adding two vectors puts the arrows head to tail: three, one plus one, two gives four, three. With `__add__`, `__mul__` and `__eq__`, the `Vector` class reads like maths on paper.',
        'Precedence stays the same: in the last check, the plus runs before the double equals. Multiplying a vector by two works, but two times a vector fails until you add the reflected version.',
      ],
      say: 'Vectors are the classic example. Adding two vectors puts the arrows head to tail: three, one plus one, two gives four, three. With dunder add, dunder mul and dunder E Q, the Vector class reads like maths on paper. Precedence stays the same: in the last check, the plus runs before the double equals. Multiplying a vector by two works, but two times a vector fails until you add the reflected version, dunder R mul.',
      blocks: [
        { type: 'code', file: 'vector.py', lines: VEC_LINES, output: ['Vector(4, 3)', 'Vector(6, 2)', 'True', "TypeError unsupported operand type(s) for *: 'int' and 'Vector'"], caption: '`2 * v1` asks `int` first, which gives up; with no `__rmul__` in `Vector`, Python raises `TypeError`. Adding `__rmul__` that returns `self * k` fixes it.' },
        { type: 'code', file: 'real_world.py', lines: ['from datetime import date, timedelta', 'from fractions import Fraction', '', 'start = date(2027, 2, 1)', 'print(start + timedelta(days=30))', 'print(Fraction(1, 3) + Fraction(1, 6))'], output: ['2027-03-03', '1/2'], caption: 'Python\'s standard library overloads operators too: a date plus a duration, and exact fractions.' },
      ],
      async run(s, a) {
        OFF(s, FLOW);
        s.setText('title', 'Example: adding 2-D vectors');
        ON(s, ['axX', 'axY', 'ax', 'ay']);
        await s.wait(400, a);
        s.show('va');
        await s.wait(600, a);
        s.show('vb');
        await s.wait(600, a);
        s.show('vs'); s.hl('vs');
        await s.wait(500, a);
        for (const r of ['r1', 'r2', 'r3', 'r4']) { s.show(r); await s.wait(450, a); }
        ON(s, ['vNote', 'vReal']);
      } },
    { short: 'vs C++, Java', kind: 'compare',
      title: 'Python vs C++ vs Java',
      body: [
        'Python and C++ both let you overload operators. Python uses dunder methods like `__add__`; C++ uses a function with the special name operator plus.',
        '**Java does not support operator overloading.** Its plus sign is overloaded only by the language itself, to join Strings. For your own classes you write a normal method, such as `a.add(b)`, which is how Java\'s `BigDecimal` works. Writing `a + b` on two objects does not compile.',
      ],
      blocks: [
        { type: 'tabs', items: [
          { label: 'Python', file: 'money.py', lines: ['class Money:', '    def __init__(self, rs):', '        self.rs = rs', '', '    def __add__(self, other):', '        return Money(self.rs + other.rs)', '', 'm = Money(500) + Money(300)', 'print(m.rs)'], output: ['800'] },
          { label: 'C++', lang: 'cpp', file: 'money.cpp', lines: CPP_PLUS, output: ['800'], caption: 'The compiler turns `a + b` into `a.operator+(b)`. As a member, `operator+` takes **one** argument: the left operand is the object itself (`this`).' },
          { label: 'Java', lang: 'java', file: 'Main.java', lines: JAVA_ADD, output: ['Rs.800'], caption: 'A method instead of an operator. `"Rs." + z.rs` uses the one `+` Java overloads itself: joining Strings.' },
        ] },
        { type: 'code', lang: 'java', file: 'Main.java', lines: JAVA_PLUS, expect: 'compile-error', errorHas: "bad operand types for binary operator '+'", caption: 'Does not compile. javac says: `bad operand types for binary operator \'+\'`.' },
        { type: 'table', head: ['Language', 'Overload operators?', 'How'], rows: [
          ['Python', 'Yes', '`__add__`, `__eq__`, `__lt__`, ...'],
          ['C++', 'Yes, most of them', '`operator+`, `operator==`, ...'],
          ['Java', 'No (only the built-in `+` on String)', 'Methods: `add()`, `equals()`, `compareTo()`'],
        ] },
      ],
      async run(s, a) {
        s.hl('vs', false);
        OFF(s, VEC);
        s.setText('title', 'Python vs C++ vs Java');
        s.show('lang');
        for (const r of LANG_ROWS) { s.show(r); await s.wait(450, a); }
        s.show('jv');
        await s.wait(500, a);
        ON(s, ['lPy', 'lCpp']);
        await s.wait(400, a);
        s.show('lJava');
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: compile-time polymorphism and C++ rules',
      body: [
        'SEBI Grade A IT printed this sample question: compile-time polymorphism in C++ is mainly achieved using which two things? The answer is **function overloading and operator overloading**: the compiler picks the right function from the argument types.',
        'Exams also ask which C++ operators cannot be overloaded. Learn five: scope resolution, dot, dot star, the ternary operator and size of. And to print an object with `cout`, the output operator is usually a **friend** function.',
      ],
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where it is tested (research, Dec 2026)', text: '**SEBI Grade A (IT) 2025**, Phase II: official sample question 1 (C++). **NIELIT Scientist-B 2021** Q54: "Which operator cannot be overloaded?" (answer `::`). **UGC NET CS** January 2025 Q21 (the false statement is "`::` can be overloaded") and December 2025 Q17 (an overloaded `++` may even decrement). All four are in the question bank.' },
        { type: 'code', lang: 'cpp', file: 'compile_time.cpp', lines: CPP_STATIC, output: ['5 3.5 9'], caption: 'Two overloaded `add` functions and an overloaded `+`: the compiler chooses each one before the program runs. That is answer (3).' },
        { type: 'table', head: ['Cannot be overloaded in C++', 'Name'], rows: [
          ['`::`', 'scope resolution'],
          ['`.`', 'member access (dot)'],
          ['`.*`', 'pointer-to-member access'],
          ['`?:`', 'ternary (conditional)'],
          ['`sizeof`', 'size of a type or object'],
        ], caption: 'Checked with g++: each one fails to compile (for example "expected type-specifier before \'::\' token"). `typeid` cannot be overloaded either. `+`, `==`, `[]`, `()`, `++` and `<<` can.' },
        { type: 'callout', tone: 'cpp', title: 'Friend function', text: 'A **friend function** is a non-member function that a class allows to use its private members; the class declares it with `friend`. In `cout << m` the left operand is `cout`, not a Money, so `operator<<` cannot be a member of Money; as a friend it can still read the private `rs`. It is called like a normal function, with no object, and friendship is not inherited.' },
        { type: 'code', lang: 'cpp', file: 'friend.cpp', lines: CPP_FRIEND, output: ['Rs.500'] },
      ],
      async run(s, a) {
        OFF(s, [...LANGS, ...LANG_ROWS]);
        s.setText('title', 'Exam corner: compile-time polymorphism');
        s.show('sebi');
        await s.wait(900, a);
        s.mark('sebi.2', 'good');
        ['sebi.0', 'sebi.1', 'sebi.3', 'sebi.4'].forEach(r => s.mark(r, 'dim'));
        s.show('ans');
        await s.wait(700, a);
        s.show('cantT');
        for (let k = 1; k <= 5; k++) { ON(s, ['n' + k, 'nn' + k]); await s.wait(300, a); }
        s.show('pyqT');
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "What is operator overloading?"',
      body: [
        'Start with the definition, then give one example: in Python, plus calls `__add__`, which returns a new object. Say that it is a kind of polymorphism, called compile-time polymorphism in C++.',
        'Then be ready for the usual follow-ups: which operators C++ cannot overload, whether Java supports it, and why the output operator is a friend function.',
      ],
      blocks: [
        { type: 'say', title: 'Definition', text: 'Operator overloading means giving an existing operator, like + or ==, a meaning for objects of my own class. In Python I write the matching dunder method, for example __add__ for +; in C++ I write a function named operator+.' },
        { type: 'say', title: '30-second answer', text: 'Operator overloading lets my own classes work with normal operators. In Python, m1 + m2 calls m1.__add__(m2), and I return a new Money object without changing the operands. Comparisons work the same way with __eq__ and __lt__, and for a type I do not support I return NotImplemented. It is a kind of polymorphism; in C++ it is compile-time polymorphism, and a few operators such as :: and sizeof cannot be overloaded. Java does not support it: only + on Strings is built in.' },
        { type: 'qa', items: [
          { q: 'Is operator overloading compile-time or run-time polymorphism?', a: 'In C++, and in textbooks and exams, compile-time (static) polymorphism, together with function overloading: the compiler picks the operator function from the operand types. In Python every lookup happens when the line runs, but the idea is the same: one operator, many meanings.' },
          { q: 'Which operators cannot be overloaded in C++?', a: '`::` (scope resolution), `.` (member access), `.*` (pointer-to-member), `?:` (ternary) and `sizeof`; also `typeid`. If asked for three, name `::`, `.` and `?:`.' },
          { q: 'Does Java support operator overloading?', a: 'No user-defined operator overloading. The only overloaded operator is the built-in `+` that joins Strings. For your classes you write methods: `add()`, `equals()`, `compareTo()`.' },
          { q: 'Why should `__add__` return a new object?', a: 'Because `+` should not change its operands, just as `2 + 3` does not change 2. If `__add__` changes `self`, then `m3 = m1 + m2` silently changes `m1` too.' },
          { q: 'What is `NotImplemented` for?', a: 'It is the value an operator method returns when it cannot handle the other operand\'s type. Python then tries the other operand\'s reflected method (such as `__radd__`) and raises `TypeError` if that fails too.' },
          { q: 'Why is `operator<<` usually a friend function in C++?', a: 'In `cout << m` the left operand is `cout` (an `ostream`), so the function cannot be a member of your class. It is written as a non-member, and `friend` lets it read the private data.' },
          { q: 'Can you change what `+` does for `int`?', a: 'No. Python refuses ("cannot set \'__add__\' attribute of immutable type \'int\'"), and C++ requires at least one operand of a class or enum type. You only define operators for your own types.' },
        ] },
      ],
      async run(s, a) {
        SEBI_ROWS.forEach(r => s.mark(r, null));
        OFF(s, EXAM);
        s.setText('title', 'The 30-second answer');
        s.show('say');
        for (const b of ['st1', 'st2', 'st3', 'st4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'Operator overloading gives existing operators a meaning for your class. In Python each operator calls a dunder method: plus calls `__add__`, double equals calls `__eq__`, less-than calls `__lt__`. Return a new object, and return `NotImplemented` for types you cannot handle.',
        'C++ writes operator functions and calls this compile-time polymorphism, but a few operators, such as scope resolution and size of, cannot be overloaded. Java does not allow it at all.',
      ],
      blocks: [
        { type: 'checklist', items: [
          '**Operator overloading** = giving an existing operator (`+`, `==`, `<`) a meaning for your class: a form of **polymorphism**.',
          'Python: `a + b` calls `a.__add__(b)`; `==` → `__eq__`, `<` → `__lt__`; `+=` falls back to `__add__`.',
          '`__add__` returns a **new** object. Return `NotImplemented` for types you do not support; add `__radd__` only if `sum()` or `0 + x` must work.',
          'C++: `operator+` functions, **compile-time polymorphism**. Cannot overload `::`, `.`, `.*`, `?:`, `sizeof`. `operator<<` for `cout` is usually a **friend**.',
          '**Java has no operator overloading** (only the built-in `+` on String): use methods like `add()`.',
        ] },
      ],
      run(s) {
        OFF(s, STAIR);
        s.setText('title', 'Recap'); s.hide('title');
        ON(s, ['sum', 'ops', ...OPS_ROWS, 'next']);
      } },
  ],
});
})();

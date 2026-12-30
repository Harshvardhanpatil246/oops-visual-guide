/* Lesson 11: Magic (Dunder) Methods: __str__, __repr__, __len__ and More.
 * Sources: notes/research/R2 (magic / dunder methods on both Python lists: GeeksforGeeks Python OOP Q18, PYnative Q16;
 * DataCamp Q52; __str__ vs __repr__: PYnative Q10; identity vs equality: DataCamp Q74), R4 (equals / hashCode / toString,
 * Oracle Object page: "If you override equals(), you must override hashCode() as well"; MIT 6.0001 and CS50P teach __str__).
 * PYnative Q10 and Q16 answers were opened on 2026-12-30. Every program here was run (tools/check-code.mjs).
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));
const OFF = (s, ids) => ids.forEach(i => s.hide(i));
const WHY = ['top', 'w1', 'r1', 'w2', 'r2', 'w3', 'r3', 'a1', 'a2', 'a3', 'fix'];
const ROWS = [0, 1, 2, 3, 4, 5, 6].map(i => 'tbl.' + i);
const CALL = ['bigW', 'bigD', 'bigR', 'ba1', 'ba2', 'tbl', 'never', 'dn'];
const STR = ['strCode', 'accCard', 'sa', 'strOut', 'sNote'];
const REPR = ['uNode', 'uCode', 'uOut', 'ua', 'dNode', 'dCode1', 'dOut1', 'da1', 'dCode2', 'dOut2', 'da2'];
const FLOW = ['f0', 'f1', 'f1y', 'f2', 'f2y', 'f3', 'g0', 'g1', 'g2', 'g3', 'g4', 'fNote'];
const EQ = ['e1', 'e2', 'k1', 'k2', 'k3', 'k4', 'kNote'];
const STU = ['sA', 'sD', 'sK'];
const SORT = [...STU, 'cmp', 'ask', 'sOrder', 'sortNote'];
const MIS = ['x1', 'x1r', 'x2', 'x2r', 'x3', 'x3r', 'm1', 'm2', 'm3', 'xFix', 'xPriv'];
const STAIR = ['say', 'st1', 'st2', 'st3', 'st4', 'sayTip'];

const STR_LINES = [
  'class BankAccount:',
  '    def __init__(self, holder, balance):',
  '        self.holder = holder',
  '        self.balance = balance',
  '',
  '    def __str__(self):',
  '        h, b = self.holder, self.balance',
  '        return f"{h}: Rs.{b}"',
  '',
  'acc = BankAccount("Priya", 5000)',
  'print(acc)',
];
const JAVA_STR = [
  'class BankAccount {',
  '    String holder;',
  '    int balance;',
  '',
  '    BankAccount(String h, int b) {',
  '        holder = h;',
  '        balance = b;',
  '    }',
  '',
  '    @Override',
  '    public String toString() {',
  '        return holder + ": Rs." + balance;',
  '    }',
  '}',
  '',
  'public class Main {',
  '    public static void main(String[] args) {',
  '        BankAccount acc =',
  '            new BankAccount("Priya", 5000);',
  '        // println calls acc.toString()',
  '        System.out.println(acc);',
  '    }',
  '}',
];
const REPR_LINES = [
  'class BankAccount:',
  '    def __init__(self, holder, balance):',
  '        self.holder = holder',
  '        self.balance = balance',
  '',
  '    def __str__(self):',
  '        h, b = self.holder, self.balance',
  '        return f"{h}: Rs.{b}"',
  '',
  '    def __repr__(self):',
  '        h, b = self.holder, self.balance',
  '        return f"BankAccount({h!r}, {b})"',
  '',
  'acc1 = BankAccount("Priya", 5000)',
  'print(acc1)',
  'print(repr(acc1))',
  'print([acc1])',
];
const CART_LINES = [
  'class Cart:',
  '    def __init__(self, items):',
  '        self.items = items',
  '',
  '    def __len__(self):',
  '        return len(self.items)',
  '',
  '    def __eq__(self, other):',
  '        if not isinstance(other, Cart):',
  '            return NotImplemented',
  '        return self.items == other.items',
  '',
  'c1 = Cart(["pen", "book"])',
  'c2 = Cart(["pen", "book"])',
  'print(len(c1))',
  'print(c1 == c2, c1 is c2)',
  'print(c1 == "pen")',
  'try:',
  '    hash(c1)',
  'except TypeError as e:',
  '    print(type(e).__name__, e)',
];
const SORT_LINES = [
  'class Student:',
  '    def __init__(self, name, marks):',
  '        self.name = name',
  '        self.marks = marks',
  '',
  '    def __lt__(self, other):',
  '        return self.marks < other.marks',
  '',
  'students = [Student("Aarav", 72),',
  '            Student("Diya", 35),',
  '            Student("Kabir", 88)]',
  'for s in sorted(students):',
  '    print(s.name, s.marks)',
];

/* voice: the shared reader says __eq__ / __lt__ / __getitem__ and snake_case names badly, so those steps get their own `say` */
const FIX = [[/__eq__/g, 'dunder E Q'], [/__lt__/g, 'dunder L T'], [/__getitem__/g, 'dunder get item']];
const plainSay = p => p.replace(/`([^`]+)`/g, (m, c) => ' ' + c.replace(/([A-Za-z0-9])_([A-Za-z])/g, '$1 $2').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/([A-Za-z0-9_)\]])\.([A-Za-z_])/g, '$1 dot $2') + ' ')
  .replace(/\*\*/g, '').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1$2');
const voiced = steps => steps.map(s => {
  const t = s.body.join(' ');
  if (!/__(eq|lt|getitem)__|`[^`]*[A-Za-z0-9]_[A-Za-z][^`]*`/.test(t)) return s;
  return { ...s, say: FIX.reduce((x, [re, r]) => x.replace(re, r), s.body.map(plainSay).join(' ')) };
});

OOP.lesson({
  id: 'dunder-methods',
  summary: 'Dunder (magic) methods are the hooks Python calls when you use built-in syntax on your objects: `__str__` and `__repr__` for printing, `__len__` for `len()`, `__eq__` for `==` and `__lt__` for sorting.',
  minutes: 13,
  askedAs: [
    { q: '"What are magic methods in Python?"', src: 'GeeksforGeeks Python OOP Interview Questions Q18; magic methods are on both Python lists opened' },
    { q: '"What is the difference between __str__ and __repr__?"', src: 'PYnative Python OOP Interview Questions Q10' },
    { q: '"What are dunder (magic) methods, and how do you overload operators?"', src: 'PYnative Q16 (operators are Lesson 12)' },
    { q: '"What is the difference between object identity and object equality?"', src: 'DataCamp OOP Interview Questions Q74' },
  ],
  goals: [
    { text: 'What dunder methods are, and who calls them', step: 2 },
    { text: '`__str__` vs `__repr__`, and the fallback rule', step: 5 },
    { text: '`__len__` and `__eq__`, and why `__eq__` turns off hashing', step: 6 },
    { text: '`__lt__`, so `sorted()` works on your objects', step: 7 },
    { text: 'How to answer it in an interview, with the Java equivalents', step: 9 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // step 1: what goes wrong without dunders
    s.tag('top', 400, 92, 'c1 and c2: two Cart objects holding the same items', 'plain');
    [['w1', 'r1', 'print(c1)', '<__main__.Cart object at 0x...>'], ['w2', 'r2', 'len(c1)', 'TypeError: ... has no len()'], ['w3', 'r3', 'c1 == c2', 'False, though the items match']].forEach(([w, r, code, res], k) => {
      s.tag(w, 200, 170 + k * 100, code, 'code');
      s.tag(r, 545, 170 + k * 100, res, 'bad');
      s.arrow('a' + (k + 1), w, r, { kind: 'flow' });
    });
    s.tag('fix', 400, 480, 'Fix: write dunder methods, and Python will call them', 'good');
    // step 2: Python calls it
    s.tag('bigW', 140, 118, 'len(cart)', 'code');
    s.tag('bigD', 400, 118, 'cart.__len__()', 'code');
    s.tag('bigR', 650, 118, 'returns 2', 'good');
    s.arrow('ba1', 'bigW', 'bigD', { kind: 'flow', label: 'Python calls' });
    s.arrow('ba2', 'bigD', 'bigR', { kind: 'flow', label: 'result' });
    s.packet('pk', 'len()');
    s.grid('tbl', 400, 175, { cols: ['You write', 'Python calls'], w: [230, 250], rh: 32, hide: [0, 1, 2, 3, 4, 5, 6], rows: [
      ['print(x), str(x)', 'x.__str__()'],
      ['repr(x)', 'x.__repr__()'],
      ['len(x)', 'x.__len__()'],
      ['a == b', 'a.__eq__(b)'],
      ['a < b', 'a.__lt__(b)'],
      ['item in x', 'x.__contains__(item)'],
      ['x[i]', 'x.__getitem__(i)'],
    ] });
    s.tag('never', 400, 478, 'Write the method once; Python calls it for you', 'accent');
    s.tag('dn', 400, 516, '"dunder" = double underscore, so __len__ is said "dunder len"', 'plain');
    // step 3: __str__
    s.code('strCode', 250, 300, { lines: STR_LINES, title: 'bank.py', size: 12.5 });
    s.obj('accCard', 620, 180, { name: 'acc', cls: 'BankAccount', fields: [['holder', '"Priya"'], ['balance', '5000']], w: 190 });
    s.tag('strOut', 620, 360, 'Priya: Rs.5000', 'good');
    s.arrow('sa', 'accCard', 'strOut', { kind: 'flow', label: '__str__()' });
    s.tag('sNote', 400, 490, 'print(), str() and f-strings all use __str__', 'plain');
    // step 4: two readers
    s.node('uNode', 95, 150, '🧑', 'user', { w: 70, h: 56 });
    s.tag('uCode', 285, 150, 'print(acc)', 'code');
    s.tag('uOut', 560, 150, 'Priya: Rs.5000', 'good');
    s.arrow('ua', 'uCode', 'uOut', { kind: 'flow', label: '__str__' });
    s.node('dNode', 95, 330, '🧑‍💻', 'developer', { w: 70, h: 56 });
    s.tag('dCode1', 285, 290, 'repr(acc)', 'code');
    s.tag('dOut1', 560, 290, "BankAccount('Priya', 5000)", 'code');
    s.arrow('da1', 'dCode1', 'dOut1', { kind: 'flow', label: '__repr__' });
    s.tag('dCode2', 285, 370, 'print([acc])', 'code');
    s.tag('dOut2', 560, 370, "[BankAccount('Priya', 5000)]", 'code');
    s.arrow('da2', 'dCode2', 'dOut2', { kind: 'flow', label: '__repr__' });
    // step 5: the fallback rule
    s.tag('f0', 250, 90, 'print(x)  or  str(x)', 'code');
    s.tag('f1', 250, 180, 'Does the class define __str__?');
    s.tag('f1y', 600, 180, 'use __str__', 'good');
    s.tag('f2', 250, 290, 'Does it define __repr__?');
    s.tag('f2y', 600, 290, 'use __repr__', 'good');
    s.tag('f3', 250, 400, '<__main__.X object at 0x...>', 'bad');
    s.arrow('g0', 'f0', 'f1', { kind: 'flow' });
    s.arrow('g1', 'f1', 'f1y', { kind: 'flow', label: 'yes' });
    s.arrow('g2', 'f1', 'f2', { kind: 'flow', label: 'no' });
    s.arrow('g3', 'f2', 'f2y', { kind: 'flow', label: 'yes' });
    s.arrow('g4', 'f2', 'f3', { kind: 'flow', label: 'no' });
    s.tag('fNote', 400, 490, 'The other way never happens: repr(x) does not use __str__', 'note');
    // step 6: __len__ and __eq__
    s.obj('e1', 230, 120, { name: 'c1', cls: 'Cart', fields: [['items', '["pen", "book"]']] });
    s.obj('e2', 570, 120, { name: 'c2', cls: 'Cart', fields: [['items', '["pen", "book"]']] });
    s.tag('k1', 400, 220, 'len(c1)  →  2', 'code');
    s.tag('k2', 400, 275, 'c1 == c2  →  True', 'code');
    s.tag('k3', 400, 330, 'c1 is c2  →  False (still two objects)', 'code');
    s.tag('k4', 400, 385, 'hash(c1)  →  TypeError: unhashable', 'code');
    s.tag('kNote', 400, 470, 'Defining __eq__ sets __hash__ to None: no sets, no dict keys', 'note');
    // step 7: sorting with __lt__ (block height = marks)
    [['sA', 'Aarav', 72], ['sD', 'Diya', 35], ['sK', 'Kabir', 88]].forEach(([id, name, m], k) => s.block(id, 230 + k * 170, 400, { w: 90, d: 70, h: m * 1.5, label: name, size: 15, side: String(m), sideSize: 14, tone: id === 'sD' ? 'accent' : 'cream' }));
    s.tag('cmp', 400, 90, 'sorted(students)', 'code');
    s.tag('ask', 400, 140, 'Diya < Aarav  →  35 < 72  →  True', 'code');
    s.tag('sOrder', 400, 480, 'Sorted by marks: Diya 35, Aarav 72, Kabir 88', 'good');
    s.tag('sortNote', 400, 516, 'sorted() and list.sort() only use <, so __lt__ is enough', 'plain');
    // step 8: mistakes
    [['x1', 'x1r', 'def __str__(self): print(...)', 'TypeError: __str__ returned non-string', 'bad'],
     ['x2', 'x2r', 'cart.__len__()', 'works, but write len(cart)', 'note'],
     ['x3', 'x3r', '__eq__ only, then {c1, c2}', 'TypeError: unhashable type', 'bad']].forEach(([x, r, code, res, tone], k) => {
      s.tag(x, 215, 130 + k * 100, code, 'code');
      s.tag(r, 585, 130 + k * 100, res, tone);
      s.arrow('m' + (k + 1), x, r, { kind: 'flow' });
    });
    s.tag('xFix', 400, 440, 'Return a string · let Python call it · add __hash__ for sets', 'good');
    s.tag('xPriv', 400, 495, 'Names like __len__ are not private: no name mangling when they end in __', 'plain');
    // step 9: interview staircase
    s.tag('say', 400, 110, '"Python calls them for you"', 'big');
    s.block('st1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Define', size: 20 });
    s.block('st2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'Examples', size: 20 });
    s.block('st3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'str vs repr', size: 20 });
    s.block('st4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'Java', size: 20 });
    s.tag('sayTip', 400, 515, 'Define, show two or three examples, then __str__ vs __repr__; map to Java if asked', 'plain');
    // recap
    s.tag('sum', 400, 110, 'Dunder methods: hooks Python calls for you', 'big');
    s.tag('next', 400, 482, 'Next: Lesson 12, Operator Overloading (__add__ and friends)', 'accent');
  },
  steps: voiced([
    { short: 'Why', kind: 'why',
      title: 'Why: Python\'s built-ins do not know your class',
      body: [
        'Make a `Cart` class and try the things you use every day. `print(c1)` shows a strange text with a memory address. `len(c1)` raises a `TypeError`. And `c1 == c2` is `False`, even though both carts hold the same items.',
        'Built-in functions and operators already work for numbers, strings and lists. Your new class has to tell Python what they should mean for it.',
      ],
      blocks: [
        { type: 'code', file: 'cart_problem.py', lines: ['class Cart:', '    def __init__(self, items):', '        self.items = items', '', 'c1 = Cart(["pen", "book"])', 'c2 = Cart(["pen", "book"])', 'print(c1 == c2)', 'try:', '    print(len(c1))', 'except TypeError as e:', '    print(type(e).__name__)', '    print(e)'], output: ['False', 'TypeError', "object of type 'Cart' has no len()"], caption: '`print(c1)` would show something like `<__main__.Cart object at 0x000001F2A3B4C5D0>`: the class name and a memory address that changes on every run, so it is not part of the checked output.' },
      ],
      async run(s, a) {
        s.setText('title', 'Built-ins don\'t understand your class yet');
        ON(s, ['title', 'top']);
        for (const k of [1, 2, 3]) {
          s.show('w' + k);
          await s.wait(400, a);
          ON(s, ['a' + k, 'r' + k]);
          await s.wait(600, a);
        }
        s.show('fix');
      } },
    { short: 'What', kind: 'concept',
      title: 'Dunder methods: Python calls them for you',
      body: [
        '**Dunder methods**, also called **magic methods** or special methods, have names that start and end with two underscores. Dunder is short for double underscore. You already know one: `__init__` from Lesson 5.',
        'You never call them yourself. When you write `len(cart)`, Python calls `cart.__len__()` for you. `print()` calls `__str__`, `==` calls `__eq__`, and so on. Write the method once, and the built-in syntax works for your objects.',
      ],
      blocks: [
        { type: 'table', head: ['You write', 'Python calls'], rows: [
          ['`print(x)`, `str(x)`', '`x.__str__()`'],
          ['`repr(x)`', '`x.__repr__()`'],
          ['`len(x)`', '`x.__len__()`'],
          ['`a == b`', '`a.__eq__(b)`'],
          ['`a < b`', '`a.__lt__(b)`'],
          ['`item in x`', '`x.__contains__(item)`'],
          ['`x[i]`', '`x.__getitem__(i)`'],
          ['`Cart(...)`', '`__init__` sets up the new object (Lesson 5)'],
        ] },
        { type: 'code', file: 'who_calls.py', lines: ['class Cart:', '    def __init__(self, items):', '        self.items = items', '', '    def __len__(self):', '        print("Python called __len__")', '        return len(self.items)', '', 'cart = Cart(["pen", "book", "bag"])', 'print(len(cart))'], output: ['Python called __len__', '3'], caption: 'Proof: the program never calls `__len__` by name. `len(cart)` does it.' },
        { type: 'callout', tone: 'note', text: 'Operators like `+` and `-` have dunders too (`__add__`, `__sub__`). Defining them is operator overloading: Lesson 12.' },
      ],
      async run(s, a) {
        OFF(s, WHY);
        s.setText('title', 'Dunder methods: Python calls them for you');
        ON(s, ['bigW', 'bigD']);
        await s.wait(500, a);
        s.show('ba1');
        s.at('pk', [140, 118]); s.show('pk');
        await s.move('pk', [[140, 118], [400, 118]], 1000, a);
        s.hide('pk');
        s.hl('bigD');
        await s.wait(400, a);
        ON(s, ['ba2', 'bigR']);
        s.hl('bigD', false);
        s.show('tbl');
        for (const r of ROWS) { s.show(r); await s.wait(350, a); }
        s.mark('tbl.2', 'hl');
        ON(s, ['never', 'dn']);
      } },
    { short: '__str__', kind: 'how',
      title: '`__str__`: a readable text for users',
      body: [
        '`__str__` returns a short, friendly text that describes the object. It is what an end user should see, like one line on a bank statement.',
        '`print(acc)` calls `str(acc)`, which calls `acc.__str__()`. f-strings use it too. The method must **return** a string; Python does the printing. Java has the same idea in `toString()`.',
      ],
      blocks: [
        { type: 'tabs', items: [
          { label: 'Python', file: 'bank.py', lines: [...STR_LINES, 'print(str(acc))', 'print(f"Account -> {acc}")'], output: ['Priya: Rs.5000', 'Priya: Rs.5000', 'Account -> Priya: Rs.5000'], caption: '`h, b = ...` only keeps the lines short. All three prints go through `__str__`.' },
          { label: 'Java', lang: 'java', file: 'Main.java', lines: JAVA_STR, output: ['Priya: Rs.5000'], caption: 'Java\'s `toString()` plays the role of `__str__`. Without it, Java prints the class name, `@` and a hash code, such as `BankAccount@1b6d3586`.' },
        ] },
      ],
      async run(s, a) {
        s.mark('tbl.2', null);
        s.hide('pk');
        OFF(s, [...CALL, ...ROWS]);
        s.setText('title', '__str__: the text a user should see');
        ON(s, ['strCode', 'accCard']);
        s.line('strCode', 10);
        await s.wait(800, a);
        s.line('strCode', 11);
        await s.wait(600, a);
        s.line('strCode', [6, 7, 8], 'good');
        ON(s, ['sa', 'strOut']);
        await s.wait(500, a);
        s.show('sNote');
      } },
    { short: '__repr__', kind: 'how',
      title: '`__repr__`: an exact text for developers',
      body: [
        '`__repr__` returns the developer\'s view of the object: exact and unambiguous. A good one looks like the code that would rebuild the object, such as `BankAccount(\'Priya\', 5000)`.',
        'Python uses it where developers look: the `repr()` function, the interactive shell, the debugger, and the items inside a list or a dictionary. That is why printing a list of accounts shows each item\'s `__repr__`, not its `__str__`.',
      ],
      blocks: [
        { type: 'code', file: 'bank_repr.py', lines: REPR_LINES, output: ['Priya: Rs.5000', "BankAccount('Priya', 5000)", "[BankAccount('Priya', 5000)]"], caption: '`{h!r}` inserts `repr(h)`, so the name keeps its quotes: `\'Priya\'`. A list prints every item with `__repr__`: `print([acc1, acc2])` would show both accounts that way.' },
        { type: 'callout', tone: 'note', text: 'In the `>>>` shell, typing `acc1` and pressing Enter shows `repr(acc1)`; `print(acc1)` shows `str(acc1)`.' },
      ],
      async run(s, a) {
        s.line('strCode', null);
        OFF(s, STR);
        s.setText('title', 'Two readers, two texts');
        ON(s, ['uNode', 'uCode']);
        await s.wait(400, a);
        ON(s, ['ua', 'uOut']);
        await s.wait(800, a);
        ON(s, ['dNode', 'dCode1']);
        await s.wait(400, a);
        ON(s, ['da1', 'dOut1']);
        await s.wait(600, a);
        s.show('dCode2');
        await s.wait(400, a);
        ON(s, ['da2', 'dOut2']);
      } },
    { short: 'str vs repr', kind: 'compare',
      title: '`__str__` vs `__repr__`, and the fallback rule',
      body: [
        'Here is the difference in one line: `__str__` is for users and should be readable; `__repr__` is for developers and should be exact. `print()` and `str()` use `__str__`; `repr()`, the shell and containers use `__repr__`.',
        'If a class has no `__str__`, Python falls back to `__repr__`. The reverse never happens. So if you write only one, write `__repr__`.',
      ],
      blocks: [
        { type: 'table', head: ['', '`__str__`', '`__repr__`'], rows: [
          ['Written for', 'End users', 'Developers (debugging, logs)'],
          ['Goal', 'Readable, friendly', 'Exact; ideally code that rebuilds the object'],
          ['Used by', '`print(x)`, `str(x)`, f-strings', '`repr(x)`, the `>>>` shell, items in lists and dicts'],
          ['Example', '`Priya: Rs.5000`', "`BankAccount('Priya', 5000)`"],
          ['If missing', 'Falls back to `__repr__`', '`<__main__.X object at 0x...>`'],
        ] },
        { type: 'code', file: 'only_repr.py', lines: ['class Point:', '    def __init__(self, x, y):', '        self.x = x', '        self.y = y', '', '    def __repr__(self):', '        x, y = self.x, self.y', '        return f"Point({x}, {y})"', '', 'p = Point(2, 3)', 'print(p)', 'print(str(p))', 'print(repr(p))'], output: ['Point(2, 3)', 'Point(2, 3)', 'Point(2, 3)'], caption: 'Only `__repr__` is written, so `print` and `str` fall back to it.' },
        { type: 'callout', tone: 'tip', text: 'Write `__repr__` for every class you make; add `__str__` when end users need a friendlier text.' },
      ],
      async run(s, a) {
        OFF(s, REPR);
        s.setText('title', 'Which text does print() use?');
        ON(s, ['f0', 'g0', 'f1']);
        await s.wait(600, a);
        ON(s, ['g1', 'f1y']);
        await s.wait(600, a);
        ON(s, ['g2', 'f2']);
        await s.wait(500, a);
        ON(s, ['g3', 'f2y']);
        await s.wait(500, a);
        ON(s, ['g4', 'f3']);
        await s.wait(500, a);
        s.show('fNote');
      } },
    { short: 'len and ==', kind: 'how',
      title: '`__len__` and `__eq__`: size and equal values',
      body: [
        '`__len__` returns a whole number, zero or more, and makes `len(cart)` work. `__eq__` decides what equal means; without it, `==` checks identity, like `is` in Lesson 4.',
        'With `__eq__` comparing the items, `c1 == c2` is `True`, while `c1 is c2` stays `False`: still two objects. One side effect: defining `__eq__` sets `__hash__` to `None`, so these carts cannot go into a set or be dictionary keys.',
      ],
      blocks: [
        { type: 'code', file: 'cart.py', lines: CART_LINES, output: ['2', 'True False', 'False', "TypeError unhashable type: 'Cart'"], caption: '`isinstance(other, Cart)` checks the type (Lesson 15). Returning `NotImplemented` tells Python "I cannot compare with that", so `c1 == "pen"` is simply `False`.' },
        { type: 'callout', tone: 'java', text: 'In Java, `==` on objects compares references (like Python\'s `is`) and `equals()` compares values (like `__eq__`). Oracle\'s rule: if you override `equals()`, override `hashCode()` as well.' },
      ],
      async run(s, a) {
        OFF(s, FLOW);
        s.setText('title', '__len__ and __eq__');
        ON(s, ['e1', 'e2']);
        await s.wait(500, a);
        for (const [k, m] of [['k1', 'good'], ['k2', 'good'], ['k3', 'hl'], ['k4', 'bad']]) {
          s.show(k); s.mark(k, m);
          await s.wait(600, a);
        }
        s.show('kNote');
      } },
    { short: '__lt__', kind: 'how',
      title: '`__lt__`: teach Python how to sort your objects',
      body: [
        '`sorted()` and `list.sort()` compare items with the less-than sign only. So one method, `__lt__`, is enough to sort your objects. Here one student is less than another when their marks are lower.',
        'Python asks: is Diya less than Aarav? That calls `__lt__`, which compares 35 with 72 and returns `True`, so Diya goes first. Without `__lt__`, sorting students raises a `TypeError`.',
      ],
      blocks: [
        { type: 'code', file: 'students.py', lines: SORT_LINES, output: ['Diya 35', 'Aarav 72', 'Kabir 88'] },
        { type: 'callout', tone: 'tip', text: 'Without `__lt__` you get `TypeError: \'<\' not supported between instances of \'Student\' and \'Student\'`. For a one-off order, `sorted(students, key=lambda s: s.marks)` works with no dunder at all.' },
        { type: 'callout', tone: 'java', text: 'Java: implement `Comparable<Student>` and its `compareTo()` method to give `Collections.sort()` a natural order.' },
      ],
      async run(s, a) {
        ['k1', 'k2', 'k3', 'k4'].forEach(k => s.mark(k, null));
        OFF(s, EQ);
        s.setText('title', 'sorted() only needs __lt__');
        s.at('sA', [230, 400]); s.at('sD', [400, 400]); s.at('sK', [570, 400]);
        ON(s, [...STU, 'cmp']);
        await s.wait(700, a);
        s.hl('sD'); s.hl('sA');
        s.show('ask');
        await s.wait(900, a);
        await Promise.all([
          s.move('sD', [[400, 400], [315, 450], [230, 400]], 1400, a),
          s.move('sA', [[230, 400], [315, 350], [400, 400]], 1400, a),
        ]);
        s.hl('sD', false); s.hl('sA', false);
        ON(s, ['sOrder', 'sortNote']);
      } },
    { short: 'Mistakes', kind: 'mistake',
      title: 'Common mistakes with dunder methods',
      body: [
        'The most common bug is printing inside `__str__` instead of returning a string. The method then returns `None`, and `print()` fails with a `TypeError`.',
        'Two smaller ones: calling `cart.__len__()` by hand, which works but is not Python style, so write `len(cart)`; and forgetting that `__eq__` makes objects unhashable. Also, dunder names are not private: they end with two underscores, so there is no name mangling.',
      ],
      blocks: [
        { type: 'tabs', items: [
          { label: 'Wrong', file: 'wrong.py', lines: ['class Cart:', '    def __init__(self, items):', '        self.items = items', '', '    def __str__(self):', '        n = len(self.items)', '        print(f"Cart: {n} items")', '', 'try:', '    print(Cart(["pen", "book"]))', 'except TypeError as e:', '    print("Error:", type(e).__name__)'], output: ['Cart: 2 items', 'Error: TypeError'], caption: '`__str__` printed its text and returned `None`, so `print()` failed. Python\'s message: "__str__ returned non-string (type NoneType)".' },
          { label: 'Right', file: 'right.py', lines: ['class Cart:', '    def __init__(self, items):', '        self.items = items', '', '    def __str__(self):', '        n = len(self.items)', '        return f"Cart: {n} items"', '', 'print(Cart(["pen", "book"]))'], output: ['Cart: 2 items'], caption: 'Return the string; Python prints it.' },
        ] },
        { type: 'callout', tone: 'mistake', text: 'Using `print()` inside `__str__` or `__repr__`. Both must **return** a string.' },
        { type: 'callout', tone: 'note', text: 'Name mangling (Lesson 8) applies only to names that start with two underscores and do **not** end with two. `__len__` is a normal public method name.' },
      ],
      async run(s, a) {
        s.hl('sD', false); s.hl('sA', false);
        OFF(s, SORT);
        s.setText('title', 'Mistakes to avoid');
        for (const k of [1, 2, 3]) {
          s.show('x' + k);
          await s.wait(500, a);
          ON(s, ['m' + k, 'x' + k + 'r']);
          await s.wait(600, a);
        }
        ON(s, ['xFix', 'xPriv']);
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "What are magic methods?"',
      body: [
        'Start with the definition, then show two or three examples of Python calling them: `print()` uses `__str__`, `len()` uses `__len__`, `sorted()` uses `__lt__`. Most interviewers then ask how `__str__` differs from `__repr__`, so keep that answer ready.',
        'If the interview is in Java, map them: `toString()` and `equals()` play the same roles.',
      ],
      blocks: [
        { type: 'say', title: 'Definition', text: 'Magic methods, also called dunder methods, are special methods whose names start and end with two underscores, like __init__, __str__ and __len__. Python calls them automatically when you use built-in functions and operators on an object.' },
        { type: 'say', title: '30-second answer', text: 'Dunder methods let my own classes work with Python\'s built-in syntax. I never call them directly: when I write len(cart), Python calls cart.__len__(); print(acc) calls acc.__str__(); a == b calls a.__eq__(b); and sorted() uses __lt__. The two most common are __str__, a readable text for users, and __repr__, an exact text for developers that ideally looks like code to rebuild the object. If only __repr__ is defined, print falls back to it.' },
        { type: 'qa', items: [
          { q: 'What is the difference between `__str__` and `__repr__`?', a: '`__str__` is a readable text for end users, used by `print()`, `str()` and f-strings. `__repr__` is an exact text for developers, used by `repr()`, the shell, debuggers and items inside containers; ideally it looks like code that rebuilds the object. If only `__repr__` exists, `print()` uses it.' },
          { q: 'What if a class defines only `__str__`?', a: '`print()` uses it, but `repr()`, the shell and lists still show the default `<__main__.X object at 0x...>`. The fallback only goes from `__str__` to `__repr__`.' },
          { q: 'What does `==` do if `__eq__` is not defined?', a: 'It compares identity, the same as `is`: two separate objects are never equal, even with the same data.' },
          { q: 'Why does defining `__eq__` make objects unhashable?', a: 'Equal objects must have equal hashes, and Python cannot know which fields your `__eq__` uses, so it sets `__hash__` to `None`. If you need sets or dict keys, define `__hash__` from the same fields, for objects whose fields do not change.' },
          { q: 'Which dunder does `sorted()` need?', a: 'Only `__lt__`, because the sort compares with `<`. Or pass `key=` and skip the dunder.' },
          { q: 'Is `__init__` a magic method?', a: 'Yes. Python calls it right after the object is created, to set up its attributes (Lesson 5).' },
          { q: 'What are the Java equivalents?', a: '`toString()` for `__str__`; `equals()` with `hashCode()` for `__eq__` with `__hash__`; `compareTo()` from `Comparable` for `__lt__`. Java has no separate `__repr__`.' },
        ] },
      ],
      async run(s, a) {
        OFF(s, MIS);
        s.setText('title', 'The 30-second answer');
        s.show('say');
        for (const b of ['st1', 'st2', 'st3', 'st4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'Dunder methods are the hooks Python calls when you use built-in syntax on your objects. `__str__` gives users a readable text and `__repr__` gives developers an exact one; with only `__repr__`, print uses it.',
        '`__len__` powers `len()`, `__eq__` powers `==` and turns off hashing, and `__lt__` is all that `sorted()` needs. Operators like plus come next, in Lesson 12.',
      ],
      blocks: [
        { type: 'checklist', items: [
          '**Dunder (magic) methods**: methods named like `__len__` that **Python calls for you** when you use built-in syntax.',
          '`__str__` = readable text for users (`print`, `str`); `__repr__` = exact text for developers (`repr`, the shell, lists). Only `__repr__`? `print` uses it.',
          '`__len__` → `len()`; `__eq__` → `==` (and it sets `__hash__` to `None`); `__lt__` → `sorted()`.',
          'Dunders must **return** their value (a string for `__str__`); never call them by hand.',
          'Java: `toString()`, `equals()` with `hashCode()`, `compareTo()`. Operators like `+`: Lesson 12.',
        ] },
      ],
      run(s) {
        OFF(s, STAIR);
        s.setText('title', 'Recap');
        ON(s, ['sum', 'tbl', ...ROWS, 'next']);
      } },
  ]),
});
})();

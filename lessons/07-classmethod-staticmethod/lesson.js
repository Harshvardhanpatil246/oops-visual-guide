/* Lesson 7: @classmethod vs @staticmethod.
 * Sources: notes/research/R2 (classmethod vs staticmethod: both Python lists and DataCamp; "Can you call the base class
 * method without creating an instance?": 3 of 16 lists; "Can we override the static method?": 3 of 4 Java lists;
 * "Why the main() method is static?": Tpoint Tech Core Java), R1 (HCLTech GET 2023: "Static method in Java"),
 * R3 (IBPS SO 2022 Q49, ISRO CSE 2026 Q67, UGC NET Nov 2017 Q14; Java pattern P15, static method hiding),
 * R4 (misconception M10 "static methods can be overridden"). Every program here was run.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));
const OFF = (s, ids) => ids.forEach(i => s.hide(i));

const S1 = ['b1a', 'b1b', 'b1c', 'j1', 'j2', 'j3', 'w4', 'w5'];
const BLK = ['bI', 'bC', 'bS'];
const S2 = [...BLK, 'pI', 'pC', 'pS', 'aI', 'aC', 'q2'];
const S3 = ['g3', 't3a', 't3b', 't3c', 't3d'];
const S4 = ['code4', 'k4', 'r4', 'ar4', 't4a', 't4b', 'pk4'];
const S5 = ['code5', 'pb1', 'pb2', 'pb3', 'pl1', 'pl2', 'pl3', 't5a', 't5b', 't5c', 't5d'];
const S6 = ['kA', 'kS', 'ext6', 'oa', 'ob', 'f6a', 'f6b', 't6a', 't6b', 't6c'];
const S7 = ['g7', 'd1', 'd2', 'd3', 'd4'];
const S8 = [...BLK, 'say8', 'u1', 'u2', 'u3', 'u4'];
const S9 = ['cP', 'cQ', 'ext9', 'sr', 'ref9', 'oq', 'c1', 'c2', 'c3'];

const FACTORY = [
  'class BankAccount:',
  '    def __init__(self, holder, balance):',
  '        self.holder = holder',
  '        self.balance = balance',
  '',
  '    @classmethod',
  '    def from_string(cls, text):',
  '        holder, amount = text.split(",")',
  '        return cls(holder, int(amount))',
  '',
  'r = BankAccount.from_string("Rahul,800")',
  'print(r.holder, r.balance)',
];
const PAN = [
  'class BankAccount:',
  '    @staticmethod',
  '    def is_valid_pan(text):',
  '        return (len(text) == 10',
  '                and text[:5].isalpha()',
  '                and text[5:9].isdigit()',
  '                and text[9].isalpha()',
  '                and text.isupper())',
  '',
  'print(BankAccount.is_valid_pan("ABCDE1234F"))',
  'print(BankAccount.is_valid_pan("ABC123"))',
];
const HIDING = [
  'class P {',
  '    int x = 10;',
  '    static void who() {',
  '        System.out.println("P.who");',
  '    }',
  '    void me() {',
  '        System.out.println("P.me");',
  '    }',
  '}',
  '',
  'class Q extends P {',
  '    int x = 20;',
  '    static void who() {',
  '        System.out.println("Q.who");',
  '    }',
  '    void me() {',
  '        System.out.println("Q.me");',
  '    }',
  '}',
  '',
  'public class Main {',
  '    public static void main(String[] a) {',
  '        P r = new Q();',
  '        r.who();  // static: hidden',
  '        r.me();   // overridden',
  '        System.out.println(r.x);',
  '    }',
  '}',
];

OOP.lesson({
  id: 'classmethod-staticmethod',
  summary: 'The three kinds of method in Python: instance methods get self, class methods get cls, static methods get nothing. Alternative constructors, helpers, the subclass difference, and Java\u2019s static methods.',
  minutes: 14,
  askedAs: [
    { q: '"What is the difference between staticmethod and classmethod?"', src: 'GeeksforGeeks Python OOP Interview Questions Q17; also PYnative Q5 and DataCamp Q49 (on both Python lists)' },
    { q: '"Can you call the base class method without creating an instance?"', src: 'Edureka "Top 50 OOPs Interview Questions" Q8; the same wording on PrepInsta Q15 (3 of 16 lists)' },
    { q: '"Static method in Java"', src: 'HCLTech GET 2023 interview experience (GeeksforGeeks)' },
    { q: '"Can we override the static method?"', src: 'Tpoint Tech Core Java Interview Questions Q79; asked on 3 of 4 Java lists' },
  ],
  goals: [
    { text: 'Why some methods should not need an object', step: 1 },
    { text: 'Instance vs class vs static methods: self, cls or nothing', step: 2 },
    { text: 'Alternative constructors with @classmethod, helpers with @staticmethod', step: 4 },
    { text: 'The deciding difference: cls follows the subclass', step: 6 },
    { text: 'Java static methods, the static main, and hiding', step: 9 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // 1: three jobs
    s.block('b1a', 150, 225, { w: 150, d: 80, h: 30, dir: 'fall', label: 'deposit()', size: 14, side: 'needs one account' });
    s.block('b1b', 400, 225, { w: 150, d: 80, h: 30, dir: 'fall', label: 'from_string()', size: 14, side: 'no account yet' });
    s.block('b1c', 650, 225, { w: 150, d: 80, h: 30, dir: 'fall', label: 'is_valid_pan()', size: 14, side: 'needs no account' });
    s.tag('j1', 150, 330, 'Add Rs. 500 to Priya', 'plain');
    s.tag('j2', 400, 330, 'Build one from "Rahul,800"', 'plain');
    s.tag('j3', 650, 330, 'Check "ABCDE1234F"', 'plain');
    s.tag('w4', 400, 420, 'Only the first job needs an existing object', 'bad');
    s.tag('w5', 400, 480, 'Python has a kind of method for each job', 'accent');
    // 2: what each kind receives
    s.block('bI', 150, 225, { w: 150, d: 80, h: 30, dir: 'fall', label: 'instance method', size: 14, side: 'first param: self' });
    s.block('bC', 400, 225, { w: 150, d: 80, h: 30, dir: 'fall', tone: 'accent', label: '@classmethod', size: 14, side: 'first param: cls' });
    s.block('bS', 650, 225, { w: 150, d: 80, h: 30, dir: 'fall', tone: 'dark', label: '@staticmethod', size: 14, side: 'no extra param' });
    s.obj('pI', 150, 405, { name: 'acc', cls: 'BankAccount', fields: [['holder', '"Priya"'], ['balance', '5000']] });
    s.cls('pC', 400, 395, { name: 'BankAccount' });
    s.tag('pS', 650, 395, 'nothing', 'plain');
    s.arrow('aI', 'pI', 'bI', { kind: 'flow', label: 'self' });
    s.arrow('aC', 'pC', 'bC', { kind: 'flow', label: 'cls' });
    s.tag('q2', 400, 500, 'Python passes that first argument for you', 'plain');
    // 3: calling on an object or on the class
    s.grid('g3', 400, 70, { cols: ['Call', 'instance method', '@classmethod', '@staticmethod'], w: [180, 190, 190, 180], rh: 34, rows: [
      ['acc.m()', 'self = acc', 'cls = BankAccount', 'nothing extra'],
      ['BankAccount.m()', 'TypeError: no self', 'cls = BankAccount', 'nothing extra'],
      ['Can use', 'object + class data', 'class data', 'only its arguments'],
    ] });
    s.tag('t3a', 400, 262, 'BankAccount.show()', 'code');
    s.tag('t3b', 400, 306, "TypeError: BankAccount.show() missing 1 required positional argument: 'self'", 'bad');
    s.tag('t3c', 400, 350, 'BankAccount.show(acc) works: you pass the object yourself', 'plain');
    s.tag('t3d', 400, 420, 'Class and static methods need no object: BankAccount.kind()', 'good');
    // 4: classmethod as an alternative constructor
    s.code('code4', 200, 290, { lines: FACTORY, title: 'factory.py', size: 12.5 });
    s.cls('k4', 590, 115, { name: 'BankAccount', methods: ['__init__(self, holder, balance)', { t: 'from_string(cls, text)', st: true }] });
    s.obj('r4', 590, 330, { name: 'r', cls: 'BankAccount', fields: [['holder', '"Rahul"'], ['balance', '800']] });
    s.arrow('ar4', 'k4', 'r4', { kind: 'flow', label: 'cls("Rahul", 800)' });
    s.packet('pk4', '"Rahul,800"');
    s.tag('t4a', 590, 430, 'cls is BankAccount, so cls(...) runs __init__', '');
    s.tag('t4b', 590, 478, 'An alternative constructor (a factory method)', 'accent');
    // 5: staticmethod helper
    s.code('code5', 210, 280, { lines: PAN, title: 'pan.py', size: 12 });
    s.bar('pb1', 512, 180, 110, 34, 'ABCDE', 'accent');
    s.bar('pb2', 626, 180, 90, 34, '1234', 'cream');
    s.bar('pb3', 700, 180, 40, 34, 'F', 'accent');
    s.tag('pl1', 512, 224, '5 letters', 'plain');
    s.tag('pl2', 626, 224, '4 digits', 'plain');
    s.tag('pl3', 700, 224, '1 letter', 'plain');
    s.tag('t5a', 600, 295, 'No self, no cls: it uses only its argument', 'accent');
    s.tag('t5b', 600, 342, 'Called on the class, before any account exists', 'plain');
    s.tag('t5c', 600, 392, 'prints True, then False', 'code');
    s.tag('t5d', 600, 465, 'Kept in the class: it is about accounts', 'note');
    // 6: subclass: cls follows it, a static method does not
    s.cls('kA', 400, 120, { name: 'Account', methods: ['__init__(self, holder)', { t: 'open(cls, holder)', st: true }, { t: 'open_static(holder)', st: true }] });
    s.cls('kS', 400, 275, { name: 'SavingsAccount' });
    s.arrow('ext6', 'kS', 'kA', { kind: 'extends' });
    s.obj('oa', 170, 420, { name: 'a', cls: 'SavingsAccount', fields: [['holder', '"Priya"']] });
    s.obj('ob', 630, 420, { name: 'b', cls: 'Account', fields: [['holder', '"Rahul"']] });
    s.arrow('f6a', 'kS', 'oa', { kind: 'flow', label: 'open(): cls = SavingsAccount' });
    s.arrow('f6b', 'kS', 'ob', { kind: 'flow', label: 'open_static(): Account(...)' });
    s.tag('t6a', 170, 485, 'a is a SavingsAccount', 'good');
    s.tag('t6b', 630, 485, 'b is a plain Account', 'bad');
    s.tag('t6c', 400, 520, 'Factories should be class methods', 'accent');
    // 7: three-way comparison
    s.grid('g7', 400, 62, { cols: ['', 'instance method', '@classmethod', '@staticmethod'], w: [150, 200, 200, 200], rh: 31, rows: [
      ['First parameter', 'self (the object)', 'cls (the class)', 'none'],
      ['Call it on', 'an object', 'the class or an object', 'the class or an object'],
      ['Can use', 'object + class data', 'class data', 'only its arguments'],
      ['Knows subclass?', 'yes (through self)', 'yes (through cls)', 'no'],
      ['Typical use', 'deposit()', 'from_string(), counters', 'is_valid_pan()'],
      ['In Java', 'normal method', 'no equivalent', 'static method'],
    ] });
    s.tag('d1', 400, 330, 'Needs one object\u2019s data?  ->  instance method', '');
    s.tag('d2', 400, 376, 'Needs the class, or builds objects?  ->  @classmethod', '');
    s.tag('d3', 400, 422, 'Needs neither, but belongs with the class?  ->  @staticmethod', '');
    s.tag('d4', 400, 478, 'Not about the class at all? Keep it a plain function outside', 'plain');
    // 8: interview
    s.tag('say8', 400, 88, '"self gets the object, cls gets the class, static gets nothing"', 'big');
    s.tag('u1', 150, 320, 'one object\u2019s data', 'plain');
    s.tag('u2', 400, 320, 'factories, class data', 'plain');
    s.tag('u3', 650, 320, 'helpers', 'plain');
    s.tag('u4', 400, 420, 'Only cls knows which class it was called on', 'accent');
    // 9: Java: static methods are hidden, not overridden
    s.cls('cP', 220, 135, { name: 'P', methods: [{ t: '+ who()', st: true }, '+ me()'], w: 130 });
    s.cls('cQ', 220, 330, { name: 'Q', methods: [{ t: '+ who()', st: true }, '+ me()'], w: 130 });
    s.arrow('ext9', 'cQ', 'cP', { kind: 'extends' });
    s.slot('sr', 560, 135, 'P r', '', { ref: true });
    s.obj('oq', 560, 330, { name: '', cls: 'Q' });
    s.arrow('ref9', 'sr.v', 'oq', { kind: 'ref' });
    s.tag('c1', 560, 420, 'r.who()  ->  P.who   (static: by the type P)', 'code');
    s.tag('c2', 560, 462, 'r.me()  ->  Q.me   (instance: by the object)', 'code');
    s.tag('c3', 400, 515, 'Java static methods are hidden, never overridden', 'accent');
    // 10: recap
    s.tag('sum', 400, 478, 'self = the object  \u00b7  cls = the class  \u00b7  static = nothing', 'accent');
    s.tag('next', 400, 518, 'Next: Lesson 8, Access Control', 'plain');
  },
  steps: [
    { short: 'No object', kind: 'why',
      title: 'Not every method needs an object',
      body: [
        'So far every method was an **instance method**: it gets the object as `self` and works on that object\u2019s data, like `deposit` adding money to Priya\u2019s balance.',
        'But some jobs belong to the class, not to one object. Building an account from a line of text like "Rahul,800" happens **before** the object exists. Checking that a PAN number has the right format needs **no account at all**. Python has two more kinds of method for these jobs.',
      ],
      blocks: [
        { type: 'callout', tone: 'note', text: 'You used `@classmethod` in Lesson 5 for an alternative constructor, and you met class attributes like `Student.count` in Lesson 6. This lesson explains how class methods work, and how they differ from `@staticmethod`.' },
      ],
      async run(s, a) {
        s.setText('title', 'Three jobs: which ones need an object?');
        s.show('title');
        for (const k of ['a', 'b', 'c']) { ON(s, ['b1' + k, 'j' + { a: 1, b: 2, c: 3 }[k]]); await s.wait(500, a); }
        s.mark('b1a', 'good');
        s.show('w4');
        await s.wait(800, a);
        s.show('w5');
      } },
    { short: 'Three kinds', kind: 'concept',
      title: 'Three kinds of method: self, cls, or nothing',
      body: [
        'An **instance method** gets the object as its first parameter, `self`. A **class method**, marked with `@classmethod`, gets the **class** itself as its first parameter, named `cls` by convention.',
        'A **static method**, marked with `@staticmethod`, gets **nothing extra**: it is a plain function that lives inside the class. In every case Python passes that first argument for you; you never write it in the call.',
      ],
      blocks: [
        { type: 'code', file: 'kinds.py', lines: ['class BankAccount:', '    rate = 4             # class data', '', '    def __init__(self, holder):', '        self.holder = holder  # object', '', '    def show(self):', '        print("Account of", self.holder)', '', '    @classmethod', '    def get_rate(cls):', '        return cls.rate', '', '    @staticmethod', '    def is_valid_pan(text):', '        return len(text) == 10', '', 'acc = BankAccount("Priya")', 'acc.show()', 'print(BankAccount.get_rate())', 'pan = "ABCDE1234F"', 'print(BankAccount.is_valid_pan(pan))'], output: ['Account of Priya', '4', 'True'], caption: 'The decorator line (`@classmethod`, `@staticmethod`) above `def` tells Python what to pass. Step 5 writes the full PAN check.' },
        { type: 'callout', tone: 'tip', text: '`self` and `cls` are names chosen by convention, not keywords. Always use them: every Python reader expects them.' },
      ],
      async run(s, a) {
        OFF(s, S1);
        s.mark('b1a', null);
        s.setText('title', 'What does each kind of method receive?');
        ON(s, BLK);
        await s.wait(600, a);
        ON(s, ['pI', 'aI']);
        await s.wait(700, a);
        ON(s, ['pC', 'aC']);
        await s.wait(700, a);
        ON(s, ['pS', 'q2']);
      } },
    { short: 'Calling', kind: 'how',
      title: 'Calling them: on an object or on the class',
      body: [
        'Class methods and static methods can be called **on the class itself**, with no object: `BankAccount.kind()`. They also work on an object; a class method called on an object still gets the class as `cls`.',
        'An instance method needs an object. Call it on the class with no object, `BankAccount.show()`, and Python raises a `TypeError`, because nothing can be passed as `self`.',
      ],
      blocks: [
        { type: 'code', file: 'calls.py', lines: ['class BankAccount:', '    def __init__(self, holder):', '        self.holder = holder', '', '    def show(self):', '        print("show gets", self.holder)', '', '    @classmethod', '    def kind(cls):', '        print("kind gets", cls.__name__)', '', '    @staticmethod', '    def info():', '        print("info gets nothing")', '', 'acc = BankAccount("Priya")', 'acc.show()', 'acc.kind()', 'BankAccount.kind()', 'acc.info()', 'BankAccount.info()', 'try:', '    BankAccount.show()', 'except TypeError as e:', '    print(type(e).__name__)'], output: ['show gets Priya', 'kind gets BankAccount', 'kind gets BankAccount', 'info gets nothing', 'info gets nothing', 'TypeError'], caption: 'The full message is `BankAccount.show() missing 1 required positional argument: \'self\'`. `cls.__name__` is the class\u2019s name as text.' },
        { type: 'callout', tone: 'insight', text: 'Recall Lesson 3: `acc.show()` really runs `BankAccount.show(acc)`. So an instance method *can* be called through the class, if you pass the object yourself.' },
      ],
      async run(s, a) {
        OFF(s, S2);
        s.setText('title', 'Who can be called without an object?');
        s.show('g3');
        for (const c of [1, 2, 3]) { s.col('g3', c, 'hl'); await s.wait(700, a); s.col('g3', c, null); }
        ON(s, ['t3a', 't3b']);
        await s.wait(900, a);
        s.show('t3c');
        await s.wait(700, a);
        s.show('t3d');
      } },
    { short: '@classmethod', kind: 'code',
      title: '@classmethod: another way to build objects',
      body: [
        'The most common use of a class method is an **alternative constructor**, also called a factory method. `from_string` receives the class as `cls`, splits the text, and returns a new object made by calling `cls`, which runs `__init__` as usual.',
        'Python has no constructor overloading (Lesson 5), so named class methods like this are how one class offers several ways to create objects. Class methods also suit class-level data, such as the counter from Lesson 6.',
      ],
      blocks: [
        { type: 'code', file: 'factory.py', lines: ['class BankAccount:', '    count = 0', '', '    def __init__(self, holder, balance):', '        self.holder = holder', '        self.balance = balance', '        BankAccount.count += 1', '', '    @classmethod', '    def from_string(cls, text):', '        holder, amount = text.split(",")', '        return cls(holder, int(amount))', '', '    @classmethod', '    def total(cls):', '        return cls.count', '', 'p = BankAccount("Priya", 5000)', 'r = BankAccount.from_string("Rahul,800")', 'print(r.holder, r.balance)', 'print(BankAccount.total())'], output: ['Rahul 800', '2'], caption: '`from_string` builds an object; `total` reads class-level data. Neither needs an existing account.' },
        { type: 'code', file: 'builtin.py', lines: ['print(dict.fromkeys(["a", "b"], 0))', 'print(int.from_bytes(b"\\x01\\x00", "big"))'], output: ["{'a': 0, 'b': 0}", '256'], caption: 'Python itself uses class methods as alternative constructors: `dict.fromkeys` and `int.from_bytes`.' },
      ],
      async run(s, a) {
        OFF(s, S3);
        s.setText('title', 'from_string gets the class and builds an object');
        ON(s, ['code4', 'k4']);
        s.line('code4', [6, 7]);
        s.mark('k4.m1', 'hl');
        await s.wait(900, a);
        s.line('code4', 11);
        s.at('pk4', [200, s.p('code4.L11')[1]]); s.show('pk4');
        await s.move('pk4', [[200, s.p('code4.L11')[1]], [400, 200], s.p('k4.m1')], 1300, a);
        s.line('code4', [8, 9]);
        await s.wait(800, a);
        s.hide('pk4');
        ON(s, ['ar4', 'r4']);
        s.mark('r4', 'new');
        s.show('t4a');
        await s.wait(800, a);
        s.line('code4', 12, 'good');
        s.show('t4b');
      } },
    { short: '@staticmethod', kind: 'code',
      title: '@staticmethod: a helper that belongs with the class',
      body: [
        'A **static method** is for a helper that is about the class\u2019s topic but needs neither an object nor the class. `is_valid_pan` checks that a PAN has five letters, four digits and one letter, all in capitals. It uses only its argument.',
        'We keep it in `BankAccount` because it belongs with accounts, and we can call it before any account exists. `__init__` can use it too, to refuse a bad PAN.',
      ],
      blocks: [
        { type: 'code', file: 'pan.py', lines: ['class BankAccount:', '    def __init__(self, holder, pan):', '        if not self.is_valid_pan(pan):', '            raise ValueError("bad PAN")', '        self.holder = holder', '        self.pan = pan', '', '    @staticmethod', '    def is_valid_pan(text):', '        return (len(text) == 10', '                and text[:5].isalpha()', '                and text[5:9].isdigit()', '                and text[9].isalpha()', '                and text.isupper())', '', 'good, bad = "ABCDE1234F", "ABC123"', 'print(BankAccount.is_valid_pan(good))', 'print(BankAccount.is_valid_pan(bad))', 'acc = BankAccount("Priya", good)', 'print(acc.holder, acc.pan)', 'try:', '    BankAccount("Rahul", "12345")', 'except ValueError as e:', '    print(type(e).__name__, e)'], output: ['True', 'False', 'Priya ABCDE1234F', 'ValueError bad PAN'], caption: '`ABCDE1234F` is a made-up PAN in the right format. Inside the class, `self.is_valid_pan(...)` and `BankAccount.is_valid_pan(...)` both work; either way the method gets no `self` and no `cls`.' },
        { type: 'callout', tone: 'warning', text: 'Inside a static method there is no `self` and no `cls`. Writing `self.x` there gives `NameError: name \'self\' is not defined`. If the method needs class data, make it a class method instead.' },
      ],
      async run(s, a) {
        OFF(s, S4);
        s.line('code4', null);
        ['k4.m1', 'r4'].forEach(p => s.mark(p, null));
        s.setText('title', 'is_valid_pan needs neither an object nor the class');
        s.show('code5');
        s.line('code5', [2, 3]);
        await s.wait(800, a);
        s.line('code5', [4, 5, 6, 7, 8]);
        ON(s, ['pb1', 'pl1']);
        await s.wait(500, a);
        ON(s, ['pb2', 'pl2']);
        await s.wait(500, a);
        ON(s, ['pb3', 'pl3']);
        await s.wait(700, a);
        s.show('t5a');
        s.line('code5', [10, 11], 'good');
        ON(s, ['t5b', 't5c']);
        await s.wait(800, a);
        s.show('t5d');
      } },
    { short: 'Subclass', kind: 'example',
      title: 'With inheritance: cls follows the subclass',
      body: [
        'Here is the real difference between the two. `SavingsAccount` is a child of `Account`: it **inherits** all its methods (Lesson 15 explains inheritance). Call the class method `open` on `SavingsAccount`, and `cls` is `SavingsAccount`, so you get a savings account.',
        'The static method has no `cls`, so it must name `Account` itself, and it builds a plain `Account` even when called on the child. That is why factories are class methods.',
      ],
      blocks: [
        { type: 'code', file: 'subclass.py', lines: ['class Account:', '    def __init__(self, holder):', '        self.holder = holder', '', '    @classmethod', '    def open(cls, holder):', '        return cls(holder)', '', '    @staticmethod', '    def open_static(holder):', '        return Account(holder)', '', 'class SavingsAccount(Account):', '    pass', '', 'a = SavingsAccount.open("Priya")', 'b = SavingsAccount.open_static("Rahul")', 'print(type(a).__name__)', 'print(type(b).__name__)'], output: ['SavingsAccount', 'Account'], caption: '`class SavingsAccount(Account)` means "a SavingsAccount is an Account". `pass` means the child adds nothing new yet.' },
      ],
      async run(s, a) {
        OFF(s, S5);
        s.line('code5', null);
        s.setText('title', 'Called on the child class: what gets built?');
        ON(s, ['kA', 'kS', 'ext6']);
        await s.wait(800, a);
        s.mark('kA.m1', 'hl');
        ON(s, ['f6a', 'oa']);
        s.mark('oa', 'good');
        s.show('t6a');
        await s.wait(1000, a);
        s.mark('kA.m1', null);
        s.mark('kA.m2', 'hl');
        ON(s, ['f6b', 'ob']);
        s.mark('ob', 'bad');
        s.show('t6b');
        await s.wait(900, a);
        s.mark('kA.m2', null);
        s.show('t6c');
      } },
    { short: 'Compare', kind: 'compare',
      title: 'Instance vs class vs static method: which one to use',
      body: [
        'Choose by asking what the method needs. If it needs one object\u2019s data, write an instance method. If it needs the class, to build objects or to read and change class-level data, write a class method.',
        'If it needs neither, but belongs with the class, write a static method. A function that has nothing to do with the class can simply stay outside it, as a plain function.',
      ],
      blocks: [
        { type: 'table', head: ['Method', 'Gets', 'Use it for'], rows: [
          ['Instance method', '`self`: the object', 'Work on one object\u2019s data: `deposit()`'],
          ['`@classmethod`', '`cls`: the class', 'Factories (`from_string()`), class-level data'],
          ['`@staticmethod`', 'Nothing extra', 'A helper that belongs with the class: `is_valid_pan()`'],
        ] },
        { type: 'table', head: ['', '`@classmethod`', '`@staticmethod`'], rows: [
          ['No object needed?', 'Yes', 'Yes'],
          ['Class data', 'Through `cls`', 'Only by naming the class'],
          ['On a subclass', '`cls` is the subclass', 'Does not know it'],
          ['Has `self`?', 'No', 'No'],
        ], caption: 'The classmethod vs staticmethod question, in four rows.' },
      ],
      async run(s, a) {
        OFF(s, S6);
        s.setText('title', 'Instance vs class vs static method');
        s.show('g7');
        await s.wait(900, a);
        for (const d of ['d1', 'd2', 'd3', 'd4']) { s.show(d); await s.wait(500, a); }
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "classmethod vs staticmethod"',
      body: [
        'Begin with what each one receives: a class method gets the class as `cls`, a static method gets nothing. Then give one use of each: a factory like `from_string`, and a helper like `is_valid_pan`.',
        'Finish with the deciding point: a class method knows which class it was called on, even a subclass, while a static method does not. Mention that both can be called without creating an object.',
      ],
      blocks: [
        { type: 'say', title: 'Definition', text: 'A class method, marked with @classmethod, receives the class as its first argument, cls, so it can create objects and use class-level data. A static method, marked with @staticmethod, receives neither the object nor the class; it is a plain function kept inside the class.' },
        { type: 'say', title: '30-second answer', text: 'Python has three kinds of methods. An instance method gets the object as self and works on its data. A class method gets the class as cls; I use it for alternative constructors, like BankAccount.from_string, and for class-level data such as a counter. A static method gets nothing extra; I use it for a helper that belongs with the class, like is_valid_pan. Both class and static methods can be called on the class without an object. The key difference: a class method knows which class it was called on, so a factory called on a subclass builds the subclass; a static method does not.' },
        { type: 'qa', items: [
          { q: 'Can you call a method without creating an instance?', a: 'Yes, if it is a class method or a static method: `BankAccount.from_string("Rahul,800")`. An instance method needs an object, or you pass one yourself: `BankAccount.show(acc)`.' },
          { q: 'Why is a factory a class method and not a static method?', a: '`cls(...)` builds whatever class the method was called on, so `SavingsAccount.open()` returns a `SavingsAccount`. A static method must name one class and always builds that one.' },
          { q: 'Can a static method use class attributes?', a: 'Only by naming the class, like `BankAccount.rate`. It receives no `cls`, so it cannot tell which class called it.' },
          { q: 'Can a class method use instance attributes?', a: 'Not directly: it has no `self`. It can create an object with `cls(...)` and then use that object.' },
          { q: 'Is a static method the same as a plain function?', a: 'It behaves like one, but it lives inside the class and is called through it. Use it when the helper belongs with the class; otherwise keep a plain function.' },
          { q: 'Can static methods be overridden?', a: 'In Python a subclass can define its own static method with the same name, and normal lookup finds it. In Java static methods are not overridden, only hidden (step 9).' },
        ] },
      ],
      async run(s, a) {
        OFF(s, S7);
        s.setText('title', 'The 30-second answer');
        ON(s, ['say8', ...BLK]);
        await s.wait(700, a);
        for (const u of ['u1', 'u2', 'u3']) { s.show(u); await s.wait(400, a); }
        s.show('u4');
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: static methods in Java',
      body: [
        'Java has only one keyword here, **static**. A static method belongs to the class, has no `this`, and is called through the class name, like a Python static method. Java has no class method. `main` is static so the JVM can call it before any object exists.',
        'Static methods are **not overridden**. A child\u2019s static method with the same name only **hides** the parent\u2019s, and the type of the reference decides which one runs.',
      ],
      blocks: [
        { type: 'tabs', items: [
          { label: 'Hiding', lang: 'java', file: 'Main.java', lines: HIDING, output: ['P.who', 'Q.me', '10'], caption: '`r` has type `P` but points to a `Q`. The static `who()` is chosen by the type `P`; the instance `me()` by the object `Q`. Fields are not overridden either: `r.x` is 10.' },
          { label: 'static method', lang: 'java', file: 'Main.java', lines: ['class Student {', '    static int count = 0;', '', '    Student() {', '        count++;', '    }', '', '    static int total() { // no object', '        return count;', '    }', '}', '', 'public class Main {', '    public static void main(String[] a) {', '        new Student();', '        new Student();', '        int n = Student.total();', '        System.out.println(n);', '    }', '}'], output: ['2'] },
        ] },
        { type: 'callout', tone: 'java', title: 'Why is main() static?', text: 'The JVM starts a program by calling `main` before any object exists, so `main` must belong to the class. Inside a static method there is no `this`, so instance fields cannot be used directly: javac reports "non-static variable count cannot be referenced from a static context".' },
        { type: 'callout', tone: 'exam', title: 'Where it is tested (research, Dec 2026)', text: '**IBPS SO IT Officer** (2022 cycle, memory-based): the Java keyword for class-level members usable without an instance is **static**. **ISRO CSE 2026**: Java is not a pure OOP language because of primitive types, static members and the static `main`. **UGC NET CS** (November 2017): a virtual function cannot be static; C++ refuses `virtual static`. All three are in the bank.' },
      ],
      async run(s, a) {
        OFF(s, S8);
        s.setText('title', 'Java: P r = new Q(); which method runs?');
        ON(s, ['cP', 'cQ', 'ext9', 'sr', 'oq', 'ref9']);
        await s.wait(900, a);
        s.mark('cP.m0', 'hl');
        s.show('c1');
        await s.wait(1000, a);
        s.mark('cP.m0', null);
        s.mark('cQ.m1', 'hl');
        s.show('c2');
        await s.wait(900, a);
        s.show('c3');
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'An instance method gets the object as `self`; a class method gets the class as `cls`; a static method gets nothing extra. Class and static methods can be called on the class, with no object.',
        'Use class methods for alternative constructors and class-level data, because `cls` follows subclasses. Use static methods for helpers that belong with the class. In Java, static methods are hidden, never overridden.',
      ],
      blocks: [
        { type: 'checklist', items: [
          '**Instance method**: first parameter `self`, the object. Needs an object to call.',
          '**`@classmethod`**: first parameter `cls`, the class. For factories like `from_string()` and class-level data.',
          '**`@staticmethod`**: no `self`, no `cls`. For helpers like `is_valid_pan()` that belong with the class.',
          'Class and static methods can be called without an object: `BankAccount.from_string(...)`.',
          'Java: one keyword, **static** (like a Python static method); `main` is static; static methods are **hidden**, not overridden.',
        ] },
      ],
      run(s) {
        s.mark('cQ.m1', null);
        OFF(s, S9);
        s.setText('title', 'Recap: what does the method receive?');
        ON(s, [...S2, 'sum', 'next']);
        s.hide('q2');
      } },
  ],
});
})();

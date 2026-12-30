/* Lesson 9: Encapsulation: Getters, Setters and @property.
 * Sources: notes/research/R2 (What is encapsulation: #8, on 13 of 16 general lists, all 4 Java, all 3 C++ and both Python
 * lists; getters and setters #83: PrepInsta Q33, Final Round AI Q3/Q15; abstraction vs encapsulation 7 of 16),
 * R1 (encapsulation asked at 6 of 10 companies; "encapsulation vs data-hiding" at Wipro NTH 2022; data hiding at Infosys),
 * R3 (SEBI Grade A IT 2025 syllabus row "Abstraction, Encapsulation, Polymorphism, Inheritance"; UGC NET Unit 3;
 * IBPS SO 2024 Q11 abstraction-vs-encapsulation trap, PYQ #30). Lesson 1 step 3 promised that this lesson shows how
 * @property enforces checks. Every program here was run (Python 3.14, javac 21, g++ 14).
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));
const OFF = (s, ids) => ids.forEach(i => s.hide(i));
const CAPSULE = ['cap', 'data', 'mDep', 'mWd', 'mGet', 'lk1', 'lk2', 'lk3'];
const S1 = [...CAPSULE, 'me', 'aDep', 'aWd', 'pill', 'def1'];
const S2 = ['arOpen', 'arEnc', 'cmdOpen', 'oOpen', 'aOpen', 'resOpen', 'cmdEnc', 'gate', 'aEnc', 'oEnc', 'resEnc', 'inv'];
const S3 = ['clsAcc', 'me3', 'a3a', 'a3b', 'a3c', 'hide1', 'hide2'];
const S4 = ['c4', 'o4', 'g4', 's4', 'x4', 'n4'];
const S5 = ['c5', 'r1', 'r1b', 'r2', 'r2b', 'r3', 'r3b', 'o5'];
const S6 = ['cust', 'atm', 'vault', 'aAtm', 'aVault', 'map1', 'map2', 'atmRule'];
const S7 = ['ed', 'gp', 'cmpNote'];
const S8 = ['say9', 'st1', 'st2', 'st3', 'st4', 'sayTip'];
const OPTS = ['q1', 'q2', 'q3', 'q4', 'q5'];
const S9 = ['q', ...OPTS, 'qa', 'qw', 'qg'];

/* programs for the step cards (short lines); all run by check-code */
const WITHDRAW = [
  'class BankAccount:',
  '    def __init__(self, balance):',
  '        self._balance = balance',
  '',
  '    def withdraw(self, amount):',
  '        if amount > self._balance:',
  '            print("Refused: not enough")',
  '        else:',
  '            self._balance -= amount',
  '',
  '    def get_balance(self):',
  '        return self._balance',
  '',
  'acc = BankAccount(5000)',
  'acc.withdraw(9000)',
  'acc.withdraw(2000)',
  'print(acc.get_balance())',
];
const GETSET = [
  'class BankAccount:',
  '    def __init__(self, balance):',
  '        self._balance = balance',
  '',
  '    def get_balance(self):',
  '        return self._balance',
  '',
  '    def set_balance(self, value):',
  '        if value < 0:',
  '            raise ValueError("negative")',
  '        self._balance = value',
  '',
  'acc = BankAccount(5000)',
  'acc.set_balance(7000)',
  'print(acc.get_balance())',
  'try:',
  '    acc.set_balance(-900)',
  'except ValueError as e:',
  '    print("ValueError:", e)',
  'print(acc.get_balance())',
];
const JAVA_GETSET = [
  'class BankAccount {',
  '    private int balance;',
  '',
  '    public int getBalance() {',
  '        return balance;',
  '    }',
  '',
  '    public void setBalance(int value) {',
  '        if (value < 0) {',
  '            System.out.println("Refused");',
  '            return;',
  '        }',
  '        balance = value;',
  '    }',
  '}',
  '',
  'public class Main {',
  '    public static void main(String[] a) {',
  '        BankAccount acc =',
  '            new BankAccount();',
  '        acc.setBalance(7000);',
  '        acc.setBalance(-900);',
  '        int b = acc.getBalance();',
  '        System.out.println(b);',
  '    }',
  '}',
];
const PROP = [
  'class BankAccount:',
  '    def __init__(self, balance):',
  '        self.balance = balance  # checked',
  '',
  '    @property',
  '    def balance(self):',
  '        return self._balance',
  '',
  '    @balance.setter',
  '    def balance(self, value):',
  '        if value < 0:',
  '            raise ValueError("negative")',
  '        self._balance = value',
  '',
  'acc = BankAccount(5000)',
  'acc.balance = 7000',
  'print(acc.balance)',
  'try:',
  '    acc.balance = -900',
  'except ValueError as e:',
  '    print("ValueError:", e)',
  'print(acc.balance)',
  'try:',
  '    BankAccount(-100)',
  'except ValueError as e:',
  '    print("ValueError:", e)',
];
const READONLY = [
  'class BankAccount:',
  '    def __init__(self, holder, balance):',
  '        self.holder = holder',
  '        self._balance = balance',
  '',
  '    @property',
  '    def balance(self):  # read-only',
  '        return self._balance',
  '',
  '    def withdraw(self, amount):',
  '        if 0 < amount <= self._balance:',
  '            self._balance -= amount',
  '            return True',
  '        return False',
  '',
  'acc = BankAccount("Diya", 3000)',
  'print(acc.withdraw(5000), acc.balance)',
  'print(acc.withdraw(1000), acc.balance)',
  'try:',
  '    acc.balance = 1000000',
  'except AttributeError as e:',
  '    print("AttributeError:", e)',
];
/* the stage versions, with comments */
const GETSET_STAGE = [
  'class BankAccount:',
  '    def __init__(self, balance):',
  '        self._balance = balance',
  '',
  '    def get_balance(self):             # getter',
  '        return self._balance',
  '',
  '    def set_balance(self, value):      # setter',
  '        if value < 0:',
  '            raise ValueError("negative")',
  '        self._balance = value',
  '',
  'acc = BankAccount(5000)',
  'acc.set_balance(7000)',
  'print(acc.get_balance())               # 7000',
  'try:',
  '    acc.set_balance(-900)              # refused',
  'except ValueError as e:',
  '    print("ValueError:", e)',
];
const PROP_STAGE = [
  'class BankAccount:',
  '    def __init__(self, balance):',
  '        self.balance = balance     # uses the setter',
  '',
  '    @property',
  '    def balance(self):             # getter',
  '        return self._balance',
  '',
  '    @balance.setter',
  '    def balance(self, value):      # setter',
  '        if value < 0:',
  '            raise ValueError("negative")',
  '        self._balance = value',
  '',
  'acc = BankAccount(5000)',
  'acc.balance = 7000                 # setter runs',
  'print(acc.balance)                 # getter runs',
  'try:',
  '    acc.balance = -900             # setter refuses',
  'except ValueError as e:',
  '    print("ValueError:", e)',
];

OOP.lesson({
  id: 'encapsulation',
  summary: 'What encapsulation is (bundling data with its methods and controlling access), why it keeps an object\u2019s rules true, data hiding, getters and setters the Java way, and the Pythonic @property with validation and read-only attributes.',
  minutes: 14,
  askedAs: [
    { q: '"What is Encapsulation?"', src: 'GeeksforGeeks OOP Interview Questions Q6; on 13 of 16 general lists; asked in interviews at 6 of the 10 companies researched' },
    { q: '"encapsulation vs data-hiding"', src: 'Wipro Elite NTH 2022 interview experience (GeeksforGeeks)' },
    { q: '"What is a getter method and a setter method, and why are they used?"', src: 'PrepInsta "Top 50+ OOPS Interview Questions" Q33' },
    { q: '"Explain encapsulation."', src: 'Cognizant GenC Next 2022 and Hexaware GET 2024 interview experiences (GeeksforGeeks)' },
  ],
  goals: [
    { text: 'What encapsulation is: bundle data with methods, control access', step: 1 },
    { text: 'Why it matters: rules like "balance is never negative"', step: 2 },
    { text: 'Data hiding, and how it differs from encapsulation', step: 7 },
    { text: 'Getters and setters, and the Pythonic `@property`', step: 5 },
    { text: 'How to answer "What is encapsulation?" with a real example', step: 8 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // 1. the capsule
    s.area('cap', 400, 275, 400, 290, 'CLASS BankAccount = ONE CAPSULE');
    s.block('data', 400, 330, { w: 140, d: 100, h: 34, tone: 'accent', label: '_balance', dir: 'fall', size: 17, side: 'the data' });
    s.link('lk1', [258, 215], [345, 262], { dashed: true });
    s.link('lk2', [258, 335], [330, 318], { dashed: true });
    s.link('lk3', [542, 275], [470, 280], { dashed: true });
    s.tag('mDep', 200, 205, 'deposit()', 'accent');
    s.tag('mWd', 200, 345, 'withdraw()', 'accent');
    s.tag('mGet', 600, 275, 'get_balance()', 'accent');
    s.node('me', 70, 275, '\u{1F9D1}\u200D\u{1F4BB}', 'your code', { w: 70, h: 58 });
    s.arrow('aDep', 'me', 'mDep', { kind: 'flow' });
    s.arrow('aWd', 'me', 'mWd', { kind: 'flow' });
    s.node('pill', 715, 150, '\u{1F48A}', 'like a capsule', { w: 70, h: 58 });
    s.tag('def1', 400, 505, 'Encapsulation = bundle data + methods, and control the access', 'accent');
    // 2. why: keep the rule true
    s.area('arOpen', 210, 290, 340, 330, 'PUBLIC balance, NO CHECKS');
    s.area('arEnc', 590, 290, 340, 330, 'ENCAPSULATED: CHANGES VIA METHODS');
    s.tag('cmdOpen', 210, 185, 'acc.balance = -900', 'code');
    s.obj('oOpen', 210, 320, { name: 'acc', cls: 'BankAccount', fields: [['balance', '5000']], w: 190 });
    s.arrow('aOpen', 'cmdOpen', 'oOpen', { kind: 'flow' });
    s.tag('resOpen', 210, 410, 'Rule broken, nobody noticed', 'bad');
    s.tag('cmdEnc', 590, 175, 'acc.withdraw(9000)', 'code');
    s.tag('gate', 590, 240, 'check: 9000 > 5000?', 'note');
    s.arrow('aEnc', 'cmdEnc', 'gate', { kind: 'flow' });
    s.obj('oEnc', 590, 320, { name: 'acc', cls: 'BankAccount', fields: [['_balance', '5000']], w: 190 });
    s.tag('resEnc', 590, 410, 'Refused: balance stays 5000', 'good');
    s.tag('inv', 400, 505, 'The rule (invariant): the balance is never negative', 'accent');
    // 3. data hiding: the class card
    s.cls('clsAcc', 430, 250, { name: 'BankAccount', fields: ['- _balance: int'], methods: ['+ deposit(amount)', '+ withdraw(amount)', '+ get_balance()'], w: 230 });
    s.node('me3', 105, 262, '\u{1F9D1}\u200D\u{1F4BB}', 'your code', { w: 70, h: 58 });
    s.arrow('a3a', [150, 240], 'clsAcc.m0', { kind: 'flow' });
    s.arrow('a3b', [150, 262], 'clsAcc.m1', { kind: 'flow' });
    s.arrow('a3c', [150, 284], 'clsAcc.m2', { kind: 'flow' });
    s.tag('hide1', 400, 420, 'Data hidden inside \u00B7 methods are the only way in', 'good');
    s.tag('hide2', 400, 470, 'Change the inside later: outside code stays the same', 'plain');
    // 4. getters and setters as methods
    s.code('c4', 254, 290, { lines: GETSET_STAGE, title: 'getset.py', size: 12.5 });
    s.obj('o4', 640, 140, { name: 'acc', cls: 'BankAccount', fields: [['_balance', '5000']], w: 190 });
    s.tag('g4', 640, 240, 'read:  acc.get_balance()', 'accent');
    s.tag('s4', 640, 290, 'write:  acc.set_balance(7000)', 'accent');
    s.tag('x4', 640, 350, 'set_balance(-900)  \u2192  ValueError', 'bad');
    s.tag('n4', 640, 420, 'Java style: getBalance(), setBalance()', 'plain');
    // 5. @property
    s.code('c5', 254, 300, { lines: PROP_STAGE, title: 'property.py', size: 12.5 });
    s.tag('r1', 640, 112, 'acc.balance = 7000', 'code');
    s.tag('r1b', 640, 150, 'the setter runs: OK', 'good');
    s.tag('r2', 640, 222, 'print(acc.balance)', 'code');
    s.tag('r2b', 640, 260, 'the getter runs: 7000', 'good');
    s.tag('r3', 640, 332, 'acc.balance = -900', 'code');
    s.tag('r3b', 640, 370, 'the setter refuses: ValueError', 'bad');
    s.obj('o5', 640, 462, { name: 'acc', cls: 'BankAccount', fields: [['_balance', '5000']], w: 190 });
    // 6. read-only + the ATM
    s.node('cust', 100, 300, '\u{1F469}', 'Diya', { w: 74, h: 60 });
    s.block('atm', 370, 360, { w: 120, d: 90, h: 90, tone: 'dark', label: 'ATM', size: 20, side: 'public buttons' });
    s.block('vault', 670, 360, { w: 120, d: 90, h: 50, tone: 'accent', label: 'cash box', dir: 'fall', size: 15, side: 'hidden data' });
    s.arrow('aAtm', 'cust', 'atm', { kind: 'flow', label: 'withdraw(1000)' });
    s.arrow('aVault', 'atm', 'vault', { kind: 'flow', label: 'checks first' });
    s.tag('map1', 370, 455, 'buttons = public methods', 'plain');
    s.tag('map2', 670, 455, 'cash box = _balance', 'plain');
    s.tag('atmRule', 400, 515, 'You can see the balance; it changes only through withdraw / deposit', 'accent');
    // 7. compare
    s.grid('ed', 400, 76, { cols: ['', 'Encapsulation', 'Data hiding'], w: [120, 285, 265], rh: 34, rows: [
      ['What', 'bundle data + methods; control access', 'keep data out of direct reach'],
      ['Scope', 'the bigger idea (design)', 'one part of encapsulation'],
      ['Python', 'class + methods, @property', '_name / __name conventions'],
      ['Java, C++', 'class + getters and setters', 'private fields'],
    ] });
    s.grid('gp', 400, 286, { cols: ['', 'get / set methods', '@property'], w: [110, 250, 230], rh: 34, rows: [
      ['Read', 'acc.get_balance()', 'acc.balance'],
      ['Write', 'acc.set_balance(7000)', 'acc.balance = 7000'],
      ['Style', 'Java, C++', 'Pythonic'],
    ] });
    s.tag('cmpNote', 400, 476, 'Abstraction is different: it hides HOW a thing works (Lesson 10)', 'plain');
    // 8. interview
    s.tag('say9', 400, 122, '"Bundle the data with its methods; control the access"', 'big');
    s.block('st1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Define', size: 20 });
    s.block('st2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'Why', size: 20 });
    s.block('st3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'How in Python', size: 20 });
    s.block('st4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'Example', size: 20 });
    s.tag('sayTip', 400, 520, 'Define, say why (rules stay true), how (_name + @property), one example', 'plain');
    // 9. exam
    s.tag('q', 400, 62, 'IBPS SO 2024: hiding the implementation, showing only needed functions?', 'title');
    s.tag('q1', 400, 116, '(a) Inheritance');
    s.tag('q2', 400, 160, '(b) Abstraction');
    s.tag('q3', 400, 204, '(c) Encapsulation');
    s.tag('q4', 400, 248, '(d) Polymorphism');
    s.tag('q5', 400, 292, '(e) Overloading');
    s.tag('qa', 400, 356, 'Answer: (b) Abstraction', 'big');
    s.tag('qw', 400, 404, 'Trap: encapsulation = bundling data with methods + restricting access', 'plain');
    s.tag('qg', 400, 468, 'SEBI Grade A (IT) and UGC NET list Encapsulation in their syllabus', 'note');
    // 10. recap
    s.tag('sum', 400, 76, 'Encapsulation = one capsule, controlled access', 'big');
    s.tag('next', 400, 515, 'Next: Lesson 10, Abstraction, and Abstraction vs Encapsulation', 'accent');
  },
  steps: [
    { short: 'Capsule', kind: 'concept',
      title: 'Encapsulation: data and methods in one capsule',
      body: [
        'Encapsulation means two things together. First, **bundling**: a class keeps its data and the methods that work on that data in one unit, like medicine inside a capsule. Second, **controlling access**: outside code does not touch the data directly. It calls the methods, and the methods decide what is allowed.',
        'You already know both halves. Lesson 1 bundled a balance with `deposit()` and `withdraw()`, and Lesson 8 marked internal members with an underscore.',
      ],
      blocks: [
        { type: 'callout', tone: 'insight', text: '**Encapsulation** = bundling data with the methods that use it **+** restricting direct access to that data, so it changes only through those methods. It is the first of the four pillars.' },
        { type: 'callout', tone: 'real', text: 'A **medicine capsule**: the shell holds the powder together and keeps it from spilling. You take the capsule; you never handle the powder. A class is the shell, its data is the powder, and its methods are the only way to use it.' },
      ],
      async run(s, a) {
        s.setText('title', 'One capsule: data + methods');
        ON(s, ['title', 'cap', 'data']);
        await s.wait(600, a);
        ON(s, ['mDep', 'mWd', 'mGet', 'lk1', 'lk2', 'lk3']);
        await s.wait(800, a);
        ON(s, ['me', 'aDep', 'aWd']);
        await s.wait(600, a);
        ON(s, ['pill', 'def1']);
      } },
    { short: 'Why', kind: 'why',
      title: 'Why encapsulate? To keep the rules true',
      body: [
        'Every class has rules that must always hold. For a bank account: **the balance is never negative**. A rule like this is called an **invariant**. If the balance is a plain public attribute, any line such as `acc.balance = -900` breaks it, and the class cannot even notice.',
        'When every change goes through a method, the class checks the rule in one place. A bad withdrawal is refused, and the balance stays correct.',
      ],
      blocks: [
        { type: 'code', file: 'withdraw.py', lines: WITHDRAW, output: ['Refused: not enough', '3000'], caption: 'The check lives inside `withdraw()`, so no withdrawal can make the balance negative. 5000 - 2000 = 3000.' },
        { type: 'compare', left: { title: 'Open attribute', items: ['any code can set any value', 'rules are checked nowhere', 'a bug can be anywhere'] }, right: { title: 'Encapsulated', items: ['changes go through methods', 'rules are checked in one place', 'a bug is in one class'] } },
      ],
      async run(s, a) {
        OFF(s, S1);
        s.setText('title', 'Open data vs encapsulated data');
        ON(s, ['arOpen', 'cmdOpen', 'oOpen']);
        await s.wait(600, a);
        s.show('aOpen'); s.mark('aOpen', 'bad');
        s.setField('oOpen', 'balance', '-900'); s.mark('oOpen.balance', 'bad');
        s.show('resOpen');
        await s.wait(1000, a);
        ON(s, ['arEnc', 'cmdEnc', 'oEnc']);
        await s.wait(500, a);
        ON(s, ['aEnc', 'gate']);
        await s.wait(700, a);
        s.mark('oEnc._balance', 'good');
        s.show('resEnc');
        await s.wait(500, a);
        s.show('inv');
      } },
    { short: 'Data hiding', kind: 'how',
      title: 'Data hiding: keep the data in, expose methods',
      body: [
        '**Data hiding** is the part of encapsulation that keeps the data out of direct reach. In Python we mark the attribute as internal with an underscore, `_balance`, and give outside code only methods: `deposit()`, `withdraw()` and `get_balance()`.',
        'Outside code now asks the object instead of reaching in. And if we later change how the balance is stored, only the class changes. The code that uses it stays the same.',
      ],
      say: 'Data hiding is the part of encapsulation that keeps the data out of direct reach. In Python, we mark the attribute as internal with an underscore, underscore balance, and give outside code only methods: deposit, withdraw and get balance. Outside code now asks the object instead of reaching in. And if we later change how the balance is stored, only the class changes. The code that uses it stays the same.',
      blocks: [
        { type: 'steps', items: [
          'Keep the data internal: `self._balance` (Lesson 8).',
          'Give outside code public methods for what it really needs: `deposit()`, `withdraw()`, `get_balance()`.',
          'Put every check inside those methods.',
        ] },
        { type: 'callout', tone: 'insight', text: '**Data hiding** = restricting direct access to an object\u2019s data. It is how encapsulation *protects* the data; bundling is how it *organises* it.' },
        { type: 'callout', tone: 'java', text: 'In Java and C++ the data is made truly unreachable with `private`. Python relies on the underscore convention, so data hiding there is a promise that good code keeps.' },
      ],
      async run(s, a) {
        ['oOpen.balance', 'oEnc._balance', 'aOpen'].forEach(r => s.mark(r, null)); s.setField('oOpen', 'balance', '5000');
        OFF(s, S2);
        s.setText('title', 'Data hidden, methods public');
        s.show('clsAcc');
        s.mark('clsAcc.f0', 'dim');
        await s.wait(700, a);
        s.show('me3');
        for (const [ar, row] of [['a3a', 'm0'], ['a3b', 'm1'], ['a3c', 'm2']]) { s.show(ar); s.mark('clsAcc.' + row, 'hl'); await s.wait(500, a); s.mark('clsAcc.' + row, null); }
        s.show('hide1');
        await s.wait(500, a);
        s.show('hide2');
      } },
    { short: 'Get / set', kind: 'how',
      title: 'Getters and setters: the Java way',
      body: [
        'The classic way to control access is a pair of methods. A **getter** returns the value; a **setter** checks a new value and only then stores it. Here `set_balance(-900)` raises a **ValueError**, so the bad value never gets in.',
        'Java code uses this pattern everywhere: a `private` field with `getBalance()` and `setBalance()`. It works in Python too, but every read and write becomes a method call.',
      ],
      say: 'The classic way to control access is a pair of methods. A getter returns the value; a setter checks a new value and only then stores it. Here, set balance with minus 900 raises a ValueError, so the bad value never gets in. Java code uses this pattern everywhere: a private field with get Balance and set Balance. It works in Python too, but every read and write becomes a method call.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Python', lines: GETSET, output: ['7000', 'ValueError: negative', '7000'], caption: '`raise ValueError(...)` stops the setter with an error; `try` / `except` catches it here so we can print it. Exceptions get their own lesson (Lesson 27).' },
          { label: 'Java', lang: 'java', lines: JAVA_GETSET, output: ['Refused', '7000'], caption: 'The field is `private`, so the setter is the only way to change it.' },
        ] },
        { type: 'callout', tone: 'note', text: 'Getters are also called **accessors** and setters **mutators**. Give a getter or setter only to what outside code really needs; not every attribute needs both.' },
      ],
      async run(s, a) {
        ['clsAcc.f0'].forEach(r => s.mark(r, null));
        OFF(s, S3);
        s.setText('title', 'Getter and setter methods');
        ON(s, ['c4', 'o4']);
        s.line('c4', [5, 6]);
        await s.wait(900, a);
        s.line('c4', [8, 9, 10, 11]);
        await s.wait(1000, a);
        s.line('c4', [14, 15]);
        s.setField('o4', '_balance', '7000');
        ON(s, ['g4', 's4']);
        await s.wait(1000, a);
        s.line('c4', [16, 17, 18, 19], 'bad');
        s.show('x4');
        await s.wait(700, a);
        s.show('n4');
      } },
    { short: '@property', kind: 'code',
      title: 'The Pythonic way: @property and a setter',
      body: [
        'Python offers something neater. Put `@property` above a method named `balance`, and `acc.balance` runs that method, the **getter**. Add `@balance.setter`, and `acc.balance = 7000` runs the **setter**, with your check inside.',
        'The outside code looks like a plain attribute, but every read and write passes through your methods. Even `__init__` uses the setter, so an account cannot start with a negative balance.',
      ],
      blocks: [
        { type: 'code', file: 'property.py', lines: PROP, output: ['7000', 'ValueError: negative', '7000', 'ValueError: negative'], caption: 'The real value lives in `self._balance`. The property `balance` is the public door to it.' },
        { type: 'callout', tone: 'warning', title: 'Classic bug', text: 'Inside the getter and setter, use `self._balance`, not `self.balance`. Writing `self.balance` there calls the property again and again, until Python stops with a **RecursionError**.' },
        { type: 'callout', tone: 'tip', text: 'Big advantage: you can start with a plain attribute and add a property later. Code that reads `acc.balance` does not change at all.' },
      ],
      async run(s, a) {
        s.line('c4', null); s.setField('o4', '_balance', '5000');
        OFF(s, S4);
        s.setText('title', '@property: attribute syntax, method inside');
        ON(s, ['c5', 'o5']);
        s.line('c5', [15, 3]);
        await s.wait(800, a);
        s.show('r1'); s.line('c5', [9, 10, 11, 12, 13]);
        s.setField('o5', '_balance', '7000');
        s.show('r1b');
        await s.wait(1100, a);
        s.show('r2'); s.line('c5', [5, 6, 7]);
        s.show('r2b');
        await s.wait(1100, a);
        s.show('r3'); s.line('c5', [11, 12], 'bad');
        s.show('r3b');
      } },
    { short: 'Read-only', kind: 'example',
      title: 'Read-only property: the ATM rule',
      body: [
        'An ATM shows you the balance, but you cannot type in a new one. You can only press **withdraw** or **deposit**, and the machine checks first. A property **without a setter** does exactly this.',
        'Here `acc.balance` can be read, and only `withdraw()` can change it. Trying `acc.balance = 1000000` gives an **AttributeError**, because the property has no setter.',
      ],
      blocks: [
        { type: 'code', file: 'atm.py', lines: READONLY, output: ['False 3000', 'True 2000', "AttributeError: property 'balance' of 'BankAccount' object has no setter"], caption: 'This error text is from Python 3.14; older Python versions word it differently.' },
        { type: 'callout', tone: 'real', title: 'Real-life examples', text: '**ATM**: you see the balance and use buttons; the cash box stays inside. **Car speedometer**: you read the speed, you change it only with the pedals. Both are read-only views plus controlled actions.' },
        { type: 'callout', tone: 'tip', text: 'A read-only property is also good for values computed from other data, such as a rectangle\u2019s `area` from its width and height.' },
      ],
      async run(s, a) {
        s.line('c5', null); s.setField('o5', '_balance', '5000');
        OFF(s, S5);
        s.setText('title', 'Read-only property, like an ATM');
        ON(s, ['cust', 'atm', 'vault']);
        await s.wait(600, a);
        s.show('aAtm');
        await s.wait(700, a);
        s.show('aVault');
        s.hl('vault');
        await s.wait(700, a);
        s.hl('vault', false);
        ON(s, ['map1', 'map2']);
        await s.wait(500, a);
        s.show('atmRule');
      } },
    { short: 'Compare', kind: 'compare',
      title: 'Encapsulation vs data hiding, and get/set vs @property',
      body: [
        'Encapsulation is the bigger idea: bundle the data with its methods and control how it is used. **Data hiding** is one part of it: keeping the data itself out of direct reach. You can bundle without hiding, but good encapsulation does both.',
        'For access in Python, prefer `@property` to `get_` and `set_` methods: the caller writes `acc.balance`, and your checks still run.',
      ],
      say: 'Encapsulation is the bigger idea: bundle the data with its methods and control how it is used. Data hiding is one part of it: keeping the data itself out of direct reach. You can bundle without hiding, but good encapsulation does both. For access in Python, prefer at property to get and set methods: the caller simply writes acc dot balance, and your checks still run.',
      blocks: [
        { type: 'table', head: ['', 'Encapsulation', 'Data hiding'], rows: [
          ['Meaning', 'bundle data + methods; control access', 'restrict direct access to the data'],
          ['Scope', 'the wider design idea', 'one part of encapsulation'],
          ['Python', 'class, methods, `@property`', '`_name`, `__name`'],
          ['Java / C++', 'class + getters and setters', '`private` fields'],
        ] },
        { type: 'compare', left: { title: '`get_x()` / `set_x()` methods', items: ['explicit method calls', 'the Java and C++ habit', 'callers change if you add them later'] }, right: { title: '`@property`', items: ['reads like an attribute: `acc.balance`', 'the Pythonic way', 'add checks later; callers stay the same'] } },
        { type: 'callout', tone: 'note', title: 'Not the same as abstraction', text: 'Abstraction shows *what* an object does and hides *how* it does it. Encapsulation bundles and protects the data. Lesson 10 compares them in detail.' },
      ],
      async run(s, a) {
        OFF(s, S6);
        s.setText('title', 'Side by side');
        s.show('ed');
        for (let r = 0; r < 4; r++) { s.mark('ed.' + r, 'hl'); await s.wait(600, a); s.mark('ed.' + r, null); }
        s.show('gp');
        await s.wait(600, a);
        s.col('gp', 2, 'hl');
        s.show('cmpNote');
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "What is encapsulation?"',
      body: [
        'Give the definition in one sentence, then say why it matters: the object\u2019s rules stay true because every change passes through its methods. Say how Python does it, with an underscore and `@property`, and end with a real example like the bank account or the ATM.',
        'Expect the follow-up "encapsulation versus data hiding", and sometimes "versus abstraction".',
      ],
      blocks: [
        { type: 'say', title: 'Definition', text: 'Encapsulation is bundling an object\u2019s data and the methods that work on that data into one unit, the class, and restricting direct access to the data so that it can be changed only through those methods.' },
        { type: 'say', title: '30-second answer', text: 'Encapsulation means a class keeps its data and its methods together and controls how the data is used. Outside code does not change the data directly; it calls methods, and those methods enforce the rules. For example, a bank account keeps its balance internal, and deposit and withdraw refuse any change that would make it negative. In Java this is done with private fields and public getters and setters. In Python we mark the data internal with an underscore and use @property, so `acc.balance` still reads like an attribute but runs our checks. The benefits are safer data, rules checked in one place, and freedom to change the inside without breaking other code.' },
        { type: 'qa', items: [
          { q: 'What are the advantages of encapsulation?', a: 'Data is protected (invalid values are refused), rules are checked in one place, the inside can change without breaking callers, classes are easier to test and reuse, and the public part of a class stays small and clear.' },
          { q: 'What is data hiding? How is it different from encapsulation?', a: 'Data hiding restricts direct access to an object\u2019s data (private fields in Java, `_name` in Python). Encapsulation is the wider idea: bundling data with its methods and controlling access. Data hiding is one part of encapsulation.' },
          { q: 'How do you achieve encapsulation in Python?', a: 'Keep the data in internal attributes (`_balance`), expose methods for what callers need, and use `@property` with a setter to run checks when the value is read or written.' },
          { q: 'How do you achieve it in Java?', a: 'Declare the fields `private` and provide `public` getter and setter methods, with checks in the setters.' },
          { q: 'Why use getters and setters instead of public fields?', a: 'A setter can check a value before storing it, a getter can format or compute the value, and you can make a value read-only by giving only a getter. With a public field, none of this is possible.' },
          { q: 'What is `@property` in Python?', a: 'A decorator that turns a method into something you use like an attribute: `acc.balance` calls the getter, and with `@balance.setter`, `acc.balance = x` calls the setter.' },
          { q: 'Encapsulation vs abstraction?', a: 'Encapsulation bundles data with methods and protects the data. Abstraction shows only what an object does and hides how it does it. Lesson 10 covers this.' },
        ] },
      ],
      async run(s, a) {
        s.col('gp', 2, null);
        OFF(s, S7);
        s.setText('title', 'The 30-second answer');
        s.show('say9');
        for (const b of ['st1', 'st2', 'st3', 'st4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: the encapsulation trap',
      body: [
        'In the 2024 IBPS SO paper, a memory-based question asked which concept hides the implementation and shows only the needed functions. Many students pick encapsulation, but the answer is **abstraction**.',
        'Remember the cue words. "Wrapping data and functions into a single unit" means encapsulation. "Hiding how it works, showing only what is essential" means abstraction. "Data members made private" means data hiding.',
      ],
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where encapsulation is tested (research, Dec 2026)', text: '**SEBI Grade A (IT) 2025**: the official Phase II syllabus row "Abstraction, Encapsulation, Polymorphism, Inheritance" (20 of 100 marks). **UGC NET CS** Unit 3 lists "Class, Object, Inheritance, Encapsulation, Abstract Class, Polymorphism". **IBPS SO 2024**: the abstraction-vs-encapsulation trap above. Exam code is mostly C++.' },
        { type: 'code', lang: 'cpp', file: 'encapsulation.cpp', lines: ['#include <iostream>', 'using namespace std;', '', 'class Account {', '    int balance = 0;   // private', 'public:', '    void deposit(int amt) {', '        if (amt > 0) balance += amt;', '    }', '    int getBalance() { return balance; }', '};', '', 'int main() {', '    Account a;', '    a.deposit(500);', '    a.deposit(-200);', '    cout << a.getBalance() << endl;', '}'], output: ['500'], caption: 'The C++ exam pattern: private data, public functions with checks. The deposit of -200 is ignored.' },
      ],
      async run(s, a) {
        OFF(s, S8);
        s.hide('title');
        ON(s, ['q', ...OPTS]);
        await s.wait(900, a);
        s.mark('q2', 'good'); s.mark('q3', 'new');
        ['q1', 'q4', 'q5'].forEach(q => s.mark(q, 'dim'));
        ON(s, ['qa', 'qw']);
        await s.wait(700, a);
        s.show('qg');
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'Encapsulation bundles an object\u2019s data with its methods and controls access, so rules like "balance is never negative" always hold. Data hiding is the part that keeps the data out of direct reach.',
        'Java uses private fields with getters and setters. Python uses an underscore and `@property`, with a setter for checks, or no setter for a read-only value.',
      ],
      blocks: [
        { type: 'checklist', items: [
          '**Encapsulation** = bundle data + methods in one class, and restrict direct access to the data.',
          'Why: the class checks its rules (invariants) in one place; the inside can change without breaking callers.',
          '**Data hiding** is one part of encapsulation: keep the data out of direct reach (`private`, `_name`).',
          'Getters read, setters check and then write. Java: `getBalance()` / `setBalance()`.',
          'Python: `@property` for the getter, `@x.setter` for checks (ValueError on bad values); no setter = read-only.',
        ] },
      ],
      run(s) {
        OPTS.forEach(q => s.mark(q, null));
        OFF(s, S9);
        ON(s, ['sum', ...CAPSULE, 'next']);
      } },
  ],
});
})();

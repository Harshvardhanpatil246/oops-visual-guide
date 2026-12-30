/* Lesson 8: Access Control: Public, _Protected and __Private.
 * Sources: notes/research/R2 (access specifiers / modifiers: #2, on 14 of 16 general lists, all 3 C++ lists, 3 of 4 Java
 * lists and both Python lists; class vs structure on 10 of 16; "Can we override the private methods?" on 2 Java lists),
 * R1 (Cognizant GenC Next "Access modifiers in java"; Zoho "A real-world example for public, private, protected"),
 * R3 (IBPS SO official sample "Public data can be accessed ..." (PYQ #26); IBPS SO 2025 Q24 private members not inherited
 * (#35); C++ pattern P6). Python behaviour quoted from the Python tutorial section 9.6 "Private Variables" and PEP 8
 * (both opened 30 Dec 2026). Every program here was run (Python 3.14, javac 21, g++ 14).
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));
const OFF = (s, ids) => ids.forEach(i => s.hide(i));
const S1 = ['acc', 'me', 'a1', 'other', 'a2', 'spy', 'a3', 'rule'];
const S2 = ['zPub', 'zPro', 'zPri', 'mPub', 'mPro', 'mPri', 'wPub', 'wPro', 'wPri'];
const BLOCKS = ['bPub', 'bPro', 'bPri', 'dPub', 'dPro', 'dPri'];
const S3 = ['noKw', ...BLOCKS, 'tip3'];
const S4 = ['c4', 'o4', 't4a', 't4b', 't4c'];
const S5 = ['c5', 'o5', 't5a', 't5b', 't5c'];
const S6 = ['c6', 'o6a', 'o6', 't6a', 't6b'];
const S7 = ['jg', 'jgNote', 'cppClass', 'cppStruct', 'cppT'];
const S8 = ['say8', 'st1', 'st2', 'st3', 'st4', 'sayTip'];
const OPTS = ['q1', 'q2', 'q3', 'q4', 'q5'];
const S9 = ['q', ...OPTS, 'qa', 'qw', 'qg'];

/* programs shown in the step cards (short lines for the side panel); all are run by check-code */
const OPEN = [
  'class BankAccount:',
  '    def __init__(self, balance, pin):',
  '        self.balance = balance',
  '        self.pin = pin',
  '',
  'acc1 = BankAccount(5000, 4321)',
  'acc1.balance = -900    # no check at all',
  'print(acc1.pin)        # a secret, read',
  'print(acc1.balance)',
];
const PROT = [
  'class BankAccount:',
  '    def __init__(self, holder, balance):',
  '        self.holder = holder',
  '        self._balance = balance',
  '',
  'class SavingsAccount(BankAccount):',
  '    def add_bonus(self, amount):',
  '        self._balance += amount',
  '',
  'acc = SavingsAccount("Priya", 5000)',
  'acc.add_bonus(500)',
  'print(acc.holder)',
  'print(acc._balance)',
];
const PRIV = [
  'class BankAccount:',
  '    def __init__(self, balance):',
  '        self.__balance = balance',
  '',
  '    def get_balance(self):',
  '        return self.__balance',
  '',
  'acc = BankAccount(5000)',
  'print(acc.get_balance())',
  'try:',
  '    print(acc.__balance)',
  'except AttributeError as e:',
  '    print(type(e).__name__, e)',
  'print(acc.__dict__)',
  'print(acc._BankAccount__balance)',
];
const TRAP = [
  'class BankAccount:',
  '    def __init__(self, balance):',
  '        self.__balance = balance',
  '',
  '    def get_balance(self):',
  '        return self.__balance',
  '',
  'acc = BankAccount(5000)',
  'acc.__balance = 0',
  'print(acc.get_balance())',
  'print(acc.__balance)',
  'print(list(acc.__dict__))',
];
/* the same programs on the stage, with comments (the stage panel is wider) */
const PROT_STAGE = [
  'class BankAccount:',
  '    def __init__(self, holder, balance):',
  '        self.holder = holder        # public',
  '        self._balance = balance     # protected',
  '',
  'class SavingsAccount(BankAccount):    # a child class',
  '    def add_bonus(self, amount):',
  '        self._balance += amount     # child: fine',
  '',
  'acc = SavingsAccount("Priya", 5000)',
  'acc.add_bonus(500)',
  'print(acc.holder)                   # Priya',
  'print(acc._balance)                 # 5500: works!',
];
const PRIV_STAGE = [
  'class BankAccount:',
  '    def __init__(self, balance):',
  '        self.__balance = balance     # private',
  '',
  '    def get_balance(self):',
  '        return self.__balance        # inside: fine',
  '',
  'acc = BankAccount(5000)',
  'print(acc.get_balance())             # 5000',
  'try:',
  '    print(acc.__balance)             # AttributeError',
  'except AttributeError as e:',
  '    print(type(e).__name__, e)',
  'print(acc.__dict__)',
  'print(acc._BankAccount__balance)     # 5000',
];
const TRAP_STAGE = [
  'class BankAccount:',
  '    def __init__(self, balance):',
  '        self.__balance = balance',
  '',
  '    def get_balance(self):',
  '        return self.__balance',
  '',
  'acc = BankAccount(5000)',
  'acc.__balance = 0           # outside: NOT renamed',
  'print(acc.get_balance())    # 5000',
  'print(acc.__balance)        # 0',
  'print(list(acc.__dict__))   # two names',
];

OOP.lesson({
  id: 'access-control',
  summary: 'Why a class controls who may use its members, the three levels (public, protected, private), how Python does it with names and name mangling instead of keywords, and the Java and C++ rules that interviews and exams ask about.',
  minutes: 13,
  askedAs: [
    { q: '"What are access specifiers? What is their significance in OOPs?"', src: 'GeeksforGeeks OOP Interview Questions Q10; on 14 of 16 general interview lists and on both Python lists' },
    { q: '"Access modifiers in java"', src: 'Cognizant GenC Next interview experience, 2021 (GeeksforGeeks)' },
    { q: '"A real-world example for public, private, protected"', src: 'Zoho interview experience, HR round, 2019 (GeeksforGeeks)' },
    { q: '"Public data can be accessed ..."', src: 'IBPS SO IT Officer: the official sample question in the CRP SPL-XIV Mains handout (2024)' },
  ],
  goals: [
    { text: 'Why a class controls who may use its data', step: 1 },
    { text: 'The three levels: public, protected and private', step: 2 },
    { text: 'Python\u2019s way: `name`, `_name`, `__name` and name mangling', step: 5 },
    { text: 'Java\u2019s four modifiers, and C++ class vs struct defaults', step: 7 },
    { text: 'How to answer access questions in interviews and exams', step: 8 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // 1. who touches the data?
    s.obj('acc', 400, 270, { name: 'acc1', cls: 'BankAccount', fields: [['balance', '5000'], ['pin', '4321']], w: 220 });
    s.node('me', 120, 150, '\u{1F9D1}\u200D\u{1F4BB}', 'your code', { w: 78, h: 62 });
    s.arrow('a1', 'me', 'acc', { kind: 'flow', label: 'acc1.deposit(500)' });
    s.node('other', 120, 420, '\u{1F9E9}', 'another module', { w: 78, h: 62 });
    s.arrow('a2', 'other', 'acc', { kind: 'flow', label: 'acc1.balance = -900' });
    s.node('spy', 680, 420, '\u{1F575}\uFE0F', 'any script', { w: 78, h: 62 });
    s.arrow('a3', 'spy', 'acc', { kind: 'flow', label: 'print(acc1.pin)' });
    s.tag('rule', 400, 524, 'Access control decides which code may use which member', 'accent');
    // 2. three rings of access
    s.area('zPub', 400, 300, 720, 420, 'PUBLIC: any code in the program');
    s.area('zPro', 400, 318, 500, 290, 'PROTECTED: the class and its child classes');
    s.area('zPri', 400, 330, 280, 160, 'PRIVATE: only the class itself');
    s.tag('mPub', 400, 140, '+ holder', 'code');
    s.tag('mPro', 400, 215, '# interest_rate', 'code');
    s.tag('mPri', 400, 315, '- pin', 'code');
    s.tag('wPri', 400, 372, 'methods of BankAccount', 'plain');
    s.tag('wPro', 400, 438, '+ methods of SavingsAccount (a child)', 'plain');
    s.tag('wPub', 400, 490, '+ every other module and script', 'plain');
    // 3. Python: the name is the signal
    s.tag('noKw', 400, 100, 'Python has no public / protected / private keywords', 'note');
    s.block('bPub', 170, 300, { w: 150, d: 90, h: 30, label: 'balance', dir: 'fall', size: 17, side: 'public' });
    s.block('bPro', 400, 300, { w: 150, d: 90, h: 30, label: '_balance', dir: 'fall', size: 17, side: 'protected' });
    s.block('bPri', 630, 300, { w: 150, d: 90, h: 30, tone: 'accent', label: '__balance', dir: 'fall', size: 17, side: 'private' });
    s.tag('dPub', 170, 400, 'use it freely', 'good');
    s.tag('dPro', 400, 400, 'please don\u2019t touch', 'note');
    s.tag('dPri', 630, 400, 'renamed: _Class__balance', 'accent');
    s.tag('tip3', 400, 470, 'The underscores are a message to other programmers', 'plain');
    // 4. public and _protected in code
    s.code('c4', 252, 300, { lines: PROT_STAGE, title: 'protected.py', size: 12.5 });
    s.obj('o4', 636, 200, { name: 'acc', cls: 'SavingsAccount', fields: [['holder', '"Priya"'], ['_balance', '5000']], w: 200 });
    s.tag('t4a', 636, 310, 'No error: Python does not stop it', 'note');
    s.tag('t4b', 636, 360, '_ means: internal, don\u2019t touch', 'plain');
    s.tag('t4c', 400, 520, 'Protected matters for child classes (Lesson 15)', 'plain');
    // 5. __private and name mangling
    s.code('c5', 252, 290, { lines: PRIV_STAGE, title: 'private.py', size: 12.5 });
    s.obj('o5', 636, 170, { name: 'acc', cls: 'BankAccount', fields: [['_BankAccount__balance', '5000']], w: 230 });
    s.packet('pk5', '__balance');
    s.tag('t5a', 636, 290, 'acc.__balance  \u2192  AttributeError', 'bad');
    s.tag('t5b', 636, 345, 'acc._BankAccount__balance  \u2192  5000', 'note');
    s.tag('t5c', 636, 410, 'Renamed, not locked', 'plain');
    // 6. the trap: writing acc.__balance from outside
    s.code('c6', 252, 280, { lines: TRAP_STAGE, title: 'trap.py', size: 12.5 });
    s.obj('o6a', 636, 190, { name: 'acc', cls: 'BankAccount', fields: [['_BankAccount__balance', '5000']], w: 230 });
    s.obj('o6', 636, 200, { name: 'acc', cls: 'BankAccount', fields: [['_BankAccount__balance', '5000'], ['__balance', '0']], w: 230 });
    s.tag('t6a', 636, 300, 'A NEW attribute, not the private one', 'bad');
    s.tag('t6b', 636, 350, 'get_balance() still returns 5000', 'good');
    // 7. Java and C++
    s.grid('jg', 400, 84, { cols: ['Java', 'Same class', 'Same package', 'Subclass *', 'Anywhere'], w: [120, 110, 120, 110, 110], rh: 36, rows: [
      ['private', 'Yes', 'No', 'No', 'No'],
      ['(default)', 'Yes', 'Yes', 'No', 'No'],
      ['protected', 'Yes', 'Yes', 'Yes', 'No'],
      ['public', 'Yes', 'Yes', 'Yes', 'Yes'],
    ] });
    s.tag('jgNote', 400, 286, '* a subclass in another package \u00B7 (default) = no keyword written', 'plain');
    s.cls('cppClass', 260, 400, { name: 'class Account', fields: ['- balance  (private by default)'], w: 250 });
    s.cls('cppStruct', 560, 400, { name: 'struct Point', fields: ['+ x  (public by default)'], w: 230 });
    s.tag('cppT', 400, 498, 'C++: private, protected, public (no package level)', 'plain');
    // 8. interview: the answer as a staircase
    s.tag('say8', 400, 122, '"Access modifiers decide which code may use a member"', 'big');
    s.block('st1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Define', size: 20 });
    s.block('st2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: '3 levels', size: 20 });
    s.block('st3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'Python way', size: 20 });
    s.block('st4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'Example', size: 20 });
    s.tag('sayTip', 400, 520, 'Define, name the levels, say how Python does it, give one example', 'plain');
    // 9. exam corner: the IBPS SO sample question
    s.tag('q', 400, 66, 'IBPS SO IT Officer (official sample): "Public data can be accessed ..."', 'title');
    s.tag('q1', 400, 118, '(1) only from the base class itself');
    s.tag('q2', 400, 162, '(2) both from the base class and from its derived classes');
    s.tag('q3', 400, 206, '(3) cannot be accessed by any method');
    s.tag('q4', 400, 250, '(4) only from derived classes');
    s.tag('q5', 400, 294, '(5) Other than those given as options');
    s.tag('qa', 400, 358, 'Answer: (2) base class and derived classes', 'big');
    s.tag('qw', 400, 406, 'Public data is also open to outside code; (2) is the best option given', 'plain');
    s.tag('qg', 400, 470, 'IBPS SO 2025: a subclass inherits all base members except the private ones', 'note');
    // 10. recap
    s.tag('sum', 400, 86, 'Access control = which code may use a member', 'big');
    s.tag('next', 400, 524, 'Next: Lesson 9, Encapsulation: getters, setters and @property', 'accent');
  },
  steps: [
    { short: 'Why', kind: 'why',
      title: 'Why control who touches an object\u2019s data?',
      body: [
        'In Lesson 1 we saw that Python lets any code write `acc1.balance = -900`. In a big program, many files can reach the same object. If every attribute is open to all of them, one careless line can break the data or read a secret, like the PIN.',
        'So OOP languages let a class decide **which code may use each member**. This is called **access control**, and its keywords or rules are called **access modifiers**, or **access specifiers**.',
      ],
      blocks: [
        { type: 'code', file: 'open_account.py', lines: OPEN, output: ['4321', '-900'], caption: 'Nothing stops outside code: the balance goes negative and the PIN is read.' },
        { type: 'callout', tone: 'insight', text: '**Access control** means: the class marks each attribute and method as open to everyone, open to its child classes, or for its own use only. It is the main tool for protecting an object\u2019s data.' },
      ],
      async run(s, a) {
        s.setText('title', 'Who may touch acc1\u2019s data?');
        ON(s, ['title', 'acc']);
        await s.wait(500, a);
        ON(s, ['me', 'a1']);
        s.setField('acc', 'balance', '5500'); s.mark('acc.balance', 'good');
        await s.wait(1000, a);
        ON(s, ['other', 'a2']); s.mark('a2', 'bad');
        s.setField('acc', 'balance', '-900'); s.mark('acc.balance', 'bad');
        await s.wait(1000, a);
        ON(s, ['spy', 'a3']); s.mark('a3', 'bad'); s.mark('acc.pin', 'bad');
        await s.wait(700, a);
        s.show('rule');
      } },
    { short: '3 levels', kind: 'concept',
      title: 'Three levels: public, protected and private',
      body: [
        'Most OOP languages use three levels. A **public** member can be used by any code. A **protected** member can be used by the class and by its **child classes**. A **private** member can be used only by the class\u2019s own methods.',
        'Picture rings around the class: private is the innermost ring and public the outermost. In UML class diagrams the signs are plus for public, hash for protected and minus for private.',
      ],
      blocks: [
        { type: 'table', head: ['Level', 'Who can use it', 'UML sign'], rows: [
          ['public', 'any code', '`+`'],
          ['protected', 'the class and its child classes', '`#`'],
          ['private', 'only the class\u2019s own methods', '`-`'],
        ], caption: 'Java adds a fourth level, default (package) access: step 7. A child class is a class built from another one (Lesson 15).' },
        { type: 'callout', tone: 'real', title: 'Real-world example (Zoho asked for one)', text: 'A shop in the front room of a house. The **shop counter is public**: any customer walks in. The **living room is protected**: family members (the child classes) may enter. The **locker is private**: only its owner opens it.' },
      ],
      async run(s, a) {
        ['balance', 'pin'].forEach(k => s.mark('acc.' + k, null));
        s.mark('a2', null); s.mark('a3', null); s.setField('acc', 'balance', '5000');
        OFF(s, S1);
        s.setText('title', 'Three rings of access');
        ON(s, ['zPri', 'mPri', 'wPri']);
        await s.wait(900, a);
        ON(s, ['zPro', 'mPro', 'wPro']);
        await s.wait(900, a);
        ON(s, ['zPub', 'mPub', 'wPub']);
      } },
    { short: 'Python way', kind: 'how',
      title: 'Python has no access keywords: the name is the signal',
      body: [
        'Python has no `public`, `protected` or `private` keywords. Instead, the **name** tells other programmers how to treat a member. A plain name like `balance` is public. One leading underscore, `_balance`, means *internal, please don\u2019t touch it from outside*; people call it protected.',
        'Two leading underscores, `__balance`, make it private. Python then renames it inside the class. This is called **name mangling**.',
      ],
      say: 'Python has no public, protected or private keywords. Instead, the name tells other programmers how to treat a member. A plain name, like balance, is public. One leading underscore, underscore balance, means internal, please don\u2019t touch it from outside. People call it protected. Two leading underscores, double underscore balance, make it private. Python then renames it inside the class. This is called name mangling.',
      blocks: [
        { type: 'table', head: ['Name', 'Treated as', 'Python does'], rows: [
          ['`balance`', 'public', 'nothing'],
          ['`_balance`', 'protected', 'nothing (a convention)'],
          ['`__balance`', 'private', 'renames it'],
        ], caption: 'Inside class `BankAccount`, `__balance` is renamed to `_BankAccount__balance` (step 5).' },
        { type: 'callout', tone: 'python', title: 'What Python\u2019s own style guide says', text: 'PEP 8 calls a single leading underscore a "weak \u201Cinternal use\u201D indicator" and says "no attribute is really private in Python". It adds that the members meant for child classes are "often called \u201Cprotected\u201D in other languages". So *protected* is a word borrowed from Java and C++.' },
      ],
      async run(s, a) {
        OFF(s, S2);
        s.setText('title', 'Python: the name is the signal');
        s.show('noKw');
        await s.wait(600, a);
        for (const [b, d] of [['bPub', 'dPub'], ['bPro', 'dPro'], ['bPri', 'dPri']]) { s.show(b); await s.wait(400, a); s.show(d); await s.wait(500, a); }
        s.show('tip3');
      } },
    { short: '_protected', kind: 'code',
      title: 'Public and _protected in code',
      body: [
        'Here `holder` is public and `_balance` is protected. The child class `SavingsAccount` uses `self._balance` inside its own method, which is exactly what protected is meant for. Child classes come properly in Lesson 15.',
        'Now look at the last line. Outside code reads `acc._balance`, and Python does not stop it. The single underscore is a promise between programmers, not a lock.',
      ],
      say: 'Here, holder is public and underscore balance is protected. The child class, SavingsAccount, uses self dot underscore balance inside its own method, which is exactly what protected is meant for. Child classes come properly in Lesson 15. Now look at the last line. Outside code reads acc dot underscore balance, and Python does not stop it. The single underscore is a promise between programmers, not a lock.',
      blocks: [
        { type: 'code', file: 'protected.py', lines: PROT, output: ['Priya', '5500'], caption: '`class SavingsAccount(BankAccount)` makes a child class that gets everything `BankAccount` has. The child may use `_balance`; outside code *can* too, but should not.' },
        { type: 'callout', tone: 'tip', text: 'In everyday Python code, a **single underscore** is the usual way to mark an internal detail. Use it when child classes may need the attribute.' },
      ],
      async run(s, a) {
        OFF(s, S3);
        s.setText('title', 'Public and _protected in code');
        ON(s, ['c4', 'o4']);
        for (const [ln, row] of [[3, 'holder'], [4, '_balance']]) { s.line('c4', ln); s.mark('o4.' + row, 'hl'); await s.wait(900, a); s.mark('o4.' + row, null); }
        s.line('c4', [6, 7, 8]);
        await s.wait(1100, a);
        s.line('c4', [10, 11]);
        s.setField('o4', '_balance', '5500');
        await s.wait(1000, a);
        s.line('c4', [12, 13]);
        s.mark('o4._balance', 'hl');
        ON(s, ['t4a', 't4b']);
        await s.wait(600, a);
        s.show('t4c');
      } },
    { short: '__private', kind: 'code',
      title: '__private and name mangling',
      body: [
        'Now the balance is `self.__balance`. Inside the class, Python quietly renames it to `_BankAccount__balance`. So `acc.__balance` from outside gives an **AttributeError**: no attribute has that name. The method `get_balance()` still works, because its code is inside the class and is renamed too.',
        'But `acc.__dict__` shows the real name, and `acc._BankAccount__balance` works. Private in Python means *hard to use by accident*, not impossible.',
      ],
      say: 'Now the balance is self dot double underscore balance. Inside the class, Python quietly renames it to underscore BankAccount double underscore balance. So reading acc dot double underscore balance from outside gives an AttributeError. The method get balance still works, because its code is inside the class and is renamed too. But the object\u2019s dictionary shows the real name, and that name works. Private in Python means hard to use by accident, not impossible.',
      blocks: [
        { type: 'code', file: 'private.py', lines: PRIV, output: ['5000', "AttributeError 'BankAccount' object has no attribute '__balance'", "{'_BankAccount__balance': 5000}", '5000'], caption: '`__dict__` is the dictionary in which an object keeps its attributes. It shows the name Python really stored.' },
        { type: 'callout', tone: 'note', title: 'Honest note', text: 'The Python tutorial (section 9.6) says: "\u201CPrivate\u201D instance variables that cannot be accessed except from inside an object don\u2019t exist in Python." It also says the mangling rules "are designed mostly to avoid accidents". Name mangling is **not security**: never rely on it to hide a password.' },
        { type: 'callout', tone: 'tip', text: 'Methods can be private too: `def __log(self):` becomes `_BankAccount__log`.' },
      ],
      async run(s, a) {
        s.line('c4', null); s.mark('o4._balance', null); s.setField('o4', '_balance', '5000');
        OFF(s, S4);
        s.setText('title', '__private: Python renames it');
        s.show('c5');
        s.line('c5', 3);
        await s.wait(700, a);
        s.at('pk5', [380, s.p('c5.L3')[1]]); s.show('pk5');
        s.show('o5');
        await s.move('pk5', [[380, s.p('c5.L3')[1]], [520, 180], s.p('o5._BankAccount__balance')], 1300, a);
        s.hide('pk5');
        s.mark('o5._BankAccount__balance', 'new');
        await s.wait(600, a);
        s.line('c5', [5, 6]);
        await s.wait(900, a);
        s.line('c5', [10, 11, 12, 13], 'bad');
        s.show('t5a');
        await s.wait(1000, a);
        s.line('c5', [14, 15]);
        s.show('t5b');
        await s.wait(700, a);
        s.show('t5c');
      } },
    { short: 'The trap', kind: 'mistake',
      title: 'Trap: writing acc.__balance from outside',
      body: [
        'A favourite trick question: what does `acc.__balance = 0` do outside the class? It does **not** change the private balance. Renaming happens only for names written *inside* the class, so this line simply creates a brand-new attribute called `__balance`.',
        'The method still returns 5000, while `acc.__balance` shows 0. The object now holds two different attributes, as `__dict__` shows.',
      ],
      say: 'A favourite trick question: what does setting acc dot double underscore balance to zero do, outside the class? It does not change the private balance. Renaming happens only for names written inside the class, so this line simply creates a brand-new attribute, called double underscore balance. The method still returns 5000, while the new attribute shows 0. The object now holds two different attributes, as its dictionary shows.',
      blocks: [
        { type: 'code', file: 'trap.py', lines: TRAP, output: ['5000', '0', "['_BankAccount__balance', '__balance']"], caption: '`list(acc.__dict__)` lists the names of the attributes the object holds.' },
        { type: 'callout', tone: 'mistake', text: 'Thinking that `obj.__x = value` from outside changes the private attribute. It creates a new public attribute named `__x`; the real one, `_ClassName__x`, is untouched.' },
        { type: 'callout', tone: 'insight', title: 'Why name mangling exists', text: 'Its real job is to avoid **name clashes**. If a child class also uses `__balance`, it gets its own `_SavingsAccount__balance`, so it cannot overwrite the parent\u2019s value by accident.' },
        { type: 'callout', tone: 'note', text: '`__init__`, `__str__` and other dunder names are **not** renamed. Mangling needs two leading underscores and at most one trailing underscore; dunder names end with two.' },
      ],
      async run(s, a) {
        s.line('c5', null); s.mark('o5._BankAccount__balance', null); s.hide('pk5');
        OFF(s, S5);
        s.setText('title', 'The trap: acc.__balance = 0');
        ON(s, ['c6', 'o6a']);
        s.line('c6', [3, 8]);
        await s.wait(1000, a);
        s.line('c6', 9, 'bad');
        await s.wait(700, a);
        s.hide('o6a'); s.show('o6');
        s.mark('o6.__balance', 'bad');
        s.show('t6a');
        await s.wait(1000, a);
        s.line('c6', [10, 11]);
        s.mark('o6._BankAccount__balance', 'good');
        s.show('t6b');
      } },
    { short: 'Java, C++', kind: 'compare',
      title: 'Java and C++: real access keywords',
      body: [
        'Java and C++ check access when the code is **compiled**. Use a private field from outside, and the program does not even build. Java has four levels: `private`, default (no keyword: same package only), `protected` and `public`.',
        'C++ has `private`, `protected` and `public`. In a C++ `class`, members are private unless you say otherwise; in a `struct`, they are public. Python checks nothing in advance: it relies on names.',
      ],
      blocks: [
        { type: 'table', head: ['Java modifier', 'Who can use it', 'Nearest in Python'], rows: [
          ['`private`', 'the same class only', '`__name`'],
          ['default (no keyword)', 'classes in the same package', 'no equivalent'],
          ['`protected`', 'same package + subclasses', '`_name`'],
          ['`public`', 'every class', '`name`'],
        ], caption: 'A **package** in Java is a folder of related classes.' },
        { type: 'tabs', items: [
          { label: 'Python', lines: ['class BankAccount:', '    def __init__(self):', '        self.__balance = 5000', '', 'acc = BankAccount()', 'try:', '    print(acc.__balance)', 'except AttributeError as e:', '    print("AttributeError:", e)'], output: ["AttributeError: 'BankAccount' object has no attribute '__balance'"], caption: 'Python finds out only when the line runs.' },
          { label: 'Java', lang: 'java', lines: ['class BankAccount {', '    private int balance = 5000;', '}', '', 'public class Main {', '    public static void main(String[] a) {', '        BankAccount acc =', '            new BankAccount();', '        System.out.println(acc.balance);', '    }', '}'], expect: 'compile-error', errorHas: 'has private access', caption: 'Does not compile. javac says: `balance has private access in BankAccount`.' },
          { label: 'C++', lang: 'cpp', lines: ['#include <iostream>', 'using namespace std;', '', 'class BankAccount {', '    int balance = 5000;  // private', '};', '', 'int main() {', '    BankAccount acc;', '    cout << acc.balance;', '}'], expect: 'compile-error', errorHas: 'is private within this context', caption: 'Does not compile. g++ says: `\'int BankAccount::balance\' is private within this context`.' },
        ] },
        { type: 'callout', tone: 'cpp', text: 'A C++ `class` makes members **private by default**; a `struct` makes them **public by default**. That default is the main difference between the two, and it is what "class vs structure" questions want.' },
      ],
      async run(s, a) {
        s.line('c6', null); ['_BankAccount__balance', '__balance'].forEach(k => s.mark('o6.' + k, null));
        OFF(s, S6);
        s.setText('title', 'Java: four levels \u00B7 C++: three');
        s.show('jg');
        for (let r = 0; r < 4; r++) { s.mark('jg.' + r, 'hl'); await s.wait(700, a); s.mark('jg.' + r, null); }
        s.show('jgNote');
        await s.wait(500, a);
        ON(s, ['cppClass', 'cppStruct']);
        s.mark('cppClass.f0', 'bad'); s.mark('cppStruct.f0', 'good');
        s.show('cppT');
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "What are access modifiers?"',
      body: [
        'Start with the definition, name the three levels, then show you know Python\u2019s twist: naming conventions and name mangling instead of keywords. Finish with a small example, like a bank account with a private balance.',
        'If the interviewer works in Java, add the default package level. If they work in C++, add that class members are private by default and struct members are public.',
      ],
      blocks: [
        { type: 'say', title: 'Definition', text: 'Access modifiers, also called access specifiers, set the visibility of a class\u2019s attributes and methods. Public members can be used by any code, protected members by the class and its subclasses, and private members only inside the class itself.' },
        { type: 'say', title: '30-second answer', text: 'Access modifiers control which code can use a class\u2019s members. They protect an object\u2019s data and hide internal details, so the class can check every change. Java and C++ have keywords: public, protected and private, and Java also has default, package-level access. Python has no such keywords. It uses names: a plain name is public, a single underscore means internal or protected, and a double underscore triggers name mangling, which renames `__balance` to `_BankAccount__balance`. So in Python privacy is a convention, not a lock. For example, a bank account\u2019s holder name can be public while its balance is private and changes only through deposit and withdraw.' },
        { type: 'qa', items: [
          { q: 'Why do we need access modifiers?', a: 'To protect data (only the class\u2019s own methods, with their checks, can change private data), to hide details so they can change later without breaking other code, and to make the public part of a class clear and small.' },
          { q: 'Is private really private in Python?', a: 'No. `__x` is only renamed to `_ClassName__x`, which anyone can still use. Python\u2019s style guide says "no attribute is really private in Python". It prevents accidents, not determined access.' },
          { q: 'What is name mangling?', a: 'Inside a class body, Python rewrites any name of the form `__x` (two leading underscores, at most one trailing) to `_ClassName__x`. It mainly stops child classes from clashing with the parent\u2019s names.' },
          { q: 'Single or double underscore: which should I use?', a: 'Use a single underscore for internal details; it is the normal choice and child classes can use it. Use a double underscore only when you must stop a child class from overwriting the name by accident.' },
          { q: 'What is the default access in Java, and in C++?', a: 'Java: with no keyword, a member is package-private (usable only inside the same package). C++: members of a `class` are private by default, members of a `struct` are public.' },
          { q: 'Can we override a private method in Java?', a: 'No. A private method is not visible to subclasses, so a method with the same name in the child is a new, separate method. Putting `@Override` on it gives a compile error.' },
          { q: 'Are private members inherited?', a: 'Java: private members are not inherited (a subclass cannot use them). C++: they are part of the derived object but not accessible. Python: the attribute is in the object, but `self.__x` in the child is renamed to `_Child__x` and fails.' },
        ] },
      ],
      async run(s, a) {
        ['cppClass.f0', 'cppStruct.f0'].forEach(r => s.mark(r, null));
        OFF(s, S7);
        s.setText('title', 'The 30-second answer');
        s.show('say8');
        for (const b of ['st1', 'st2', 'st3', 'st4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: the IBPS SO sample question',
      body: [
        'The IBPS SO IT Officer handout prints one official sample question, and it is about access: "Public data can be accessed" from where? The best option is **both from the base class and from its derived classes**.',
        'Public data can be used by outside code as well, but that is not among the options. And in the 2025 paper, a memory-based question asked which members a subclass does not inherit: the **private** ones.',
      ],
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where access is tested (research, Dec 2026)', text: '**IBPS SO IT Officer**: the official sample in the CRP SPL-XIV Mains handout (2024), and Q24 of the 2025 memory-based paper (private members are not inherited). **UGC NET CS**, **ISRO** and **NIELIT** ask OOP mostly in C++ style. The usual access pattern in tests is a C++ program that uses a private member from outside: it does not compile. Answers in this course were checked by running code.' },
        { type: 'code', lang: 'cpp', file: 'public_data.cpp', lines: ['#include <iostream>', 'using namespace std;', '', 'class Base {', 'public:', '    int pub = 1;', '};', '', 'class Derived : public Base {', 'public:', '    int get() { return pub; }', '};', '', 'int main() {', '    Derived d;', '    cout << "outside=" << d.pub;', '    cout << " derived=" << d.get();', '    cout << endl;', '}'], output: ['outside=1 derived=1'], caption: 'Public data is used from the derived class and from outside (`main`).' },
        { type: 'callout', tone: 'tip', text: 'In exam options, **public** is the widest level, **private** the narrowest. If "outside code" is missing from the options, pick the one that includes derived classes.' },
      ],
      async run(s, a) {
        OFF(s, S8);
        s.hide('title');
        ON(s, ['q', ...OPTS]);
        await s.wait(900, a);
        s.mark('q2', 'good');
        ['q1', 'q3', 'q4', 'q5'].forEach(q => s.mark(q, 'dim'));
        ON(s, ['qa', 'qw']);
        await s.wait(700, a);
        s.show('qg');
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'Access control decides which code may use each member: public for everyone, protected for the class and its children, private for the class alone. Java and C++ enforce it with keywords when the code is compiled.',
        'Python uses names instead: `name`, `_name` and `__name`, where the double underscore triggers name mangling. It prevents accidents, not determined access.',
      ],
      say: 'Access control decides which code may use each member: public for everyone, protected for the class and its children, private for the class alone. Java and C++ enforce it with keywords when the code is compiled. Python uses names instead: a plain name, a single underscore, and a double underscore, where the double underscore triggers name mangling. It prevents accidents, not determined access.',
      blocks: [
        { type: 'checklist', items: [
          '**Public**: any code · **protected**: the class and its child classes · **private**: only the class itself.',
          'Python has **no access keywords**: `name` is public, `_name` is internal (protected), `__name` is private.',
          '`__name` is **name-mangled** to `_ClassName__name`: an AttributeError from outside, but still reachable. Not security.',
          '`obj.__x = 1` written outside the class creates a **new** attribute; it does not touch the private one.',
          'Java: private, default (package), protected, public. C++: `class` members private by default, `struct` members public.',
        ] },
      ],
      run(s) {
        [...OPTS].forEach(q => s.mark(q, null));
        OFF(s, S9);
        s.setText('title', ''); s.hide('title');
        ON(s, ['sum', ...BLOCKS, 'next']);
      } },
  ],
});
})();

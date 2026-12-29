/* Lesson 1: Why OOP? Procedural vs Object-Oriented Programming.
 * Sources: notes/research/R1 (8 of 10 companies ask "What is OOP / the four pillars"), R2 (on 14-15 of 16 lists),
 * R3 (GATE CSE 2005 question; GATE 2026 syllabus has no OOP; SEBI / IBPS SO ask OOP). Every program here was run.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));
const OFF = (s, ids) => ids.forEach(i => s.hide(i));
const PROC = ['data', 'f1', 'f2', 'a1', 'a2', 'tProc'];
const PROC2 = ['f3', 'f4', 'a3', 'a4', 'who'];
const OBJ = ['cap', 'card', 'mdep', 'mwd', 'lk1', 'lk2', 'me', 'call', 'rule'];
const WORLD = ['bCust', 'bAtm', 'bAcc', 'w1', 'w2'];
const PILLARS = ['pE', 'pA', 'pI', 'pP'];
const CODE_LINES = [
  'class BankAccount:',
  '    def __init__(self, holder, balance):',
  '        self.holder = holder',
  '        self.balance = balance',
  '',
  '    def deposit(self, amount):',
  '        self.balance += amount',
  '',
  '    def withdraw(self, amount):',
  '        if amount > self.balance:',
  '            print("Not enough balance")',
  '        else:',
  '            self.balance -= amount',
  '',
  'acc1 = BankAccount("Priya", 5000)',
  'acc2 = BankAccount("Rahul", 800)',
  'acc1.deposit(500)',
  'acc2.withdraw(2000)',
  'acc1.withdraw(2000)',
  'print(acc1.holder, acc1.balance)',
  'print(acc2.holder, acc2.balance)',
];
const PROC_LINES = [
  'balance = 5000          # shared data',
  '',
  'def deposit(amount):',
  '    global balance',
  '    balance += amount',
  '',
  'def withdraw(amount):',
  '    global balance',
  '    if amount > balance:',
  '        print("Not enough balance")',
  '    else:',
  '        balance -= amount',
  '',
  'deposit(500)',
  'withdraw(9000)',
  'withdraw(2000)',
  'print("Priya", balance)',
];

OOP.lesson({
  id: 'what-is-oop',
  summary: 'What object-oriented programming is, why we moved to it from plain functions and shared data, the four pillars in one picture, and how to answer "What is OOP?" in an interview.',
  minutes: 12,
  askedAs: [
    { q: '"What is OOPS. Explain 4 pillars of OOPS along with examples."', src: 'TCS Digital interview experience (GeeksforGeeks). "What is OOP / the four pillars" came up at 8 of the 10 companies researched.' },
    { q: '"What are OOPS and its four pillars? Name some languages that are based on OOPS."', src: 'Cognizant GenC 2022 interview experience (GeeksforGeeks)' },
    { q: '"What is the difference between Procedural Programming and OOP?"', src: 'GeeksforGeeks OOP Interview Questions Q1; on 9 of 16 general interview lists' },
    { q: '"What is the need for OOPs?"', src: 'InterviewBit OOPs Interview Questions Q2; on 9 of 16 lists' },
  ],
  goals: [
    { text: 'What procedural programming is, and where it breaks', step: 2 },
    { text: 'What OOP means: data and methods bundled into objects', step: 3 },
    { text: 'How objects model real things and work together', step: 4 },
    { text: 'The four pillars at a glance', step: 6 },
    { text: 'How to answer "What is OOP?" and "Procedural vs OOP"', step: 8 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // procedural picture: one shared piece of data, functions all around it
    s.block('data', 400, 330, { w: 150, d: 150, h: 34, tone: 'accent', label: 'balance = 5000', size: 14, side: 'shared data' });
    s.block('f1', 150, 170, { w: 120, d: 70, h: 20, label: 'deposit()', dir: 'fall', size: 13 });
    s.block('f2', 650, 170, { w: 120, d: 70, h: 20, label: 'withdraw()', dir: 'fall', size: 13 });
    s.block('f3', 150, 470, { w: 120, d: 70, h: 20, label: 'add_bonus()', dir: 'fall', size: 13 });
    s.block('f4', 650, 470, { w: 120, d: 70, h: 20, label: 'fix_report()', dir: 'fall', size: 13 });
    s.arrow('a1', 'f1', 'data', { kind: 'flow' });
    s.arrow('a2', 'f2', 'data', { kind: 'flow' });
    s.arrow('a3', 'f3', 'data', { kind: 'flow' });
    s.arrow('a4', 'f4', 'data', { kind: 'flow' });
    s.tag('tProc', 400, 538, 'Any function can read or change balance directly', 'note');
    s.tag('who', 400, 96, 'balance is now -900. Which function did it?', 'bad');
    // the object picture: data and methods in one unit
    s.area('cap', 450, 300, 420, 320, 'ONE OBJECT = DATA + METHODS');
    s.obj('card', 450, 250, { name: 'acc1', cls: 'BankAccount', fields: [['holder', '"Priya"'], ['balance', '5000']], w: 230 });
    s.tag('mdep', 365, 395, 'deposit(amount)', 'accent');
    s.tag('mwd', 545, 395, 'withdraw(amount)', 'accent');
    s.link('lk1', [365, 380], [400, 305], { dashed: true });
    s.link('lk2', [545, 380], [500, 305], { dashed: true });
    s.node('me', 115, 300, '🧑‍💻', 'your code', { w: 78, h: 62 });
    s.arrow('call', 'me', 'mdep', { kind: 'flow', bend: 26, label: 'acc1.deposit(500)' });
    s.tag('rule', 450, 512, 'Your code asks the object; the object changes its own data', 'good');
    // objects in the real world, talking by calling methods
    s.block('bCust', 150, 360, { w: 110, d: 90, h: 40, label: 'Priya', side: 'Customer', size: 16 });
    s.block('bAtm', 400, 250, { w: 110, d: 90, h: 60, tone: 'dark', label: 'ATM', side: 'ATM object', size: 18 });
    s.block('bAcc', 650, 360, { w: 110, d: 90, h: 40, tone: 'accent', label: 'acc1', side: 'BankAccount', size: 16 });
    s.packet('m1', 'withdraw(2000)');
    s.packet('m2', 'OK, balance 3500', 'green');
    s.tag('w1', 400, 470, 'Each object keeps its own data and does its own job', 'plain');
    s.tag('w2', 400, 504, 'Objects work together by calling each other\u2019s methods', 'plain');
    // the program in Python
    s.code('code', 400, 296, { lines: CODE_LINES, title: 'bank.py', size: 12.5 });
    // the four pillars
    s.block('pE', 230, 215, { w: 170, d: 90, h: 26, label: 'Encapsulation', dir: 'fall', size: 14, side: 'bundle + protect data', icon: '' });
    s.block('pA', 570, 215, { w: 170, d: 90, h: 26, label: 'Abstraction', dir: 'fall', size: 14, side: 'show what, hide how' });
    s.block('pI', 230, 410, { w: 170, d: 90, h: 26, label: 'Inheritance', dir: 'fall', size: 14, side: 'reuse: IS-A' });
    s.block('pP', 570, 410, { w: 170, d: 90, h: 26, label: 'Polymorphism', dir: 'fall', size: 14, side: 'one call, many forms' });
    s.tag('tPil', 400, 528, 'Lessons 9, 10, 15 and 19 teach each pillar in depth', 'plain');
    // procedural vs OOP table
    s.grid('cmp', 400, 92, { cols: ['', 'Procedural', 'Object-oriented'], w: [130, 250, 250], rh: 36, rows: [
      ['Built from', 'functions', 'objects (data + methods)'],
      ['Data', 'shared; any function edits it', 'inside objects, via methods'],
      ['Reuse', 'copy or call functions', 'inheritance and composition'],
      ['Grows well?', 'gets tangled when large', 'yes: split into classes'],
      ['Good for', 'small scripts, one-off tasks', 'large apps, teams, change'],
      ['Languages', 'C (procedural)', 'Python, Java, C++, C#'],
    ] });
    s.tag('cmpNote', 400, 400, 'Python lets you write both styles, even in one program', 'note');
    // interview: the 30-second answer as a staircase
    s.tag('say', 400, 122, '"OOP organises a program as objects that bundle data and methods"', 'big');
    s.block('s1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Define', size: 20 });
    s.block('s2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'Why', size: 20 });
    s.block('s3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: '4 pillars', size: 20 });
    s.block('s4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'Example', size: 20 });
    s.tag('sayTip', 400, 520, 'Define, say why, name the four pillars, give one example, then stop', 'plain');
    // exam corner: GATE CSE 2005
    s.tag('q', 400, 70, 'GATE CSE 2005: essential features of an OOP language?', 'title');
    s.tag('q1', 400, 130, '(i) Abstraction and encapsulation');
    s.tag('q2', 400, 180, '(ii) Strictly-typedness');
    s.tag('q3', 400, 230, '(iii) Type-safe property coupled with sub-type rule');
    s.tag('q4', 400, 280, '(iv) Polymorphism in the presence of inheritance');
    s.tag('qa', 400, 348, 'Answer: (B) (i) and (iv) only', 'big');
    s.tag('qw', 400, 400, 'Python is not strictly typed, yet it is fully object-oriented', 'plain');
    s.tag('qg', 400, 470, 'Today: the GATE CS syllabus says "Programming in C" and has no OOP', 'note');
    s.tag('qs', 400, 516, 'SEBI Grade A (IT), IBPS SO and UGC NET do ask OOP questions', 'good');
    // recap
    s.tag('sum', 400, 70, 'OOP = objects that bundle data + methods', 'big');
    s.tag('next', 400, 530, 'Next: Lesson 2, Class and Object', 'accent');
  },
  steps: [
    { short: 'Procedural', kind: 'concept',
      title: 'The procedural way: data in one place, functions around it',
      body: [
        'Most of us first learn to program in the **procedural** style. We keep some data, like a bank `balance`, and write **functions** such as `deposit()` and `withdraw()` that change it.',
        'The program is a list of steps: call this function, then that one. The data sits apart from the functions, and any function is allowed to reach in and change it.',
      ],
      blocks: [
        { type: 'code', file: 'bank_procedural.py', lines: PROC_LINES, output: ['Not enough balance', 'Priya 3500'], caption: 'Works fine for one account. `global` lets each function change the shared `balance`.' },
      ],
      run(s) {
        s.setText('title', 'Procedural: data in one place, functions everywhere');
        ON(s, ['title', ...PROC]);
      } },
    { short: 'The problem', kind: 'why',
      title: 'Where it breaks: the program grows',
      body: [
        'Now the bank adds more features: bonuses, reports, charges. Each one is another function that touches the same `balance`. One day the balance shows **minus 900**, and nobody knows which function did it.',
        'Adding a second customer is just as messy: you need `balance2`, `deposit2()`, or lists you must keep in step by hand. Shared data plus many functions makes a big program hard to debug, hard to change and easy to break.',
      ],
      blocks: [
        { type: 'callout', tone: 'insight', text: 'This is the **need for OOP**: keep each piece of data together with the few functions that are allowed to change it.' },
      ],
      async run(s, a) {
        ON(s, PROC2);
        await s.wait(500, a);
        s.mark('a4', 'bad'); s.mark('f4', 'bad');
        s.setText('data', 'balance = -900'); s.mark('data', 'bad');
      } },
    { short: 'Objects', kind: 'concept',
      title: 'OOP: bundle the data with the methods that use it',
      body: [
        '**Object-oriented programming (OOP)** organises a program around **objects**. An object keeps its own data, like `holder` and `balance`, together with the functions that work on that data. Functions that belong to an object are called **methods**.',
        'Your code does not edit the balance from outside. It **asks** the object: `acc1.deposit(500)`. The object updates its own data, so the rules for changing it live in one place.',
      ],
      blocks: [
        { type: 'callout', tone: 'note', title: 'Honest note for Python', text: 'Python does not lock attributes away: outside code *can* still write `acc1.balance = -900`. The OOP habit is to change data only through methods, and Lesson 9 shows how Python enforces it with `@property`.' },
      ],
      async run(s, a) {
        OFF(s, [...PROC, ...PROC2]);
        s.mark('a4', null); s.mark('f4', null); s.mark('data', null); s.setText('data', 'balance = 5000');
        s.setText('title', 'Object-oriented: each object owns its data');
        ON(s, ['cap', 'card', 'mdep', 'mwd', 'lk1', 'lk2']);
        await s.wait(700, a);
        ON(s, ['me', 'call']);
        await s.wait(900, a);
        s.hl('mdep');
        s.setField('card', 'balance', '5500');
        s.show('rule');
      } },
    { short: 'Real world', kind: 'how',
      title: 'Objects model real things and talk by calling methods',
      body: [
        'OOP feels natural because the real world is made of things. A customer, an ATM and a bank account each become an **object**, each with its own data and its own job.',
        'They work together by sending messages, which in code means **calling methods**. The ATM calls `withdraw(2000)` on the account, and the account checks its balance and replies. Nobody else touches the money.',
      ],
      async run(s, a) {
        s.hl('mdep', false);
        OFF(s, OBJ);
        s.setText('title', 'Real things become objects');
        ON(s, WORLD);
        s.at('m1', [150, 240]); s.show('m1');
        await s.move('m1', [[150, 240], [400, 112], [650, 240]], 1800, a);
        s.hide('m1'); s.hl('bAcc');
        await s.wait(600, a);
        s.hl('bAcc', false);
        s.at('m2', [650, 240]); s.show('m2');
        await s.move('m2', [[650, 240], [400, 112], [150, 240]], 1800, a);
      } },
    { short: 'In code', kind: 'code',
      title: 'The same bank, written as a class in Python',
      body: [
        'A **class** is the plan, and each **object** is made from it. Here `BankAccount` is the class, and `acc1` and `acc2` are two separate objects, each with its own holder and balance.',
        'Watch the highlighted lines: the class is described once, two accounts are made from it, and every change goes through a method. The second customer costs one line, not a new set of functions.',
      ],
      blocks: [
        { type: 'code', file: 'bank.py', lines: CODE_LINES, output: ['Not enough balance', 'Priya 3500', 'Rahul 800'], caption: 'Rahul has only 800, so `withdraw(2000)` is refused inside the object. Priya: 5000 + 500 - 2000 = 3500.' },
        { type: 'callout', tone: 'java', text: 'In Java every line of code must live inside a class, so even "Hello World" is a class. Python lets you mix plain functions and classes.' },
      ],
      async run(s, a) {
        s.hide('m2');
        OFF(s, WORLD);
        s.hide('title');
        s.show('code');
        for (const ln of [1, [2, 3, 4], [6, 7], [9, 10, 11, 12, 13], [15, 16], [17, 18, 19], [20, 21]]) {
          s.line('code', ln);
          await s.wait(1100, a);
        }
      } },
    { short: 'Four pillars', kind: 'concept',
      title: 'The four pillars of OOP',
      body: [
        'Every OOP language is built on four ideas, called the **four pillars**. **Encapsulation** bundles data with its methods and protects it. **Abstraction** shows what an object does and hides how. **Inheritance** lets a new class reuse an existing one. **Polymorphism** lets one method call behave differently for different objects.',
        'This lesson only names them. Each one gets its own lesson later, with code and interview questions.',
      ],
      blocks: [
        { type: 'table', head: ['Pillar', 'Meaning', 'Everyday example'], rows: [
          ['Encapsulation', 'Bundle data + methods; control changes', 'ATM: you never touch the cash box'],
          ['Abstraction', 'Show what, hide how', 'Car pedal hides the engine'],
          ['Inheritance', 'Reuse an existing class (IS-A)', 'Savings account IS-A account'],
          ['Polymorphism', 'One call, many forms', '`speak()`: dog barks, cat meows'],
        ], caption: 'Lessons 9, 10, 15 and 19 cover each pillar.' },
      ],
      async run(s, a) {
        s.line('code', null); s.hide('code');
        s.setText('title', 'The four pillars of OOP'); s.show('title');
        ON(s, [...PILLARS, 'tPil']);
        for (const p of PILLARS) { s.hl(p); await s.wait(900, a); s.hl(p, false); }
      } },
    { short: 'vs procedural', kind: 'compare',
      title: 'Procedural vs object-oriented programming',
      body: [
        'Procedural code is built from **functions** working on shared data. Object-oriented code is built from **objects** that keep their data and methods together.',
        'Neither is wrong. A short script is often simplest as a few functions. OOP pays off when the program is large, worked on by a team, and keeps changing.',
      ],
      blocks: [
        { type: 'table', head: ['', 'Procedural', 'Object-oriented'], rows: [
          ['Program is built from', 'Functions (procedures)', 'Objects, made from classes'],
          ['Data', 'Separate, often shared; any function can change it', 'Kept inside objects; changed through methods'],
          ['Reuse', 'Call or copy functions', 'Inheritance and composition'],
          ['Large programs', 'Hard to change safely', 'Easier: split into independent classes'],
          ['Approach', 'Top-down: break the task into steps', 'Bottom-up: find the objects, then connect them'],
          ['Example languages', 'C', 'Python, Java, C++, C#'],
        ] },
      ],
      run(s) {
        OFF(s, [...PILLARS, 'tPil']);
        s.setText('title', 'Procedural vs object-oriented');
        ON(s, ['cmp', 'cmpNote']);
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "What is OOP?"',
      body: [
        'Keep it to about thirty seconds. Give the definition, say why it is needed, name the four pillars, give one real example, and stop. The interviewer will pick the next question from what you said.',
        'Almost every company asks for a **real-life example**, so have the bank account or the car ready.',
      ],
      blocks: [
        { type: 'say', title: 'Definition', text: 'Object-oriented programming is a way of writing programs as a set of objects. Each object bundles its data, called attributes, with the functions that work on that data, called methods. Objects are created from classes.' },
        { type: 'say', title: '30-second answer', text: 'OOP organises code around objects instead of loose functions and shared data. Each object keeps its own data and exposes methods, so changes happen in one controlled place. That makes large programs easier to understand, reuse and change. It rests on four pillars: encapsulation, abstraction, inheritance and polymorphism. For example, in a banking app every account is an object with its own balance, and other code can only change it by calling deposit or withdraw.' },
        { type: 'qa', items: [
          { q: 'Why do we need OOP?', a: 'Because large procedural programs with shared data become tangled: any function can change any data, so bugs are hard to trace and changes break other parts. OOP keeps data with its methods, which gives modular, reusable and easier-to-maintain code.' },
          { q: 'What are the advantages of OOP?', a: 'Modularity (each class is a unit), reuse (inheritance, composition), data protection (encapsulation), easier maintenance and testing, and code that mirrors real-world things, which helps teams understand it.' },
          { q: 'What are the limitations of OOP?', a: 'It needs more design up front, small programs become longer than needed, objects can use more memory and run slower than plain code, and a poor class design is hard to undo. Not every problem fits objects well.' },
          { q: 'Name some OOP languages.', a: 'Python, Java, C++, C#, Ruby, Kotlin, Swift and PHP. C is procedural, not object-oriented.' },
          { q: 'What other programming paradigms are there?', a: 'Procedural (C), functional (Haskell; also map/filter and lambdas in Python) and logic programming (Prolog). Python supports procedural, object-oriented and functional styles.' },
          { q: 'Can a Python program run without any class?', a: 'Yes. Python is multi-paradigm, so a script of plain functions runs fine. But every value in it, even `5` or a function, is still an object of some class. In Java you cannot: every program needs at least one class.' },
        ] },
      ],
      async run(s, a) {
        OFF(s, ['cmp', 'cmpNote']);
        s.setText('title', 'The 30-second answer');
        ON(s, ['say']);
        for (const b of ['s1', 's2', 's3', 's4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: GATE, SEBI and IBPS',
      body: [
        'Government and bank IT exams ask OOP as short multiple-choice questions. A classic one is from GATE CSE 2005: which are the essential features of an object-oriented language?',
        'The answer is abstraction with encapsulation, and polymorphism with inheritance. Strict typing is not essential: Python is not strictly typed, yet it is fully object-oriented.',
      ],
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where OOP is tested (research, Dec 2026)', text: '**GATE CS 2026** syllabus: "Programming in C". It has no OOP, so the 2005 question is practice only. **SEBI Grade A (IT) 2025** lists "Abstraction, Encapsulation, Polymorphism, Inheritance" in its official syllabus. **IBPS SO IT Officer** and **UGC NET CS** ask a few OOP questions per paper, mostly in C++ style.' },
        { type: 'callout', tone: 'tip', text: 'Exam options often mix the four pillars with unrelated words like *compilation* or *strict typing*. If a choice is not one of the four pillars, it is usually the odd one out.' },
      ],
      async run(s, a) {
        OFF(s, ['say', 's1', 's2', 's3', 's4', 'sayTip', 'title']);
        ON(s, ['q', 'q1', 'q2', 'q3', 'q4']);
        await s.wait(900, a);
        s.mark('q1', 'good'); s.mark('q4', 'good');
        s.mark('q2', 'dim'); s.mark('q3', 'dim');
        ON(s, ['qa', 'qw']);
        await s.wait(600, a);
        ON(s, ['qg', 'qs']);
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'Procedural code keeps data apart from the functions that change it, which gets tangled as programs grow. OOP bundles data and methods into objects made from classes, and objects work together by calling methods.',
        'Remember the four pillars, and answer "What is OOP?" with a definition, the reason, the pillars and one real example.',
      ],
      blocks: [
        { type: 'checklist', items: [
          '**OOP** = a program built from objects; each object bundles **data (attributes)** with **methods**.',
          'We need it because shared data plus many functions becomes hard to debug and change.',
          'Objects model real things and work together by **calling methods**.',
          'Four pillars: **encapsulation, abstraction, inheritance, polymorphism**.',
          'Procedural is fine for small scripts; OOP pays off for large, changing programs.',
        ] },
      ],
      run(s) {
        ['q1', 'q2', 'q3', 'q4'].forEach(q => s.mark(q, null));
        OFF(s, ['q', 'q1', 'q2', 'q3', 'q4', 'qa', 'qw', 'qg', 'qs']);
        ON(s, ['sum', ...PILLARS, 'next']);
      } },
  ],
});
})();

/* Lesson 10: Abstraction, and Abstraction vs Encapsulation.
 * Sources: notes/research/R2 (abstraction on 14 of 16 general lists, "how is data abstraction achieved" on 6,
 * abstraction vs encapsulation on 7, levels of data abstraction on 2), R1 (HCLTech GET 2023 and Cognizant GenC Next 2022
 * interviews), R3 (IBPS SO 2024 Q11, SEBI Grade A IT 2025 syllabus, GATE CSE 2005, ISRO CSE 2026 Q19), R4 (M11: the
 * abstraction / encapsulation mix-up; the TV remote analogy and its fix). Tpoint Tech Q35 and Q36 answers were opened on
 * 2026-12-30. Every program here was run (tools/check-code.mjs).
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));
const OFF = (s, ids) => ids.forEach(i => s.hide(i));
const PARTS = ['pEng', 'pGear', 'pFuel', 'pBrake'];
const CAR = ['ui', ...PARTS, 'lk1', 'lk2', 'lk3', 'lk4', 'driver', 'drive', 'tWhat', 'tHow', 'tRes'];
const STACKS = ['b1in', 'b1ui', 'b2in', 'b2ui', 'b3in', 'b3ui', 'n1', 'n2', 'n3'];
const EMAIL = ['aUse', 'aImp', 'useCode', 'tUse', 'mailCls', 'tHid', 'callA', 'tDone'];
const ABS = ['shape', 'circ', 'rect', 'e1', 'e2', 'tW', 'tC', 'tR', 'tL'];
const TV = ['tv', 'remote', 'tA', 'tA2', 'tE', 'tE2', 'tBoth'];
const BANK = ['acct', 'lensA', 'lensE', 'lkA', 'lkE', 'callCode'];
const MYTH = ['my1', 'fa1', 'my2', 'fa2', 'my3', 'fa3', 'neq'];
const STAIR = ['say', 'st1', 'st2', 'st3', 'st4', 'sayTip'];
const OPTS = ['oa', 'ob', 'oc', 'od', 'oe'];
const EXAM = ['q', 'q0', ...OPTS, 'qa', 'qtrap', 'qs', 'qg'];

const EMAIL_LINES = [
  'class EmailService:',
  '    def send_email(self, to, text):',
  '        self._connect()',
  '        self._login()',
  '        msg = self._build(to, text)',
  '        print("Sent:", msg)',
  '        self._close()',
  '',
  '    def _connect(self):',
  '        print("Connecting to server")',
  '',
  '    def _login(self):',
  '        print("Logging in")',
  '',
  '    def _build(self, to, text):',
  '        return f"To: {to} | {text}"',
  '',
  '    def _close(self):',
  '        print("Connection closed")',
  '',
  'mailer = EmailService()',
  'mailer.send_email("diya@example.com",',
  '                  "Class at 10")',
];
const SHAPE_LINES = [
  'from abc import ABC, abstractmethod',
  '',
  'class Shape(ABC):       # the WHAT',
  '    @abstractmethod',
  '    def area(self):',
  '        pass',
  '',
  'class Circle(Shape):    # one HOW',
  '    def __init__(self, r):',
  '        self.r = r',
  '',
  '    def area(self):',
  '        return 3.14 * self.r * self.r',
  '',
  'class Rectangle(Shape): # another HOW',
  '    def __init__(self, w, h):',
  '        self.w = w',
  '        self.h = h',
  '',
  '    def area(self):',
  '        return self.w * self.h',
  '',
  'for s in [Circle(2), Rectangle(3, 4)]:',
  '    print(s.area())',
];
const BANK_LINES = [
  'class BankAccount:',
  '    def __init__(self, holder, balance):',
  '        self.holder = holder',
  '        self.__balance = balance',
  '',
  '    # read-only: there is no setter',
  '    @property',
  '    def balance(self):',
  '        return self.__balance',
  '',
  '    # the WHAT: one simple public method',
  '    def withdraw(self, amount):',
  '        if self.__allowed(amount):',
  '            self.__balance -= amount',
  '            print("Paid Rs.", amount)',
  '        else:',
  '            print("Declined")',
  '',
  '    # the HOW: a hidden check',
  '    def __allowed(self, amount):',
  '        if amount <= 0 or amount > 25000:',
  '            return False',
  '        return amount <= self.__balance',
  '',
  'acc = BankAccount("Priya", 5000)',
  'acc.withdraw(2000)',
  'acc.withdraw(9000)',
  'print(acc.balance)',
  'try:',
  '    acc.balance = 0',
  'except AttributeError as e:',
  '    print("Blocked:", type(e).__name__)',
];

/* voice: snake_case names such as send_email are read out as "send email" (the shared reader would say "underscore") */
const plainSay = p => p.replace(/`([^`]+)`/g, (m, c) => ' ' + c.replace(/([A-Za-z0-9])_([A-Za-z])/g, '$1 $2').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/([A-Za-z_)\]])\.([A-Za-z_])/g, '$1 dot $2') + ' ')
  .replace(/\*\*/g, '').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1$2');
const voiced = steps => steps.map(s => (/`[^`]*[A-Za-z0-9]_[A-Za-z][^`]*`/.test(s.body.join(' ')) ? { ...s, say: s.body.map(plainSay).join(' ') } : s));

OOP.lesson({
  id: 'abstraction',
  summary: 'Abstraction shows what an object does and hides how it does it. See how a class achieves it with a few public methods, how abstract classes make it formal, and how to answer the classic question: abstraction vs encapsulation.',
  minutes: 13,
  askedAs: [
    { q: '"What is Abstraction?"', src: 'GeeksforGeeks OOP Interview Questions Q7; on 14 of 16 general interview lists' },
    { q: '"what is abstraction and how can we achieve it" / "what is encapsulation the difference between the both?"', src: 'HCLTech Graduate Engineer Trainee interview, 2023 (GeeksforGeeks interview experience)' },
    { q: '"What is the difference between Abstraction and Encapsulation?"', src: 'PrepInsta Top 50+ OOPS Interview Questions Q37; on 7 of 16 lists' },
    { q: '"How is data abstraction accomplished?"', src: 'InterviewBit OOPs Interview Questions (PDF) Q33; on 6 of 16 lists' },
  ],
  goals: [
    { text: 'What abstraction is: show what, hide how', step: 2 },
    { text: 'How a class hides the "how" behind a few public methods', step: 3 },
    { text: 'Abstract classes and interfaces as the formal tool', step: 4 },
    { text: 'Abstraction vs encapsulation, with one class that shows both', step: 6 },
    { text: 'How to answer it in interviews and exams', step: 8 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // step 1: the car. A simple control layer floating over the hidden parts
    PARTS.forEach((id, k) => s.block(id, 230 + k * 135, 460, { w: 80, d: 60, h: 30, tone: 'dark', label: ['engine', 'gearbox', 'fuel', 'brakes'][k], size: 13 }));
    PARTS.forEach((id, k) => s.link('lk' + (k + 1), [440, 262], [230 + k * 135, 412], { dashed: true }));
    s.block('ui', 440, 230, { w: 230, d: 130, h: 16, tone: 'accent', label: 'wheel · pedals · gears', dir: 'fall', size: 14 });
    s.node('driver', 105, 215, '🧑', 'driver', { w: 76, h: 62 });
    s.arrow('drive', 'driver', 'ui', { kind: 'flow', label: 'press' });
    s.tag('tWhat', 680, 150, 'WHAT the driver uses', 'accent');
    s.tag('tHow', 400, 522, 'HOW it works: hidden under the bonnet', 'note');
    s.tag('tRes', 400, 80, 'A few simple controls; the car does the rest', 'good');
    s.packet('pk', 'accelerate');
    // step 2 and recap: three abstractions, each a simple top over a complex inside
    [['b1', 150, 'pedals', 'engine, gears'], ['b2', 400, 'screen', 'PIN, ledger, cash'], ['b3', 650, 'sorted()', 'sort algorithm']].forEach(([id, x, top, inside]) => {
      s.block(id + 'in', x, 372, { w: 110, d: 80, h: 46, tone: 'dark', side: inside, sideSize: 11.5 });
      s.block(id + 'ui', x, 326, { w: 110, d: 80, h: 14, tone: 'accent', label: top, size: 14 });
    });
    s.tag('n1', 150, 452, 'Car');
    s.tag('n2', 400, 452, 'ATM');
    s.tag('n3', 650, 452, 'Python sorted()');
    s.tag('def', 400, 92, 'Abstraction = show WHAT, hide HOW', 'big');
    s.tag('legend', 400, 498, 'Top layer: what you use  ·  block below: how it works (hidden)', 'plain');
    s.tag('vs', 400, 150, 'Encapsulation protects the data; abstraction hides the complexity', 'plain');
    s.tag('next', 400, 505, 'Next: Lesson 11, Magic (Dunder) Methods', 'accent');
    // step 3: using the class vs implementing the class
    s.area('aUse', 175, 290, 290, 330, 'USING THE CLASS');
    s.area('aImp', 575, 290, 360, 330, 'IMPLEMENTING THE CLASS');
    s.code('useCode', 175, 262, { lines: ['mailer = EmailService()', 'mailer.send_email(', '    "diya@example.com",', '    "Class at 10")'], title: 'app.py', size: 12.5 });
    s.tag('tUse', 175, 392, 'You only need this one method', 'plain');
    s.cls('mailCls', 575, 262, { name: 'EmailService', methods: ['+ send_email(to, text)', '_connect()', '_login()', '_build(to, text)', '_close()'], w: 230 });
    s.tag('tHid', 575, 395, 'Internal helpers: only send_email() calls them', 'note');
    s.arrow('callA', 'useCode.L2', 'mailCls.m0', { kind: 'flow' });
    s.tag('tDone', 400, 492, 'One call for the user, four hidden steps inside', 'good');
    // step 4: the formal tool
    s.cls('shape', 400, 150, { name: 'Shape', kind: 'abstract', methods: [{ t: '+ area()', abs: true }], w: 170 });
    s.cls('circ', 230, 350, { name: 'Circle', fields: ['- r'], methods: ['+ area()'], w: 170 });
    s.cls('rect', 570, 350, { name: 'Rectangle', fields: ['- w', '- h'], methods: ['+ area()'], w: 170 });
    s.arrow('e1', 'circ', 'shape', { kind: 'extends' });
    s.arrow('e2', 'rect', 'shape', { kind: 'extends' });
    s.tag('tW', 640, 150, 'WHAT: every shape has area()', 'accent');
    s.tag('tC', 230, 440, 'HOW: 3.14 × r × r');
    s.tag('tR', 570, 450, 'HOW: w × h');
    s.tag('tL', 400, 515, 'Full lessons: 23 (abstract classes) and 24 (interfaces)', 'plain');
    // step 5: one TV, two pillars
    s.block('tv', 560, 330, { w: 190, d: 44, h: 130, tone: 'dark', side: 'sealed: no way in', sideSize: 13 });
    s.block('remote', 210, 360, { w: 46, d: 130, h: 14, tone: 'accent', label: 'power  vol  ch', size: 12 });
    s.packet('sig', 'vol +');
    s.tag('tA', 210, 440, 'ABSTRACTION: a few simple buttons', 'accent');
    s.tag('tA2', 210, 470, 'what can I do? (design level)', 'plain');
    s.tag('tE', 560, 440, 'ENCAPSULATION: parts sealed inside', 'accent');
    s.tag('tE2', 560, 470, 'who can touch them? (implementation level)', 'plain');
    s.tag('tBoth', 400, 515, 'One TV, two pillars: always say which part you mean', 'good');
    // step 6: one class, two lenses
    s.cls('acct', 400, 235, { name: 'BankAccount', fields: ['+ holder', '- __balance'], methods: ['+ withdraw(amount)', '+ balance  (read-only)', '- __allowed(amount)'], w: 240 });
    s.tag('lensA', 190, 118, 'Abstraction: what can I do?', 'accent');
    s.tag('lensE', 610, 118, 'Encapsulation: who can touch it?', 'accent');
    s.link('lkA', [190, 132], [282, 268], { dashed: true });
    s.link('lkE', [610, 132], [518, 226], { dashed: true });
    s.code('callCode', 400, 430, { lines: ['acc.withdraw(2000)   # Paid Rs. 2000', 'acc.withdraw(9000)   # Declined', 'print(acc.balance)   # 3000', 'acc.balance = 0      # AttributeError'], title: 'main.py', size: 12.5 });
    // step 7: myths vs facts
    s.tag('my1', 400, 100, 'Myth: abstraction means hiding data', 'bad');
    s.tag('fa1', 400, 140, 'Fact: hiding data is encapsulation; abstraction hides complexity', 'good');
    s.tag('my2', 400, 230, 'Myth: no abstract class, no abstraction', 'bad');
    s.tag('fa2', 400, 270, 'Fact: any class with a small, clear set of methods is an abstraction', 'good');
    s.tag('my3', 400, 360, 'Myth: the TV remote example shows encapsulation', 'bad');
    s.tag('fa3', 400, 400, 'Fact: buttons = abstraction; sealed box = encapsulation', 'good');
    s.tag('neq', 400, 485, 'abstraction ≠ encapsulation (they work together)', 'big');
    // step 8: interview staircase
    s.tag('say', 400, 110, '"Show what an object does, hide how it does it"', 'big');
    s.block('st1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Define', size: 20 });
    s.block('st2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'How', size: 20 });
    s.block('st3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'Example', size: 20 });
    s.block('st4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'Compare', size: 20 });
    s.tag('sayTip', 400, 515, 'Define, say how it is achieved, give one example, contrast with encapsulation', 'plain');
    // step 9: exam corner
    s.tag('q', 400, 66, 'IBPS SO IT Officer 2024, Q11 (memory-based), in short:', 'title');
    s.tag('q0', 400, 110, 'Which concept hides the implementation and shows only the needed functions?');
    s.tag('oa', 190, 175, '(a) Inheritance');
    s.tag('ob', 400, 175, '(b) Abstraction');
    s.tag('oc', 610, 175, '(c) Encapsulation');
    s.tag('od', 290, 225, '(d) Polymorphism');
    s.tag('oe', 510, 225, '(e) Overloading');
    s.tag('qa', 400, 290, 'Answer: (b) Abstraction', 'big');
    s.tag('qtrap', 400, 340, 'Trap (c): encapsulation = bundle data with methods + restrict access', 'note');
    s.tag('qs', 400, 425, 'SEBI Grade A (IT) 2025 syllabus: Abstraction, Encapsulation, Polymorphism, Inheritance', 'good');
    s.tag('qg', 400, 470, 'GATE CSE 2005: abstraction and encapsulation are essential OOP features (practice only)', 'plain');
  },
  steps: voiced([
    { short: 'Why', kind: 'why',
      title: 'Why abstraction: you drive a car without knowing its engine',
      body: [
        'When you drive a car, you use a few simple controls: the steering wheel, the pedals and the gear stick. You press the accelerator and the car speeds up. You do not have to know how fuel, spark and gears work together inside.',
        'If every driver had to run the engine by hand, nobody could drive. Big programs have the same problem: they are full of details, and nobody can keep all of them in mind at once.',
      ],
      blocks: [
        { type: 'callout', tone: 'insight', text: 'The idea of abstraction: give people a **simple way to use** something and keep the **complex details out of their way**.' },
      ],
      async run(s, a) {
        s.setText('title', 'Why abstraction? You drive without knowing the engine');
        ON(s, ['title', ...PARTS, 'lk1', 'lk2', 'lk3', 'lk4', 'ui', 'tHow']);
        await s.wait(600, a);
        ON(s, ['driver', 'drive', 'tWhat']);
        await s.wait(700, a);
        s.at('pk', [150, 215]); s.show('pk');
        await s.move('pk', [[150, 215], [440, 205], [440, 262], [230, 412]], 2000, a);
        s.hide('pk');
        s.hl('pEng');
        await s.wait(400, a);
        s.show('tRes');
      } },
    { short: 'What', kind: 'concept',
      title: 'Abstraction: show what, hide how',
      body: [
        '**Abstraction** means showing only the essential features of an object and hiding the details of how it works. The user sees *what* the object can do, never *how* it does it.',
        'You meet it everywhere. An ATM screen offers Withdraw and Balance, and hides the PIN check, the ledger and the cash counting. In Python, `sorted()` sorts your list, and you never see the sorting algorithm it uses.',
      ],
      blocks: [
        { type: 'table', head: ['Thing', 'What you use', 'What stays hidden'], rows: [
          ['Car', 'Steering, pedals, gears', 'Engine, fuel system, gearbox'],
          ['ATM', 'Withdraw and Balance buttons', 'PIN check, ledger, cash dispenser'],
          ['TV remote', 'Power, volume, channel buttons', 'Circuits and signals'],
          ['Python', '`len(x)`, `sorted(x)`, `print(x)`', 'How each one works inside'],
        ], caption: 'The TV remote is used for encapsulation too. Step 5 shows how to keep the two apart.' },
      ],
      async run(s, a) {
        s.hl('pEng', false);
        s.hide('pk');
        OFF(s, CAR);
        s.setText('title', 'Simple on top, complex inside');
        s.show('def');
        for (const id of ['b1', 'b2', 'b3']) {
          ON(s, [id + 'in', id + 'ui', 'n' + id[1]]);
          s.hl(id + 'ui');
          await s.wait(700, a);
          s.hl(id + 'ui', false);
        }
        s.show('legend');
      } },
    { short: 'In a class', kind: 'how',
      title: 'In a class: a few public methods hide the steps',
      body: [
        'In code, a class gives abstraction through its **public methods**. The person using `EmailService` needs to know one method: `send_email(to, text)`. That is the *what*.',
        'Inside, the class connects to a mail server, logs in, builds the message and closes the connection. Those steps live in helper methods whose names start with an underscore, the sign from Lesson 8 that they are internal. The caller never calls them.',
      ],
      blocks: [
        { type: 'code', file: 'email_service.py', lines: EMAIL_LINES, output: ['Connecting to server', 'Logging in', 'Sent: To: diya@example.com | Class at 10', 'Connection closed'], caption: 'The prints only show you what runs inside. A real mail class would do these steps silently; the caller would still write one line.' },
        { type: 'callout', tone: 'tip', text: 'Design the *what* first: method names, what they take and what they return. If the *how* changes later, for example a new mail server, code that calls `send_email()` does not change.' },
      ],
      async run(s, a) {
        OFF(s, ['def', 'legend', ...STACKS]);
        s.setText('title', 'In code: one public method hides the steps');
        ON(s, ['aUse', 'aImp', 'useCode', 'tUse', 'mailCls', 'tHid']);
        ['m1', 'm2', 'm3', 'm4'].forEach(m => s.mark('mailCls.' + m, 'dim'));
        await s.wait(700, a);
        s.line('useCode', [2, 3, 4]);
        s.show('callA');
        s.mark('mailCls.m0', 'hl');
        await s.wait(700, a);
        for (const m of ['m1', 'm2', 'm3', 'm4']) {
          s.mark('mailCls.' + m, 'new');
          await s.wait(450, a);
        }
        s.show('tDone');
      } },
    { short: 'Formal tool', kind: 'how',
      title: 'The formal tool: abstract classes and interfaces',
      body: [
        'Sometimes you want to fix the *what* for a whole family of classes. An **abstract class** lists the methods every child class must have, without saying how they work. `Shape` says every shape has `area()`; `Circle` and `Rectangle` each write their own *how*.',
        'Python does this with the `abc` module and `@abstractmethod`; Lessons 23 to 25 teach it in full. The interview answer: abstraction is achieved through classes with clean methods, and formally through abstract classes and interfaces.',
      ],
      blocks: [
        { type: 'code', file: 'shapes.py', lines: SHAPE_LINES, output: ['12.56', '12'], caption: '`class Circle(Shape)` means a Circle is a kind of Shape (inheritance, Lesson 15). The loop only knows the *what*, `area()`; each class supplies its own *how*.' },
        { type: 'callout', tone: 'java', text: 'Java has keywords for both tools: `abstract class Shape { abstract double area(); }` and `interface Payable { void pay(int amount); }`. A class `extends` an abstract class and `implements` an interface.' },
        { type: 'callout', tone: 'cpp', text: 'C++ has no `abstract` keyword. A class with at least one **pure virtual function**, such as `virtual double area() = 0;`, is abstract. ISRO CSE 2026 asked exactly this.' },
      ],
      async run(s, a) {
        ['m0', 'm1', 'm2', 'm3', 'm4'].forEach(m => s.mark('mailCls.' + m, null));
        s.line('useCode', null);
        OFF(s, EMAIL);
        s.setText('title', 'The formal tool: an abstract class fixes the WHAT');
        ON(s, ['shape', 'tW']);
        s.mark('shape.m0', 'hl');
        await s.wait(800, a);
        ON(s, ['circ', 'e1', 'rect', 'e2']);
        await s.wait(700, a);
        ON(s, ['tC', 'tR']);
        s.mark('circ.m0', 'new'); s.mark('rect.m0', 'new');
        await s.wait(500, a);
        s.show('tL');
      } },
    { short: 'vs Encapsulation', kind: 'compare',
      title: 'Abstraction vs encapsulation',
      body: [
        'These two are mixed up more than any other pair. **Abstraction** hides *complexity*: it decides what the user sees, so it is a design-level idea. **Encapsulation** hides and protects *data*: it bundles data with its methods and controls who can change it, so it works at the implementation level.',
        'Take a TV. The remote, with its few buttons, is abstraction. The sealed box, which you cannot open to touch the circuits, is encapsulation.',
      ],
      blocks: [
        { type: 'table', head: ['', 'Abstraction', 'Encapsulation'], rows: [
          ['Hides', 'Complexity: how it works', 'Data: the object\'s state'],
          ['Question it answers', 'What does the user see?', 'Who can touch the data?'],
          ['Level', 'Design level', 'Implementation level'],
          ['Achieved with', 'Public methods, abstract classes, interfaces', 'Private attributes, getters / setters, `@property`'],
          ['Real life', 'Remote buttons; car pedals', 'Sealed TV box; locked engine bonnet'],
          ['In Python', '`send_email()` hides the mail steps', 'Private `__balance`, read-only `balance`'],
        ] },
        { type: 'callout', tone: 'tip', text: 'One line to remember: abstraction asks *"what does the user see?"*; encapsulation asks *"who can touch the data?"*' },
      ],
      async run(s, a) {
        ['shape.m0', 'circ.m0', 'rect.m0'].forEach(r => s.mark(r, null));
        OFF(s, ABS);
        s.setText('title', 'One TV, two pillars');
        ON(s, ['tv', 'remote']);
        await s.wait(500, a);
        s.at('sig', [270, 330]); s.show('sig');
        await s.move('sig', [[270, 330], [370, 290], [470, 290]], 1300, a);
        s.hide('sig');
        ON(s, ['tA', 'tA2']); s.hl('remote');
        await s.wait(900, a);
        s.hl('remote', false);
        ON(s, ['tE', 'tE2']); s.hl('tv');
        await s.wait(900, a);
        s.hl('tv', false);
        s.show('tBoth');
      } },
    { short: 'Both in one', kind: 'example',
      title: 'One class, both ideas: a bank account',
      body: [
        'Both pillars usually live in the same class. Look at `BankAccount` through two lenses. Abstraction lens: what can I do with it? I can call `withdraw()` and read `balance`, and I never see the checks inside.',
        'Encapsulation lens: who can touch the data? The real balance is private, and `balance` is a read-only property from Lesson 9, so outside code cannot set it to zero.',
      ],
      blocks: [
        { type: 'code', file: 'bank.py', lines: BANK_LINES, output: ['Paid Rs. 2000', 'Declined', '3000', 'Blocked: AttributeError'], caption: 'Abstraction: callers use two simple things, `withdraw()` and `balance`; the limit of Rs. 25000 lives inside `__allowed()`. Encapsulation: `__balance` is private and the property has no setter (Python\'s message: "property \'balance\' of \'BankAccount\' object has no setter").' },
      ],
      async run(s, a) {
        s.hide('sig');
        s.hl('remote', false); s.hl('tv', false);
        OFF(s, TV);
        s.setText('title', 'One class, seen through two lenses');
        ON(s, ['acct', 'callCode']);
        await s.wait(600, a);
        ON(s, ['lensA', 'lkA']);
        s.mark('acct.m0', 'hl'); s.mark('acct.m1', 'hl'); s.mark('acct.m2', 'dim');
        s.line('callCode', [1, 2, 3], 'good');
        await s.wait(1100, a);
        ON(s, ['lensE', 'lkE']);
        s.mark('acct.f1', 'good');
        s.line('callCode', 4, 'bad');
      } },
    { short: 'Mix-ups', kind: 'mistake',
      title: 'Common mix-ups to avoid',
      body: [
        'The first trap is saying abstraction means hiding data. Hiding data is encapsulation, or data hiding; abstraction hides complexity. The second trap is thinking you need an abstract class to have abstraction. Any class with a small, clear set of methods is already an abstraction; abstract classes just make the rule formal.',
        'Last, the remote and the car are used for both pillars, so always say which part you mean.',
      ],
      blocks: [
        { type: 'callout', tone: 'mistake', text: 'Saying *"abstraction and encapsulation are the same"*, or giving the TV remote as an example without saying which part. They are different ideas that work together: abstraction decides what to show, encapsulation protects what is hidden.' },
        { type: 'callout', tone: 'note', text: 'Some answers say "abstraction is achieved through encapsulation". A safer line: encapsulation (private data, internal helpers) is one way to *build* an abstraction; the abstraction itself is the simple public face.' },
      ],
      async run(s, a) {
        ['acct.m0', 'acct.m1', 'acct.m2', 'acct.f1'].forEach(r => s.mark(r, null));
        s.line('callCode', null);
        OFF(s, BANK);
        s.setText('title', 'Myths vs facts');
        for (const k of [1, 2, 3]) {
          s.show('my' + k);
          await s.wait(700, a);
          s.mark('my' + k, 'dim');
          s.show('fa' + k);
          await s.wait(600, a);
        }
        s.show('neq');
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "What is abstraction?"',
      body: [
        'Define it in one line, say how it is achieved, give one real example and, if there is time, contrast it with encapsulation. That covers the three questions interviewers ask most on this topic.',
        'An HCLTech interviewer asked exactly this chain in 2023: what is abstraction, how can we achieve it, and how is it different from encapsulation.',
      ],
      blocks: [
        { type: 'say', title: 'Definition', text: 'Abstraction means showing only the essential features of an object and hiding the internal details of how it works. The user knows what an object does, not how it does it.' },
        { type: 'say', title: '30-second answer', text: 'Abstraction is about hiding complexity. A class exposes a few clear public methods and keeps the details inside; for example, a send_email method hides connecting, logging in and building the message. It is achieved through classes and their public methods, and formally through abstract classes and interfaces: the abc module in Python, abstract classes and interfaces in Java, pure virtual functions in C++. It differs from encapsulation, which hides and protects the data itself.' },
        { type: 'qa', items: [
          { q: 'How is abstraction achieved?', a: 'Through classes that expose a small public interface and keep helpers and data internal; formally through abstract classes and interfaces. Python: `abc.ABC` with `@abstractmethod`. Java: `abstract` classes and `interface`. C++: classes with pure virtual functions. Tpoint Tech gives the short answer "abstract class and abstract method".' },
          { q: 'Abstraction vs encapsulation in one line?', a: 'Abstraction hides complexity and decides what the user sees (design level); encapsulation hides and protects data and controls who can change it (implementation level).' },
          { q: 'Give a real-life example.', a: 'A car: the driver uses the steering, pedals and gears, and the engine stays hidden. An ATM: Withdraw and Balance on the screen; the PIN check, ledger and cash handling stay hidden.' },
          { q: 'What are the levels of data abstraction?', a: 'Lists that ask this (Tpoint Tech Q36) expect the database answer: **physical** level (how data is stored), **logical** level (what data is stored, as tables, and how it is related) and **view** level (what one user sees). In OOP terms: each layer of a program hides the layer below it.' },
          { q: 'What are the advantages of abstraction?', a: 'Users of a class learn less, the inside can change without breaking callers, code is easier to read and to split across a team, and fewer outside dependencies mean fewer bugs.' },
          { q: 'Abstraction vs polymorphism?', a: 'Abstraction fixes what an object can do and hides how. Polymorphism lets the same call run different code for different objects. An abstract `area()` is abstraction; calling `area()` on a Circle and a Rectangle and getting different formulas is polymorphism (Lesson 19).' },
        ] },
      ],
      async run(s, a) {
        ['my1', 'my2', 'my3'].forEach(m => s.mark(m, null));
        OFF(s, MYTH);
        s.setText('title', 'The 30-second answer');
        s.show('say');
        for (const b of ['st1', 'st2', 'st3', 'st4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: IBPS SO, SEBI and GATE',
      body: [
        'Bank and government IT exams test this as a one-line definition. IBPS SO IT Officer 2024 asked which concept hides the implementation and shows only the functions that are needed. The answer is abstraction.',
        'The trap option is encapsulation. Encapsulation bundles data with its methods and restricts access to that data; it is about protection, not about hiding how something works.',
      ],
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where it is tested (research, Dec 2026)', text: '**IBPS SO IT Officer** Mains 2024 (memory-based paper, Adda247): Q11 on abstraction. **SEBI Grade A (IT) 2025** official Phase II syllabus row: "Abstraction, Encapsulation, Polymorphism, Inheritance" (indicative weight 20 of 100). **GATE CSE 2005** listed abstraction and encapsulation as essential OOP features; GATE CS 2026 has no OOP, so it is practice only. **ISRO CSE 2026** Q19: a C++ class is abstract when it has at least one pure virtual function.' },
        { type: 'callout', tone: 'tip', text: 'Keyword test. *Hide the implementation, show the essential features* → abstraction. *Wrap data and methods in one unit, restrict access, data hiding* → encapsulation.' },
      ],
      async run(s, a) {
        OFF(s, [...STAIR, 'title']);
        ON(s, ['q', 'q0', ...OPTS]);
        await s.wait(1000, a);
        s.mark('ob', 'good');
        ['oa', 'od', 'oe'].forEach(o => s.mark(o, 'dim'));
        s.show('qa');
        await s.wait(700, a);
        s.mark('oc', 'bad');
        s.show('qtrap');
        await s.wait(700, a);
        ON(s, ['qs', 'qg']);
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'Abstraction shows what an object does and hides how. A class achieves it with a few clear public methods and internal helpers; abstract classes and interfaces make it formal.',
        'Encapsulation is a different pillar: it protects the data. Most good classes use both, like the bank account with a simple withdraw method and a private balance.',
      ],
      blocks: [
        { type: 'checklist', items: [
          '**Abstraction** = show only the essential features, hide the details of how it works.',
          'In code: a small set of **public methods**; helpers and details stay internal.',
          'Formal tools: **abstract classes and interfaces** (Python `abc`, Java `abstract` / `interface`, C++ pure virtual functions). Lessons 23 to 25.',
          '**Abstraction vs encapsulation**: hide complexity (design level) vs hide and protect data (implementation level).',
          'In examples, name the part: remote buttons = abstraction; sealed TV box = encapsulation.',
        ] },
      ],
      run(s) {
        [...OPTS].forEach(o => s.mark(o, null));
        OFF(s, EXAM);
        s.setText('title', 'Recap'); s.show('title');
        ON(s, ['def', 'vs', ...STACKS, 'next']);
      } },
  ]),
});
})();

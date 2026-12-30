/* Lesson 20: Duck Typing: Polymorphism the Python Way.
 * Sources: notes/research/R2 (duck typing: PYnative "Python OOP Interview Questions" Q11 "What is polymorphism, and what is
 * duck typing?", the only one of the 25 lists that asks it; "What is polymorphism?" on 14 of 16 general lists), R3 (no
 * government or bank exam asks duck typing; GATE CSE 2005 says strict typing is not an essential OOP feature), R4.
 * Opened on 2026-12-30: Python glossary entries "duck-typing", "EAFP" and "LBYL" (docs.python.org/3/glossary.html);
 * Python library docs for len(), print() (the file argument), hasattr() and typing.Protocol ("Added in version 3.8");
 * FACE Prep "Polymorphism in Python: Complete Guide" (FAQ "What is duck typing in Python?" and the placement-interview note
 * "What is the difference between duck typing and interface-based polymorphism?").
 * Every program here was run (Python 3.14, Java 21) by tools/check-code.mjs.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));

const ALL = ['title',
  'c1', 'd1', 'r1', 'p1', 'a1d', 'a1r', 'a1p', 'o1d', 'o1r', 'o1p', 'n1', 't1',
  'code2', 'o2', 'pk2', 'k2a', 'k2b', 'k2c', 't2',
  'c3', 's3', 'l3', 'm3', 'q3', 'a3s', 'a3l', 'a3m', 'a3q', 'o3s', 'o3l', 'o3m', 'o3q', 'k3', 't3',
  'd4', 'r4', 'k4r', 'pk4', 'o4d', 'o4r', 'o4k', 'e4', 'g4', 't4',
  'cE', 'cL', 'nE', 'nL', 'wE', 'wL', 't5',
  'c6', 'n6e', 'n6s', 'n6w', 'o6e', 'o6s', 'o6w', 'c6b', 'o6b', 't6',
  'g7', 'sp7', 'du7', 'ro7', 'x7a', 'x7b', 'pr7', 't7',
  'say8', 'st1', 'st2', 'st3', 'st4', 'sayTip',
  'rc', 'rD', 'rR', 'rP', 'sum', 'next'];
const PARTS = ['d1.m0', 'r1.m0', 'p1.m0', 's3.m0', 'l3.m0', 'm3.m0', 'q3.m0', 'd4.m0', 'r4.m0', 'k4r.m0',
  'g7.0', 'g7.1', 'g7.2', 'sp7.m0', 'du7.m0', 'ro7.m0'];
const HL = ['d1', 'r1', 'p1', 'o2', 'd4', 'r4', 'k4r'];
function reset(s, title) {
  ALL.forEach(i => { s.hide(i); s.mark(i, null); });
  PARTS.forEach(p => s.mark(p, null));
  HL.forEach(i => s.hl(i, false));
  ['code2', 'cE', 'cL'].forEach(c => s.line(c, null));
  if (title) { s.setText('title', title); s.show('title'); }
}

const DUCKS = [
  'class Duck:',
  '    def speak(self):',
  '        return "Quack"',
  '',
  'class Robot:',
  '    def speak(self):',
  '        return "Beep boop"',
  '',
  'class Person:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  '    def speak(self):',
  '        return f"Hi, I am {self.name}"',
  '',
  'things = [Duck(), Robot(),',
  '          Person("Priya")]',
  'for t in things:',
  '    print(t.speak())',
];
const TALK = [
  'def talk(thing):',
  '    print(thing.speak())   # no type check',
  '',
  'class Duck:',
  '    def speak(self):',
  '        return "Quack"',
  '',
  'class Radio:             # written later',
  '    def speak(self):',
  '        return "News at nine"',
  '',
  'talk(Duck())',
  'talk(Radio())',
  'print(isinstance(Radio(), Duck))',
];
const TALK_CARD = [
  'def talk(thing):',
  '    print(thing.speak())',
  '',
  'class Duck:',
  '    def speak(self):',
  '        return "Quack"',
  '',
  'class Radio:     # written later',
  '    def speak(self):',
  '        return "News at nine"',
  '',
  'talk(Duck())',
  'talk(Radio())',
  'print(isinstance(Radio(), Duck))',
];
const LEN = [
  'class Playlist:',
  '    def __init__(self, songs):',
  '        self.songs = songs',
  '',
  '    def __len__(self):',
  '        return len(self.songs)',
  '',
  'p = Playlist(["Kesariya", "Jai Ho",',
  '              "Naatu Naatu"])',
  'print(len("Priya"))',
  'print(len([10, 20, 30]))',
  'print(len({"a": 1, "b": 2}))',
  'print(len(p))',
  'try:',
  '    len(5)',
  'except TypeError as e:',
  '    print("TypeError:", e)',
];
const MISSING = [
  'class Duck:',
  '    def speak(self):',
  '        return "Quack"',
  '',
  'class Rock:',
  '    pass',
  '',
  'for t in [Duck(), Rock()]:',
  '    try:',
  '        print(t.speak())',
  '    except AttributeError as e:',
  '        print("AttributeError:", e)',
];
const EAFP = [
  'class Duck:',
  '    def speak(self):',
  '        return "Quack"',
  '',
  'class Rock:',
  '    pass',
  '',
  'def talk(thing):',
  '    try:',
  '        print(thing.speak())',
  '    except AttributeError:',
  '        print("This one cannot speak")',
  '',
  'talk(Duck())',
  'talk(Rock())',
];
const LBYL = [
  'class Duck:',
  '    def speak(self):',
  '        return "Quack"',
  '',
  'class Rock:',
  '    pass',
  '',
  'def talk(thing):',
  '    if hasattr(thing, "speak"):',
  '        print(thing.speak())',
  '    else:',
  '        print("This one cannot speak")',
  '',
  'talk(Duck())',
  'talk(Rock())',
];
const NOTIFY = [
  'class Email:',
  '    def send(self, msg):',
  '        print(f"Email: {msg}")',
  '',
  'class SMS:',
  '    def send(self, msg):',
  '        print(f"SMS: {msg}")',
  '',
  'class WhatsApp:',
  '    def send(self, msg):',
  '        print(f"WhatsApp: {msg}")',
  '',
  'def notify(channels, msg):',
  '    for c in channels:',
  '        c.send(msg)',
  '',
  'notify([Email(), SMS(), WhatsApp()],',
  '       "Rs.500 credited")',
];
const SHOUT = [
  'import sys',
  '',
  'class Shouter:',
  '    def write(self, text):',
  '        sys.stdout.write(text.upper())',
  '',
  'print("hello priya", file=Shouter())',
];
const JAVA_NO_TYPE = [
  'class Duck {',
  '    void speak() {',
  '        System.out.println("Quack");',
  '    }',
  '}',
  'class Robot {',
  '    void speak() {',
  '        System.out.println("Beep");',
  '    }',
  '}',
  'public class Main {',
  '    public static void main(',
  '            String[] args) {',
  '        Object[] all = {',
  '            new Duck(), new Robot() };',
  '        for (Object t : all)',
  '            t.speak();   // error',
  '    }',
  '}',
];
const JAVA_IFACE = [
  'interface Speaker {',
  '    void speak();',
  '}',
  'class Duck implements Speaker {',
  '    public void speak() {',
  '        System.out.println("Quack");',
  '    }',
  '}',
  'class Robot implements Speaker {',
  '    public void speak() {',
  '        System.out.println("Beep");',
  '    }',
  '}',
  'public class Main {',
  '    public static void main(',
  '            String[] args) {',
  '        Speaker[] all = {',
  '            new Duck(), new Robot() };',
  '        for (Speaker t : all)',
  '            t.speak();',
  '    }',
  '}',
];

OOP.lesson({
  id: 'duck-typing',
  summary: 'Duck typing: Python does not ask what class an object is, only whether it has the method you call. Learn how unrelated classes share one loop with no parent class, why `len()` works on strings, lists, dicts and your own classes, what happens when the method is missing, EAFP vs LBYL, and why Java and C++ need an interface or a base class instead.',
  minutes: 12,
  askedAs: [
    { q: '"What is polymorphism, and what is duck typing?"', src: 'PYnative "Python OOP Interview Questions" Q11 (Python list P02 in research R2)' },
    { q: '"What is duck typing in Python?"', src: 'FACE Prep "Polymorphism in Python: Complete Guide", FAQ (opened 2026-12-30)' },
    { q: '"What is the difference between duck typing and interface-based polymorphism?"', src: 'FACE Prep, "A Practical Note on Placement Interviews" (opened 2026-12-30)' },
  ],
  goals: [
    { text: 'What duck typing is: the method matters, not the class', step: 1 },
    { text: 'Polymorphism without inheritance, checked at the call', step: 2 },
    { text: 'Why `len()` works on str, list, dict and your own class', step: 3 },
    { text: 'A missing method: `AttributeError`, EAFP vs LBYL', step: 5 },
    { text: 'Duck typing vs Java and C++ interfaces', step: 7 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // step 1: three unrelated classes, one call
    s.tag('c1', 400, 100, 't.speak()', 'code');
    s.cls('d1', 160, 250, { name: 'Duck', methods: ['+ speak()'], w: 160 });
    s.cls('r1', 400, 250, { name: 'Robot', methods: ['+ speak()'], w: 160 });
    s.cls('p1', 640, 250, { name: 'Person', fields: ['+ name'], methods: ['+ speak()'], w: 160 });
    s.arrow('a1d', 'c1', 'd1', { kind: 'flow' });
    s.arrow('a1r', 'c1', 'r1', { kind: 'flow' });
    s.arrow('a1p', 'c1', 'p1', { kind: 'flow' });
    s.tag('o1d', 160, 345, '"Quack"', 'good');
    s.tag('o1r', 400, 345, '"Beep boop"', 'good');
    s.tag('o1p', 640, 345, '"Hi, I am Priya"', 'good');
    s.tag('n1', 400, 420, 'No parent class · no inheritance arrows · still one loop', 'note');
    s.tag('t1', 400, 495, 'Python asks "can it speak()?", not "what class is it?"', 'accent');
    // step 2: checked at the call
    s.code('code2', 225, 270, { lines: TALK, title: 'talk.py', size: 12.5 });
    s.obj('o2', 610, 130, { name: 'thing', cls: 'Radio', w: 160 });
    s.packet('pk2', 'speak?');
    s.tag('k2a', 610, 215, 'Radio has speak() ✔ so it runs', 'good');
    s.tag('k2b', 610, 290, 'isinstance(Radio(), Duck) → False', 'bad');
    s.tag('k2c', 610, 345, 'yet talk() works: no class is checked', 'note');
    s.tag('t2', 400, 505, 'Looked up on the object at the moment of the call', 'accent');
    // step 3: len() calls __len__ on any type
    s.tag('c3', 400, 92, 'len(x)  →  x.__len__()', 'code');
    s.cls('s3', 115, 240, { name: 'str', methods: ['+ __len__()'], w: 140 });
    s.cls('l3', 305, 240, { name: 'list', methods: ['+ __len__()'], w: 140 });
    s.cls('m3', 495, 240, { name: 'dict', methods: ['+ __len__()'], w: 140 });
    s.cls('q3', 685, 240, { name: 'Playlist', fields: ['+ songs'], methods: ['+ __len__()'], w: 140 });
    s.arrow('a3s', 'c3', 's3', { kind: 'flow' });
    s.arrow('a3l', 'c3', 'l3', { kind: 'flow' });
    s.arrow('a3m', 'c3', 'm3', { kind: 'flow' });
    s.arrow('a3q', 'c3', 'q3', { kind: 'flow' });
    s.tag('o3s', 115, 335, '"Priya" → 5', 'good');
    s.tag('o3l', 305, 335, '[10, 20, 30] → 3', 'good');
    s.tag('o3m', 495, 335, '2 keys → 2', 'good');
    s.tag('o3q', 685, 335, '3 songs → 3', 'good');
    s.tag('k3', 400, 415, 'len(5) ✘ TypeError: int has no __len__()', 'bad');
    s.tag('t3', 400, 495, 'Your class joins in by writing one method (Lesson 11)', 'accent');
    // step 4: missing method
    s.cls('d4', 160, 200, { name: 'Duck', methods: ['+ speak()'], w: 150 });
    s.cls('r4', 400, 200, { name: 'Robot', methods: ['+ speak()'], w: 150 });
    s.cls('k4r', 640, 200, { name: 'Rock', methods: ['(no speak)'], w: 150 });
    s.packet('pk4', 'speak()');
    s.tag('o4d', 160, 290, 'Quack', 'good');
    s.tag('o4r', 400, 290, 'Beep boop', 'good');
    s.tag('o4k', 640, 290, 'AttributeError', 'bad');
    s.tag('e4', 400, 370, "'Rock' object has no attribute 'speak'", 'code');
    s.tag('g4', 400, 430, 'try / except AttributeError catches it; the loop goes on', 'good');
    s.tag('t4', 400, 500, 'The error comes only when that line runs, never earlier', 'accent');
    // step 5: EAFP vs LBYL
    s.code('cE', 205, 210, { lines: ['try:', '    print(thing.speak())', 'except AttributeError:', '    print("cannot speak")'], title: 'EAFP: just try it', size: 12.5, w: 330 });
    s.code('cL', 595, 210, { lines: ['if hasattr(thing, "speak"):', '    print(thing.speak())', 'else:', '    print("cannot speak")'], title: 'LBYL: look first', size: 12.5, w: 330 });
    s.tag('nE', 205, 320, 'Easier to Ask Forgiveness than Permission', 'note');
    s.tag('nL', 595, 320, 'Look Before You Leap', 'note');
    s.tag('wE', 205, 375, 'many try / except', 'plain');
    s.tag('wL', 595, 375, 'many if checks', 'plain');
    s.tag('t5', 400, 470, 'Python glossary: EAFP is the "common Python coding style"', 'accent');
    // step 6: real use
    s.tag('c6', 400, 85, 'notify(channels, msg)  →  c.send(msg)', 'code');
    s.node('n6e', 190, 190, '✉', 'Email');
    s.node('n6s', 400, 190, '💬', 'SMS');
    s.node('n6w', 610, 190, '📱', 'WhatsApp');
    s.tag('o6e', 190, 300, 'Email: Rs.500 credited', 'good');
    s.tag('o6s', 400, 300, 'SMS: Rs.500 credited', 'good');
    s.tag('o6w', 610, 300, 'WhatsApp: Rs.500 credited', 'good');
    s.tag('c6b', 400, 380, 'print("hello priya", file=Shouter())', 'code');
    s.tag('o6b', 400, 425, 'HELLO PRIYA: print() only needs an object with write()', 'good');
    s.tag('t6', 400, 500, 'A new channel = one new class with send(); notify() never changes', 'accent');
    // step 7: Java and C++
    s.grid('g7', 400, 62, { cols: ['Language', 'One call on many classes needs', 'Checked'], w: [120, 330, 170], rh: 33, rows: [
      ['Python', 'only the method: speak()', 'at run time'],
      ['Java', 'a shared interface or parent class', 'at compile time'],
      ['C++', 'a shared base class + virtual', 'at compile time'],
    ] });
    s.cls('sp7', 400, 275, { name: 'Speaker', kind: 'interface', methods: ['+ speak()'], w: 170 });
    s.cls('du7', 230, 420, { name: 'Duck', methods: ['+ speak()'], w: 150 });
    s.cls('ro7', 570, 420, { name: 'Robot', methods: ['+ speak()'], w: 150 });
    s.arrow('x7a', 'du7', 'sp7', { kind: 'implements' });
    s.arrow('x7b', 'ro7', 'sp7', { kind: 'implements' });
    s.tag('pr7', 640, 230, 'Python can add a check: Protocol', 'note');
    s.tag('t7', 400, 522, 'Java: a Speaker interface first · Python: just write speak()', 'accent');
    // step 8: interview staircase
    s.tag('say8', 400, 110, '"If it has the method, it works: the class does not matter"', 'big');
    s.block('st1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Define', size: 20 });
    s.block('st2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'Example', size: 20 });
    s.block('st3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'Missing', size: 20 });
    s.block('st4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'vs Java', size: 20 });
    s.tag('sayTip', 400, 515, 'Duck test · unrelated classes + len() · AttributeError, EAFP · Java needs an interface', 'plain');
    // recap
    s.tag('rc', 400, 120, 't.speak()', 'code');
    s.block('rD', 220, 300, { w: 110, d: 70, h: 40, label: 'Quack', size: 15, side: 'Duck', sideSize: 14 });
    s.block('rR', 400, 300, { w: 110, d: 70, h: 40, tone: 'accent', label: 'Beep', size: 15, side: 'Robot', sideSize: 14 });
    s.block('rP', 580, 300, { w: 110, d: 70, h: 40, label: 'Hi', size: 15, side: 'Person', sideSize: 14 });
    s.tag('sum', 400, 430, 'Has the method? Then it works · no parent class needed', 'big');
    s.tag('next', 400, 500, 'Next: Lesson 21, method overloading and compile-time polymorphism', 'accent');
  },
  steps: [
    { short: 'Duck test', kind: 'concept',
      title: '"If it quacks like a duck": what duck typing means',
      body: [
        'In Lesson 19, a dog and a cat shared one loop because both came from `Animal`. Python does not need that parent. A `Duck`, a `Robot` and a `Person` have nothing in common except a `speak()` method, and one loop still works for all three.',
        'This is **duck typing**: if it walks like a duck and quacks like a duck, treat it as a duck. Python cares what an object can do, not what class it is.',
      ],
      say: 'In Lesson 19, a dog and a cat shared one loop because both came from Animal. Python does not need that parent. A Duck, a Robot and a Person have nothing in common except a speak method, and one loop still works for all three. This is duck typing: if it walks like a duck and quacks like a duck, treat it as a duck. Python cares what an object can do, not what class it is.',
      blocks: [
        { type: 'code', file: 'ducks.py', lines: DUCKS, output: ['Quack', 'Beep boop', 'Hi, I am Priya'],
          caption: 'Three unrelated classes, no common parent. The loop only needs each object to have `speak()`.' },
        { type: 'callout', tone: 'python', title: 'Python glossary: duck-typing', text: '"A programming style which does not look at an object\u2019s type to determine if it has the right interface; instead, the method or attribute is simply called or used (\u201cIf it looks like a duck and quacks like a duck, it must be a duck.\u201d)." It adds that duck typing "avoids tests using `type()` or `isinstance()`".' },
        { type: 'callout', tone: 'real', title: 'Real life: a phone charger', text: 'A USB-C charger does not ask which company made your phone. If the phone has a USB-C port, it charges. Duck typing is the same: the "port" is the method name.' },
      ],
      async run(s, a) {
        reset(s, 'Three strangers, one call');
        s.show('c1');
        await s.wait(500, a);
        const trio = [['a1d', 'd1', 'o1d'], ['a1r', 'r1', 'o1r'], ['a1p', 'p1', 'o1p']];
        for (const [ar, c, o] of trio) {
          ON(s, [ar, c]);
          s.mark(c + '.m0', 'good');
          await s.wait(450, a);
          s.show(o);
          await s.wait(350, a);
        }
        s.show('n1');
        await s.wait(600, a);
        s.show('t1');
      } },
    { short: 'At the call', kind: 'how',
      title: 'How it works: the method is looked up when the call runs',
      body: [
        'When Python runs `thing.speak()`, it looks for `speak` on that object, in its class and then its parents, exactly as in Lesson 15. If it finds the method, it calls it. It never asks for a class name.',
        'So `talk()` works with a `Radio` class written later, even though a radio is not a duck: `isinstance` says `False`. This is **polymorphism without inheritance**.',
      ],
      say: 'When Python runs thing dot speak, it looks for speak on that object, in its class and then its parents, exactly as in Lesson 15. If it finds the method, it calls it. It never asks for a class name. So talk works with a Radio class written later, even though a radio is not a duck: is instance says False. This is polymorphism without inheritance.',
      blocks: [
        { type: 'code', file: 'talk.py', lines: TALK_CARD, output: ['Quack', 'News at nine', 'False'],
          caption: '`talk()` has no `if` on the type and no parent class to require. Any object with `speak()` can be passed in.' },
        { type: 'steps', items: [
          'Python reaches `thing.speak()`.',
          'It looks up the name `speak` on the object: its class first, then the parents.',
          'Found: it calls the method. Not found: `AttributeError` (step 4).',
          'This happens on every call, while the program runs.',
        ] },
        { type: 'compare',
          left: { title: 'Lesson 19: through inheritance', items: ['`Dog` and `Cat` extend `Animal`', 'Each overrides `speak()`'] },
          right: { title: 'Duck typing: no parent', items: ['`Duck`, `Robot`, `Radio` share nothing', 'Each simply has `speak()`'] } },
      ],
      async run(s, a) {
        reset(s, 'Checked at the call, while the program runs');
        s.show('code2');
        await s.wait(500, a);
        s.line('code2', [12, 13]);
        s.show('o2');
        s.at('pk2', [410, 120]); s.show('pk2');
        await s.move('pk2', [[410, 120], [520, 130]], 700, a);
        s.hide('pk2');
        s.hl('o2', true);
        s.line('code2', [9, 10], 'good');
        await s.wait(500, a);
        s.show('k2a');
        await s.wait(600, a);
        s.hl('o2', false);
        s.line('code2', 14, 'bad');
        s.show('k2b');
        await s.wait(700, a);
        s.show('k2c');
        await s.wait(600, a);
        s.line('code2', null);
        s.show('t2');
      } },
    { short: 'len()', kind: 'how',
      title: 'Built-ins use duck typing too: `len()` and `__len__`',
      body: [
        'You have used duck typing since your first program. `len()` works on a string, a list and a dictionary, and these classes share no special parent. `len(x)` simply calls `x.__len__()`.',
        'In Lesson 11 you gave a class its own `__len__`, and `len()` worked on it at once. An `int` has no `__len__`, so `len(5)` raises a `TypeError`.',
      ],
      say: 'You have used duck typing since your first program. len works on a string, a list and a dictionary, and these classes share no special parent. len of x simply calls x dot dunder len. In Lesson 11 you gave a class its own dunder len, and len worked on it at once. An int has no dunder len, so len of 5 raises a type error.',
      blocks: [
        { type: 'code', file: 'lengths.py', lines: LEN, output: ['5', '3', '2', '3', "TypeError: object of type 'int' has no len()"],
          caption: '`Playlist` does not inherit from `list`. Writing `__len__` is enough for `len()` to accept it.' },
        { type: 'table', head: ['You write', 'Python calls', 'Lesson'], rows: [
          ['`len(x)`', '`x.__len__()`', '11'],
          ['`print(x)`', '`x.__str__()`', '11'],
          ['`a + b`', '`a.__add__(b)`', '12'],
        ], caption: 'Each built-in asks only "does this object have the method?"' },
      ],
      async run(s, a) {
        reset(s, 'len() asks every object the same thing');
        s.show('c3');
        await s.wait(500, a);
        const four = [['a3s', 's3', 'o3s'], ['a3l', 'l3', 'o3l'], ['a3m', 'm3', 'o3m'], ['a3q', 'q3', 'o3q']];
        for (const [ar, c, o] of four) {
          ON(s, [ar, c]);
          s.mark(c + '.m0', 'good');
          await s.wait(400, a);
          s.show(o);
          await s.wait(300, a);
        }
        s.show('k3');
        await s.wait(700, a);
        s.show('t3');
      } },
    { short: 'Missing', kind: 'mistake',
      title: 'No such method? `AttributeError`, at run time',
      body: [
        'Put a `Rock` in the loop. A rock has no `speak()`, but Python does not complain when the list is made. It fails only when it reaches `t.speak()` for the rock, with `AttributeError: \'Rock\' object has no attribute \'speak\'`.',
        'The price of duck typing is that this mistake shows up while the program runs. Catch it with `try` and `except AttributeError`, and the loop can go on.',
      ],
      say: 'Put a Rock in the loop. A rock has no speak, but Python does not complain when the list is made. It fails only when it reaches t dot speak for the rock, with an attribute error: Rock object has no attribute speak. The price of duck typing is that this mistake shows up while the program runs. Catch it with try, and except attribute error, and the loop can go on.',
      blocks: [
        { type: 'code', file: 'rock.py', lines: MISSING, output: ['Quack', "AttributeError: 'Rock' object has no attribute 'speak'"],
          caption: 'The first object works, the second raises `AttributeError`, and `except` prints the message. A misspelt call such as `t.speek()` gives the same error.' },
        { type: 'callout', tone: 'mistake', title: 'Do not undo duck typing', text: 'Writing `if type(t) == Duck:` or `isinstance(t, Duck)` before the call brings back the class check, and a `Robot` or `Radio` is refused even though it can speak. Check for the behaviour, or just call it.' },
      ],
      async run(s, a) {
        reset(s, 'A rock cannot speak');
        ON(s, ['d4', 'r4', 'k4r']);
        await s.wait(500, a);
        const turn = [['d4', 'o4d', 160], ['r4', 'o4r', 400], ['k4r', 'o4k', 640]];
        for (const [c, o, x] of turn) {
          s.at('pk4', [x, 120]); s.show('pk4');
          await s.move('pk4', [[x, 120], [x, 175]], 500, a);
          s.hide('pk4');
          if (c === 'k4r') { s.mark('k4r', 'bad'); s.mark('k4r.m0', 'bad'); }
          else s.mark(c + '.m0', 'good');
          s.show(o);
          await s.wait(450, a);
        }
        s.show('e4');
        await s.wait(700, a);
        s.show('g4');
        await s.wait(600, a);
        s.show('t4');
      } },
    { short: 'EAFP · LBYL', kind: 'compare',
      title: 'EAFP vs LBYL: try it, or look first',
      body: [
        'There are two ways to handle an object that may not have the method. **EAFP**, "easier to ask for forgiveness than permission", just calls it and catches the error with `try` and `except`. **LBYL**, "look before you leap", checks first with `if hasattr(thing, "speak")`.',
        'Both give the same result here. The Python glossary calls EAFP the common Python style.',
      ],
      say: 'There are two ways to handle an object that may not have the method. E A F P, easier to ask for forgiveness than permission, just calls it and catches the error with try and except. L B Y L, look before you leap, checks first, with if has attr, thing, speak. Both give the same result here. The Python glossary calls E A F P the common Python style.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'EAFP', file: 'eafp.py', lines: EAFP, output: ['Quack', 'This one cannot speak'],
            caption: 'Assume the method is there; handle the error if it is not.' },
          { label: 'LBYL', file: 'lbyl.py', lines: LBYL, output: ['Quack', 'This one cannot speak'],
            caption: '`hasattr(obj, "speak")` is `True` if the object has an attribute with that name.' },
        ] },
        { type: 'table', head: ['Style', 'In one line (Python glossary)'], rows: [
          ['EAFP', '"assumes the existence of valid keys or attributes and catches exceptions if the assumption proves false"'],
          ['LBYL', '"explicitly tests for pre-conditions before making calls or lookups"'],
        ] },
        { type: 'callout', tone: 'tip', title: 'Which one to say in an interview', text: 'Say "Python prefers EAFP": the glossary calls it a "clean and fast style" and contrasts it with LBYL, "common to many other languages such as C". Keep the `try` block small, so it catches only the error you expect.' },
      ],
      async run(s, a) {
        reset(s, 'Two ways to handle a missing method');
        ON(s, ['cE', 'cL']);
        await s.wait(500, a);
        s.line('cE', 2, 'bad');
        await s.wait(600, a);
        s.line('cE', [3, 4], 'good');
        s.show('nE');
        await s.wait(700, a);
        s.line('cL', 1, 'bad');
        await s.wait(600, a);
        s.line('cL', [3, 4], 'good');
        s.show('nL');
        await s.wait(700, a);
        ON(s, ['wE', 'wL']);
        await s.wait(600, a);
        s.show('t5');
      } },
    { short: 'Example', kind: 'example',
      title: 'Real use: alerts by email, SMS or WhatsApp',
      body: [
        'A bank app sends "Rs.500 credited" by email, SMS and WhatsApp. Each channel is its own class with a `send()` method, and `notify()` calls `c.send(msg)` on each one. To add a new channel, you write one class; `notify()` does not change.',
        'Python itself works this way: `print()` writes to any object that has a `write()` method, not only to files.',
      ],
      say: 'A bank app sends, Rupees 500 credited, by email, SMS and WhatsApp. Each channel is its own class with a send method, and notify calls c dot send on each one. To add a new channel, you write one class; notify does not change. Python itself works this way: print writes to any object that has a write method, not only to files.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Alerts', file: 'alerts.py', lines: NOTIFY, output: ['Email: Rs.500 credited', 'SMS: Rs.500 credited', 'WhatsApp: Rs.500 credited'],
            caption: 'No `Channel` parent class: each class only promises a `send(msg)` method.' },
          { label: 'print(file=)', file: 'shout.py', lines: SHOUT, output: ['HELLO PRIYA'],
            caption: 'The Python docs for `print()`: "The *file* argument must be an object with a `write(string)` method". `Shouter` is not a file, but it has `write()`.' },
        ] },
        { type: 'callout', tone: 'interview', title: 'Say it in an interview', text: '"Take a bank alert system: `notify()` sends alerts through Email, SMS and WhatsApp classes. They share no parent; each just has `send()`. That is duck typing: adding a channel is one new class, with no change to `notify()`."' },
      ],
      async run(s, a) {
        reset(s, 'Anything with send() can deliver an alert');
        s.show('c6');
        await s.wait(500, a);
        for (const [n, o] of [['n6e', 'o6e'], ['n6s', 'o6s'], ['n6w', 'o6w']]) {
          s.show(n);
          await s.wait(350, a);
          s.show(o);
          await s.wait(350, a);
        }
        s.show('c6b');
        await s.wait(600, a);
        s.show('o6b');
        await s.wait(600, a);
        s.show('t6');
      } },
    { short: 'vs Java', kind: 'compare',
      title: 'Duck typing vs Java and C++: they need a shared type',
      body: [
        'Java and C++ check types when the program is compiled. A Java variable of type `Object` cannot call `speak()`, even if every object in it has one: the code does not compile. You must first make a shared type, an interface like `Speaker` or a parent class, and both classes must implement it.',
        'Python skips that step. Lessons 23 to 25 cover abstract classes and interfaces.',
      ],
      say: 'Java and C++ check types when the program is compiled. A Java variable of type Object cannot call speak, even if every object in it has one: the code does not compile. You must first make a shared type, an interface like Speaker, or a parent class, and both classes must implement it. Python skips that step. Lessons 23 to 25 cover abstract classes and interfaces.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Java: no shared type', lang: 'java', file: 'Main.java', lines: JAVA_NO_TYPE, expect: 'compile-error', errorHas: 'cannot find symbol',
            caption: 'javac 21: "cannot find symbol ... method speak()". The type `Object` has no `speak()`, so Java refuses before the program runs.' },
          { label: 'Java: interface', lang: 'java', file: 'Main.java', lines: JAVA_IFACE, output: ['Quack', 'Beep'],
            caption: 'With the `Speaker` interface it compiles: `Speaker[]` promises a `speak()` for every object. In C++ the same idea needs a base class with a `virtual` function (Lesson 22).' },
        ] },
        { type: 'callout', tone: 'python', title: 'Python can add a check too: typing.Protocol', text: '`typing.Protocol` (added in Python 3.8) describes "any class with a `speak()` method" without inheritance. A type checker such as mypy can then find a missing method before the program runs; Python itself still does not check. Lesson 24 teaches it. The glossary also notes that duck typing "can be complemented with abstract base classes" (Lesson 23).' },
      ],
      async run(s, a) {
        reset(s, 'Java and C++ need a shared type first');
        s.show('g7');
        s.mark('g7.0', 'good');
        await s.wait(600, a);
        s.mark('g7.1', 'hl');
        await s.wait(450, a);
        s.mark('g7.2', 'hl');
        await s.wait(500, a);
        s.show('sp7');
        await s.wait(500, a);
        ON(s, ['du7', 'ro7', 'x7a', 'x7b']);
        await s.wait(600, a);
        s.show('pr7');
        await s.wait(600, a);
        s.show('t7');
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "What is duck typing?"',
      body: [
        'Answer in four parts: define it with the duck test, give one example of unrelated classes in one loop or `len()`, say what happens if the method is missing, and compare with Java, which needs an interface.',
        'Among the interview lists studied, only PYnative asks it, and it pairs it with "What is polymorphism?", so connect the two: duck typing is how Python gets polymorphism without inheritance.',
      ],
      say: 'Answer in four parts: define it with the duck test, give one example of unrelated classes in one loop, or len, say what happens if the method is missing, and compare with Java, which needs an interface. Among the interview lists studied, only PYnative asks it, and it pairs it with, what is polymorphism, so connect the two: duck typing is how Python gets polymorphism without inheritance.',
      blocks: [
        { type: 'say', title: 'Definition', text: 'Duck typing is a style in which the type of an object is not checked. Python simply calls the method, and the object works if it has that method: "if it walks like a duck and quacks like a duck, it is a duck".' },
        { type: 'say', title: '30-second answer', text: 'In Python, what matters is what an object can do, not its class. If Duck, Robot and Person each have a speak() method, one loop can call speak() on all of them, with no common parent class. That is polymorphism without inheritance. Built-ins work the same way: len() works on any object with __len__. If a method is missing, Python raises AttributeError when the call runs, so we use try and except, the EAFP style. Java and C++ instead need a shared interface or base class, checked at compile time.' },
        { type: 'qa', items: [
          { q: 'Is duck typing a kind of polymorphism?', a: 'Yes. One call, `speak()`, behaves differently for each object. It is run-time polymorphism that needs no inheritance.' },
          { q: 'Duck typing vs interface-based polymorphism?', a: 'Interface-based (Java): classes must implement a declared interface, and the compiler checks it. Duck typing (Python): no declaration; the method only has to exist when it is called.' },
          { q: 'What if the object does not have the method?', a: '`AttributeError` at run time, when that line runs. Handle it with `try`/`except AttributeError` (EAFP) or check with `hasattr()` first (LBYL).' },
          { q: 'EAFP vs LBYL in one line?', a: 'EAFP: try it and catch the exception. LBYL: test first with `if`. The Python glossary calls EAFP the common Python style.' },
          { q: 'Why is `isinstance()` against duck typing?', a: 'It checks the class, so an object of another class that has the right method is refused. The glossary: duck typing "avoids tests using `type()` or `isinstance()`".' },
          { q: 'Can Python check duck typing before running?', a: 'Not by itself. `typing.Protocol` (Lesson 24) lets a type checker such as mypy check it; abstract base classes (Lesson 23) force subclasses to have the methods.' },
        ] },
      ],
      async run(s, a) {
        reset(s, null);
        s.show('say8');
        for (const b of ['st1', 'st2', 'st3', 'st4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'Duck typing means Python checks only that an object has the method, at the moment of the call. Unrelated classes can share one loop, and `len()` works on anything with `__len__`. A missing method raises `AttributeError`, handled with EAFP or LBYL.',
        'Java and C++ need a shared interface or base class instead. Next, Lesson 21: method overloading and compile-time polymorphism.',
      ],
      say: 'Duck typing means Python checks only that an object has the method, at the moment of the call. Unrelated classes can share one loop, and len works on anything with dunder len. A missing method raises an attribute error, handled with E A F P, or L B Y L. Java and C++ need a shared interface or base class instead. Next, Lesson 21: method overloading and compile-time polymorphism.',
      blocks: [
        { type: 'checklist', items: [
          '**Duck typing**: "if it walks like a duck and quacks like a duck, it is a duck". Python asks whether the object has the method, not what class it is.',
          '**Polymorphism without inheritance**: unrelated classes with the same method, like `speak()` or `send()`, work in one loop.',
          '**Built-ins** do it too: `len(x)` calls `x.__len__()`, `print(x, file=f)` needs only `f.write()`.',
          '**Missing method** \u2192 `AttributeError` at run time. **EAFP**: `try`/`except` (the Python style). **LBYL**: `if hasattr(...)` first.',
          '**Java / C++** need a shared interface or base class, checked at compile time. Python can add a static check with `typing.Protocol` (Lesson 24).',
        ] },
      ],
      run(s) {
        reset(s, 'Recap');
        ON(s, ['rc', 'rD', 'rR', 'rP', 'sum', 'next']);
      } },
  ],
});
})();

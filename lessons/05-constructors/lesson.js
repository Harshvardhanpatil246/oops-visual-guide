/* Lesson 5: Constructors: __init__, Default Values and Alternative Constructors.
 * Sources: notes/research/R2 (constructors: the only topic on all 16 general lists; "What is a constructor?" 13/16,
 * types 10/16, overloading 4/16, rules 3/16, constructor vs method 3/16, default constructor on 4 of 4 Java lists,
 * __new__ vs __init__ on PYnative), R1 (TCS Digital: "What's constructors. Why are they used? Syntax..."),
 * R3 (constructors are the #1 exam topic: 7 of 38 PYQs), R4 (misconception M4: a constructor only copies values).
 * Quotes opened on 2026-12-30: Python tutorial 4.9.1 and 9.3.2, Python Language Reference (data model), Oracle Java
 * tutorial "Providing Constructors for Your Classes". Every program here was run or compiled.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));
const setF = (s, id, k, v) => { if (s.items[id + '.' + k].val.textContent !== v) s.setField(id, k, v); };
const STUDENT = [
  'class Student:',
  '    def __init__(self, name, marks):',
  '        self.name = name',
  '        self.marks = marks',
  '',
];
const TRACE = [
  'class Student:',
  '    def __init__(self, name, marks):',
  '        print("__init__ runs for", name)',
  '        self.name = name',
  '        self.marks = marks',
  '',
  's1 = Student("Aarav", 72)',
  's2 = Student("Diya", 81)',
  'print(s1.name, s2.name)',
];
const OVERLOAD = [
  'class Student:',
  '    def __init__(self, name):',
  '        self.name = name',
  '        self.marks = 0',
  '',
  '    def __init__(self, name, marks):',
  '        self.name = name',
  '        self.marks = marks',
  '',
  'Student("Diya")     # TypeError',
];
const ALL = ['aHand', 'h1', 'h2', 'h3', 'oHand', 'tHand', 'aCtor', 'k1', 'oCtor', 'tCtor', 'tWhy',
  'flow2', 'code2', 'oT1', 'oT2', 'con1', 'con2', 'tRuns',
  'sig', 'c1', 'c2', 'c3', 'oD1', 'oD2', 'oD3', 'f1', 'f2', 'f3', 'tDef',
  'code4', 'tGone', 'tErr', 'aFix', 'fsCall', 'fsMid', 'oFS', 'fs1', 'fs2', 'tFix',
  'cmp5', 'tRet1', 'tRet2', 'tRule',
  'call6', 'bNew', 'bInit', 'a6a', 'a6b', 'n1', 'n2', 'n3',
  'kD', 'kP', 'kC', 'kO', 'tPy',
  'q', 'q1', 'q2', 'q3', 'q4', 'q5', 'qa', 'qw', 'qg', 'qs',
  'say', 's1', 's2', 's3', 's4', 'sayTip', 'next'];
const MARKED = ['oHand.marks', 'oD1.name', 'oD1.marks', 'oD2.marks', 'q1', 'q2', 'q3', 'q4', 'q5'];
function reset(s, title) {
  ALL.forEach(i => { s.hide(i); s.mark(i, null); });
  MARKED.forEach(i => s.mark(i, null));
  setF(s, 'oHand', 'name', '(not set)');
  ['oT1', 'oT2'].forEach(o => { setF(s, o, 'name', '\u2014'); setF(s, o, 'marks', '\u2014'); });
  ['code2', 'code4'].forEach(c => s.line(c, null));
  if (title) { s.setText('title', title); s.show('title'); } else s.hide('title');
}
const DEFAULTS = ['sig', 'c1', 'c2', 'c3', 'oD1', 'oD2', 'oD3', 'f1', 'f2', 'f3'];

OOP.lesson({
  id: 'constructors',
  summary: 'What a constructor is and why every class needs one, how Python runs `__init__` for each new object, default and parameterised constructors with default values, why Python has no constructor overloading (and the `@classmethod` alternative), the rules, `__new__` vs `__init__`, the Java and C++ constructor types, and the exam questions on them.',
  minutes: 15,
  askedAs: [
    { q: '"What\'s constructors. Why are they used? Syntax of writing a constructor."', src: 'TCS Digital interview experience (GeeksforGeeks)' },
    { q: '"What is Constructor?"', src: 'GeeksforGeeks OOP Interview Questions Q19; on 13 of 16 general lists (constructors are on all 16)' },
    { q: '"What are the various types of constructors in C++?"', src: 'GeeksforGeeks Q20 = InterviewBit Q20; types of constructors are on 10 of 16 lists' },
    { q: '"Can we overload the constructor in a class?"', src: 'GeeksforGeeks OOP Interview Questions Q22; on 4 of 16 lists' },
  ],
  goals: [
    { text: 'What a constructor is, and why we need one', step: 1 },
    { text: 'How Python runs `__init__` for every new object', step: 2 },
    { text: 'Default and parameterised constructors; no overloading in Python', step: 4 },
    { text: 'Rules, constructor vs method, and `__new__` vs `__init__`', step: 6 },
    { text: 'Java and C++ constructor types, and the exam questions', step: 8 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // step 1: setting attributes by hand vs a constructor
    s.area('aHand', 210, 285, 340, 300, 'WITHOUT A CONSTRUCTOR');
    s.tag('h1', 210, 185, 's = Student()', 'code');
    s.tag('h2', 210, 222, 's.name = "Aarav"', 'code');
    s.tag('h3', 210, 259, '# forgot s.marks', 'code');
    s.obj('oHand', 210, 340, { name: 's', cls: 'Student', fields: [['name', '(not set)'], ['marks', '(not set)']], w: 190 });
    s.tag('tHand', 210, 410, 's.marks  \u2192  AttributeError', 'bad');
    s.area('aCtor', 590, 285, 340, 300, 'WITH A CONSTRUCTOR');
    s.tag('k1', 590, 185, 's = Student("Aarav", 72)', 'code');
    s.obj('oCtor', 590, 300, { name: 's', cls: 'Student', fields: [['name', '"Aarav"'], ['marks', '72']], w: 190 });
    s.tag('tCtor', 590, 410, 'every object starts complete', 'good');
    s.tag('tWhy', 400, 482, 'A constructor runs automatically when the object is created', 'accent');
    // step 2: the trace
    s.tag('flow2', 400, 78, 'Student("Aarav", 72)  \u2192  create an empty object  \u2192  __init__(self, "Aarav", 72)  \u2192  s1', 'plain');
    s.code('code2', 232, 290, { lines: TRACE, title: 'trace.py', size: 12.5 });
    s.obj('oT1', 610, 205, { name: 's1', cls: 'Student', fields: [['name', '\u2014'], ['marks', '\u2014']], w: 180 });
    s.obj('oT2', 610, 335, { name: 's2', cls: 'Student', fields: [['name', '\u2014'], ['marks', '\u2014']], w: 180 });
    s.tag('con1', 610, 425, '> __init__ runs for Aarav', 'code');
    s.tag('con2', 610, 461, '> __init__ runs for Diya', 'code');
    s.tag('tRuns', 400, 512, 'Python calls __init__ for you: once for every new object', 'accent');
    // step 3: default values (also the recap picture)
    s.tag('sig', 400, 80, 'def __init__(self, name="Unknown", marks=0):', 'code');
    s.tag('c1', 190, 170, 'a = Student()', 'code');
    s.tag('c2', 190, 290, 'b = Student("Diya")', 'code');
    s.tag('c3', 190, 410, 'c = Student("Kabir", 64)', 'code');
    s.obj('oD1', 570, 170, { name: 'a', cls: 'Student', fields: [['name', '"Unknown"'], ['marks', '0']], w: 180 });
    s.obj('oD2', 570, 290, { name: 'b', cls: 'Student', fields: [['name', '"Diya"'], ['marks', '0']], w: 180 });
    s.obj('oD3', 570, 410, { name: 'c', cls: 'Student', fields: [['name', '"Kabir"'], ['marks', '64']], w: 180 });
    s.arrow('f1', 'c1', 'oD1', { kind: 'flow' });
    s.arrow('f2', 'c2', 'oD2', { kind: 'flow' });
    s.arrow('f3', 'c3', 'oD3', { kind: 'flow' });
    s.tag('tDef', 400, 505, 'Values you leave out take their defaults (highlighted)', 'accent');
    // step 4: "overloading" fails; the Python way
    s.code('code4', 215, 250, { lines: OVERLOAD, title: 'overload.py', size: 12.5 });
    s.tag('tGone', 215, 412, 'The second def replaced the first', 'bad');
    s.tag('tErr', 215, 448, 'Student("Diya")  \u2192  TypeError', 'bad');
    s.area('aFix', 592, 285, 336, 300, 'THE PYTHON WAY');
    s.tag('fsCall', 592, 185, 'Student.from_string("Aarav,72")', 'code');
    s.tag('fsMid', 592, 268, 'split(",")  \u2192  cls("Aarav", 72)', 'accent');
    s.obj('oFS', 592, 365, { name: 's', cls: 'Student', fields: [['name', '"Aarav"'], ['marks', '72']], w: 180 });
    s.arrow('fs1', 'fsCall', 'fsMid', { kind: 'flow' });
    s.arrow('fs2', 'fsMid', 'oFS', { kind: 'flow' });
    s.tag('tFix', 400, 500, 'Use default values, or a @classmethod alternative constructor', 'good');
    // step 5: rules and constructor vs method
    s.grid('cmp5', 400, 84, { cols: ['', 'Constructor', 'Method'], w: [130, 270, 220], rh: 36, rows: [
      ['Name', '__init__ (Java/C++: class name)', 'any name'],
      ['Called', 'automatically, at creation', 'by your code'],
      ['How often', 'once per object', 'any number of times'],
      ['Returns', 'nothing (None)', 'any value'],
      ['Job', 'set up the new object', 'do work with the object'],
    ] });
    s.tag('tRet1', 400, 362, 'return name      # inside __init__', 'code');
    s.tag('tRet2', 400, 404, 'TypeError: __init__() should return None, not \'str\'', 'bad');
    s.tag('tRule', 400, 470, 'Java and C++: same name as the class, and no return type at all', 'accent');
    // step 6: __new__ then __init__
    s.tag('call6', 400, 96, 's = Student("Kabir")', 'code');
    s.block('bNew', 240, 330, { w: 150, d: 100, h: 40, tone: 'dark', label: '__new__', size: 17, side: 'creates' });
    s.block('bInit', 560, 330, { w: 150, d: 100, h: 40, tone: 'accent', label: '__init__', size: 17, side: 'initialises' });
    s.arrow('a6a', 'call6', 'bNew', { kind: 'flow' });
    s.arrow('a6b', 'bNew', 'bInit', { kind: 'flow', label: 'then' });
    s.tag('n1', 240, 430, '1. makes an empty object', 'plain');
    s.tag('n2', 560, 430, '2. sets self.name to "Kabir"', 'plain');
    s.tag('n3', 400, 495, 'You almost never write __new__; __init__ is "the constructor"', 'note');
    // step 7: constructor types in Java and C++
    s.block('kD', 230, 215, { w: 170, d: 90, h: 26, label: 'Default', dir: 'fall', size: 15, side: 'no arguments' });
    s.block('kP', 570, 215, { w: 170, d: 90, h: 26, label: 'Parameterised', dir: 'fall', size: 15, side: 'takes values' });
    s.block('kC', 230, 410, { w: 170, d: 90, h: 26, label: 'Copy (C++)', dir: 'fall', size: 15, side: 'from another object' });
    s.block('kO', 570, 410, { w: 170, d: 90, h: 26, label: 'Overloaded', dir: 'fall', size: 15, side: 'several in one class' });
    s.tag('tPy', 400, 518, 'Python: one __init__ with default values, plus @classmethod', 'accent');
    // step 8: exam corner (UGC NET CS June 2026 Q10; statements as summarised in research R3)
    s.tag('q', 400, 62, 'UGC NET CS June 2026 (Q10): which are true for constructors?', 'title');
    s.tag('q1', 400, 112, 'I. A constructor has the same name as its class');
    s.tag('q2', 400, 156, 'II. A constructor can return a value');
    s.tag('q3', 400, 200, 'III. It is called automatically when an object is created');
    s.tag('q4', 400, 244, 'IV. Constructors can be overloaded');
    s.tag('q5', 400, 288, 'V. Constructors are inherited by derived classes');
    s.tag('qa', 400, 344, 'Answer: (B) I, III and IV only', 'big');
    s.tag('qw', 400, 392, 'II: no return type at all.  V: not inherited (C++11 can bring them in with "using")', 'plain');
    s.tag('qg', 400, 452, 'Constructors: 7 of the 38 checked exam PYQs, more than any other topic', 'note');
    s.tag('qs', 400, 498, 'IBPS SO 2025 (Java): a class with no constructor gets a default one', 'good');
    // step 9: interview staircase
    s.tag('say', 400, 122, '"A constructor sets up each new object automatically"', 'big');
    s.block('s1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Define', size: 20 });
    s.block('s2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'Example', size: 20 });
    s.block('s3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'Types', size: 20 });
    s.block('s4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'Python way', size: 20 });
    s.tag('sayTip', 400, 518, 'Define, show Student("Aarav", 72), name the types, then the Python way', 'plain');
    // recap
    s.tag('next', 400, 505, 'Next: Lesson 6, Class Attributes vs Instance Attributes', 'accent');
  },
  steps: [
    { short: 'Why', kind: 'why',
      title: 'Why constructors? Every new object should start complete',
      body: [
        'Without a constructor you make an empty object and then set each attribute by hand. That is easy to get wrong: here we set the name but forget the marks, and the program fails later with an `AttributeError`.',
        'A **constructor** fixes this. It is a special method that runs **automatically** when an object is created and gives the object its starting values, so every object starts complete.',
      ],
      blocks: [
        { type: 'code', file: 'by_hand.py', lines: ['class Student:', '    pass', '', 's = Student()', 's.name = "Aarav"     # forgot marks', 'try:', '    print(s.name, s.marks)', 'except AttributeError as e:', '    print(type(e).__name__)', '    print(e)'], output: ['AttributeError', "'Student' object has no attribute 'marks'"] },
        { type: 'code', file: 'with_init.py', lines: [...STUDENT, 's = Student("Aarav", 72)', 'print(s.name, s.marks)'], output: ['Aarav 72'],
          caption: 'Now nothing can be forgotten: `Student("Aarav")` without marks raises a `TypeError` at once.' },
        { type: 'callout', tone: 'interview', title: 'Asked at TCS Digital', text: '"What\u2019s constructors. Why are they used? Syntax of writing a constructor." (TCS Digital interview experience, GeeksforGeeks). This lesson answers all three parts.' },
      ],
      async run(s, a) {
        reset(s, 'Why we need a constructor');
        ON(s, ['aHand', 'h1', 'oHand']);
        await s.wait(700, a);
        s.show('h2');
        s.setField('oHand', 'name', '"Aarav"');
        await s.wait(800, a);
        s.show('h3');
        s.mark('oHand.marks', 'bad');
        await s.wait(600, a);
        s.show('tHand');
        await s.wait(900, a);
        ON(s, ['aCtor', 'k1']);
        await s.wait(500, a);
        s.show('oCtor');
        await s.wait(600, a);
        ON(s, ['tCtor', 'tWhy']);
      } },
    { short: '__init__', kind: 'how',
      title: '`__init__` runs by itself, once for every new object',
      body: [
        'In Python the constructor is the method `__init__`. When you write `Student("Aarav", 72)`, Python does three things: it creates an empty Student object, calls `__init__` with that object as `self` plus your two values, and hands the finished object back, to be stored in `s1`.',
        'You never call `__init__` yourself. It runs once for each object you create, as the two printed lines show.',
      ],
      blocks: [
        { type: 'code', file: 'trace.py', lines: TRACE, output: ['__init__ runs for Aarav', '__init__ runs for Diya', 'Aarav Diya'] },
        { type: 'callout', tone: 'note', title: 'From the Python tutorial', text: '"When a class defines an `__init__()` method, class instantiation automatically invokes `__init__()` for the newly created class instance." And: "arguments given to the class instantiation operator are passed on to `__init__()`." `self` is the new object (Lesson 3).' },
      ],
      async run(s, a) {
        reset(s, null);
        ON(s, ['flow2', 'code2']);
        await s.wait(500, a);
        s.line('code2', 7);
        s.show('oT1');
        await s.wait(800, a);
        s.line('code2', [2, 3]);
        s.show('con1');
        await s.wait(800, a);
        s.line('code2', [4, 5]);
        s.setField('oT1', 'name', '"Aarav"'); s.setField('oT1', 'marks', '72');
        await s.wait(900, a);
        s.line('code2', 8);
        s.show('oT2');
        await s.wait(700, a);
        s.line('code2', [2, 3]);
        s.show('con2');
        await s.wait(700, a);
        s.line('code2', [4, 5]);
        s.setField('oT2', 'name', '"Diya"'); s.setField('oT2', 'marks', '81');
        await s.wait(900, a);
        s.line('code2', 9);
        s.show('tRuns');
      } },
    { short: 'Defaults', kind: 'how',
      title: 'Default and parameterised: one `__init__` with default values',
      body: [
        'Interviewers ask about the **types of constructors**. A **default constructor** takes no values; a **parameterised constructor** takes the values to store. Python has only one `__init__`, but default argument values let that one method act as both.',
        'With `name="Unknown"` and `marks=0`, you can call `Student()`, `Student("Diya")` or `Student("Kabir", 64)`. Any value you leave out takes its default.',
      ],
      say: 'Interviewers ask about the types of constructors. A default constructor takes no values; a parameterised constructor takes the values to store. Python has only one dunder init, but default argument values let that one method act as both. With name defaulting to Unknown and marks to 0, you can call Student with nothing, Student with Diya, or Student with Kabir and 64. Any value you leave out takes its default.',
      blocks: [
        { type: 'code', file: 'defaults.py', lines: ['class Student:', '    def __init__(self, name="Unknown",', '                 marks=0):', '        self.name = name', '        self.marks = marks', '', 'a = Student()', 'b = Student("Diya")', 'c = Student("Kabir", 64)', 'for s in (a, b, c):', '    print(s.name, s.marks)'], output: ['Unknown 0', 'Diya 0', 'Kabir 64'] },
        { type: 'callout', tone: 'mistake', title: 'Never use a list as a default value', text: 'The Python tutorial warns: "The default value is evaluated only once." So `subjects=[]` gives **every** Student the same list. Use `subjects=None`, then `if subjects is None: subjects = []` inside `__init__`.' },
        { type: 'code', file: 'shared_default.py', lines: ['class Student:', '    def __init__(self, name,', '                 subjects=[]):', '        self.name = name', '        self.subjects = subjects', '', 'a = Student("Aarav")', 'b = Student("Diya")', 'a.subjects.append("Maths")', 'print(b.subjects)', 'print(a.subjects is b.subjects)'], output: ["['Maths']", 'True'],
          caption: 'Diya "got" Maths too: both objects share the one default list (aliasing, Lesson 4).' },
      ],
      async run(s, a) {
        reset(s, 'One __init__, three ways to call it');
        s.show('sig');
        await s.wait(500, a);
        for (const [c, o, f] of [['c1', 'oD1', 'f1'], ['c2', 'oD2', 'f2'], ['c3', 'oD3', 'f3']]) {
          s.show(c); await s.wait(400, a);
          ON(s, [f, o]); await s.wait(600, a);
        }
        ['oD1.name', 'oD1.marks', 'oD2.marks'].forEach(r => s.mark(r, 'new'));
        s.show('tDef');
      } },
    { short: 'Overloading', kind: 'mistake',
      title: 'Constructor overloading? Python keeps only the last `__init__`',
      body: [
        'Java and C++ let you write several constructors with different parameters. In Python a second `def __init__` simply **replaces** the first, like a variable assigned twice. So `Student("Diya")` now fails with a `TypeError`: the one-argument version is gone.',
        'The Python way is default values, or an **alternative constructor**: a `@classmethod` such as `Student.from_string("Aarav,72")` that builds the object another way. Lesson 7 explains `@classmethod`.',
      ],
      say: 'Java and C plus plus let you write several constructors with different parameters. In Python a second def dunder init simply replaces the first, like a variable assigned twice. So Student of Diya now fails with a Type Error: the one-argument version is gone. The Python way is default values, or an alternative constructor: a class method such as Student dot from string, given Aarav comma 72, that builds the object another way. Lesson 7 explains class methods.',
      blocks: [
        { type: 'code', file: 'overload.py', lines: ['class Student:', '    def __init__(self, name):', '        self.name = name', '        self.marks = 0', '', '    def __init__(self, name, marks):', '        self.name = name', '        self.marks = marks', '', 's = Student("Kabir", 64)', 'print(s.name, s.marks)', 'try:', '    Student("Diya")', 'except TypeError as e:', '    print(type(e).__name__)'], output: ['Kabir 64', 'TypeError'],
          caption: 'The full message is "Student.__init__() missing 1 required positional argument: \'marks\'": only the second `__init__` exists.' },
        { type: 'code', file: 'from_string.py', lines: [...STUDENT, '    @classmethod', '    def from_string(cls, text):', '        name, marks = text.split(",")', '        return cls(name, int(marks))', '', 's = Student.from_string("Aarav,72")', 'print(s.name, s.marks)', 'print(type(s).__name__)'], output: ['Aarav 72', 'Student'],
          caption: '`cls` is the class itself, so `cls(name, int(marks))` calls the normal constructor. Real code uses this to build objects from a line of a file, a dict or a database row.' },
      ],
      async run(s, a) {
        reset(s, null);
        s.show('code4');
        await s.wait(500, a);
        s.line('code4', [2, 3, 4], 'bad');
        s.show('tGone');
        await s.wait(900, a);
        s.line('code4', 10, 'bad');
        s.show('tErr');
        await s.wait(900, a);
        s.line('code4', [2, 3, 4], 'bad');
        ON(s, ['aFix', 'fsCall']);
        await s.wait(600, a);
        ON(s, ['fs1', 'fsMid']);
        await s.wait(700, a);
        ON(s, ['fs2', 'oFS']);
        await s.wait(500, a);
        s.show('tFix');
      } },
    { short: 'Rules', kind: 'compare',
      title: 'Rules of a constructor, and constructor vs method',
      body: [
        'A Python constructor follows a few rules. Its name is always `__init__`, its first parameter is the new object, `self`, it runs automatically once per object, and it must return nothing. Returning a value raises a `TypeError`.',
        'In Java and C++ the constructor has the same name as the class and no return type. A normal method is different: any name, called by you, as often as you like, and it can return a value.',
      ],
      blocks: [
        { type: 'table', head: ['', 'Constructor', 'Method'], rows: [
          ['Name', '`__init__` (Java/C++: the class name)', 'any name'],
          ['Called', 'automatically, when the object is created', 'by your code'],
          ['How often', 'once per object', 'any number of times'],
          ['Returns', 'nothing (`None`)', 'any value'],
          ['Job', 'set up the new object', 'do work with the object'],
          ['None written?', 'a default is used', 'no method exists'],
        ], caption: '"None written?": Python uses the `__init__` inherited from `object`; Java and C++ add a default constructor.' },
        { type: 'code', file: 'return_value.py', lines: ['class Student:', '    def __init__(self, name):', '        self.name = name', '        return name       # not allowed', '', 'try:', '    Student("Aarav")', 'except TypeError as e:', '    print(type(e).__name__)', '    print(e)'], output: ['TypeError', "__init__() should return None, not 'str'"] },
        { type: 'callout', tone: 'tip', title: 'A constructor can also check its values', text: 'It is not only for copying arguments into attributes. A `BankAccount` constructor can refuse a negative balance with `raise ValueError(...)`, so a broken object is never created (see the bank).' },
      ],
      async run(s, a) {
        reset(s, 'Constructor vs method');
        s.show('cmp5');
        await s.wait(900, a);
        s.show('tRet1');
        await s.wait(600, a);
        s.show('tRet2');
        await s.wait(700, a);
        s.show('tRule');
      } },
    { short: '__new__', kind: 'concept',
      title: '`__new__` creates, `__init__` initialises',
      body: [
        'Strictly speaking, `__init__` does not create the object. Python first calls `__new__`, which **creates** the empty object and returns it. Then it calls `__init__`, which **initialises** it by filling in the attributes.',
        'You will almost never write `__new__` yourself; it is for special cases such as subclassing an immutable type. In interviews, call `__init__` the constructor, and explain this split if you are asked.',
      ],
      blocks: [
        { type: 'code', file: 'new_init.py', lines: ['class Student:', '    def __new__(cls, name):', '        print("1. __new__ creates it")', '        return super().__new__(cls)', '', '    def __init__(self, name):', '        print("2. __init__ fills it")', '        self.name = name', '', 's = Student("Kabir")', 'print("3. ready:", s.name)'], output: ['1. __new__ creates it', '2. __init__ fills it', '3. ready: Kabir'],
          caption: '`super().__new__(cls)` asks the parent class, `object`, to make the object (Lesson 16 covers `super()`).' },
        { type: 'callout', tone: 'note', title: 'From the Python docs', text: '"`__new__()` and `__init__()` work together in constructing objects (`__new__()` to create it, and `__init__()` to customize it), no non-`None` value may be returned by `__init__()`; doing so will cause a `TypeError` to be raised at runtime." (Python Language Reference, Data model)' },
      ],
      async run(s, a) {
        reset(s, 'Two stages: create, then initialise');
        s.show('call6');
        await s.wait(500, a);
        ON(s, ['a6a', 'bNew']);
        await s.wait(700, a);
        s.show('n1');
        await s.wait(600, a);
        ON(s, ['a6b', 'bInit']);
        await s.wait(700, a);
        s.show('n2');
        await s.wait(500, a);
        s.show('n3');
      } },
    { short: 'Java & C++', kind: 'compare',
      title: 'Java and C++: default, parameterised, copy and overloaded constructors',
      body: [
        'Java and C++ name the constructor after the class and allow **overloading**: several constructors with different parameter lists. The usual types are the **default** constructor (no arguments), the **parameterised** constructor, and in C++ the **copy constructor**, which builds an object from another one (Lesson 14).',
        'If you write no constructor at all, the compiler adds a default one. If you write only a parameterised one, `new Student()` no longer compiles.',
      ],
      blocks: [
        { type: 'tabs', items: [
          { label: 'Java', lang: 'java', file: 'Ctors.java', lines: ['class Student {', '    String name;', '    int marks;', '    Student() {                // default', '        name = "Unknown";', '    }', '    Student(String n, int m) { // param.', '        name = n;', '        marks = m;', '    }', '}', 'public class Ctors {', '    public static void main(String[] a) {', '        Student s1 = new Student();', '        Student s2 =', '            new Student("Diya", 81);', '        System.out.println(s1.name);', '        System.out.println(s2.name);', '    }', '}'], output: ['Unknown', 'Diya'],
            caption: 'Two constructors in one class: Java picks one by the number and types of the arguments.' },
          { label: 'C++', lang: 'cpp', file: 'kinds.cpp', lines: ['#include <iostream>', '#include <string>', 'using namespace std;', '', 'class Student {', 'public:', '    string name;', '    Student() {', '        name = "Unknown";', '        cout << "default" << endl;', '    }', '    Student(string n) {', '        name = n;', '        cout << "parameterised" << endl;', '    }', '    Student(const Student& o) {', '        name = o.name;', '        cout << "copy" << endl;', '    }', '};', '', 'int main() {', '    Student a;', '    Student b("Diya");', '    Student c = b;', '    cout << c.name << endl;', '    return 0;', '}'], output: ['default', 'parameterised', 'copy', 'Diya'],
            caption: '`Student c = b;` is not assignment: it builds `c` with the copy constructor.' },
        ] },
        { type: 'callout', tone: 'java', title: 'The default constructor', text: 'Oracle\u2019s Java tutorial: "The compiler automatically provides a no-argument, default constructor for any class without constructors." Constructor declarations "use the name of the class and have no return type."' },
        { type: 'callout', tone: 'python', title: 'The same ideas in Python', text: 'One `__init__` with default values covers default and parameterised; a `@classmethod` covers "another way to build it"; the `copy` module covers copying (Lesson 14).' },
      ],
      async run(s, a) {
        reset(s, 'Constructor types in Java and C++');
        for (const b of ['kD', 'kP', 'kC', 'kO']) { s.show(b); s.hl(b); await s.wait(650, a); s.hl(b, false); }
        s.show('tPy');
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: constructor questions in UGC NET and IBPS SO',
      body: [
        'Constructors are the most-asked OOP topic in government exams: 7 of the 38 past questions in our research. UGC NET asks which statements about C++ constructors are true, and IBPS SO 2025 asked what Java does when a class has no constructor.',
        'Remember five facts: same name as the class, no return type, called automatically, can be overloaded, and neither inherited nor virtual.',
      ],
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where constructors are tested (research, Dec 2026)', text: '**UGC NET CS** asked constructor statements in June 2026 (Q10), Dec 2025 (Q12, Q17), Aug 2024 (Q72) and Dec 2023 (Q48), all in C++. **IBPS SO IT Officer 2025** (memory-based paper) asked about a Java class with no constructors. **SEBI Grade A (IT) 2025** lists "Constructors" in its Phase I syllabus. All of these are in this lesson\u2019s bank, with answers checked by compiling.' },
        { type: 'code', lang: 'cpp', file: 'return_type.cpp', lines: ['class Box {', 'public:', '    int Box() { return 0; }', '};', '', 'int main() {', '    return 0;', '}'], expect: 'compile-error', errorHas: 'return type specification for constructor invalid',
          caption: 'This does not compile. g++ says: "return type specification for constructor invalid".' },
        { type: 'callout', tone: 'tip', text: 'In "which statements are true" questions, cross out every statement that says a constructor **returns** a value, is **inherited**, is **virtual**, must be a **friend** or must be **public**. Those are the usual traps.' },
      ],
      async run(s, a) {
        reset(s, null);
        ON(s, ['q', 'q1', 'q2', 'q3', 'q4', 'q5']);
        await s.wait(1000, a);
        ['q1', 'q3', 'q4'].forEach(q => s.mark(q, 'good'));
        ['q2', 'q5'].forEach(q => s.mark(q, 'bad'));
        await s.wait(700, a);
        ON(s, ['qa', 'qw']);
        await s.wait(600, a);
        ON(s, ['qg', 'qs']);
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer "What is a constructor?"',
      body: [
        'Start with the definition, give the `Student("Aarav", 72)` example, name the types, and say how Python handles overloading. That already covers the follow-ups most interviewers ask next.',
        'If the interview is in Java or C++, add the rules: same name as the class, no return type, and a default constructor when you write none.',
      ],
      blocks: [
        { type: 'say', title: 'Definition', text: 'A constructor is a special method that runs automatically when an object is created, to give the new object its starting values. In Python it is `__init__`; in Java and C++ it has the same name as the class and no return type.' },
        { type: 'say', title: '30-second answer', text: 'A constructor initialises a new object. In Python, when I write `Student("Aarav", 72)`, Python creates the object and then calls `__init__` with `self` and those values, so every Student starts with a name and marks. It runs once per object and returns nothing. The common types are default, parameterised and, in C++, copy constructors, and Java and C++ allow overloading. Python keeps only one `__init__`, so I use default values, and `@classmethod` alternative constructors like `Student.from_string`.' },
        { type: 'qa', items: [
          { q: 'What are the types of constructors?', a: 'Default (no arguments), parameterised (takes values) and, in C++, copy (builds an object from another object of the same class). Some lists add the conversion constructor (C++: one argument, used for implicit conversion). In Python one `__init__` with defaults plays default and parameterised.' },
          { q: 'Can we overload constructors in Python?', a: 'No. A second `def __init__` replaces the first. Use default argument values, or a `@classmethod` alternative constructor (Lesson 7).' },
          { q: 'Can a constructor return a value?', a: 'No. In Python, returning anything other than `None` from `__init__` raises `TypeError`. In Java and C++ a constructor has no return type at all.' },
          { q: 'What if a class has no constructor?', a: 'Python uses the `__init__` inherited from `object`, so `Car()` works and gives an object with no attributes. Java and C++ compilers add a default constructor, but only if you wrote none.' },
          { q: 'Is `__init__` really the constructor?', a: 'It is usually called that. Strictly, `__new__` creates the object and `__init__` initialises it.' },
          { q: 'Is a constructor inherited?', a: 'In Java and C++, no (C++11 can bring base constructors in with `using Base::Base;`). In Python, `__init__` is an ordinary method, so a child class without its own `__init__` uses the parent\u2019s (Lesson 16).' },
          { q: 'Can a constructor be private?', a: 'In Java and C++, yes: then only the class itself can create objects, as in the Singleton pattern (Lesson 31). Python has no private methods, only conventions (Lesson 8).' },
        ] },
      ],
      async run(s, a) {
        reset(s, null);
        s.show('say');
        for (const b of ['s1', 's2', 's3', 's4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'A constructor gives every new object its starting values. In Python it is `__init__`, which runs by itself once per object and returns nothing. Default values let one `__init__` work as both default and parameterised constructor, and a `@classmethod` gives other ways to build objects.',
        'Java and C++ add overloaded and copy constructors. Next, Lesson 6 looks at data that belongs to the class itself.',
      ],
      blocks: [
        { type: 'checklist', items: [
          'A **constructor** is a special method that runs **automatically** when an object is created and sets its starting values.',
          'Python: `__init__(self, ...)` runs once per object, gets the new object as `self`, and must return `None`.',
          '**Default** and **parameterised** constructors: in Python, one `__init__` with default values (never a list as a default).',
          'No overloading in Python (the last `__init__` wins): use defaults or a `@classmethod` alternative constructor.',
          'Java/C++: same name as the class, no return type, can be overloaded, not inherited, not virtual; the compiler adds a default constructor only if you write none.',
        ] },
      ],
      run(s) {
        reset(s, 'Recap: one __init__, many ways to call it');
        ['oD1.name', 'oD1.marks', 'oD2.marks'].forEach(r => s.mark(r, 'new'));
        ON(s, [...DEFAULTS, 'next']);
      } },
  ],
});
})();

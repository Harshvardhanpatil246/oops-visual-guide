/* Lesson 18: Association, Aggregation and Composition (HAS-A).
 * Sources: notes/research/R2 (association vs aggregation vs composition on 5 of 16 general lists: GeeksforGeeks Q27,
 * GUVI Q13 and Q23, Hackr.io Q21, DataCamp Q31, upGrad Q21; composition vs inheritance on 5 general lists and both Python
 * lists: Tpoint Tech Q24, GUVI Q22 and FAQ 8, Guru99 Q19, Q53 and S3, Final Round AI Q18, DataCamp Q33, Q35 and Q67,
 * GeeksforGeeks Python Q25, PYnative Q15; "What is composition?" Tpoint Tech Q22 and Hackr.io Q34; IS-A vs HAS-A DataCamp
 * Q34), R1 (Tech Mahindra 2022: "What are composition and association?"), R3 (IBPS SO 2024 cycle Q14, the only PYQ
 * found), R4 (UML symbols; teach HAS-A next to IS-A; misconception M12).
 * Question wordings were re-read on the pages listed in R2 on 2026-12-30, and the IBPS SO 2024 Q14 wording and options in
 * the Adda247 memory-based PDF on 2026-12-30. Every program here was run (Python 3.14, g++ 14.2) by tools/check-code.mjs.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));

const STAIR = ['say8', 'w8', 'st1', 'st2', 'st3', 'sb1', 'sb2', 'sb3', 'sayTip'];
const OPTS = ['oa', 'ob', 'oc', 'od', 'oe'];
const UML = ['u1a', 'u1b', 'u1x', 'u1t', 'u2a', 'u2b', 'u2x', 'u2t', 'u3a', 'u3b', 'u3x', 'u3t'];
// every stage item that some step shows; each step hides them all first, so replaying is always clean
const ALL = ['title',
  'an1', 'dg1', 'x1', 'car1', 'eng1', 'o1', 'tIs1', 'tHas1', 'tAsk1', 'tKinds1',
  'te2', 'st2c', 'as2', 'oT2', 'oA2', 'oD2', 'l2a', 'l2b', 'k2a', 'k2b',
  'dp3', 'pr3', 'ag3', 'od3', 'or3', 'os3', 'r3a', 'r3b', 'k3o', 'k3a', 'k3b',
  'hs4', 'rm4', 'ow4', 'oh4', 'ok4', 'ob4', 'r4a', 'r4b', 'k4o', 'k4a', 'k4b',
  'bD5', 'cR5', 'cS5', 'bH5', 'cK5', 'cB5', 'gK5', 'gB5', 'c5a', 'c5b', 'k5a', 'k5b', 'k5c', 'k5d',
  ...UML, 'uNote', 'uAll',
  'e7', 'c7', 'x7', 'w7', 'c7b', 'e7p', 'e7e', 'o7p', 'o7e', 'r7', 'sw7', 'lc7',
  ...STAIR,
  'q9', 'q9t', ...OPTS, 'qa9', 't9a', 't9b',
  'sum', 'next'];
// rows and parts that steps mark
const PARTS = ['car1.f0', 'te2.m0'];
// blocks that step 5 moves; reset puts them back
const HOME = { cR5: [166, 279], cS5: [264, 279] };
function reset(s, title) {
  ALL.forEach(i => { s.hide(i); s.mark(i, null); });
  PARTS.forEach(p => s.mark(p, null));
  Object.entries(HOME).forEach(([i, p]) => s.at(i, p));
  if (title) { s.setText('title', title); s.show('title'); }
}

const ASSOC = [
  'class Student:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  'class Teacher:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  '    def teach(self, student):',
  '        print(self.name, "teaches",',
  '              student.name)',
  '',
  'iyer = Teacher("Ms. Iyer")',
  'aarav = Student("Aarav")',
  'diya = Student("Diya")',
  'iyer.teach(aarav)',
  'iyer.teach(diya)',
  'del iyer',
  'print(aarav.name, "is still a student")',
];
const AGG = [
  'class Professor:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  'class Department:',
  '    def __init__(self, name, profs):',
  '        self.name = name',
  '        self.profs = profs  # passed in',
  '',
  'rao = Professor("Dr. Rao")  # made',
  'sen = Professor("Dr. Sen")  # outside',
  'cse = Department("CSE", [rao, sen])',
  'print(len(cse.profs), "professors")',
  'del cse                     # close CSE',
  'print(rao.name, "still exists")',
  'print(sen.name, "still exists")',
];
const COMP = [
  'class Room:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  'class House:',
  '    def __init__(self, owner):',
  '        self.owner = owner',
  '        # the parts are made here',
  '        self.rooms = [Room("Kitchen"),',
  '                      Room("Bedroom")]',
  '',
  'h = House("Priya")',
  'for room in h.rooms:',
  '    print(h.owner, "has a", room.name)',
];
const LIFE = [
  'class Part:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  '    def __del__(self):       # a probe',
  '        print(self.name, "destroyed")',
  '',
  'class Department:          # aggregation',
  '    def __init__(self, prof):',
  '        self.prof = prof     # passed in',
  '',
  'class House:               # composition',
  '    def __init__(self):',
  '        # made inside the whole',
  '        self.room = Part("Kitchen")',
  '',
  'rao = Part("Dr. Rao")',
  'cse = Department(rao)',
  'h = House()',
  'del cse',
  'print("CSE gone:", rao.name, "is fine")',
  'del h',
  'print("house gone")',
  'del rao',
];
const LEAK = [
  'class Room:',
  '    def __init__(self, name):',
  '        self.name = name',
  '',
  '    def __del__(self):       # a probe',
  '        print(self.name, "destroyed")',
  '',
  'class House:',
  '    def __init__(self):',
  '        self.room = Room("Kitchen")',
  '',
  'h = House()',
  'kept = h.room       # a second reference',
  'del h',
  'print("house gone")',
  'print(kept.name, "is still alive")',
  'del kept',
];
const WRONG = [
  'class Engine:',
  '    def start(self):',
  '        print("Engine starts")',
  '',
  'class Car(Engine):    # Car IS-A Engine?',
  '    def drive(self):',
  '        self.start()',
  '        print("Car moves")',
  '',
  'car = Car()',
  'car.drive()',
  'print(isinstance(car, Engine))',
];
const RIGHT = [
  'class PetrolEngine:',
  '    def start(self):',
  '        print("Petrol engine: vroom")',
  '',
  'class ElectricEngine:',
  '    def start(self):',
  '        print("Electric motor: hum")',
  '',
  'class Car:',
  '    def __init__(self):',
  '        self.engine = PetrolEngine()',
  '',
  '    def drive(self):',
  '        self.engine.start()  # delegate',
  '        print("Car moves")',
  '',
  'car = Car()',
  'car.drive()',
  'car.engine = ElectricEngine()  # swap',
  'car.drive()',
  'print(isinstance(car, PetrolEngine))',
];
const CPP_ORDER = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'class Engine {',
  'public:',
  '    Engine()  { cout << "Engine "; }',
  '    ~Engine() { cout << "~Engine "; }',
  '};',
  '',
  'class Car {',
  '    Engine e;             // composition',
  'public:',
  '    Car()  { cout << "Car "; }',
  '    ~Car() { cout << "~Car "; }',
  '};',
  '',
  'int main() {',
  '    { Car c; }            // c ends here',
  '    cout << "\\n";',
  '}',
];

OOP.lesson({
  id: 'relationships',
  summary: 'How objects are linked when one is not a kind of the other: IS-A vs HAS-A, association, aggregation and composition told apart by lifetime (proved with `del`), their UML symbols, and why interviewers say "prefer composition over inheritance".',
  minutes: 13,
  askedAs: [
    { q: '"What is the difference between Association, Aggregation, and Composition?"', src: 'GeeksforGeeks OOP Interview Questions Q27; on 5 of 16 general interview lists' },
    { q: '"What is the difference between Composition and Inheritance?"', src: 'Tpoint Tech Top 40 OOPs Interview Questions Q24; on 5 of 16 general lists and both Python lists' },
    { q: '"Why is composition preferred over inheritance?"', src: 'GUVI OOP Interview Questions FAQ 8; also DataCamp Q35 and PYnative Q15' },
    { q: '"What are composition and association?"', src: 'Tech Mahindra Full Stack fresher interview, 2022 (GeeksforGeeks interview experience)' },
  ],
  goals: [
    { text: 'IS-A vs HAS-A, and the sentence test', step: 1 },
    { text: 'Association, aggregation and composition, with real examples', step: 4 },
    { text: 'The real difference: what happens to the part when the whole goes', step: 5 },
    { text: 'The UML symbols: line, hollow diamond, filled diamond', step: 6 },
    { text: 'Composition vs inheritance, and why to prefer composition', step: 7 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // step 1: IS-A on the left, HAS-A on the right
    s.cls('an1', 200, 140, { name: 'Animal', methods: ['+ eat()'], w: 160 });
    s.cls('dg1', 200, 320, { name: 'Dog', methods: ['+ bark()'], w: 160 });
    s.arrow('x1', 'dg1', 'an1', { kind: 'extends' });
    s.cls('car1', 600, 140, { name: 'Car', fields: ['- engine: Engine'], methods: ['+ drive()'], w: 180 });
    s.cls('eng1', 600, 320, { name: 'Engine', methods: ['+ start()'], w: 160 });
    s.arrow('o1', 'car1', 'eng1', { kind: 'owns', label: 'has an' });
    s.tag('tIs1', 200, 405, 'Dog IS-A Animal \u2192 inherit', 'good');
    s.tag('tHas1', 600, 405, 'Car HAS-A Engine \u2192 an attribute', 'good');
    s.tag('tAsk1', 400, 465, 'Ask: is it "X is a Y" or "X has a Y"?', 'accent');
    s.tag('tKinds1', 400, 512, 'HAS-A comes in three strengths: association · aggregation · composition', 'plain');
    // step 2: association
    s.cls('te2', 210, 140, { name: 'Teacher', fields: ['+ name'], methods: ['+ teach(student)'], w: 190 });
    s.cls('st2c', 590, 140, { name: 'Student', fields: ['+ name'], w: 170 });
    s.arrow('as2', 'te2', 'st2c', { kind: 'assoc', label: 'teaches' });
    s.obj('oT2', 210, 330, { name: 'iyer', cls: 'Teacher', fields: [['name', '"Ms. Iyer"']], w: 190 });
    s.obj('oA2', 590, 290, { name: 'aarav', cls: 'Student', fields: [['name', '"Aarav"']], w: 170 });
    s.obj('oD2', 590, 385, { name: 'diya', cls: 'Student', fields: [['name', '"Diya"']], w: 170 });
    s.arrow('l2a', 'oT2', 'oA2', { kind: 'line' });
    s.arrow('l2b', 'oT2', 'oD2', { kind: 'line' });
    s.tag('k2a', 400, 465, 'Made separately · neither one owns the other', 'good');
    s.tag('k2b', 400, 510, 'del iyer \u2192 Aarav and Diya are still students', 'note');
    // step 3: aggregation
    s.cls('dp3', 220, 140, { name: 'Department', fields: ['+ name', '+ profs: list'], w: 190 });
    s.cls('pr3', 590, 140, { name: 'Professor', fields: ['+ name'], w: 170 });
    s.arrow('ag3', 'dp3', 'pr3', { kind: 'has', label: 'has' });
    s.obj('od3', 220, 335, { name: 'cse', cls: 'Department', fields: [['name', '"CSE"'], ['profs', '[rao, sen]']], w: 200 });
    s.obj('or3', 590, 290, { name: 'rao', cls: 'Professor', fields: [['name', '"Dr. Rao"']], w: 170 });
    s.obj('os3', 590, 385, { name: 'sen', cls: 'Professor', fields: [['name', '"Dr. Sen"']], w: 170 });
    s.arrow('r3a', 'od3', 'or3', { kind: 'ref' });
    s.arrow('r3b', 'od3', 'os3', { kind: 'ref' });
    s.tag('k3o', 590, 222, 'made first, outside', 'note');
    s.tag('k3a', 400, 465, 'The parts were made outside, then passed in', 'note');
    s.tag('k3b', 400, 510, 'del cse \u2192 Dr. Rao and Dr. Sen still exist', 'good');
    // step 4: composition
    s.cls('hs4', 220, 140, { name: 'House', fields: ['+ owner', '+ rooms: list'], w: 190 });
    s.cls('rm4', 590, 140, { name: 'Room', fields: ['+ name'], w: 170 });
    s.arrow('ow4', 'hs4', 'rm4', { kind: 'owns', label: 'owns' });
    s.obj('oh4', 220, 335, { name: 'h', cls: 'House', fields: [['owner', '"Priya"'], ['rooms', '[Room, Room]']], w: 200 });
    s.obj('ok4', 590, 290, { cls: 'Room', fields: [['name', '"Kitchen"']], w: 170 });
    s.obj('ob4', 590, 385, { cls: 'Room', fields: [['name', '"Bedroom"']], w: 170 });
    s.arrow('r4a', 'oh4', 'ok4', { kind: 'ref' });
    s.arrow('r4b', 'oh4', 'ob4', { kind: 'ref' });
    s.tag('k4o', 590, 222, 'made inside House.__init__', 'accent');
    s.tag('k4a', 400, 465, 'Only the house refers to its rooms', 'good');
    s.tag('k4b', 400, 510, 'Also: Order \u2192 OrderLines · Folder \u2192 Files · Book \u2192 Pages', 'plain');
    // step 5: remove the whole (back blocks first)
    s.block('bD5', 215, 301, { w: 190, d: 120, h: 22, side: 'Department', sideSize: 12 });
    s.block('cR5', 166, 279, { w: 54, d: 54, h: 34, tone: 'accent', label: 'Rao', size: 13 });
    s.block('cS5', 264, 279, { w: 54, d: 54, h: 34, tone: 'accent', label: 'Sen', size: 13 });
    s.block('bH5', 585, 301, { w: 190, d: 120, h: 22, side: 'House', sideSize: 12 });
    s.block('gK5', 527, 301, { w: 62, d: 62, h: 34, tone: 'ghost', label: 'Kitchen', size: 11 });
    s.block('gB5', 643, 301, { w: 62, d: 62, h: 34, tone: 'ghost', label: 'Bedroom', size: 11 });
    s.block('cK5', 527, 279, { w: 62, d: 62, h: 34, tone: 'accent', label: 'Kitchen', size: 11 });
    s.block('cB5', 643, 279, { w: 62, d: 62, h: 34, tone: 'accent', label: 'Bedroom', size: 11 });
    s.tag('c5a', 215, 140, 'del cse', 'code');
    s.tag('c5b', 585, 140, 'del h', 'code');
    s.tag('k5a', 215, 415, 'Professors stay: aggregation', 'good');
    s.tag('k5b', 585, 415, 'Rooms are destroyed: composition', 'bad');
    s.tag('k5c', 400, 470, 'CPython frees an object when its last reference goes', 'plain');
    s.tag('k5d', 400, 512, 'Not enforced: a leaked reference keeps a room alive', 'note');
    // step 6 (and recap): the three relationships in UML
    s.cls('u1a', 130, 120, { name: 'Teacher', w: 130 });
    s.cls('u1b', 380, 120, { name: 'Student', w: 130 });
    s.arrow('u1x', 'u1a', 'u1b', { kind: 'assoc' });
    s.tag('u1t', 615, 120, 'Association · line or open arrow');
    s.cls('u2a', 130, 250, { name: 'Department', w: 130 });
    s.cls('u2b', 380, 250, { name: 'Professor', w: 130 });
    s.arrow('u2x', 'u2a', 'u2b', { kind: 'has' });
    s.tag('u2t', 615, 250, 'Aggregation · hollow diamond \u25C7');
    s.cls('u3a', 130, 380, { name: 'House', w: 130 });
    s.cls('u3b', 380, 380, { name: 'Room', w: 130 });
    s.arrow('u3x', 'u3a', 'u3b', { kind: 'owns' });
    s.tag('u3t', 615, 380, 'Composition · filled diamond \u25C6');
    s.tag('uNote', 400, 465, 'The diamond sits at the whole · weak at the top, strong at the bottom', 'accent');
    s.tag('uAll', 400, 512, 'Aggregation and composition are special kinds of association', 'plain');
    // step 7: inheritance (wrong) vs composition (right)
    s.cls('e7', 190, 130, { name: 'Engine', methods: ['+ start()'], w: 160 });
    s.cls('c7', 190, 300, { name: 'Car', methods: ['+ drive()'], w: 160 });
    s.arrow('x7', 'c7', 'e7', { kind: 'extends' });
    s.tag('w7', 190, 390, 'Car IS-A Engine? \u2718', 'bad');
    s.cls('c7b', 590, 130, { name: 'Car', fields: ['- engine'], methods: ['+ drive()'], w: 180 });
    s.cls('e7p', 590, 300, { name: 'PetrolEngine', methods: ['+ start()'], w: 180 });
    s.cls('e7e', 590, 300, { name: 'ElectricEngine', methods: ['+ start()'], w: 180 });
    s.arrow('o7p', 'c7b', 'e7p', { kind: 'owns', label: 'has an' });
    s.arrow('o7e', 'c7b', 'e7e', { kind: 'owns', label: 'has an' });
    s.tag('r7', 590, 390, 'Car HAS-A Engine \u2714', 'good');
    s.tag('sw7', 400, 460, 'car.engine = ElectricEngine()  \u2192 swapped at run time', 'code');
    s.tag('lc7', 400, 508, 'Car needs only engine.start(): loose coupling', 'good');
    // step 8: interview staircase, weak to strong
    s.tag('say8', 400, 100, '"How tightly is the part tied to the whole?"', 'big');
    s.tag('w8', 400, 180, 'weak \u2192 strong', 'accent');
    s.block('st1', 200, 405, { w: 110, d: 80, h: 26, label: 'uses', side: 'Association', size: 16 });
    s.block('st2', 400, 405, { w: 110, d: 80, h: 56, label: 'has', side: 'Aggregation', size: 16 });
    s.block('st3', 600, 405, { w: 110, d: 80, h: 86, tone: 'accent', label: 'owns', side: 'Composition', size: 16 });
    s.tag('sb1', 200, 478, 'both live on', 'note');
    s.tag('sb2', 400, 478, 'parts live on', 'note');
    s.tag('sb3', 600, 478, 'parts die too', 'bad');
    s.tag('sayTip', 400, 520, 'Define · the lifetime test · one example each · the UML symbol', 'plain');
    // step 9: exam corner
    s.tag('q9', 400, 58, 'IBPS SO IT Officer Mains, 2024 cycle, Q14 (memory-based):', 'title');
    s.tag('q9t', 400, 100, 'Which statement correctly distinguishes Composition from Aggregation?');
    s.tag('oa', 400, 150, '(a) Aggregation represents stronger dependency than Composition');
    s.tag('ob', 400, 192, '(b) In Composition, the child object depends on the lifecycle of the parent object');
    s.tag('oc', 400, 234, '(c) Composition allows child objects to exist independently of the parent');
    s.tag('od', 400, 276, '(d) Aggregation and Composition both represent identical relationships');
    s.tag('oe', 400, 318, '(e) Composition is used only for multiple inheritance relationships');
    s.tag('qa9', 400, 380, 'Answer: (b), the part lives and dies with the whole', 'big');
    s.tag('t9a', 400, 445, 'Traps (a) and (c) swap the two: aggregation is the weaker link', 'bad');
    s.tag('t9b', 400, 495, 'Keywords: lifecycle · cannot exist alone · filled diamond \u2192 composition', 'good');
    // recap
    s.tag('sum', 400, 465, 'Ask who creates the part, and who still needs it', 'big');
    s.tag('next', 400, 515, 'Next: Lesson 19, polymorphism and method overriding', 'accent');
  },
  steps: [
    { short: 'IS-A or HAS-A', kind: 'why',
      title: 'IS-A or HAS-A: two ways classes connect',
      body: [
        'Lesson 15 joined classes with inheritance, an **IS-A** link: a dog is an animal. But most objects in a program are linked in another way. A car is not an engine; a car **has** an engine. That is a **HAS-A** link: one object keeps another object as an attribute, `self.engine`.',
        'HAS-A comes in three strengths: association, aggregation and composition. What separates them is lifetime: what happens to the part when the whole goes.',
      ],
      say: 'Lesson 15 joined classes with inheritance, an IS-A link: a dog is an animal. But most objects in a program are linked in another way. A car is not an engine; a car has an engine. That is a HAS-A link: one object keeps another object as an attribute, self dot engine. HAS-A comes in three strengths: association, aggregation and composition. What separates them is lifetime: what happens to the part when the whole goes.',
      blocks: [
        { type: 'table', head: ['', 'IS-A', 'HAS-A'], rows: [
          ['Means', 'X is a kind of Y', 'X keeps a Y inside it'],
          ['Built with', 'inheritance', 'an attribute'],
          ['In Python', '`Dog(Animal)`', '`self.engine`'],
          ['Example', 'Dog IS-A Animal', 'Car HAS-A Engine'],
          ['UML', 'hollow triangle', 'line or diamond (step 6)'],
        ], caption: 'DataCamp Q34: is-a "usually represents inheritance", has-a "usually represents composition or aggregation".' },
        { type: 'callout', tone: 'tip', title: 'The sentence test', text: 'Say both sentences aloud: "a car **is an** engine" and "a car **has an** engine". Only the one that sounds right is your design. Lesson 15 used the same test to reject `class Car(Engine)`; step 7 fixes that class.' },
      ],
      async run(s, a) {
        reset(s, 'IS-A or HAS-A?');
        ON(s, ['an1', 'dg1', 'x1']);
        await s.wait(600, a);
        s.show('tIs1');
        await s.wait(800, a);
        ON(s, ['car1', 'eng1', 'o1']);
        s.mark('car1.f0', 'hl');
        await s.wait(700, a);
        s.show('tHas1');
        await s.wait(700, a);
        s.show('tAsk1');
        await s.wait(600, a);
        s.show('tKinds1');
      } },
    { short: 'Association', kind: 'concept',
      title: 'Association: objects that know and use each other',
      body: [
        'The loosest link is **association**: two objects are connected and work together, but neither owns the other, and each can exist on its own. A teacher teaches students; a customer uses an ATM. Here `iyer.teach(aarav)` receives a student and uses it.',
        'Each object is created separately. Delete the teacher, and the students are still students. Nothing is a whole, and nothing is a part.',
      ],
      say: 'The loosest link is association: two objects are connected and work together, but neither owns the other, and each can exist on its own. A teacher teaches students; a customer uses an ATM. Here, iyer dot teach, with aarav, receives a student and uses it. Each object is created separately. Delete the teacher, and the students are still students. Nothing is a whole, and nothing is a part.',
      blocks: [
        { type: 'code', file: 'association.py', lines: ASSOC, output: ['Ms. Iyer teaches Aarav', 'Ms. Iyer teaches Diya', 'Aarav is still a student'],
          caption: 'Three objects, made one by one. `teach()` gets a student as an argument and uses it. `del iyer` removes only the teacher.' },
        { type: 'callout', tone: 'note', title: 'One or many', text: 'An association can be one-to-one, one-to-many, many-to-one or many-to-many (Hackr.io Q21). One teacher teaches many students, and one student has many teachers: many-to-many.' },
        { type: 'callout', tone: 'real', title: 'Real-life associations', text: 'A customer **uses** an ATM. A doctor **treats** a patient. A driver **drives** a bus. In each pair both sides exist without the other.' },
      ],
      async run(s, a) {
        reset(s, 'Association: Teacher and Student');
        ON(s, ['te2', 'st2c', 'as2']);
        await s.wait(700, a);
        ON(s, ['oT2', 'oA2', 'oD2']);
        await s.wait(600, a);
        s.mark('te2.m0', 'hl');
        ON(s, ['l2a', 'l2b']);
        await s.wait(700, a);
        s.show('k2a');
        await s.wait(800, a);
        s.mark('oT2', 'dim');
        ['l2a', 'l2b'].forEach(i => s.hide(i));
        ['oA2', 'oD2'].forEach(i => s.mark(i, 'good'));
        s.show('k2b');
      } },
    { short: 'Aggregation', kind: 'concept',
      title: 'Aggregation: a whole that holds parts made elsewhere',
      body: [
        '**Aggregation** is a HAS-A link where the parts can live without the whole. A department has professors, but the professors existed before the department and stay after it closes. GeeksforGeeks calls it the weak HAS-A.',
        'In Python you can see it in the code: the professors are created outside, and then **passed in** to `Department`. Deleting the department deletes only the department.',
      ],
      blocks: [
        { type: 'code', file: 'aggregation.py', lines: AGG, output: ['2 professors', 'Dr. Rao still exists', 'Dr. Sen still exists'],
          caption: '`self.profs` keeps references to professors that already existed. `del cse` removes the department; `rao` and `sen` still refer to their objects.' },
        { type: 'callout', tone: 'insight', title: 'A part can be shared', text: 'The same professor can also teach in a second department: `ai = Department("AI", [rao])`. Both departments now refer to **one** professor object. In composition (next step) a part belongs to exactly one whole.' },
        { type: 'callout', tone: 'real', title: 'Real-life aggregations', text: 'A team has players, a playlist has songs, a classroom has students (upGrad Q21). Break up the team, and the players are still there.' },
      ],
      async run(s, a) {
        reset(s, 'Aggregation: Department and Professors');
        ON(s, ['dp3', 'pr3', 'ag3']);
        await s.wait(700, a);
        ON(s, ['or3', 'os3', 'k3o']);
        await s.wait(800, a);
        ON(s, ['od3', 'r3a', 'r3b']);
        await s.wait(700, a);
        s.show('k3a');
        await s.wait(900, a);
        s.mark('od3', 'dim');
        ['r3a', 'r3b', 'k3o'].forEach(i => s.hide(i));
        ['or3', 'os3'].forEach(i => s.mark(i, 'good'));
        s.show('k3b');
      } },
    { short: 'Composition', kind: 'concept',
      title: 'Composition: a whole that creates and owns its parts',
      body: [
        '**Composition** is the strong HAS-A. The whole owns its parts, and the parts cannot exist without it. A house has rooms: there is no bedroom without a house. Other examples are an order and its order lines, or a folder and its files.',
        'In Python the whole **creates** its parts inside `__init__`, and nobody else gets a reference to them. When the house goes, its rooms go with it.',
      ],
      blocks: [
        { type: 'code', file: 'composition.py', lines: COMP, output: ['Priya has a Kitchen', 'Priya has a Bedroom'],
          caption: 'No room is made outside the house. `House.__init__` creates both rooms, and the only references to them are inside `h.rooms`.' },
        { type: 'callout', tone: 'tip', title: 'Read it from the code', text: 'The part is **passed in** from outside: aggregation. The part is **created inside** the whole: composition. Interviewers like this one-line test.' },
        { type: 'callout', tone: 'real', title: 'Order and OrderLine', text: 'An online `Order` creates one `OrderLine` for each item you add, inside its own method: `self.lines.append(OrderLine(item, qty))`. Delete the order, and its lines mean nothing. Section C of the question bank has this as a coding task.' },
      ],
      async run(s, a) {
        reset(s, 'Composition: House and Rooms');
        ON(s, ['hs4', 'rm4', 'ow4']);
        await s.wait(700, a);
        s.show('oh4');
        await s.wait(600, a);
        s.show('k4o');
        await s.wait(500, a);
        ON(s, ['ok4', 'ob4', 'r4a', 'r4b']);
        ['ok4', 'ob4'].forEach(i => s.mark(i, 'new'));
        await s.wait(800, a);
        s.show('k4a');
        await s.wait(600, a);
        s.show('k4b');
      } },
    { short: 'Lifetimes', kind: 'example',
      title: 'Prove it with `del`: who survives the whole?',
      body: [
        'Let us test the lifetimes. A small `__del__` method is our probe: it prints when CPython destroys an object, which happens when its last reference goes (Lesson 13). Delete the department, and Dr. Rao is fine, because the name `rao` still refers to him. Delete the house, and the kitchen is destroyed at once.',
        'Python does not enforce this: keep a second reference to the kitchen, and it outlives the house. Composition is a design promise.',
      ],
      say: 'Let us test the lifetimes. A small dunder del method is our probe: it prints when C Python destroys an object, which happens when its last reference goes, as in Lesson 13. Delete the department, and Doctor Rao is fine, because the name rao still refers to him. Delete the house, and the kitchen is destroyed at once. Python does not enforce this: keep a second reference to the kitchen, and it outlives the house. Composition is a design promise.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Lifetimes', file: 'lifetimes.py', lines: LIFE, output: ['CSE gone: Dr. Rao is fine', 'Kitchen destroyed', 'house gone', 'Dr. Rao destroyed'],
            caption: '`del cse` destroys only the department. `del h` destroys the house, and with it the kitchen, which nothing else referred to. Dr. Rao goes only when his own last name, `rao`, is deleted.' },
          { label: 'A leaked part', file: 'leak.py', lines: LEAK, output: ['house gone', 'Kitchen is still alive', 'Kitchen destroyed'],
            caption: '`kept = h.room` is a second reference, so `del h` destroys the house but not the kitchen. The code still says "composition", yet the part outlived the whole.' },
        ] },
        { type: 'callout', tone: 'warning', title: 'No keyword for it', text: 'Python, Java and C++ have no keyword for aggregation or composition. In Python every attribute is a reference, so "the house owns its rooms" only means that the house is the one keeping them. Keep the promise by not handing the parts out. (In C++ a member object really lives inside its owner: step 9.)' },
        { type: 'callout', tone: 'note', title: 'Why a probe', text: 'We use `__del__` here only to **see** when an object is destroyed. Lesson 13 explains why real clean-up code should not rely on it.' },
      ],
      async run(s, a) {
        reset(s, 'Remove the whole: who survives?');
        ON(s, ['bD5', 'cR5', 'cS5', 'bH5', 'cK5', 'cB5']);
        await s.wait(900, a);
        s.show('c5a');
        await s.wait(500, a);
        s.hide('bD5');
        await Promise.all([s.move('cR5', [[166, 279], [166, 301]], 600, a), s.move('cS5', [[264, 279], [264, 301]], 600, a)]);
        s.show('k5a');
        await s.wait(900, a);
        s.show('c5b');
        await s.wait(500, a);
        ['bH5', 'cK5', 'cB5'].forEach(i => s.hide(i));
        ON(s, ['gK5', 'gB5']);
        s.show('k5b');
        await s.wait(900, a);
        s.show('k5c');
        await s.wait(600, a);
        s.show('k5d');
      } },
    { short: 'Compare', kind: 'compare',
      title: 'Association vs aggregation vs composition, in UML',
      body: [
        'Put the three side by side. Association: objects use each other, and both live on. Aggregation: a whole holds parts made elsewhere, and the parts live on. Composition: the whole creates and owns its parts, and they die with it.',
        'UML class diagrams draw them as a plain line or an open arrow, a hollow diamond, and a filled diamond. The diamond always sits at the whole. Lesson 32 draws full diagrams.',
      ],
      blocks: [
        { type: 'table', head: ['Relation', 'What it means', 'Whole deleted'], rows: [
          ['Association', 'objects use each other; no owner', 'both live on'],
          ['Aggregation', 'weak HAS-A: parts made elsewhere', 'parts live on'],
          ['Composition', 'strong HAS-A: parts made inside', 'parts die too'],
        ] },
        { type: 'table', head: ['Relation', 'UML symbol', 'Example'], rows: [
          ['Association', 'line or open arrow', 'Teacher, Student'],
          ['Aggregation', 'hollow diamond \u25C7', 'Department, Professor'],
          ['Composition', 'filled diamond \u25C6', 'House, Room'],
        ], caption: 'The diamond sits at the whole. Inheritance, for comparison, is the hollow triangle pointing at the parent (Lesson 15).' },
        { type: 'callout', tone: 'insight', title: 'How they relate', text: 'Aggregation and composition are special kinds of association: the ones with a whole and a part. Hackr.io Q34 puts it the same way: composition is "one way to achieve an association". So every composition is also a HAS-A, but not every association is one.' },
      ],
      async run(s, a) {
        reset(s, 'Three relationships, three symbols');
        for (const r of [['u1a', 'u1b', 'u1x', 'u1t'], ['u2a', 'u2b', 'u2x', 'u2t'], ['u3a', 'u3b', 'u3x', 'u3t']]) {
          ON(s, r);
          await s.wait(800, a);
        }
        s.mark('u3a', 'hl');
        s.show('uNote');
        await s.wait(700, a);
        s.show('uAll');
      } },
    { short: 'vs Inheritance', kind: 'compare',
      title: 'Composition vs inheritance: why "prefer composition"',
      body: [
        'Writing `class Car(Engine)` runs, but it claims a car IS-A engine: `isinstance(car, Engine)` is `True`, and every engine method lands on the car. Composition fixes it: the car keeps an engine in `self.engine` and **delegates** the work to it.',
        'That is why the lists say *prefer composition*: looser coupling, because the car needs only `start()`, and parts you can swap at run time. Inheritance is still right for a true, stable IS-A.',
      ],
      say: 'Writing class Car, with Engine in brackets, runs, but it claims a car IS-A engine: is instance of car and Engine is True, and every engine method lands on the car. Composition fixes it: the car keeps an engine in self dot engine and delegates the work to it. That is why the lists say prefer composition: looser coupling, because the car needs only start, and parts you can swap at run time. Inheritance is still right for a true, stable IS-A.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Inheritance (wrong)', file: 'car_inherit.py', lines: WRONG, output: ['Engine starts', 'Car moves', 'True'],
            caption: 'It works, but Python now believes a car **is** an engine. Every change to `Engine` reaches `Car`, and the car cannot get a different engine.' },
          { label: 'Composition (right)', file: 'car_compose.py', lines: RIGHT, output: ['Petrol engine: vroom', 'Car moves', 'Electric motor: hum', 'Car moves', 'False'],
            caption: '`Car` creates its engine and calls `self.engine.start()`: delegation. One line swaps in an electric engine while the program runs; `Car` itself did not change.' },
        ] },
        { type: 'compare',
          left: { title: 'Inherit when', items: ['the child truly IS-A parent: a savings account is a bank account', 'the IS-A will not change later', 'the child can be used wherever the parent is'] },
          right: { title: 'Compose when', items: ['the honest sentence is HAS-A or uses', 'the part may change or be swapped', 'you need only some of another class\u2019s behaviour'] } },
        { type: 'callout', tone: 'interview', title: 'Why prefer composition?', text: '**Loose coupling**: the car depends only on `start()`, not on the engine\u2019s internals, so the fragile-parent problem of Lesson 15 goes away. **Flexibility**: parts can be swapped at run time. **Small, reusable classes** that are easy to test. GUVI FAQ 8 lists "loose coupling, flexibility, easier maintenance, and safer code reuse".' },
      ],
      async run(s, a) {
        reset(s, 'Inherit from Engine, or have one?');
        ON(s, ['e7', 'c7', 'x7']);
        await s.wait(700, a);
        s.show('w7');
        s.mark('c7', 'bad');
        await s.wait(900, a);
        ON(s, ['c7b', 'e7p', 'o7p']);
        await s.wait(700, a);
        s.show('r7');
        await s.wait(900, a);
        ['e7p', 'o7p'].forEach(i => s.hide(i));
        ON(s, ['e7e', 'o7e']);
        s.mark('e7e', 'new');
        s.show('sw7');
        await s.wait(800, a);
        s.show('lc7');
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer the relationship questions',
      body: [
        'The most asked form is: what is the difference between association, aggregation and composition? Answer with one rule, how tightly the part is tied to the whole, and say what happens to it when the whole is deleted. Give one example for each.',
        'Then expect two follow-ups: what is composition, and why prefer composition over inheritance. A Tech Mahindra interviewer asked a fresher exactly: what are composition and association?',
      ],
      blocks: [
        { type: 'say', title: 'Definition', text: 'Association is a general link between two objects that use each other but live independently, like a teacher and a student. Aggregation is a weak HAS-A: a whole holds parts that can exist without it, like a department and its professors. Composition is a strong HAS-A: the whole owns its parts, and they cannot exist without it, like a house and its rooms.' },
        { type: 'say', title: '30-second answer', text: 'All three describe how objects are linked, and the difference is lifetime. In association, a teacher and a student just use each other; deleting one leaves the other. In aggregation, a department has professors that were created outside and passed in; close the department and the professors remain. In composition, a house creates its rooms inside its constructor; delete the house and the rooms go too. In UML they are a plain line, a hollow diamond and a filled diamond.' },
        { type: 'qa', items: [
          { q: 'What is composition?', a: 'A strong HAS-A relationship: a class is built from objects of other classes that it creates and owns, and their lifetime is tied to it. A House creates its Rooms.' },
          { q: 'Aggregation vs composition?', a: 'Both are HAS-A. Aggregation: parts made elsewhere, can be shared, live on without the whole. Composition: parts created by the whole, belong to one whole, die with it.' },
          { q: 'Composition vs inheritance?', a: 'Inheritance is IS-A: the child reuses the parent\u2019s code by being a kind of it. Composition is HAS-A: a class keeps another object and delegates to it.' },
          { q: 'Why prefer composition over inheritance?', a: 'Looser coupling, parts can be swapped at run time, and no deep, fragile hierarchies. Use inheritance only for a true, stable IS-A.' },
          { q: 'IS-A vs HAS-A?', a: 'IS-A: `class Dog(Animal)`, a dog is a kind of animal. HAS-A: `self.engine = Engine()`, a car keeps an engine.' },
          { q: 'Does Python enforce composition?', a: 'No. There is no keyword; every attribute is a reference. Composition is kept by design: the whole creates the part and does not hand it out.' },
        ] },
      ],
      async run(s, a) {
        reset(s, null);
        s.show('say8');
        await s.wait(500, a);
        s.show('w8');
        for (const [b, t] of [['st1', 'sb1'], ['st2', 'sb2'], ['st3', 'sb3']]) { s.show(b); s.show(t); await s.wait(550, a); }
        s.show('sayTip');
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: composition vs aggregation (IBPS SO)',
      body: [
        'In the past papers researched, this topic came up once: IBPS SO IT Officer, 2024 cycle, question 14. It asked which statement correctly distinguishes composition from aggregation. The answer is: in composition, the child object depends on the lifecycle of the parent object.',
        'The wrong options swap the two. Aggregation is the weaker link, and it is aggregation, not composition, whose parts can live on alone.',
      ],
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where it is tested (research, Dec 2026)', text: '**IBPS SO IT Officer** Mains, 2024 cycle (held 14 Dec 2024), Q14, memory-based paper (Adda247). The research found **no** UGC NET, ISRO, NIELIT or SEBI past question on these relationships, so the other exam items in the question bank are practice MCQs.' },
        { type: 'code', lang: 'cpp', file: 'car.cpp', lines: CPP_ORDER, output: ['Engine Car ~Car ~Engine'],
          caption: 'Composition in C++: the `Engine` member is built **before** the `Car` constructor body and destroyed **after** the `Car` destructor body (Lesson 13). The part truly lives and dies inside the whole.' },
        { type: 'callout', tone: 'tip', text: 'Keyword test. *Lifecycle depends on*, *cannot exist without*, *owns*, *filled diamond* \u2192 composition. *Can exist independently*, *shared*, *hollow diamond* \u2192 aggregation. *Uses*, *no ownership* \u2192 association.' },
      ],
      async run(s, a) {
        reset(s, null);
        ON(s, ['q9', 'q9t', ...OPTS]);
        await s.wait(1000, a);
        s.mark('ob', 'good');
        ['oa', 'oc', 'od', 'oe'].forEach(o => s.mark(o, 'dim'));
        s.show('qa9');
        await s.wait(800, a);
        s.show('t9a');
        await s.wait(600, a);
        s.show('t9b');
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'IS-A is inheritance; HAS-A is an object kept inside another. Association: objects use each other and live independently. Aggregation: a whole holds parts made elsewhere, which survive it. Composition: the whole creates and owns its parts, which die with it.',
        'Python does not enforce the difference; references decide. Prefer composition when the honest sentence is HAS-A. Next, Lesson 19 starts polymorphism.',
      ],
      blocks: [
        { type: 'checklist', items: [
          '**IS-A** = inheritance (`class Dog(Animal)`). **HAS-A** = an attribute that refers to another object (`self.engine`). Use the sentence test.',
          '**Association**: objects use or know each other, no ownership, both live on (Teacher \u2014 Student). UML: a line or open arrow.',
          '**Aggregation**: weak HAS-A; parts made elsewhere and **passed in**, can be shared, survive the whole (Department \u25C7 Professor).',
          '**Composition**: strong HAS-A; parts **created inside** the whole, owned by it, destroyed with it (House \u25C6 Room). Python does not enforce it.',
          '**Prefer composition** over inheritance: looser coupling and swappable parts. Inherit only for a true, stable IS-A.',
        ] },
      ],
      run(s) {
        reset(s, 'Recap');
        ON(s, [...UML, 'sum', 'next']);
      } },
  ],
});
})();

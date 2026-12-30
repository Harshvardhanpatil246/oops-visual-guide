/* Lesson 17: Types of Inheritance, the Diamond Problem and MRO.
 * Sources: notes/research/R2 (types of inheritance on 12 of 16 general lists; multiple inheritance on 5 and on both Python
 * lists; multiple vs multilevel on 4; hybrid on 3; hierarchical on 2; diamond problem GeeksforGeeks Q28 and 5 of 25 lists;
 * "why Java has no multiple inheritance of classes" on all 4 Java lists; MRO on both Python lists, GeeksforGeeks Python
 * Q27), R1 (TCS NQT "Inheritance and its types"; Infosys SP 2022 "Difference between Multiple and Multi Level
 * Inheritance" and "Why is it not supported in Java?"; Wipro NTH and Cognizant GenC Next: multiple inheritance in Java),
 * R3 (ISRO CSE 2026 Q21, UGC NET Jan 2025 Q21, exam pattern P8).
 * Official texts opened on 2026-12-30: Python tutorial 9.5.1 "Multiple Inheritance"; Python built-in functions (super:
 * the "D -> B -> C -> A -> object" example); Python HOWTO "The Python 2.3 Method Resolution Order" (C3); Oracle Java
 * tutorial "Multiple Inheritance of State, Implementation, and Type"; cppreference "Derived classes" (virtual base classes).
 * Every program here was run (Python 3.14, g++ 14.2, Java 21) by tools/check-code.mjs.
 */
(() => {
const ON = (s, ids) => ids.forEach(i => s.show(i));

const OUT5 = ['o51', 'o52', 'o53', 'o54'];
const NUM4 = ['n41', 'n42', 'n43', 'n44', 'n45'];
const STAIR = ['say8', 'st1', 'st2', 'st3', 'st4', 'sayTip'];
// every stage item that some step shows; each step hides them all first, so replaying is always clean
const ALL = ['title',
  'a1S', 'a1M', 'a1H', 's1A', 's1D', 'x1s', 'm1A', 'm1D', 'm1P', 'x1m1', 'x1m2', 'h1A', 'h1D', 'h1C', 'x1h1', 'x1h2',
  'k1s', 'k1m', 'k1h', 'c1s', 'c1m', 'c1h',
  'a2M', 'a2H', 'mu2C', 'mu2P', 'mu2S', 'y2a', 'y2b', 'c2m', 'k2m', 'hy2D', 'hy2C', 'hy2P', 'hy2S', 'y2c', 'y2d', 'y2e', 'y2f', 'k2h', 't2',
  'd3A', 'd3B', 'd3C', 'd3D', 'z3a', 'z3b', 'z3c', 'z3d', 'q3B', 'q3C', 'q3m', 'pk3', 'q3', 't3',
  'm4O', 'm4A', 'm4B', 'm4C', 'm4D', 'w4a', 'w4b', 'w4c', 'w4d', 'w4e', ...NUM4, 'pk4', 'f4', 'mro4', 'rule4',
  'code5', 't5m', 'aOut5', ...OUT5, 'k5', 'g5', 'b5',
  'o6a', 'o6b', 'o6c', 'o6d', 'o6e', 'r6A', 'r6B', 'r6D', 'v6a', 'v6b', 'v6c', 'r6c', 'r6e', 't6',
  'a7L', 'a7R', 'j7B', 'j7C', 'j7D', 'u7a', 'u7b', 'j7e', 'j7I1', 'j7I2', 'j7S', 'u7c', 'u7d', 'j7g', 't7', 't7n',
  ...STAIR,
  'q9', 'qa9', 'a9L', 'a9R', 'c9L', 'c9R', 'b9a1', 'b9b', 'b9a2', 'b9c', 'b9d', 'b9A', 'b9B', 'b9C', 'b9D', 'e9L', 'e9R',
  'sum', 'next'];
// rows and parts that steps mark
const PARTS = ['mu2C.m0', 'mu2P.m0', 'd3B.m0', 'd3C.m0', 'm4A.m0', 'm4B.m0', 'm4C.m0'];
function reset(s, title) {
  ALL.forEach(i => { s.hide(i); s.mark(i, null); });
  PARTS.forEach(p => s.mark(p, null));
  s.line('code5', null);
  if (title) { s.setText('title', title); s.show('title'); }
}

const TYPES = [
  'class Animal:',
  '    def eat(self):',
  '        name = type(self).__name__',
  '        print(name, "eats")',
  '',
  'class Dog(Animal):      # single',
  '    pass',
  '',
  'class Puppy(Dog):       # multilevel',
  '    pass',
  '',
  'class Cat(Animal):      # hierarchical',
  '    pass                # (with Dog)',
  '',
  'Puppy().eat()',
  'Cat().eat()',
  'print(issubclass(Puppy, Animal))',
];
const MULTIPLE = [
  'class Camera:',
  '    def click(self):',
  '        print("Photo taken")',
  '',
  'class Phone:',
  '    def call(self, name):',
  '        print("Calling", name)',
  '',
  'class Smartphone(Camera, Phone):',
  '    pass',
  '',
  's = Smartphone()',
  's.click()           # from Camera',
  's.call("Priya")     # from Phone',
  'print(isinstance(s, Camera),',
  '      isinstance(s, Phone))',
];
const DIAMOND = [
  'class A:',
  '    def hello(self):',
  '        print("A.hello")',
  '',
  'class B(A):',
  '    def hello(self):',
  '        print("B.hello")',
  '',
  'class C(A):',
  '    def hello(self):',
  '        print("C.hello")',
  '',
  'class D(B, C):',
  '    pass',
  '',
  'D().hello()',
];
const MRO = [
  'class A:',
  '    def hello(self):',
  '        print("A.hello")',
  '',
  'class B(A):',
  '    def hello(self):',
  '        print("B.hello")',
  '',
  'class C(A):',
  '    def hello(self):',
  '        print("C.hello")',
  '',
  'class D(B, C):',
  '    pass',
  '',
  'print([k.__name__ for k in D.mro()])',
  'print(D.mro() == list(D.__mro__))',
  'D().hello()',
];
const MRO_TRAP = [
  'class A:',
  '    def hello(self):',
  '        print("A.hello")',
  '',
  'class B(A):',
  '    pass             # no hello()',
  '',
  'class C(A):',
  '    def hello(self):',
  '        print("C.hello")',
  '',
  'class D(B, C):',
  '    pass',
  '',
  'D().hello()',
];
const COOP = [
  'class A:',
  '    def __init__(self):',
  '        print("A init")',
  '',
  'class B(A):',
  '    def __init__(self):',
  '        print("B init")',
  '        super().__init__()',
  '',
  'class C(A):',
  '    def __init__(self):',
  '        print("C init")',
  '        super().__init__()',
  '',
  'class D(B, C):',
  '    def __init__(self):',
  '        print("D init")',
  '        super().__init__()',
  '',
  'D()',
];
const NAMED = [
  'class A:',
  '    def __init__(self):',
  '        print("A init")',
  '',
  'class B(A):',
  '    def __init__(self):',
  '        print("B init")',
  '        A.__init__(self)',
  '',
  'class C(A):',
  '    def __init__(self):',
  '        print("C init")',
  '        A.__init__(self)',
  '',
  'class D(B, C):',
  '    def __init__(self):',
  '        print("D init")',
  '        B.__init__(self)',
  '        C.__init__(self)',
  '',
  'D()',
];
const ORDER = [
  'class Device:',
  '    def describe(self):',
  '        return "a device"',
  '',
  'class Camera(Device):',
  '    def describe(self):',
  '        return "takes photos"',
  '',
  'class Phone(Device):',
  '    def describe(self):',
  '        return "makes calls"',
  '',
  'class Smartphone(Camera, Phone):',
  '    pass',
  '',
  'class PhoneFirst(Phone, Camera):',
  '    pass',
  '',
  'print(Smartphone().describe())',
  'print(PhoneFirst().describe())',
];
const REFUSED = [
  'class A:',
  '    pass',
  '',
  'class B(A):',
  '    pass',
  '',
  'try:',
  '    class D(A, B):   # parent first',
  '        pass',
  'except TypeError as e:',
  '    print("Error:", e)',
  '',
  'class D(B, A):       # child first',
  '    pass',
  '',
  'print([k.__name__ for k in D.mro()])',
];
const JAVA_TWO = [
  'class B {',
  '    void hello() {',
  '        System.out.println("B");',
  '    }',
  '}',
  'class C {',
  '    void hello() {',
  '        System.out.println("C");',
  '    }',
  '}',
  'class D extends B, C { }',
  '',
  'public class Main {',
  '    public static void main(',
  '            String[] args) {',
  '        new D().hello();',
  '    }',
  '}',
];
const JAVA_IFACE = [
  'interface Camera {',
  '    void click();',
  '}',
  'interface Phone {',
  '    void call(String n);',
  '}',
  'class Smartphone',
  '        implements Camera, Phone {',
  '    public void click() {',
  '        String s = "Photo taken";',
  '        System.out.println(s);',
  '    }',
  '    public void call(String n) {',
  '        String s = "Calling " + n;',
  '        System.out.println(s);',
  '    }',
  '}',
  '',
  'public class Main {',
  '    public static void main(',
  '            String[] args) {',
  '        Smartphone s = new Smartphone();',
  '        s.click();',
  '        s.call("Priya");',
  '    }',
  '}',
];
const CPP_TWO = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'struct A {',
  '    A() { cout << "A "; }',
  '};',
  'struct B : A {',
  '    B() { cout << "B "; }',
  '};',
  'struct C : A {',
  '    C() { cout << "C "; }',
  '};',
  'struct D : B, C {',
  '    D() { cout << "D"; }',
  '};',
  '',
  'int main() {',
  '    D d;',
  '}',
];
const CPP_AMBIG = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'struct A { int x = 7; };',
  'struct B : A { };',
  'struct C : A { };',
  'struct D : B, C { };',
  '',
  'int main() {',
  '    D d;',
  '    cout << d.x;   // which x?',
  '}',
];
const CPP_VIRTUAL = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'struct A {',
  '    int x = 7;',
  '    A() { cout << "A "; }',
  '};',
  'struct B : virtual A {',
  '    B() { cout << "B "; }',
  '};',
  'struct C : virtual A {',
  '    C() { cout << "C "; }',
  '};',
  'struct D : B, C {',
  '    D() { cout << "D "; }',
  '};',
  '',
  'int main() {',
  '    D d;',
  '    cout << d.x << endl;',
  '}',
];

OOP.lesson({
  id: 'inheritance-types-mro',
  summary: 'The five types of inheritance (single, multilevel, hierarchical, multiple, hybrid) with real examples, the diamond problem, how Python solves it with the method resolution order (MRO) and `super()`, an order Python refuses, why Java allows only one parent class, and how C++ uses `virtual` inheritance.',
  minutes: 15,
  askedAs: [
    { q: '"What different types of Inheritance are there?"', src: 'GeeksforGeeks OOP Interview Questions Q13; on 12 of 16 general lists' },
    { q: '"Explain Multiple Inheritance. Why is it not supported in Java? In what other way can we achieve it?"', src: 'Infosys Specialist Programmer interview, 2022 (GeeksforGeeks interview experience); the Java question is on all 4 Java lists' },
    { q: '"What is the Diamond Problem? How can it be resolved?"', src: 'GeeksforGeeks OOP Interview Questions Q28; also on the GeeksforGeeks C++ and Python lists' },
    { q: '"Explain Python\u2019s MRO with an example."', src: 'GeeksforGeeks Python OOP Interview Questions Q27; MRO is on both Python lists' },
  ],
  goals: [
    { text: 'The five types of inheritance, each with a real example', step: 1 },
    { text: 'Multiple vs multilevel, and what hybrid means', step: 2 },
    { text: 'The diamond problem, and Python\u2019s MRO: `D.mro()`', step: 4 },
    { text: 'How `super()` follows the MRO, and an order Python refuses', step: 5 },
    { text: 'Why Java has no multiple inheritance of classes, and C++ `virtual`', step: 7 },
  ],
  build(s) {
    s.tag('title', 400, 34, '', 'title');
    // step 1: the three one-parent shapes
    s.area('a1S', 130, 300, 200, 420, 'SINGLE');
    s.area('a1M', 350, 300, 200, 420, 'MULTILEVEL');
    s.area('a1H', 620, 300, 300, 420, 'HIERARCHICAL');
    s.cls('s1A', 130, 190, { name: 'Animal' });
    s.cls('s1D', 130, 330, { name: 'Dog' });
    s.arrow('x1s', 's1D', 's1A', { kind: 'extends' });
    s.cls('m1A', 350, 170, { name: 'Animal' });
    s.cls('m1D', 350, 265, { name: 'Dog' });
    s.cls('m1P', 350, 360, { name: 'Puppy' });
    s.arrow('x1m1', 'm1D', 'm1A', { kind: 'extends' });
    s.arrow('x1m2', 'm1P', 'm1D', { kind: 'extends' });
    s.cls('h1A', 620, 190, { name: 'Animal' });
    s.cls('h1D', 550, 330, { name: 'Dog' });
    s.cls('h1C', 690, 330, { name: 'Cat' });
    s.arrow('x1h1', 'h1D', 'h1A', { kind: 'extends' });
    s.arrow('x1h2', 'h1C', 'h1A', { kind: 'extends' });
    s.tag('k1s', 130, 430, '1 parent, 1 child', 'plain');
    s.tag('k1m', 350, 430, 'a chain of levels', 'plain');
    s.tag('k1h', 620, 430, '1 parent, many children', 'plain');
    s.tag('c1s', 130, 475, 'Dog(Animal)', 'code');
    s.tag('c1m', 350, 475, 'Puppy(Dog)', 'code');
    s.tag('c1h', 620, 475, 'Dog(Animal) · Cat(Animal)', 'code');
    // step 2: multiple and hybrid
    s.area('a2M', 220, 285, 380, 390, 'MULTIPLE');
    s.area('a2H', 600, 285, 340, 390, 'HYBRID');
    s.cls('mu2C', 130, 185, { name: 'Camera', methods: ['+ click()'] });
    s.cls('mu2P', 310, 185, { name: 'Phone', methods: ['+ call(name)'] });
    s.cls('mu2S', 220, 340, { name: 'Smartphone' });
    s.arrow('y2a', 'mu2S', 'mu2C', { kind: 'extends' });
    s.arrow('y2b', 'mu2S', 'mu2P', { kind: 'extends' });
    s.tag('c2m', 220, 410, 'class Smartphone(Camera, Phone)', 'code');
    s.tag('k2m', 220, 452, 'two parents at one level', 'plain');
    s.cls('hy2D', 600, 160, { name: 'Device' });
    s.cls('hy2C', 535, 265, { name: 'Camera' });
    s.cls('hy2P', 665, 265, { name: 'Phone' });
    s.cls('hy2S', 600, 370, { name: 'Smartphone' });
    s.arrow('y2c', 'hy2C', 'hy2D', { kind: 'extends' });
    s.arrow('y2d', 'hy2P', 'hy2D', { kind: 'extends' });
    s.arrow('y2e', 'hy2S', 'hy2C', { kind: 'extends' });
    s.arrow('y2f', 'hy2S', 'hy2P', { kind: 'extends' });
    s.tag('k2h', 600, 440, 'hierarchical + multiple = a diamond', 'note');
    s.tag('t2', 400, 515, 'Multiple: 2 parents at one level · Multilevel: 1 parent per level, in a chain', 'accent');
    // step 3: the diamond problem
    s.cls('d3A', 400, 140, { name: 'A', methods: ['+ hello()'] });
    s.cls('d3B', 240, 280, { name: 'B', methods: ['+ hello()'] });
    s.cls('d3C', 560, 280, { name: 'C', methods: ['+ hello()'] });
    s.cls('d3D', 400, 400, { name: 'D' });
    s.arrow('z3a', 'd3B', 'd3A', { kind: 'extends' });
    s.arrow('z3b', 'd3C', 'd3A', { kind: 'extends' });
    s.arrow('z3c', 'd3D', 'd3B', { kind: 'extends' });
    s.arrow('z3d', 'd3D', 'd3C', { kind: 'extends' });
    s.tag('q3B', 95, 280, 'B.hello()?', 'note');
    s.tag('q3C', 705, 280, 'C.hello()?', 'note');
    s.tag('q3m', 400, 280, 'the diamond', 'plain');
    s.packet('pk3', 'hello?');
    s.tag('q3', 400, 470, 'D().hello(): the one from B or from C?', 'big');
    s.tag('t3', 400, 512, 'C++: ambiguous · Java: not allowed · Python: the MRO decides', 'plain');
    // step 4: the MRO route
    s.cls('m4O', 400, 80, { name: 'object' });
    s.cls('m4A', 400, 175, { name: 'A', methods: ['+ hello()'] });
    s.cls('m4B', 240, 300, { name: 'B', methods: ['+ hello()'] });
    s.cls('m4C', 560, 300, { name: 'C', methods: ['+ hello()'] });
    s.cls('m4D', 400, 410, { name: 'D' });
    s.arrow('w4a', 'm4A', 'm4O', { kind: 'extends' });
    s.arrow('w4b', 'm4B', 'm4A', { kind: 'extends' });
    s.arrow('w4c', 'm4C', 'm4A', { kind: 'extends' });
    s.arrow('w4d', 'm4D', 'm4B', { kind: 'extends' });
    s.arrow('w4e', 'm4D', 'm4C', { kind: 'extends' });
    [[310, 410], [150, 300], [650, 300], [490, 175], [490, 80]].forEach(([x, y], k) => s.tag(NUM4[k], x, y, String(k + 1), 'accent'));
    s.packet('pk4', 'search');
    s.tag('f4', 150, 368, 'B has hello(): it wins', 'good');
    s.tag('mro4', 400, 470, 'D.mro() \u2192 [D, B, C, A, object]', 'code');
    s.tag('rule4', 400, 512, 'parents left to right · a class before its own parents · each class once', 'plain');
    // step 5: super() follows the MRO
    s.code('code5', 175, 300, { lines: COOP, title: 'cooperative.py', size: 12 });
    s.tag('t5m', 590, 82, 'MRO of D: D \u2192 B \u2192 C \u2192 A \u2192 object', 'note');
    s.area('aOut5', 590, 225, 250, 170, 'OUTPUT');
    ['D init', 'B init', 'C init', 'A init'].forEach((t, k) => s.tag(OUT5[k], 590, 185 + k * 28, t, 'code'));
    s.tag('k5', 590, 350, 'super() in B \u2192 C, the next class in the MRO', 'accent');
    s.tag('g5', 590, 400, 'A.__init__ runs once \u2714', 'good');
    s.tag('b5', 590, 460, 'Naming the parents: A.__init__ runs twice \u2718', 'bad');
    // step 6: order matters, and a refused order
    s.tag('o6a', 200, 130, 'class Smartphone(Camera, Phone)', 'code');
    s.tag('o6b', 200, 175, '.describe() \u2192 "takes photos"', 'good');
    s.tag('o6c', 200, 250, 'class PhoneFirst(Phone, Camera)', 'code');
    s.tag('o6d', 200, 295, '.describe() \u2192 "makes calls"', 'good');
    s.tag('o6e', 200, 365, 'The parent written first is searched first', 'note');
    s.cls('r6A', 620, 130, { name: 'A' });
    s.cls('r6B', 700, 240, { name: 'B' });
    s.cls('r6D', 580, 350, { name: 'D' });
    s.arrow('v6a', 'r6B', 'r6A', { kind: 'extends' });
    s.arrow('v6b', 'r6D', 'r6A', { kind: 'extends' });
    s.arrow('v6c', 'r6D', 'r6B', { kind: 'extends' });
    s.tag('r6c', 580, 420, 'class D(A, B)', 'code');
    s.tag('r6e', 600, 465, 'TypeError: no consistent MRO', 'bad');
    s.tag('t6', 400, 515, 'Left to right says A first; a child before its parent says B first: impossible', 'plain');
    // step 7: Java
    s.area('a7L', 210, 265, 360, 350, 'JAVA: EXTENDS ONE CLASS');
    s.area('a7R', 590, 265, 360, 350, 'JAVA: IMPLEMENTS MANY');
    s.cls('j7B', 130, 185, { name: 'B', methods: ['+ hello()'] });
    s.cls('j7C', 290, 185, { name: 'C', methods: ['+ hello()'] });
    s.cls('j7D', 210, 320, { name: 'D' });
    s.arrow('u7a', 'j7D', 'j7B', { kind: 'extends' });
    s.arrow('u7b', 'j7D', 'j7C', { kind: 'extends' });
    s.tag('j7e', 210, 395, 'class D extends B, C \u2718', 'bad');
    s.cls('j7I1', 510, 185, { name: 'Camera', kind: 'interface', methods: ['+ click()'] });
    s.cls('j7I2', 670, 185, { name: 'Phone', kind: 'interface', methods: ['+ call(n)'] });
    s.cls('j7S', 590, 320, { name: 'Smartphone' });
    s.arrow('u7c', 'j7S', 'j7I1', { kind: 'implements' });
    s.arrow('u7d', 'j7S', 'j7I2', { kind: 'implements' });
    s.tag('j7g', 590, 395, 'implements Camera, Phone \u2714', 'good');
    s.tag('t7', 400, 475, 'Why: in a diamond, which hello() or which copy of a field would D get?', 'accent');
    s.tag('t7n', 400, 515, 'Interfaces in full: Lesson 24', 'plain');
    // step 8: interview staircase
    s.tag('say8', 400, 110, '"Five types, one diamond, three answers"', 'big');
    s.block('st1', 160, 420, { w: 100, d: 70, h: 24, label: '1', side: 'Types', size: 20 });
    s.block('st2', 320, 420, { w: 100, d: 70, h: 44, label: '2', side: 'Diamond', size: 20 });
    s.block('st3', 480, 420, { w: 100, d: 70, h: 64, label: '3', side: 'MRO', size: 20 });
    s.block('st4', 640, 420, { w: 100, d: 70, h: 84, tone: 'accent', label: '4', side: 'Java, C++', size: 20 });
    s.tag('sayTip', 400, 515, 'Types with examples · the diamond · Python\u2019s MRO and super() · Java and C++', 'plain');
    // step 9: exam corner, the C++ diamond
    s.tag('q9', 400, 58, 'ISRO CSE 2026 Q21: "virtual public Base" resolves which problem?', 'title');
    s.tag('qa9', 400, 102, 'The diamond problem of multiple inheritance', 'big');
    s.area('a9L', 210, 320, 360, 350, 'WITHOUT virtual: TWO A PARTS');
    s.area('a9R', 590, 320, 360, 350, 'WITH virtual: ONE SHARED A');
    s.tag('c9L', 210, 195, 'struct B : A · struct C : A', 'code');
    s.tag('c9R', 590, 195, 'B : virtual A · C : virtual A', 'code');
    const T = { w: 110, d: 60, h: 24, sideSize: 12 };
    s.block('b9a1', 210, 410, { ...T, tone: 'dark', side: 'A part', rside: 'copy 1' });
    s.block('b9b', 210, 386, { ...T, side: 'B part' });
    s.block('b9a2', 210, 362, { ...T, tone: 'dark', side: 'A part', rside: 'copy 2' });
    s.block('b9c', 210, 338, { ...T, side: 'C part' });
    s.block('b9d', 210, 314, { ...T, tone: 'accent', side: 'D part' });
    s.block('b9A', 590, 398, { ...T, tone: 'dark', side: 'A part', rside: 'shared' });
    s.block('b9B', 590, 374, { ...T, side: 'B part' });
    s.block('b9C', 590, 350, { ...T, side: 'C part' });
    s.block('b9D', 590, 326, { ...T, tone: 'accent', side: 'D part' });
    s.tag('e9L', 210, 475, 'prints A B A C D · d.x is ambiguous', 'bad');
    s.tag('e9R', 590, 475, 'prints A B C D · d.x is 7', 'good');
    // recap
    s.tag('sum', 400, 470, 'Five shapes · one diamond · Python follows the MRO', 'big');
    s.tag('next', 400, 512, 'Next: Lesson 18, association, aggregation and composition (HAS-A)', 'accent');
  },
  steps: [
    { short: 'One parent', kind: 'concept',
      title: 'Types of inheritance: single, multilevel, hierarchical',
      body: [
        '"What are the types of inheritance?" is on 12 of the 16 interview lists. The types are simply the shapes a family of classes can take. In the first three, every class has exactly one parent.',
        '**Single**: one parent and one child, like `Dog` and `Animal`. **Multilevel**: a chain over several levels, like `Puppy`, `Dog`, `Animal`. **Hierarchical**: one parent with several children, like `Dog` and `Cat` sharing `Animal`.',
      ],
      say: 'What are the types of inheritance? This is on 12 of the 16 interview lists. The types are simply the shapes a family of classes can take. In the first three, every class has exactly one parent. Single: one parent and one child, like Dog and Animal. Multilevel: a chain over several levels, like Puppy, Dog, Animal. Hierarchical: one parent with several children, like Dog and Cat sharing Animal.',
      blocks: [
        { type: 'table', head: ['Type', 'Shape', 'Real example'], rows: [
          ['Single', '1 parent, 1 child', 'a savings account is a bank account'],
          ['Multilevel', 'a chain of levels', 'electric car \u2192 car \u2192 vehicle'],
          ['Hierarchical', '1 parent, many children', 'circle and rectangle \u2192 shape'],
        ], caption: 'Arrows point from the child to the parent, as in UML. Multiple and hybrid, where a class has several parents, are next.' },
        { type: 'code', file: 'types.py', lines: TYPES, output: ['Puppy eats', 'Cat eats', 'True'],
          caption: '`Puppy` finds `eat()` two levels up, in `Animal` (the search of Lesson 15). `issubclass` sees through the whole chain.' },
      ],
      async run(s, a) {
        reset(s, 'Three shapes where each class has one parent');
        ON(s, ['a1S', 's1A', 's1D', 'x1s']);
        await s.wait(500, a);
        ON(s, ['k1s', 'c1s']);
        await s.wait(800, a);
        ON(s, ['a1M', 'm1A']);
        await s.wait(300, a);
        ON(s, ['m1D', 'x1m1']);
        await s.wait(300, a);
        ON(s, ['m1P', 'x1m2']);
        await s.wait(400, a);
        ON(s, ['k1m', 'c1m']);
        await s.wait(800, a);
        ON(s, ['a1H', 'h1A', 'h1D', 'x1h1', 'h1C', 'x1h2']);
        await s.wait(500, a);
        ON(s, ['k1h', 'c1h']);
      } },
    { short: 'Two parents', kind: 'compare',
      title: 'Multiple and hybrid: a class with two parents',
      body: [
        'In **multiple** inheritance one class has two or more parents. A smartphone is a camera and also a phone, so `class Smartphone(Camera, Phone)` gets `click()` from one parent and `call()` from the other.',
        'Do not confuse it with multilevel: multilevel is a chain with one parent per level; multiple is several parents at one level. **Hybrid** is any mix of types, such as hierarchical plus multiple, which makes a diamond.',
      ],
      say: 'In multiple inheritance one class has two or more parents. A smartphone is a camera and also a phone, so class Smartphone, with Camera and Phone in brackets, gets click from one parent and call from the other. Do not confuse it with multilevel: multilevel is a chain with one parent per level; multiple is several parents at one level. Hybrid is any mix of types, such as hierarchical plus multiple, which makes a diamond.',
      blocks: [
        { type: 'code', file: 'multiple.py', lines: MULTIPLE, output: ['Photo taken', 'Calling Priya', 'True True'],
          caption: 'List the parents in the brackets, separated by commas. A `Smartphone` IS-A `Camera` and IS-A `Phone`.' },
        { type: 'compare',
          left: { title: 'Multiple', items: ['One class, **two or more parents**', '`class Smartphone(Camera, Phone)`', 'Python and C++: yes. Java classes: no (step 7)'] },
          right: { title: 'Multilevel', items: ['A **chain**: each class has one parent', '`Puppy(Dog)`, and `Dog(Animal)`', 'Allowed in Python, Java and C++'] } },
        { type: 'callout', tone: 'insight', title: 'Hybrid inheritance', text: 'Hybrid has no syntax of its own. It is a mix of two or more of the other types in one hierarchy. Here `Device` \u2192 `Camera`, `Phone` is hierarchical, and `Smartphone(Camera, Phone)` is multiple. Together they form a diamond, the next step.' },
      ],
      async run(s, a) {
        reset(s, 'Multiple and hybrid: two parents for one class');
        ON(s, ['a2M', 'mu2C', 'mu2P']);
        await s.wait(500, a);
        ON(s, ['mu2S', 'y2a', 'y2b']);
        await s.wait(600, a);
        s.mark('mu2C.m0', 'good'); s.mark('mu2P.m0', 'good');
        s.show('c2m');
        await s.wait(700, a);
        s.show('k2m');
        await s.wait(700, a);
        ON(s, ['a2H', 'hy2D', 'hy2C', 'hy2P', 'y2c', 'y2d']);
        await s.wait(700, a);
        ON(s, ['hy2S', 'y2e', 'y2f']);
        await s.wait(600, a);
        s.show('k2h');
        await s.wait(700, a);
        s.show('t2');
      } },
    { short: 'Diamond', kind: 'why',
      title: 'The diamond problem: two versions of one method',
      body: [
        'Here is the famous hybrid. `B` and `C` both inherit from `A`, and both override `hello()`. Then `D` inherits from both `B` and `C`. Drawn out, the classes form a diamond.',
        'So when you call `hello()` on a `D`, which version should run, the one from `B` or the one from `C`? And does a `D` object hold the part of `A` once or twice? Each language answers differently.',
      ],
      say: 'Here is the famous hybrid. B and C both inherit from A, and both override hello. Then D inherits from both B and C. Drawn out, the classes form a diamond. So when you call hello on a D, which version should run, the one from B or the one from C? And does a D object hold the part of A once or twice? Each language answers differently.',
      blocks: [
        { type: 'code', file: 'diamond.py', lines: DIAMOND, output: ['B.hello'],
          caption: 'Python picks `B`\u2019s version, with no error and no warning. Why `B`? The next step.' },
        { type: 'table', head: ['Language', 'Two parent classes?', 'In the diamond'], rows: [
          ['Python', 'Yes', 'A fixed search order, the MRO, picks `B` (step 4)'],
          ['Java', 'No: a class extends one class', 'The question never arises (step 7)'],
          ['C++', 'Yes', '`d.hello()` is ambiguous; two copies of `A` (step 9)'],
        ] },
        { type: 'callout', tone: 'real', title: 'A real diamond', text: '`Camera` and `Phone` are both kinds of `Device`, and both override `describe()`. A `Smartphone` inherits from both. What should `describe()` say? Step 6 runs it.' },
      ],
      async run(s, a) {
        reset(s, 'B and C override hello(); D inherits both');
        s.show('d3A');
        await s.wait(400, a);
        ON(s, ['d3B', 'd3C', 'z3a', 'z3b']);
        await s.wait(500, a);
        ON(s, ['d3D', 'z3c', 'z3d', 'q3m']);
        await s.wait(700, a);
        s.at('pk3', [400, 400]); s.show('pk3');
        await s.move('pk3', [[400, 400], [240, 300]], 800, a);
        s.mark('d3B.m0', 'hl'); s.show('q3B');
        await s.move('pk3', [[240, 300], [400, 400], [560, 300]], 1000, a);
        s.mark('d3C.m0', 'hl'); s.show('q3C');
        s.hide('pk3');
        await s.wait(600, a);
        s.show('q3');
        await s.wait(800, a);
        s.show('t3');
      } },
    { short: 'MRO', kind: 'how',
      title: 'Python\u2019s answer: the MRO, D \u2192 B \u2192 C \u2192 A \u2192 object',
      body: [
        'Python solves the diamond with a fixed search order, the **method resolution order** or MRO. For `D` it is D, B, C, A, then `object`, which every Python 3 class inherits. Two rules build it: parents are taken left to right, as written in `class D(B, C)`, and a class always comes before its own parents.',
        'So `A` waits until both `B` and `C` are checked. The first class that has `hello()` wins: here, `B`.',
      ],
      say: 'Python solves the diamond with a fixed search order, the method resolution order, or MRO. For D it is D, B, C, A, then object, which every Python 3 class inherits. Two rules build it: parents are taken left to right, as written in class D, with B and C in brackets, and a class always comes before its own parents. So A waits until both B and C are checked. The first class that has hello wins: here, B.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'See the MRO', file: 'mro.py', lines: MRO, output: ["['D', 'B', 'C', 'A', 'object']", 'True', 'B.hello'],
            caption: '`D.mro()` gives a list and `D.__mro__` a tuple, with the same classes in the same order. `D().hello()` stops at the first class in that order that defines `hello()`.' },
          { label: 'B has no hello()', file: 'mro_trap.py', lines: MRO_TRAP, output: ['C.hello'],
            caption: 'The MRO is still D, B, C, A. `B` has no `hello()`, so the search goes on to `C`, not up to `A`: `A` comes after all of its children.' },
        ] },
        { type: 'steps', items: [
          'Start with the class itself: `D`.',
          'Then its parents, **left to right** as written: `B`, then `C`.',
          'A class comes **before its own parents**, so `A` waits until both `B` and `C` are done.',
          'Each class appears **once**; `object` is always last.',
        ] },
        { type: 'callout', tone: 'python', title: 'From the Python docs', text: 'The tutorial (9.5.1) says that in simple cases you can think of the search as "depth-first, left-to-right, not searching twice in the same class where there is an overlap in the hierarchy", then adds: "In fact, it is slightly more complex than that". The exact algorithm is called **C3 linearization** (used since Python 2.3, HOWTO "The Python 2.3 Method Resolution Order"). Interviews want the two rules above, not the algorithm.' },
      ],
      async run(s, a) {
        reset(s, 'The MRO: the order Python searches');
        ON(s, ['m4O', 'm4A', 'm4B', 'm4C', 'm4D', 'w4a', 'w4b', 'w4c', 'w4d', 'w4e']);
        await s.wait(600, a);
        const route = [[400, 410], [240, 300], [560, 300], [400, 175], [400, 80]];
        s.at('pk4', route[0]); s.show('pk4');
        s.show('n41');
        for (let k = 1; k < route.length; k++) {
          await s.move('pk4', [route[k - 1], route[k]], 700, a);
          s.show(NUM4[k]);
          await s.wait(250, a);
        }
        s.hide('pk4');
        s.show('mro4');
        await s.wait(800, a);
        s.mark('m4B.m0', 'good'); s.mark('m4C.m0', 'dim'); s.mark('m4A.m0', 'dim');
        s.show('f4');
        await s.wait(800, a);
        s.show('rule4');
      } },
    { short: 'super()', kind: 'code',
      title: '`super()` follows the MRO, so `A` runs once',
      body: [
        'Lesson 16 promised this. Inside a method, `super()` does not simply mean "my parent". It means "the next class in the MRO of the object being built". For a `D` object the MRO is D, B, C, A.',
        'So `super()` inside `B` goes to `C`, a sibling, and only `C` goes on to `A`. Each `__init__` runs exactly once. If you call the parents by name instead, the `__init__` of `A` runs twice.',
      ],
      say: 'Lesson 16 promised this. Inside a method, super does not simply mean my parent. It means the next class in the MRO of the object being built. For a D object the MRO is D, B, C, A. So super inside B goes to C, a sibling, and only C goes on to A. Each dunder init runs exactly once. If you call the parents by name instead, the dunder init of A runs twice.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'super(): A once', file: 'cooperative.py', lines: COOP, output: ['D init', 'B init', 'C init', 'A init'],
            caption: 'The prints come before `super()` only to show the route; in real code call `super().__init__()` first (Lesson 16). `B` names no class, yet its `super()` reaches `C`.' },
          { label: 'Parents by name: A twice', file: 'named.py', lines: NAMED, output: ['D init', 'B init', 'A init', 'C init', 'A init'],
            caption: '`B` and `C` each call `A.__init__` by name, so `A` sets up its part twice. With real work in `A` (opening a file, counting objects) that is a bug.' },
        ] },
        { type: 'callout', tone: 'python', title: 'From the Python docs (super)', text: '"if `__mro__` of object_or_type is D -> B -> C -> A -> object and the value of type is `B`, then `super()` searches C -> A -> object." The docs call this cooperative multiple inheritance.' },
        { type: 'callout', tone: 'tip', text: 'Every class in the diamond must call `super().__init__()`. If `B` forgets, the chain stops at `B`: the `__init__` of `C` and `A` never run.' },
      ],
      async run(s, a) {
        reset(s, 'super() goes to the next class in the MRO');
        ON(s, ['code5', 't5m', 'aOut5']);
        await s.wait(600, a);
        s.line('code5', 20);
        await s.wait(600, a);
        s.line('code5', [17, 18]); s.show('o51');
        await s.wait(800, a);
        s.line('code5', [7, 8]); s.show('o52');
        await s.wait(700, a);
        s.show('k5');
        await s.wait(800, a);
        s.line('code5', [12, 13]); s.show('o53');
        await s.wait(800, a);
        s.line('code5', 3, 'good'); s.show('o54');
        await s.wait(700, a);
        s.line('code5', null);
        s.show('g5');
        await s.wait(700, a);
        s.show('b5');
      } },
    { short: 'Mistakes', kind: 'mistake',
      title: 'Mistakes: the parent order matters, and some orders are refused',
      body: [
        'Two mistakes come from forgetting the rules. First, the order of the parents is not decoration: `class Smartphone(Camera, Phone)` uses the `describe()` of `Camera`, and swapping the order uses the one of `Phone`.',
        'Second, Python refuses an order that breaks its own rules. In `class D(A, B)`, where `B` is a child of `A`, left to right says `A` first, but child before parent says `B` first. No order fits both, so Python raises a `TypeError`.',
      ],
      say: 'Two mistakes come from forgetting the rules. First, the order of the parents is not decoration: Smartphone, with Camera then Phone, uses the describe of Camera, and swapping the order uses the one of Phone. Second, Python refuses an order that breaks its own rules. In class D, with A then B, where B is a child of A, left to right says A first, but child before parent says B first. No order fits both, so Python raises a type error.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'Order matters', file: 'order.py', lines: ORDER, output: ['takes photos', 'makes calls'],
            caption: 'Same classes, different order in the brackets, different result. The MRO of `Smartphone` is Smartphone, Camera, Phone, Device, object.' },
          { label: 'Refused order', file: 'refused.py', lines: REFUSED, output: ['Error: Cannot create a consistent method resolution order (MRO) for bases A, B', "['D', 'B', 'A', 'object']"],
            caption: 'The error comes when the `class` statement runs, before any object exists. Fix: list the child before its parent, `class D(B, A)`, or just `class D(B)`, since `B` already brings `A`.' },
        ] },
        { type: 'callout', tone: 'warning', title: 'Keep multiple inheritance small', text: 'Use it when a class truly IS-A each parent, and keep the parents simple. Deep diamonds are hard to read; often composition (HAS-A, Lesson 18) is the cleaner design.' },
      ],
      async run(s, a) {
        reset(s, 'The order in the brackets decides');
        s.show('o6a');
        await s.wait(500, a);
        s.show('o6b');
        await s.wait(700, a);
        s.show('o6c');
        await s.wait(500, a);
        s.show('o6d');
        await s.wait(700, a);
        s.show('o6e');
        await s.wait(800, a);
        ON(s, ['r6A', 'r6B', 'v6a']);
        await s.wait(500, a);
        ON(s, ['r6D', 'v6b', 'v6c', 'r6c']);
        await s.wait(700, a);
        s.mark('r6D', 'bad');
        s.show('r6e');
        await s.wait(700, a);
        s.show('t6');
      } },
    { short: 'Java', kind: 'compare',
      title: 'Why Java has no multiple inheritance of classes',
      body: [
        'Java lets a class extend only one class, and all four Java interview lists ask why. The reason is the diamond: if `D` could extend both `B` and `C`, which `hello()` would it get, and which copy of a field would win? Java\u2019s designers avoided the question.',
        'But a class may **implement** many interfaces, because interfaces hold no instance fields. So `Smartphone` can implement both `Camera` and `Phone`.',
      ],
      say: 'Java lets a class extend only one class, and all four Java interview lists ask why. The reason is the diamond: if D could extend both B and C, which hello would it get, and which copy of a field would win? Java\u2019s designers avoided the question. But a class may implement many interfaces, because interfaces hold no instance fields. So Smartphone can implement both Camera and Phone.',
      blocks: [
        { type: 'tabs', items: [
          { label: 'extends B, C', lang: 'java', file: 'Main.java', lines: JAVA_TWO, expect: 'compile-error', errorHas: "'{' expected",
            caption: 'javac 21 stops at the comma: "\'{\' expected". There is no syntax for two parent classes.' },
          { label: 'implements', lang: 'java', file: 'Main.java', lines: JAVA_IFACE, output: ['Photo taken', 'Calling Priya'],
            caption: 'The interfaces only promise `click()` and `call()`; `Smartphone` writes the code. This is how Java gets "multiple inheritance of type".' },
        ] },
        { type: 'callout', tone: 'java', title: 'From Oracle\u2019s Java tutorial', text: '"One reason why the Java programming language does not permit you to extend more than one class is to avoid the issues of multiple inheritance of state, which is the ability to inherit fields from multiple classes." And: "The Java programming language supports multiple inheritance of type, which is the ability of a class to implement more than one interface."' },
        { type: 'table', head: ['Type', 'Python, C++', 'Java'], rows: [
          ['Single, multilevel, hierarchical', 'Yes', 'Yes, with `extends`'],
          ['Multiple', 'Yes', 'Only through interfaces'],
          ['Hybrid', 'Yes', 'Only through interfaces'],
        ] },
      ],
      async run(s, a) {
        reset(s, 'Java: one parent class, many interfaces');
        ON(s, ['a7L', 'j7B', 'j7C']);
        await s.wait(500, a);
        ON(s, ['j7D', 'u7a', 'u7b']);
        await s.wait(600, a);
        s.mark('j7D', 'bad'); s.mark('u7a', 'bad'); s.mark('u7b', 'bad');
        s.show('j7e');
        await s.wait(900, a);
        ON(s, ['a7R', 'j7I1', 'j7I2']);
        await s.wait(500, a);
        ON(s, ['j7S', 'u7c', 'u7d']);
        await s.wait(600, a);
        s.mark('j7S', 'good');
        s.show('j7g');
        await s.wait(800, a);
        s.show('t7');
        await s.wait(500, a);
        s.show('t7n');
      } },
    { short: 'Interview', kind: 'interview',
      title: 'How to answer the types, diamond and MRO questions',
      body: [
        'Start with the five types, each with a one-line example. Then explain the diamond as a question: which version does `D` get? Finish with the three answers: Python uses the MRO, Java allows only one parent class, and C++ uses `virtual` inheritance.',
        'Then expect follow-ups: multiple versus multilevel, how to see the MRO, `super()` with several parents, and how Java gets multiple inheritance through interfaces.',
      ],
      say: 'Start with the five types, each with a one-line example. Then explain the diamond as a question: which version does D get? Finish with the three answers: Python uses the MRO, Java allows only one parent class, and C++ uses virtual inheritance. Then expect follow-ups: multiple versus multilevel, how to see the MRO, super with several parents, and how Java gets multiple inheritance through interfaces.',
      blocks: [
        { type: 'say', title: 'Definition', text: 'There are five types of inheritance. Single: one parent, one child. Multilevel: a chain, such as Puppy, Dog, Animal. Hierarchical: one parent, many children, such as Dog and Cat from Animal. Multiple: one class with several parents, such as Smartphone from Camera and Phone. Hybrid: a mix of these in one hierarchy.' },
        { type: 'say', title: '30-second answer (diamond)', text: 'The diamond problem appears when B and C both inherit A and override the same method, and D inherits from both: which version does D get, and does it hold A once or twice? Python answers with the method resolution order. For class D(B, C) it is D, B, C, A, object: parents left to right, and a class before its parents, so D gets B\u2019s method, and super() follows the same order, so A\u2019s __init__ runs once. Java avoids the problem: a class extends one class but can implement many interfaces. C++ allows it and uses virtual inheritance to keep one copy of A.' },
        { type: 'qa', items: [
          { q: 'Multiple vs multilevel inheritance?', a: 'Multiple: one class has two or more parents at the same level (`Smartphone(Camera, Phone)`). Multilevel: a chain, each class with one parent (`Puppy` \u2192 `Dog` \u2192 `Animal`).' },
          { q: 'How do you see the MRO?', a: '`D.mro()` (a list) or `D.__mro__` (a tuple), on the class. For the diamond: D, B, C, A, object.' },
          { q: 'What does `super()` call with multiple inheritance?', a: 'The next class in the MRO of the object\u2019s class, which can be a sibling: in a `D`, `super()` in `B` goes to `C`.' },
          { q: 'How does Java achieve multiple inheritance?', a: 'Through interfaces: `class Smartphone implements Camera, Phone`. A class extends one class but may implement many interfaces (Lesson 24).' },
          { q: 'Two Java interfaces have the same default method?', a: 'The class must override it, or javac says it "inherits unrelated defaults". Inside, `Camera.super.describe()` picks one.' },
          { q: 'How does C++ solve the diamond?', a: '`virtual` inheritance: `class B : virtual public A` makes B and C share one A part. Without it, D has two A parts and `d.x` is ambiguous.' },
          { q: 'Does Python support all five types?', a: 'Yes, all five, with the same `class Child(Parent1, Parent2)` syntax.' },
        ] },
      ],
      async run(s, a) {
        reset(s, null);
        s.show('say8');
        for (const b of ['st1', 'st2', 'st3', 'st4']) { s.show(b); await s.wait(500, a); }
        s.show('sayTip');
      } },
    { short: 'Exam corner', kind: 'exam',
      title: 'Exam corner: the C++ diamond and `virtual` inheritance',
      body: [
        'Exams ask the diamond in C++. C++ allows multiple inheritance, but by default a `D` object holds two separate parts of `A`, one inside `B` and one inside `C`. So the constructor of `A` runs twice, and `d.x` is ambiguous.',
        'Writing `virtual` where `B` and `C` inherit from `A` makes them share one part of `A`. ISRO asked exactly this in 2026: `virtual public Base` solves the diamond problem.',
      ],
      say: 'Exams ask the diamond in C++. C++ allows multiple inheritance, but by default a D object holds two separate parts of A, one inside B and one inside C. So the constructor of A runs twice, and d dot x is ambiguous. Writing virtual where B and C inherit from A makes them share one part of A. ISRO asked exactly this in 2026: virtual public Base solves the diamond problem.',
      blocks: [
        { type: 'callout', tone: 'exam', title: 'Where it is tested (research, Dec 2026)', text: '**ISRO CSE 2026** Q21: declaring base classes with `virtual public Base` resolves the diamond problem. **UGC NET CS** Jan 2025 Q21: among its options, "a virtual base class removes duplicate copies" (shortened) is a true statement. Exam pattern **P8** in research R3: with a virtual base, the most derived class builds `A` once. **SEBI Grade A (IT) 2025** lists Inheritance in its official syllabus. All of these are in the question bank.' },
        { type: 'tabs', items: [
          { label: 'Two A parts', lang: 'cpp', file: 'two.cpp', lines: CPP_TWO, output: ['A B A C D'],
            caption: 'Each base part is built before its child part: the `A` inside `B`, then `B`, then the `A` inside `C`, then `C`, then `D`.' },
          { label: 'Ambiguous', lang: 'cpp', file: 'ambig.cpp', lines: CPP_AMBIG, expect: 'compile-error', errorHas: 'ambiguous',
            caption: 'g++ 14: "request for member \'x\' is ambiguous". `d.B::x` or `d.C::x` would name one copy.' },
          { label: 'virtual', lang: 'cpp', file: 'virtual.cpp', lines: CPP_VIRTUAL, output: ['A B C D 7'],
            caption: 'cppreference: for a base specified `virtual`, the most derived object "contains only one base class subobject of that type". `A` is built once, first, and `d.x` is no longer ambiguous.' },
        ] },
        { type: 'callout', tone: 'cpp', title: 'Two C++ traps', text: '`virtual` inheritance is not a virtual function (Lesson 22): it only shares the base part. It also does not choose between two overrides: if `B` and `C` both define `hello()`, `d.hello()` is still ambiguous, so `D` overrides it or calls `d.B::hello()`.' },
      ],
      async run(s, a) {
        reset(s, null);
        s.show('q9');
        await s.wait(800, a);
        s.show('qa9');
        await s.wait(700, a);
        ON(s, ['a9L', 'c9L']);
        for (const b of ['b9a1', 'b9b', 'b9a2', 'b9c', 'b9d']) { s.show(b); await s.wait(250, a); }
        s.show('e9L');
        await s.wait(900, a);
        ON(s, ['a9R', 'c9R']);
        for (const b of ['b9A', 'b9B', 'b9C', 'b9D']) { s.show(b); await s.wait(250, a); }
        s.show('e9R');
      } },
    { short: 'Recap', kind: 'recap',
      title: 'Recap',
      body: [
        'There are five types of inheritance: single, multilevel, hierarchical, multiple and hybrid. Multiple inheritance can form a diamond. Python searches the MRO, child before parents and left to right, and `super()` follows it, so a shared parent runs once.',
        'Java allows one parent class but many interfaces, and C++ shares the base with `virtual`. Next, Lesson 18: HAS-A relationships.',
      ],
      say: 'There are five types of inheritance: single, multilevel, hierarchical, multiple and hybrid. Multiple inheritance can form a diamond. Python searches the MRO, child before parents and left to right, and super follows it, so a shared parent runs once. Java allows one parent class but many interfaces, and C++ shares the base with virtual. Next, Lesson 18: HAS-A relationships.',
      blocks: [
        { type: 'checklist', items: [
          'Five types: **single** (1 parent), **multilevel** (a chain), **hierarchical** (1 parent, many children), **multiple** (many parents), **hybrid** (a mix). Multiple is not multilevel.',
          '**Diamond**: `B` and `C` inherit `A` and override `hello()`; `D(B, C)` must pick one, and must not hold `A` twice.',
          '**MRO**: `D.mro()` \u2192 D, B, C, A, object. Parents left to right, a class before its own parents, each once (C3). The first match wins; the parent order matters; a contradictory order raises `TypeError`.',
          '`super()` = the next class in the MRO (can be a sibling), so each `__init__` runs once. Naming the parents can run `A` twice.',
          '**Java**: `extends` one class, `implements` many interfaces. **C++**: multiple inheritance allowed; `virtual` gives one shared `A`.',
        ] },
      ],
      run(s) {
        reset(s, 'Recap');
        ON(s, ['m4O', 'm4A', 'm4B', 'm4C', 'm4D', 'w4a', 'w4b', 'w4c', 'w4d', 'w4e', ...NUM4, 'sum', 'next']);
      } },
  ],
});
})();

# Lesson 17: Types of Inheritance, the Diamond Problem and MRO  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance-types-mro/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/inheritance-types-mro) · Module: Inheritance · ~15 min

**In one line:** The five types of inheritance (single, multilevel, hierarchical, multiple, hybrid) with real examples, the diamond problem, how Python solves it with the method resolution order (MRO) and `super()`, an order Python refuses, why Java allows only one parent class, and how C++ uses `virtual` inheritance.

**📌 Asked as:**
- "What different types of Inheritance are there?" _(GeeksforGeeks OOP Interview Questions Q13; on 12 of 16 general lists)_
- "Explain Multiple Inheritance. Why is it not supported in Java? In what other way can we achieve it?" _(Infosys Specialist Programmer interview, 2022 (GeeksforGeeks interview experience); the Java question is on all 4 Java lists)_
- "What is the Diamond Problem? How can it be resolved?" _(GeeksforGeeks OOP Interview Questions Q28; also on the GeeksforGeeks C++ and Python lists)_
- "Explain Python’s MRO with an example." _(GeeksforGeeks Python OOP Interview Questions Q27; MRO is on both Python lists)_

**You'll learn:**
- The five types of inheritance, each with a real example
- Multiple vs multilevel, and what hybrid means
- The diamond problem, and Python’s MRO: `D.mro()`
- How `super()` follows the MRO, and an order Python refuses
- Why Java has no multiple inheritance of classes, and C++ `virtual`

---

## 1. Types of inheritance: single, multilevel, hierarchical  _(Concept)_

"What are the types of inheritance?" is on 12 of the 16 interview lists. The types are simply the shapes a family of classes can take. In the first three, every class has exactly one parent.

**Single**: one parent and one child, like `Dog` and `Animal`. **Multilevel**: a chain over several levels, like `Puppy`, `Dog`, `Animal`. **Hierarchical**: one parent with several children, like `Dog` and `Cat` sharing `Animal`.

| Type | Shape | Real example |
|---|---|---|
| Single | 1 parent, 1 child | a savings account is a bank account |
| Multilevel | a chain of levels | electric car → car → vehicle |
| Hierarchical | 1 parent, many children | circle and rectangle → shape |

_Arrows point from the child to the parent, as in UML. Multiple and hybrid, where a class has several parents, are next._

`types.py`
```python
class Animal:
    def eat(self):
        name = type(self).__name__
        print(name, "eats")

class Dog(Animal):      # single
    pass

class Puppy(Dog):       # multilevel
    pass

class Cat(Animal):      # hierarchical
    pass                # (with Dog)

Puppy().eat()
Cat().eat()
print(issubclass(Puppy, Animal))
```
Output:
```
Puppy eats
Cat eats
True
```
_`Puppy` finds `eat()` two levels up, in `Animal` (the search of Lesson 15). `issubclass` sees through the whole chain._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance-types-mro/1)

## 2. Multiple and hybrid: a class with two parents  _(Differences)_

In **multiple** inheritance one class has two or more parents. A smartphone is a camera and also a phone, so `class Smartphone(Camera, Phone)` gets `click()` from one parent and `call()` from the other.

Do not confuse it with multilevel: multilevel is a chain with one parent per level; multiple is several parents at one level. **Hybrid** is any mix of types, such as hierarchical plus multiple, which makes a diamond.

`multiple.py`
```python
class Camera:
    def click(self):
        print("Photo taken")

class Phone:
    def call(self, name):
        print("Calling", name)

class Smartphone(Camera, Phone):
    pass

s = Smartphone()
s.click()           # from Camera
s.call("Priya")     # from Phone
print(isinstance(s, Camera),
      isinstance(s, Phone))
```
Output:
```
Photo taken
Calling Priya
True True
```
_List the parents in the brackets, separated by commas. A `Smartphone` IS-A `Camera` and IS-A `Phone`._

**Multiple**
- One class, **two or more parents**
- `class Smartphone(Camera, Phone)`
- Python and C++: yes. Java classes: no (step 7)

**Multilevel**
- A **chain**: each class has one parent
- `Puppy(Dog)`, and `Dog(Animal)`
- Allowed in Python, Java and C++

> **Hybrid inheritance:** Hybrid has no syntax of its own. It is a mix of two or more of the other types in one hierarchy. Here `Device` → `Camera`, `Phone` is hierarchical, and `Smartphone(Camera, Phone)` is multiple. Together they form a diamond, the next step.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance-types-mro/2)

## 3. The diamond problem: two versions of one method  _(Why it matters)_

Here is the famous hybrid. `B` and `C` both inherit from `A`, and both override `hello()`. Then `D` inherits from both `B` and `C`. Drawn out, the classes form a diamond.

So when you call `hello()` on a `D`, which version should run, the one from `B` or the one from `C`? And does a `D` object hold the part of `A` once or twice? Each language answers differently.

`diamond.py`
```python
class A:
    def hello(self):
        print("A.hello")

class B(A):
    def hello(self):
        print("B.hello")

class C(A):
    def hello(self):
        print("C.hello")

class D(B, C):
    pass

D().hello()
```
Output:
```
B.hello
```
_Python picks `B`’s version, with no error and no warning. Why `B`? The next step._

| Language | Two parent classes? | In the diamond |
|---|---|---|
| Python | Yes | A fixed search order, the MRO, picks `B` (step 4) |
| Java | No: a class extends one class | The question never arises (step 7) |
| C++ | Yes | `d.hello()` is ambiguous; two copies of `A` (step 9) |

> **A real diamond:** `Camera` and `Phone` are both kinds of `Device`, and both override `describe()`. A `Smartphone` inherits from both. What should `describe()` say? Step 6 runs it.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance-types-mro/3)

## 4. Python’s answer: the MRO, D → B → C → A → object  _(How it works)_

Python solves the diamond with a fixed search order, the **method resolution order** or MRO. For `D` it is D, B, C, A, then `object`, which every Python 3 class inherits. Two rules build it: parents are taken left to right, as written in `class D(B, C)`, and a class always comes before its own parents.

So `A` waits until both `B` and `C` are checked. The first class that has `hello()` wins: here, `B`.

**See the MRO**

```python
class A:
    def hello(self):
        print("A.hello")

class B(A):
    def hello(self):
        print("B.hello")

class C(A):
    def hello(self):
        print("C.hello")

class D(B, C):
    pass

print([k.__name__ for k in D.mro()])
print(D.mro() == list(D.__mro__))
D().hello()
```
Output:
```
['D', 'B', 'C', 'A', 'object']
True
B.hello
```
_`D.mro()` gives a list and `D.__mro__` a tuple, with the same classes in the same order. `D().hello()` stops at the first class in that order that defines `hello()`._

**B has no hello()**

```python
class A:
    def hello(self):
        print("A.hello")

class B(A):
    pass             # no hello()

class C(A):
    def hello(self):
        print("C.hello")

class D(B, C):
    pass

D().hello()
```
Output:
```
C.hello
```
_The MRO is still D, B, C, A. `B` has no `hello()`, so the search goes on to `C`, not up to `A`: `A` comes after all of its children._

1. Start with the class itself: `D`.
2. Then its parents, **left to right** as written: `B`, then `C`.
3. A class comes **before its own parents**, so `A` waits until both `B` and `C` are done.
4. Each class appears **once**; `object` is always last.

> **From the Python docs:** The tutorial (9.5.1) says that in simple cases you can think of the search as "depth-first, left-to-right, not searching twice in the same class where there is an overlap in the hierarchy", then adds: "In fact, it is slightly more complex than that". The exact algorithm is called **C3 linearization** (used since Python 2.3, HOWTO "The Python 2.3 Method Resolution Order"). Interviews want the two rules above, not the algorithm.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance-types-mro/4)

## 5. `super()` follows the MRO, so `A` runs once  _(In code)_

Lesson 16 promised this. Inside a method, `super()` does not simply mean "my parent". It means "the next class in the MRO of the object being built". For a `D` object the MRO is D, B, C, A.

So `super()` inside `B` goes to `C`, a sibling, and only `C` goes on to `A`. Each `__init__` runs exactly once. If you call the parents by name instead, the `__init__` of `A` runs twice.

**super(): A once**

```python
class A:
    def __init__(self):
        print("A init")

class B(A):
    def __init__(self):
        print("B init")
        super().__init__()

class C(A):
    def __init__(self):
        print("C init")
        super().__init__()

class D(B, C):
    def __init__(self):
        print("D init")
        super().__init__()

D()
```
Output:
```
D init
B init
C init
A init
```
_The prints come before `super()` only to show the route; in real code call `super().__init__()` first (Lesson 16). `B` names no class, yet its `super()` reaches `C`._

**Parents by name: A twice**

```python
class A:
    def __init__(self):
        print("A init")

class B(A):
    def __init__(self):
        print("B init")
        A.__init__(self)

class C(A):
    def __init__(self):
        print("C init")
        A.__init__(self)

class D(B, C):
    def __init__(self):
        print("D init")
        B.__init__(self)
        C.__init__(self)

D()
```
Output:
```
D init
B init
A init
C init
A init
```
_`B` and `C` each call `A.__init__` by name, so `A` sets up its part twice. With real work in `A` (opening a file, counting objects) that is a bug._

> **From the Python docs (super):** "if `__mro__` of object_or_type is D -> B -> C -> A -> object and the value of type is `B`, then `super()` searches C -> A -> object." The docs call this cooperative multiple inheritance.

> **✅ Tip:** Every class in the diamond must call `super().__init__()`. If `B` forgets, the chain stops at `B`: the `__init__` of `C` and `A` never run.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance-types-mro/5)

## 6. Mistakes: the parent order matters, and some orders are refused  _(Common mistake)_

Two mistakes come from forgetting the rules. First, the order of the parents is not decoration: `class Smartphone(Camera, Phone)` uses the `describe()` of `Camera`, and swapping the order uses the one of `Phone`.

Second, Python refuses an order that breaks its own rules. In `class D(A, B)`, where `B` is a child of `A`, left to right says `A` first, but child before parent says `B` first. No order fits both, so Python raises a `TypeError`.

**Order matters**

```python
class Device:
    def describe(self):
        return "a device"

class Camera(Device):
    def describe(self):
        return "takes photos"

class Phone(Device):
    def describe(self):
        return "makes calls"

class Smartphone(Camera, Phone):
    pass

class PhoneFirst(Phone, Camera):
    pass

print(Smartphone().describe())
print(PhoneFirst().describe())
```
Output:
```
takes photos
makes calls
```
_Same classes, different order in the brackets, different result. The MRO of `Smartphone` is Smartphone, Camera, Phone, Device, object._

**Refused order**

```python
class A:
    pass

class B(A):
    pass

try:
    class D(A, B):   # parent first
        pass
except TypeError as e:
    print("Error:", e)

class D(B, A):       # child first
    pass

print([k.__name__ for k in D.mro()])
```
Output:
```
Error: Cannot create a consistent method resolution order (MRO) for bases A, B
['D', 'B', 'A', 'object']
```
_The error comes when the `class` statement runs, before any object exists. Fix: list the child before its parent, `class D(B, A)`, or just `class D(B)`, since `B` already brings `A`._

> **Keep multiple inheritance small:** Use it when a class truly IS-A each parent, and keep the parents simple. Deep diamonds are hard to read; often composition (HAS-A, Lesson 18) is the cleaner design.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance-types-mro/6)

## 7. Why Java has no multiple inheritance of classes  _(Differences)_

Java lets a class extend only one class, and all four Java interview lists ask why. The reason is the diamond: if `D` could extend both `B` and `C`, which `hello()` would it get, and which copy of a field would win? Java’s designers avoided the question.

But a class may **implement** many interfaces, because interfaces hold no instance fields. So `Smartphone` can implement both `Camera` and `Phone`.

**extends B, C**

```java
class B {
    void hello() {
        System.out.println("B");
    }
}
class C {
    void hello() {
        System.out.println("C");
    }
}
class D extends B, C { }

public class Main {
    public static void main(
            String[] args) {
        new D().hello();
    }
}
```
_javac 21 stops at the comma: "'{' expected". There is no syntax for two parent classes._

**implements**

```java
interface Camera {
    void click();
}
interface Phone {
    void call(String n);
}
class Smartphone
        implements Camera, Phone {
    public void click() {
        String s = "Photo taken";
        System.out.println(s);
    }
    public void call(String n) {
        String s = "Calling " + n;
        System.out.println(s);
    }
}

public class Main {
    public static void main(
            String[] args) {
        Smartphone s = new Smartphone();
        s.click();
        s.call("Priya");
    }
}
```
Output:
```
Photo taken
Calling Priya
```
_The interfaces only promise `click()` and `call()`; `Smartphone` writes the code. This is how Java gets "multiple inheritance of type"._

> **From Oracle’s Java tutorial:** "One reason why the Java programming language does not permit you to extend more than one class is to avoid the issues of multiple inheritance of state, which is the ability to inherit fields from multiple classes." And: "The Java programming language supports multiple inheritance of type, which is the ability of a class to implement more than one interface."

| Type | Python, C++ | Java |
|---|---|---|
| Single, multilevel, hierarchical | Yes | Yes, with `extends` |
| Multiple | Yes | Only through interfaces |
| Hybrid | Yes | Only through interfaces |

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance-types-mro/7)

## 8. How to answer the types, diamond and MRO questions  _(Interview)_

Start with the five types, each with a one-line example. Then explain the diamond as a question: which version does `D` get? Finish with the three answers: Python uses the MRO, Java allows only one parent class, and C++ uses `virtual` inheritance.

Then expect follow-ups: multiple versus multilevel, how to see the MRO, `super()` with several parents, and how Java gets multiple inheritance through interfaces.

> 🗣️ **Definition:** There are five types of inheritance. Single: one parent, one child. Multilevel: a chain, such as Puppy, Dog, Animal. Hierarchical: one parent, many children, such as Dog and Cat from Animal. Multiple: one class with several parents, such as Smartphone from Camera and Phone. Hybrid: a mix of these in one hierarchy.

> 🗣️ **30-second answer (diamond):** The diamond problem appears when B and C both inherit A and override the same method, and D inherits from both: which version does D get, and does it hold A once or twice? Python answers with the method resolution order. For class D(B, C) it is D, B, C, A, object: parents left to right, and a class before its parents, so D gets B’s method, and super() follows the same order, so A’s __init__ runs once. Java avoids the problem: a class extends one class but can implement many interfaces. C++ allows it and uses virtual inheritance to keep one copy of A.

- **Multiple vs multilevel inheritance?** Multiple: one class has two or more parents at the same level (`Smartphone(Camera, Phone)`). Multilevel: a chain, each class with one parent (`Puppy` → `Dog` → `Animal`).
- **How do you see the MRO?** `D.mro()` (a list) or `D.__mro__` (a tuple), on the class. For the diamond: D, B, C, A, object.
- **What does `super()` call with multiple inheritance?** The next class in the MRO of the object’s class, which can be a sibling: in a `D`, `super()` in `B` goes to `C`.
- **How does Java achieve multiple inheritance?** Through interfaces: `class Smartphone implements Camera, Phone`. A class extends one class but may implement many interfaces (Lesson 24).
- **Two Java interfaces have the same default method?** The class must override it, or javac says it "inherits unrelated defaults". Inside, `Camera.super.describe()` picks one.
- **How does C++ solve the diamond?** `virtual` inheritance: `class B : virtual public A` makes B and C share one A part. Without it, D has two A parts and `d.x` is ambiguous.
- **Does Python support all five types?** Yes, all five, with the same `class Child(Parent1, Parent2)` syntax.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance-types-mro/8)

## 9. Exam corner: the C++ diamond and `virtual` inheritance  _(Govt / GATE)_

Exams ask the diamond in C++. C++ allows multiple inheritance, but by default a `D` object holds two separate parts of `A`, one inside `B` and one inside `C`. So the constructor of `A` runs twice, and `d.x` is ambiguous.

Writing `virtual` where `B` and `C` inherit from `A` makes them share one part of `A`. ISRO asked exactly this in 2026: `virtual public Base` solves the diamond problem.

> **Where it is tested (research, Dec 2026):** **ISRO CSE 2026** Q21: declaring base classes with `virtual public Base` resolves the diamond problem. **UGC NET CS** Jan 2025 Q21: among its options, "a virtual base class removes duplicate copies" (shortened) is a true statement. Exam pattern **P8** in research R3: with a virtual base, the most derived class builds `A` once. **SEBI Grade A (IT) 2025** lists Inheritance in its official syllabus. All of these are in the question bank.

**Two A parts**

```cpp
#include <iostream>
using namespace std;

struct A {
    A() { cout << "A "; }
};
struct B : A {
    B() { cout << "B "; }
};
struct C : A {
    C() { cout << "C "; }
};
struct D : B, C {
    D() { cout << "D"; }
};

int main() {
    D d;
}
```
Output:
```
A B A C D
```
_Each base part is built before its child part: the `A` inside `B`, then `B`, then the `A` inside `C`, then `C`, then `D`._

**Ambiguous**

```cpp
#include <iostream>
using namespace std;

struct A { int x = 7; };
struct B : A { };
struct C : A { };
struct D : B, C { };

int main() {
    D d;
    cout << d.x;   // which x?
}
```
_g++ 14: "request for member 'x' is ambiguous". `d.B::x` or `d.C::x` would name one copy._

**virtual**

```cpp
#include <iostream>
using namespace std;

struct A {
    int x = 7;
    A() { cout << "A "; }
};
struct B : virtual A {
    B() { cout << "B "; }
};
struct C : virtual A {
    C() { cout << "C "; }
};
struct D : B, C {
    D() { cout << "D "; }
};

int main() {
    D d;
    cout << d.x << endl;
}
```
Output:
```
A B C D 7
```
_cppreference: for a base specified `virtual`, the most derived object "contains only one base class subobject of that type". `A` is built once, first, and `d.x` is no longer ambiguous._

> **Two C++ traps:** `virtual` inheritance is not a virtual function (Lesson 22): it only shares the base part. It also does not choose between two overrides: if `B` and `C` both define `hello()`, `d.hello()` is still ambiguous, so `D` overrides it or calls `d.B::hello()`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance-types-mro/9)

## 10. Recap  _(Recap)_

There are five types of inheritance: single, multilevel, hierarchical, multiple and hybrid. Multiple inheritance can form a diamond. Python searches the MRO, child before parents and left to right, and `super()` follows it, so a shared parent runs once.

Java allows one parent class but many interfaces, and C++ shares the base with `virtual`. Next, Lesson 18: HAS-A relationships.

- ✅ Five types: **single** (1 parent), **multilevel** (a chain), **hierarchical** (1 parent, many children), **multiple** (many parents), **hybrid** (a mix). Multiple is not multilevel.
- ✅ **Diamond**: `B` and `C` inherit `A` and override `hello()`; `D(B, C)` must pick one, and must not hold `A` twice.
- ✅ **MRO**: `D.mro()` → D, B, C, A, object. Parents left to right, a class before its own parents, each once (C3). The first match wins; the parent order matters; a contradictory order raises `TypeError`.
- ✅ `super()` = the next class in the MRO (can be a sibling), so each `__init__` runs once. Naming the parents can run `A` twice.
- ✅ **Java**: `extends` one class, `implements` many interfaces. **C++**: multiple inheritance allowed; `virtual` gives one shared `A`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance-types-mro/10)


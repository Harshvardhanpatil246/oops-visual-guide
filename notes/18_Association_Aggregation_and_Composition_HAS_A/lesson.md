# Lesson 18: Association, Aggregation and Composition (HAS-A)  🟡 IMPORTANT

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/relationships/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/relationships) · Module: Inheritance · ~13 min

**In one line:** How objects are linked when one is not a kind of the other: IS-A vs HAS-A, association, aggregation and composition told apart by lifetime (proved with `del`), their UML symbols, and why interviewers say "prefer composition over inheritance".

**📌 Asked as:**
- "What is the difference between Association, Aggregation, and Composition?" _(GeeksforGeeks OOP Interview Questions Q27; on 5 of 16 general interview lists)_
- "What is the difference between Composition and Inheritance?" _(Tpoint Tech Top 40 OOPs Interview Questions Q24; on 5 of 16 general lists and both Python lists)_
- "Why is composition preferred over inheritance?" _(GUVI OOP Interview Questions FAQ 8; also DataCamp Q35 and PYnative Q15)_
- "What are composition and association?" _(Tech Mahindra Full Stack fresher interview, 2022 (GeeksforGeeks interview experience))_

**You'll learn:**
- IS-A vs HAS-A, and the sentence test
- Association, aggregation and composition, with real examples
- The real difference: what happens to the part when the whole goes
- The UML symbols: line, hollow diamond, filled diamond
- Composition vs inheritance, and why to prefer composition

---

## 1. IS-A or HAS-A: two ways classes connect  _(Why it matters)_

Lesson 15 joined classes with inheritance, an **IS-A** link: a dog is an animal. But most objects in a program are linked in another way. A car is not an engine; a car **has** an engine. That is a **HAS-A** link: one object keeps another object as an attribute, `self.engine`.

HAS-A comes in three strengths: association, aggregation and composition. What separates them is lifetime: what happens to the part when the whole goes.

|  | IS-A | HAS-A |
|---|---|---|
| Means | X is a kind of Y | X keeps a Y inside it |
| Built with | inheritance | an attribute |
| In Python | `Dog(Animal)` | `self.engine` |
| Example | Dog IS-A Animal | Car HAS-A Engine |
| UML | hollow triangle | line or diamond (step 6) |

_DataCamp Q34: is-a "usually represents inheritance", has-a "usually represents composition or aggregation"._

> **The sentence test:** Say both sentences aloud: "a car **is an** engine" and "a car **has an** engine". Only the one that sounds right is your design. Lesson 15 used the same test to reject `class Car(Engine)`; step 7 fixes that class.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/relationships/1)

## 2. Association: objects that know and use each other  _(Concept)_

The loosest link is **association**: two objects are connected and work together, but neither owns the other, and each can exist on its own. A teacher teaches students; a customer uses an ATM. Here `iyer.teach(aarav)` receives a student and uses it.

Each object is created separately. Delete the teacher, and the students are still students. Nothing is a whole, and nothing is a part.

`association.py`
```python
class Student:
    def __init__(self, name):
        self.name = name

class Teacher:
    def __init__(self, name):
        self.name = name

    def teach(self, student):
        print(self.name, "teaches",
              student.name)

iyer = Teacher("Ms. Iyer")
aarav = Student("Aarav")
diya = Student("Diya")
iyer.teach(aarav)
iyer.teach(diya)
del iyer
print(aarav.name, "is still a student")
```
Output:
```
Ms. Iyer teaches Aarav
Ms. Iyer teaches Diya
Aarav is still a student
```
_Three objects, made one by one. `teach()` gets a student as an argument and uses it. `del iyer` removes only the teacher._

> **One or many:** An association can be one-to-one, one-to-many, many-to-one or many-to-many (Hackr.io Q21). One teacher teaches many students, and one student has many teachers: many-to-many.

> **Real-life associations:** A customer **uses** an ATM. A doctor **treats** a patient. A driver **drives** a bus. In each pair both sides exist without the other.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/relationships/2)

## 3. Aggregation: a whole that holds parts made elsewhere  _(Concept)_

**Aggregation** is a HAS-A link where the parts can live without the whole. A department has professors, but the professors existed before the department and stay after it closes. GeeksforGeeks calls it the weak HAS-A.

In Python you can see it in the code: the professors are created outside, and then **passed in** to `Department`. Deleting the department deletes only the department.

`aggregation.py`
```python
class Professor:
    def __init__(self, name):
        self.name = name

class Department:
    def __init__(self, name, profs):
        self.name = name
        self.profs = profs  # passed in

rao = Professor("Dr. Rao")  # made
sen = Professor("Dr. Sen")  # outside
cse = Department("CSE", [rao, sen])
print(len(cse.profs), "professors")
del cse                     # close CSE
print(rao.name, "still exists")
print(sen.name, "still exists")
```
Output:
```
2 professors
Dr. Rao still exists
Dr. Sen still exists
```
_`self.profs` keeps references to professors that already existed. `del cse` removes the department; `rao` and `sen` still refer to their objects._

> **A part can be shared:** The same professor can also teach in a second department: `ai = Department("AI", [rao])`. Both departments now refer to **one** professor object. In composition (next step) a part belongs to exactly one whole.

> **Real-life aggregations:** A team has players, a playlist has songs, a classroom has students (upGrad Q21). Break up the team, and the players are still there.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/relationships/3)

## 4. Composition: a whole that creates and owns its parts  _(Concept)_

**Composition** is the strong HAS-A. The whole owns its parts, and the parts cannot exist without it. A house has rooms: there is no bedroom without a house. Other examples are an order and its order lines, or a folder and its files.

In Python the whole **creates** its parts inside `__init__`, and nobody else gets a reference to them. When the house goes, its rooms go with it.

`composition.py`
```python
class Room:
    def __init__(self, name):
        self.name = name

class House:
    def __init__(self, owner):
        self.owner = owner
        # the parts are made here
        self.rooms = [Room("Kitchen"),
                      Room("Bedroom")]

h = House("Priya")
for room in h.rooms:
    print(h.owner, "has a", room.name)
```
Output:
```
Priya has a Kitchen
Priya has a Bedroom
```
_No room is made outside the house. `House.__init__` creates both rooms, and the only references to them are inside `h.rooms`._

> **Read it from the code:** The part is **passed in** from outside: aggregation. The part is **created inside** the whole: composition. Interviewers like this one-line test.

> **Order and OrderLine:** An online `Order` creates one `OrderLine` for each item you add, inside its own method: `self.lines.append(OrderLine(item, qty))`. Delete the order, and its lines mean nothing. Section C of the question bank has this as a coding task.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/relationships/4)

## 5. Prove it with `del`: who survives the whole?  _(Example)_

Let us test the lifetimes. A small `__del__` method is our probe: it prints when CPython destroys an object, which happens when its last reference goes (Lesson 13). Delete the department, and Dr. Rao is fine, because the name `rao` still refers to him. Delete the house, and the kitchen is destroyed at once.

Python does not enforce this: keep a second reference to the kitchen, and it outlives the house. Composition is a design promise.

**Lifetimes**

```python
class Part:
    def __init__(self, name):
        self.name = name

    def __del__(self):       # a probe
        print(self.name, "destroyed")

class Department:          # aggregation
    def __init__(self, prof):
        self.prof = prof     # passed in

class House:               # composition
    def __init__(self):
        # made inside the whole
        self.room = Part("Kitchen")

rao = Part("Dr. Rao")
cse = Department(rao)
h = House()
del cse
print("CSE gone:", rao.name, "is fine")
del h
print("house gone")
del rao
```
Output:
```
CSE gone: Dr. Rao is fine
Kitchen destroyed
house gone
Dr. Rao destroyed
```
_`del cse` destroys only the department. `del h` destroys the house, and with it the kitchen, which nothing else referred to. Dr. Rao goes only when his own last name, `rao`, is deleted._

**A leaked part**

```python
class Room:
    def __init__(self, name):
        self.name = name

    def __del__(self):       # a probe
        print(self.name, "destroyed")

class House:
    def __init__(self):
        self.room = Room("Kitchen")

h = House()
kept = h.room       # a second reference
del h
print("house gone")
print(kept.name, "is still alive")
del kept
```
Output:
```
house gone
Kitchen is still alive
Kitchen destroyed
```
_`kept = h.room` is a second reference, so `del h` destroys the house but not the kitchen. The code still says "composition", yet the part outlived the whole._

> **No keyword for it:** Python, Java and C++ have no keyword for aggregation or composition. In Python every attribute is a reference, so "the house owns its rooms" only means that the house is the one keeping them. Keep the promise by not handing the parts out. (In C++ a member object really lives inside its owner: step 9.)

> **Why a probe:** We use `__del__` here only to **see** when an object is destroyed. Lesson 13 explains why real clean-up code should not rely on it.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/relationships/5)

## 6. Association vs aggregation vs composition, in UML  _(Differences)_

Put the three side by side. Association: objects use each other, and both live on. Aggregation: a whole holds parts made elsewhere, and the parts live on. Composition: the whole creates and owns its parts, and they die with it.

UML class diagrams draw them as a plain line or an open arrow, a hollow diamond, and a filled diamond. The diamond always sits at the whole. Lesson 32 draws full diagrams.

| Relation | What it means | Whole deleted |
|---|---|---|
| Association | objects use each other; no owner | both live on |
| Aggregation | weak HAS-A: parts made elsewhere | parts live on |
| Composition | strong HAS-A: parts made inside | parts die too |

| Relation | UML symbol | Example |
|---|---|---|
| Association | line or open arrow | Teacher, Student |
| Aggregation | hollow diamond ◇ | Department, Professor |
| Composition | filled diamond ◆ | House, Room |

_The diamond sits at the whole. Inheritance, for comparison, is the hollow triangle pointing at the parent (Lesson 15)._

> **How they relate:** Aggregation and composition are special kinds of association: the ones with a whole and a part. Hackr.io Q34 puts it the same way: composition is "one way to achieve an association". So every composition is also a HAS-A, but not every association is one.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/relationships/6)

## 7. Composition vs inheritance: why "prefer composition"  _(Differences)_

Writing `class Car(Engine)` runs, but it claims a car IS-A engine: `isinstance(car, Engine)` is `True`, and every engine method lands on the car. Composition fixes it: the car keeps an engine in `self.engine` and **delegates** the work to it.

That is why the lists say *prefer composition*: looser coupling, because the car needs only `start()`, and parts you can swap at run time. Inheritance is still right for a true, stable IS-A.

**Inheritance (wrong)**

```python
class Engine:
    def start(self):
        print("Engine starts")

class Car(Engine):    # Car IS-A Engine?
    def drive(self):
        self.start()
        print("Car moves")

car = Car()
car.drive()
print(isinstance(car, Engine))
```
Output:
```
Engine starts
Car moves
True
```
_It works, but Python now believes a car **is** an engine. Every change to `Engine` reaches `Car`, and the car cannot get a different engine._

**Composition (right)**

```python
class PetrolEngine:
    def start(self):
        print("Petrol engine: vroom")

class ElectricEngine:
    def start(self):
        print("Electric motor: hum")

class Car:
    def __init__(self):
        self.engine = PetrolEngine()

    def drive(self):
        self.engine.start()  # delegate
        print("Car moves")

car = Car()
car.drive()
car.engine = ElectricEngine()  # swap
car.drive()
print(isinstance(car, PetrolEngine))
```
Output:
```
Petrol engine: vroom
Car moves
Electric motor: hum
Car moves
False
```
_`Car` creates its engine and calls `self.engine.start()`: delegation. One line swaps in an electric engine while the program runs; `Car` itself did not change._

**Inherit when**
- the child truly IS-A parent: a savings account is a bank account
- the IS-A will not change later
- the child can be used wherever the parent is

**Compose when**
- the honest sentence is HAS-A or uses
- the part may change or be swapped
- you need only some of another class’s behaviour

> **Why prefer composition?:** **Loose coupling**: the car depends only on `start()`, not on the engine’s internals, so the fragile-parent problem of Lesson 15 goes away. **Flexibility**: parts can be swapped at run time. **Small, reusable classes** that are easy to test. GUVI FAQ 8 lists "loose coupling, flexibility, easier maintenance, and safer code reuse".

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/relationships/7)

## 8. How to answer the relationship questions  _(Interview)_

The most asked form is: what is the difference between association, aggregation and composition? Answer with one rule, how tightly the part is tied to the whole, and say what happens to it when the whole is deleted. Give one example for each.

Then expect two follow-ups: what is composition, and why prefer composition over inheritance. A Tech Mahindra interviewer asked a fresher exactly: what are composition and association?

> 🗣️ **Definition:** Association is a general link between two objects that use each other but live independently, like a teacher and a student. Aggregation is a weak HAS-A: a whole holds parts that can exist without it, like a department and its professors. Composition is a strong HAS-A: the whole owns its parts, and they cannot exist without it, like a house and its rooms.

> 🗣️ **30-second answer:** All three describe how objects are linked, and the difference is lifetime. In association, a teacher and a student just use each other; deleting one leaves the other. In aggregation, a department has professors that were created outside and passed in; close the department and the professors remain. In composition, a house creates its rooms inside its constructor; delete the house and the rooms go too. In UML they are a plain line, a hollow diamond and a filled diamond.

- **What is composition?** A strong HAS-A relationship: a class is built from objects of other classes that it creates and owns, and their lifetime is tied to it. A House creates its Rooms.
- **Aggregation vs composition?** Both are HAS-A. Aggregation: parts made elsewhere, can be shared, live on without the whole. Composition: parts created by the whole, belong to one whole, die with it.
- **Composition vs inheritance?** Inheritance is IS-A: the child reuses the parent’s code by being a kind of it. Composition is HAS-A: a class keeps another object and delegates to it.
- **Why prefer composition over inheritance?** Looser coupling, parts can be swapped at run time, and no deep, fragile hierarchies. Use inheritance only for a true, stable IS-A.
- **IS-A vs HAS-A?** IS-A: `class Dog(Animal)`, a dog is a kind of animal. HAS-A: `self.engine = Engine()`, a car keeps an engine.
- **Does Python enforce composition?** No. There is no keyword; every attribute is a reference. Composition is kept by design: the whole creates the part and does not hand it out.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/relationships/8)

## 9. Exam corner: composition vs aggregation (IBPS SO)  _(Govt / GATE)_

In the past papers researched, this topic came up once: IBPS SO IT Officer, 2024 cycle, question 14. It asked which statement correctly distinguishes composition from aggregation. The answer is: in composition, the child object depends on the lifecycle of the parent object.

The wrong options swap the two. Aggregation is the weaker link, and it is aggregation, not composition, whose parts can live on alone.

> **Where it is tested (research, Dec 2026):** **IBPS SO IT Officer** Mains, 2024 cycle (held 14 Dec 2024), Q14, memory-based paper (Adda247). The research found **no** UGC NET, ISRO, NIELIT or SEBI past question on these relationships, so the other exam items in the question bank are practice MCQs.

`car.cpp`
```cpp
#include <iostream>
using namespace std;

class Engine {
public:
    Engine()  { cout << "Engine "; }
    ~Engine() { cout << "~Engine "; }
};

class Car {
    Engine e;             // composition
public:
    Car()  { cout << "Car "; }
    ~Car() { cout << "~Car "; }
};

int main() {
    { Car c; }            // c ends here
    cout << "\n";
}
```
Output:
```
Engine Car ~Car ~Engine
```
_Composition in C++: the `Engine` member is built **before** the `Car` constructor body and destroyed **after** the `Car` destructor body (Lesson 13). The part truly lives and dies inside the whole._

> **✅ Tip:** Keyword test. *Lifecycle depends on*, *cannot exist without*, *owns*, *filled diamond* → composition. *Can exist independently*, *shared*, *hollow diamond* → aggregation. *Uses*, *no ownership* → association.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/relationships/9)

## 10. Recap  _(Recap)_

IS-A is inheritance; HAS-A is an object kept inside another. Association: objects use each other and live independently. Aggregation: a whole holds parts made elsewhere, which survive it. Composition: the whole creates and owns its parts, which die with it.

Python does not enforce the difference; references decide. Prefer composition when the honest sentence is HAS-A. Next, Lesson 19 starts polymorphism.

- ✅ **IS-A** = inheritance (`class Dog(Animal)`). **HAS-A** = an attribute that refers to another object (`self.engine`). Use the sentence test.
- ✅ **Association**: objects use or know each other, no ownership, both live on (Teacher — Student). UML: a line or open arrow.
- ✅ **Aggregation**: weak HAS-A; parts made elsewhere and **passed in**, can be shared, survive the whole (Department ◇ Professor).
- ✅ **Composition**: strong HAS-A; parts **created inside** the whole, owned by it, destroyed with it (House ◆ Room). Python does not enforce it.
- ✅ **Prefer composition** over inheritance: looser coupling and swappable parts. Inherit only for a true, stable IS-A.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/relationships/10)


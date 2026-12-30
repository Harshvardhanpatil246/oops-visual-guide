# Lesson 18 Practice: Association, Aggregation and Composition (HAS-A)

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/relationships), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is the difference between association, aggregation and composition? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q27 "What is the difference between Association, Aggregation, and Composition?"; upGrad "Top 40 OOPs Interview Questions" Q21 (same wording); GUVI "Object Oriented Programming Interview Questions" Q13, Q23; Hackr.io "50+ OOP Interview Questions" Q21; DataCamp "Top OOP Interview Questions" Q31 (5 of 16 general lists))_
2. What is composition? _(Source: Tpoint Tech "Top 40 OOPs Interview Questions" Q22 "What is composition?"; Hackr.io "50+ OOP Interview Questions" Q34 (2 of 16 general lists; also 2 Java lists))_
3. What is the difference between composition and inheritance? _(Source: Tpoint Tech "Top 40 OOPs Interview Questions" Q24 "What is the difference between Composition and Inheritance?"; Guru99 "50+ OOPs Interview Questions" Q19; GUVI "Object Oriented Programming Interview Questions" Q22; Final Round AI "25 Most Common OOPs Interview Questions" Q18; DataCamp "Top OOP Interview Questions" Q33 (5 of 16 general lists); GeeksforGeeks "Python OOP Interview question" Q25; PYnative "Python OOP Interview Questions" Q15 (both Python lists))_
4. Why is composition often preferred over inheritance? _(Source: DataCamp "Top OOP Interview Questions" Q35 "Why is composition often preferred over inheritance?"; GUVI "Object Oriented Programming Interview Questions" FAQ 8; Guru99 "50+ OOPs Interview Questions" Q53, S3; PYnative "Python OOP Interview Questions" Q15)_
5. What are composition and association? _(Source: Tech Mahindra Full Stack fresher interview, 2022 (GeeksforGeeks interview experience): "What are composition and association?"; GUVI "Object Oriented Programming Interview Questions" Q13 "What is association in Object-Oriented Programming?"; Hackr.io "50+ OOP Interview Questions" Q21 "What is association?")_
6. What is the difference between aggregation and composition? _(Source: GUVI "Object Oriented Programming Interview Questions" Q23 "What is the difference between Aggregation and Composition?")_
7. What is the difference between an "is-a" and a "has-a" relationship? _(Source: DataCamp "Top OOP Interview Questions" Q34 "What is the difference between an “is-a” and a “has-a” relationship?" (also on 2 Java lists))_
8. When should you use inheritance instead of composition? _(Source: DataCamp "Top OOP Interview Questions" Q33 "When should you use inheritance instead of composition?" and Q67 "When would you choose composition over inheritance?")_

## B. Concepts

9. Looking only at Python code, how can you tell aggregation from composition?
10. Does Python enforce composition? What can break it?
11. Can one part belong to two wholes?
12. Classify each pair as association, aggregation or composition: (a) Doctor and Patient, (b) Team and Player, (c) Order and OrderLine, (d) Folder and File.
13. Is aggregation a kind of association?
14. What is delegation, and how does it relate to composition?
15. In the aggregation example, what exactly does `del cse` delete?

## C. Code: predict the output and write it

16. What does this program print?

```python
class Professor:
    def __init__(self, name):
        self.name = name

class Department:
    def __init__(self, profs):
        self.profs = profs

rao = Professor("Dr. Rao")
cse = Department([rao])
ai = Department([rao])
cse.profs[0].name = "Dr. R. Rao"
print(ai.profs[0].name)
print(cse.profs[0] is ai.profs[0])
```
   (a) `Dr. Rao` then `False`
   (b) `Dr. R. Rao` then `True`
   (c) `Dr. R. Rao` then `False`
   (d) AttributeError
17. What does this program print?

```python
class Room:
    def __init__(self, name):
        self.name = name

class House:
    def __init__(self):
        self.kitchen = Room("Kitchen")

h1 = House()
h2 = House()
print(h1.kitchen is h2.kitchen)
print(h1.kitchen.name == h2.kitchen.name)
```
   (a) `True` then `True`
   (b) `False` then `False`
   (c) `False` then `True`
   (d) `True` then `False`
18. What does this program print? (`__del__` is used only as a probe.)

```python
class Room:
    def __init__(self, name):
        self.name = name

    def __del__(self):
        print(self.name, "destroyed")

class House:
    def __init__(self):
        self.room = Room("Hall")

h = House()
print("start")
del h
print("end")
```
   (a) `start`, `end`, `Hall destroyed`
   (b) `start`, `Hall destroyed`, `end`
   (c) `start`, `end`
   (d) `Hall destroyed`, `start`, `end`
19. What does this program print?

```python
class Room:
    def __init__(self, name):
        self.name = name

    def __del__(self):
        print(self.name, "destroyed")

class House:
    def __init__(self):
        self.room = Room("Hall")

h = House()
r = h.room
del h
print("house deleted")
print(r.name)
del r
print("end")
```
   (a) `Hall destroyed`, `house deleted`, then an error
   (b) `house deleted`, `Hall`, `Hall destroyed`, `end`
   (c) `house deleted`, `Hall`, `end`, `Hall destroyed`
   (d) `house deleted`, `Hall destroyed`, `Hall`, `end`
20. What does this program print?

```python
class Petrol:
    def start(self):
        return "vroom"

class Electric:
    def start(self):
        return "hum"

class Car:
    def __init__(self):
        self.engine = Petrol()

    def drive(self):
        print(self.engine.start())

car = Car()
car.drive()
car.engine = Electric()
car.drive()
print(isinstance(car, Petrol))
```
   (a) `vroom`, `vroom`, `False`
   (b) `vroom`, `hum`, `True`
   (c) `vroom`, `hum`, `False`
   (d) `hum`, `hum`, `False`
21. What does this program print?

```python
class Engine:
    def start(self):
        return "started"

class Car(Engine):
    pass

class Bike:
    def __init__(self):
        self.engine = Engine()

print(isinstance(Car(), Engine))
print(isinstance(Bike(), Engine))
print(Car().start(), Bike().engine.start())
```
   (a) `True`, `True`, `started started`
   (b) `True`, `False`, `started started`
   (c) `False`, `False`, `started started`
   (d) `True`, `False`, then AttributeError
22. Write an `Order` class that uses composition: `add_item(item, qty, price)` creates an `OrderLine` inside the order, and `total()` adds up the lines. Print each line and the total for 2 notebooks at Rs. 50 and 1 pen at Rs. 20.
23. This design is wrong: `class Car(Engine)`. Rewrite it with composition so that the car creates its engine, `drive()` delegates to it, and the engine can be swapped. Show both engines working.
24. Write a `Library` that aggregates `Book` objects: the books are created outside and passed in. Delete the library and show that a book still exists.

## D. Differences

25. Association vs aggregation?
26. How do association, aggregation and composition look in a UML class diagram?
27. IS-A vs HAS-A in Python code?
28. Composition in Python vs C++?
29. Inheritance vs composition: which gives tighter coupling, and why?

## E. Exam MCQs (Govt, bank and placement tests)

30. Which of the following statements correctly distinguishes Composition from Aggregation in Object-Oriented Programming (OOP)? _(Source: IBPS SO IT Officer Mains, 2024 cycle (held 14 Dec 2024), Q14, memory-based paper (Adda247 PDF, wording read on 2026-12-30); answer checked in research R3 (PYQ #31))_
   (a) Aggregation represents stronger dependency than Composition
   (b) In Composition, the child object depends on the lifecycle of the parent object
   (c) Composition allows child objects to exist independently of the parent
   (d) Aggregation and Composition both represent identical relationships
   (e) Composition is used only for multiple inheritance relationships
31. In a UML class diagram, a line with a filled (black) diamond at one end shows:
   (a) Inheritance
   (b) Aggregation
   (c) Composition
   (d) Dependency
32. In a UML class diagram, a hollow (white) diamond at the end of a line stands for:
   (a) Composition
   (b) Aggregation
   (c) Generalization
   (d) Realization
33. A `House` has `Room`s, and a room cannot exist without its house. This relationship is:
   (a) Association
   (b) Aggregation
   (c) Composition
   (d) Inheritance
34. A `Department` has `Professor`s. If the department is closed, the professors still exist and may join another department. This relationship is:
   (a) Composition
   (b) Aggregation
   (c) Inheritance
   (d) Polymorphism
35. Arrange from the weakest to the strongest relationship between objects:
   (a) Composition, aggregation, association
   (b) Association, aggregation, composition
   (c) Aggregation, association, composition
   (d) Association, composition, aggregation
36. The "IS-A" relationship between classes is implemented by:
   (a) Composition
   (b) Aggregation
   (c) Inheritance
   (d) Association
37. What does this C++ program print?

```cpp
#include <iostream>
using namespace std;

class Wheel {
public:
    Wheel()  { cout << "W "; }
    ~Wheel() { cout << "~W "; }
};

class Bus {
    Wheel w;
public:
    Bus()  { cout << "B "; }
    ~Bus() { cout << "~B "; }
};

int main() {
    { Bus b; }
    cout << "end\n";
}
```
   (a) B W ~W ~B end
   (b) W B ~B ~W end
   (c) W B ~W ~B end
   (d) B W ~B ~W end
38. Which is the main reason designers advise "prefer composition over inheritance"?
   (a) Composition makes programs run faster
   (b) Composition gives looser coupling and lets parts be swapped at run time
   (c) Inheritance is not allowed in Python
   (d) Composition removes the need for classes

## F. True or false (common misconceptions)

39. In aggregation, deleting the whole also deletes its parts.
   (True / False)
40. Python stops you from keeping a reference to a part of a composed object.
   (True / False)
41. Composition means that a class inherits from its parts.
   (True / False)
42. Aggregation and composition are both HAS-A relationships.
   (True / False)
43. "Prefer composition over inheritance" means you should never use inheritance.
   (True / False)
44. `del h` always destroys the House object at once.
   (True / False)
45. In an association, the two objects can exist independently of each other.
   (True / False)


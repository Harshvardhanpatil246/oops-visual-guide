# Lesson 13 Practice: Object Lifetime: __del__, Destructors and Garbage Collection

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/object-lifetime), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is a destructor? _(Source: GeeksforGeeks Q21, InterviewBit Q22, Simplilearn A22, Unstop Q10, Indeed India L12, Edureka Q37, PrepInsta Q5, Guru99 Q8, Hackr.io Q39, Final Round AI Q12, DataCamp Q57, upGrad Q20 (12 of 16 general lists); GeeksforGeeks C++ Q25, Unstop C++ Q28, Hackr.io C++ Q23)_
2. What is garbage collection? How does Python do it? _(Source: InterviewBit Q39, Simplilearn A34, Unstop Q22, Indeed India L27, Edureka Q41, Guru99 Q39, Hackr.io Q26, Coursera Q9, upGrad Q28 (9 of 16 general lists). InterviewBit Q39: "What is meant by Garbage Collection in OOPs world?")_
3. What is the use of `finalize()` in Java? _(Source: Edureka Q40: "What is the use of 'finalize'?"; Unstop Q23, Guru99 Q22, SoftwareTestingHelp Q30 (4 of 16 general lists))_
4. What is the lifecycle of an object? _(Source: Guru99 Q13: "What is the lifecycle of an object in OOP?"; Guru99 Q59; DataCamp Q27)_
5. Can a destructor be overloaded? _(Source: GeeksforGeeks OOP Interview Questions Q23: "Can we overload the destructor in a class?"; also on the GeeksforGeeks C++ list)_
6. What is a virtual destructor, and why is it needed? _(Source: GeeksforGeeks C++ Q26: "What is a virtual destructor in C++?"; also on the Unstop C++ list (2 of 3 C++ lists))_

## B. Concepts

7. What is reference counting?
8. Does `del x` delete the object that `x` refers to?
9. Why does `sys.getrefcount(x)` show one more than you expect?
10. What is a reference cycle, and why can reference counting not free it?
11. What does the `gc` module do? What happens after `gc.disable()`?
12. Why should you not rely on `__del__` to release resources?
13. What happens if `__del__` raises an exception?
14. What is a memory leak in Python? Give an example.
15. When is a C++ destructor called?
16. Does Java have destructors? How does Java free memory, and can you force it?

## C. Code: predict the output and write it

17. What does this print?

```python
class Car:
    def __init__(self, model):
        self.model = model

    def __del__(self):
        print("scrapped", self.model)

c1 = Car("Nexon")
c2 = c1
del c1
print("c1 deleted")
del c2
print("end")
```
   (a) scrapped Nexon / c1 deleted / end
   (b) c1 deleted / scrapped Nexon / end
   (c) c1 deleted / end / scrapped Nexon
   (d) c1 deleted / end
18. What does this print (CPython 3.14)?

```python
import sys

class Student:
    pass

s = Student()
team = [s, s]
print(sys.getrefcount(s))
team.clear()
print(sys.getrefcount(s))
```
   (a) 2 then 1
   (b) 3 then 1
   (c) 4 then 2
   (d) 3 then 2
19. What does this print?

```python
class Student:
    def __init__(self, name):
        self.name = name

    def __del__(self):
        print("freed", self.name)

def enrol():
    s = Student("Kabir")
    print("enrolled", s.name)

enrol()
print("back in main")
```
   (a) enrolled Kabir / back in main
   (b) enrolled Kabir / back in main / freed Kabir
   (c) enrolled Kabir / freed Kabir / back in main
   (d) freed Kabir / enrolled Kabir / back in main
20. What does this print?

```python
class Student:
    def __init__(self, name):
        self.name = name

    def __del__(self):
        print("freed", self.name)

s = Student("Aarav")
s = Student("Diya")
print("end")
del s
```
   (a) end / freed Diya
   (b) freed Aarav / end / freed Diya
   (c) end / freed Aarav / freed Diya
   (d) freed Diya / end
21. What does this print?

```python
import gc

class Node:
    def __init__(self, name):
        self.name = name

    def __del__(self):
        print("freed", self.name)

x = Node("x")
y = Node("y")
x.other = y
y.other = x
del x, y
print("A")
gc.collect()
print("B")
```
   (a) freed x / freed y / A / B
   (b) A / freed x / freed y / B
   (c) A / B
   (d) A / B / freed x / freed y
22. What does this C++ program print?

```cpp
#include <iostream>
using namespace std;

struct Box {
    char id;
    Box(char c) : id(c) { cout << id << " "; }
    ~Box() { cout << "~" << id << " "; }
};

int main() {
    Box a('a');
    {
        Box b('b');
    }            // b ends here
    Box* p = new Box('p');
    Box c('c');
    delete p;
    cout << "| ";
}
```
   (a) a b p c | ~c ~p ~b ~a
   (b) a b ~b p c ~p | ~c ~a
   (c) a b ~b p c | ~c ~p ~a
   (d) a b p c ~p | ~c ~b ~a
23. What does this C++ program print?

```cpp
#include <iostream>
using namespace std;

struct Engine {
    Engine() { cout << "Engine "; }
    ~Engine() { cout << "~Engine "; }
};
struct Car {
    Engine e;
    Car() { cout << "Car "; }
    ~Car() { cout << "~Car "; }
};

int main() {
    Car c;
    cout << "| ";
}
```
   (a) Car Engine | ~Engine ~Car
   (b) Engine Car | ~Car ~Engine
   (c) Engine Car | ~Engine ~Car
   (d) Car Engine | ~Car ~Engine
24. Write a `Logger` class with `write(msg)` and `close()`. `write` must raise `ValueError` for an empty message. Use it so that `close()` runs even when a write fails.
25. C++: write a `Student` class whose constructor prints `+name` and whose destructor prints `~name`. Create Aarav, Diya and Kabir in `main` and show the order of destruction.
26. A search box adds every search to a global list `recent`, so the list grows for ever. Change it so that only the last 5 searches are kept.

## D. Differences

27. Constructor vs destructor.
28. The `del` statement vs the `__del__` method.
29. Python `__del__` vs a C++ destructor.
30. Memory management in Python vs Java vs C++.
31. final vs finally vs finalize() in Java. _(Source: GeeksforGeeks Java Interview Questions Q167: "What purpose do the keywords final, finally, and finalize fulfill?"; asked in ISRO CSE 2026 Q72 (section E))_
32. Reference counting vs the cycle collector in CPython.

## E. Exam MCQs (Govt, bank and placement tests)

33. Give the output. _(Source: NIELIT Scientist-B July 2017 (IT), Section B Q40 (GATE Overflow, gateoverflow.in/336395; listed in research R3 §1.8). Code as on the page; the marked answer (2) was checked with g++ 14)_

```cpp
#include <iostream>
using namespace std;

class Base1 {
public:
    ~Base1() { cout << "Base1's destructor" << endl; }
};
class Base2 {
public:
    ~Base2() { cout << "Base2's destructor" << endl; }
};
class Derived : public Base1, public Base2 {
public:
    ~Derived() { cout << "Derived's destructor" << endl; }
};

int main() {
    Derived d;
    return 0;
}
```
   (a) Base1's, then Base2's, then Derived's destructor
   (b) Derived's, then Base2's, then Base1's destructor
   (c) Derived's destructor only
   (d) Compiler dependent
34. What is the theoretical distinction between final, finally, and finalize() in Java? _(Source: ISRO CSE 2026 Q72 (GATE Overflow, gateoverflow.in/559183; research R3 PYQ #6). R3 checked it with javac 21: "finalize() in Object has been deprecated and marked for removal")_
   (a) final is a modifier; finally is an exception completion block; finalize() is a deprecated cleanup method on Object.
   (b) final controls thread visibility; finally manages memory deallocation; finalize() handles lock release.
   (c) final restricts memory allocations; finally guarantees garbage collection; finalize() releases OS file descriptors.
   (d) They are interchangeable syntactic mechanisms used across different editions of the JDK.
35. What does this print? _(Source: Exam pattern P1 in research R3 (constructor/destructor order in inheritance; output checked with g++ 14))_

```cpp
#include <iostream>
using namespace std;

struct A { A() { cout << "A "; } ~A() { cout << "~A "; } };
struct B : A { B() { cout << "B "; } ~B() { cout << "~B "; } };
struct C : B { C() { cout << "C "; } ~C() { cout << "~C "; } };

int main() {
    C obj;
    cout << "| ";
}
```
   (a) C B A | ~A ~B ~C
   (b) A B C | ~A ~B ~C
   (c) A B C | ~C ~B ~A
   (d) C | ~C
36. What does this print? _(Source: Exam pattern P3 in research R3 (virtual destructor; output checked with g++ 14))_

```cpp
#include <iostream>
using namespace std;

struct Base {
    virtual ~Base() { cout << "~Base "; }
};
struct Derived : Base {
    ~Derived() { cout << "~Derived "; }
};

int main() {
    Base* p = new Derived;
    delete p;
}
```
   (a) ~Base
   (b) ~Derived ~Base
   (c) ~Base ~Derived
   (d) Nothing: delete does not call destructors
37. A destructor in C++ is preceded by which symbol? _(Source: Pattern from the Indiabix "Constructors and Destructors" practice page (research R3 §4; its answer key did not load, so the answer was checked with g++))_
   (a) `!` (not)
   (b) `~` (tilde)
   (c) `#` (hash)
   (d) `&` (ampersand)
38. Which statements about C++ destructors are TRUE? I. It has the class name with a `~` in front. II. It can take parameters. III. It has no return type. IV. It is called automatically.
   (a) I, II and III
   (b) I, III and IV
   (c) II, III and IV
   (d) I and II only
39. What happens when you compile this?

```cpp
struct Box {
    ~Box(int x) {}
};

int main() {
    Box b;
}
```
   (a) It compiles; the destructor gets x = 0
   (b) Compile error: destructors may not have parameters
   (c) It compiles, but the destructor is never called
   (d) Run-time error
40. Can a C++ class have a virtual destructor? _(Source: Pattern from the Indiabix "Constructors and Destructors" practice page (research R3 §4; its answer key did not load, so the answer was checked with g++))_
   (a) No, destructors cannot be virtual
   (b) Yes, and a base class used through pointers should have one
   (c) Only if the class has no constructor
   (d) Only in abstract classes
41. In modern Java, what is the recommended way to make sure a file or connection object is closed?
   (a) Override finalize()
   (b) Call System.gc()
   (c) Implement AutoCloseable and use try-with-resources
   (d) Set the reference to null
42. Which standard Python module gives access to the collector that frees reference cycles?
   (a) `sys`
   (b) `gc`
   (c) `weakref`
   (d) `memory`

## F. True or false (common misconceptions)

43. `del x` always calls `x.__del__()` immediately.
   (True / False)
44. Python guarantees that `__del__` runs for every object before the program exits.
   (True / False)
45. Reference counting alone can free two objects that refer to each other.
   (True / False)
46. Java has destructors, just like C++.
   (True / False)
47. In C++, local objects are destroyed in the same order in which they were created.
   (True / False)
48. A program in a garbage-collected language such as Python or Java cannot have a memory leak.
   (True / False)
49. After `gc.disable()`, Python stops freeing all objects.
   (True / False)
50. A C++ destructor can be declared virtual.
   (True / False)


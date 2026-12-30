# Lesson 17 Practice: Types of Inheritance, the Diamond Problem and MRO

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/inheritance-types-mro), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What are the different types of inheritance? Give a real-life example of each. _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q13 "What different types of Inheritance are there?"; InterviewBit "OOPs Interview Questions" (PDF) Q26; Edureka "Top 50 OOPs Interview Questions" Q11; PrepInsta "Top 50+ OOPS Interview Questions" Q21, Q43; Guru99 "50+ OOPs Interview Questions" Q4; Hackr.io "50+ OOP Interview Questions" Q10 (12 of 16 general lists); TCS NQT 2020-21 managerial round "Inheritance and its types." and Infosys DSE 2021 "What are inheritance and its types? explain it with real life examples?" (GeeksforGeeks interview experiences))_
2. What is the difference between multiple and multilevel inheritance? _(Source: Edureka "Top 50 OOPs Interview Questions" Q12 "What is the difference between multiple and multilevel inheritance?"; Unstop "Top 50 OOPs Interview Questions" Q17; PrepInsta "Top 50+ OOPS Interview Questions" Q6; Hackr.io "50+ OOP Interview Questions" Q12 (4 of 16 lists); Infosys Specialist Programmer 2022: "Difference between Multiple and Multi Level Inheritance" (GeeksforGeeks interview experience))_
3. What is multiple inheritance? Does Python support it? _(Source: Simplilearn "OOPs Interview Questions" B2 "What is multiple inheritance?"; Guru99 "50+ OOPs Interview Questions" Q38; Hackr.io "50+ OOP Interview Questions" Q11; Final Round AI "25 Most Common OOPs Interview Questions" Q13; DataCamp "Top OOP Interview Questions" Q37 (5 of 16 general lists); GeeksforGeeks "Python OOP Interview question" Q14; PYnative "Python OOP Interview Questions" Q14 (both Python lists))_
4. What is the diamond problem? How can it be resolved? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q28 "What is the Diamond Problem? How can it be resolved?"; GUVI "Object Oriented Programming Interview Questions" Q21, F6; also on the GeeksforGeeks C++, Hackr.io C++ and GeeksforGeeks Python lists (5 of 25 lists))_
5. Why does Java not support multiple inheritance (of classes)? _(Source: PrepInsta "Top 50+ OOPS Interview Questions" Q40 "Why Java does not support multiple inheritance?"; GUVI "Object Oriented Programming Interview Questions" Q21; GeeksforGeeks "Java Interview Questions and Answers" Q92; Tpoint Tech "300+ Core Java Interview Questions" Q60; upGrad "Java OOPs Interview Questions" I3, C6; HowToDoInJava "Java OOP Interview Questions" Q1.8 (all 4 Java lists))_
6. Does Java support multiple inheritance? If not, how can we achieve it? _(Source: Infosys Specialist Programmer 2022: "Explain Multiple Inheritance. Why is it not supported in Java? In what other way can we achieve it?"; Wipro Elite NTH: "Does Java support multiple inheritance?"; Cognizant GenC Next 2021: "Are multiple inheritances possible in java? Reason" (GeeksforGeeks interview experiences))_
7. Explain Python’s MRO with an example. _(Source: GeeksforGeeks "Python OOP Interview question" Q27 "Explain Python’s MRO with an example."; GeeksforGeeks "Python OOP Interview question" Q15, Q28; PYnative "Python OOP Interview Questions" Q14 (both Python lists); DataCamp "Top OOP Interview Questions" Q50, Q51)_
8. What is hybrid inheritance? _(Source: Edureka "Top 50 OOPs Interview Questions" Q13 "What is hybrid inheritance?"; Unstop "Top 50 OOPs Interview Questions" Q18; PrepInsta "Top 50+ OOPS Interview Questions" Q23 (3 of 16 lists, partly copied from each other))_
9. What is hierarchical inheritance? _(Source: Edureka "Top 50 OOPs Interview Questions" Q14 "What is hierarchical inheritance?"; Unstop "Top 50 OOPs Interview Questions" Q16)_

## B. Concepts

10. How does `super()` work with multiple inheritance? _(Source: the super() question on both Python lists (GeeksforGeeks "Python OOP Interview question" Q12; PYnative "Python OOP Interview Questions" Q8))_
11. In a diamond, why call `super().__init__()` instead of naming the parents (`B.__init__(self)`, `C.__init__(self)`)?
12. What rules decide Python’s MRO? What is C3?
13. In the diamond `D(B, C)`, why does `A` come after `C` in the MRO, and not straight after `B`?
14. When does Python refuse to create a class because of the MRO? Give an example.
15. Does the order of the parent classes in `class Smartphone(Camera, Phone)` matter?
16. Which types of inheritance do Python, Java and C++ support?

## C. Code: predict the output and write it

17. `B` and `C` both override `hello()`. What does this print?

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
   (a) B.hello
   (b) C.hello
   (c) A.hello
   (d) TypeError: hello() is ambiguous
18. The same classes, but the parents are swapped: `class D(C, B)`. What does this print?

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

class D(C, B):
    pass

D().hello()
```
   (a) B.hello
   (b) C.hello
   (c) A.hello
   (d) TypeError: cannot create a consistent MRO
19. `B` does not override `hello()`; `C` does. What does this print?

```python
class A:
    def hello(self):
        print("A.hello")

class B(A):
    pass

class C(A):
    def hello(self):
        print("C.hello")

class D(B, C):
    pass

D().hello()
```
   (a) A.hello
   (b) C.hello
   (c) B.hello
   (d) AttributeError
20. What does this print?

```python
class Device:
    pass

class Camera(Device):
    pass

class Phone(Device):
    pass

class Smartphone(Camera, Phone):
    pass

print([c.__name__ for c in Smartphone.mro()])
```
21. Every class calls `super().__init__()`. What does this print?

```python
class A:
    def __init__(self):
        print("A")

class B(A):
    def __init__(self):
        print("B")
        super().__init__()

class C(A):
    def __init__(self):
        print("C")
        super().__init__()

class D(B, C):
    def __init__(self):
        print("D")
        super().__init__()

D()
```
   (a) D, B, A, C, A (one per line)
   (b) D, B, C, A (one per line)
   (c) D, B, A (one per line)
   (d) A, C, B, D (one per line)
22. The parents are called by name. How many times is "A init" printed?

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
   (a) Once
   (b) Twice
   (c) Never
   (d) Three times
23. What does this print?

```python
class Animal:
    pass

class Dog(Animal):
    pass

try:
    class Puppy(Animal, Dog):
        pass
    print("created")
except TypeError as e:
    print(type(e).__name__, e)
```
   (a) created
   (b) TypeError Cannot create a consistent method resolution order (MRO) for bases Animal, Dog
   (c) TypeError duplicate base class Animal
   (d) Nothing: the class is created silently
24. `B` forgets to call `super().__init__()`. What does this print?

```python
class A:
    def __init__(self):
        print("A")

class B(A):
    def __init__(self):
        print("B")   # no super() call

class C(A):
    def __init__(self):
        print("C")
        super().__init__()

class D(B, C):
    def __init__(self):
        print("D")
        super().__init__()

D()
```
   (a) D, B (one per line)
   (b) D, B, C, A (one per line)
   (c) D, B, A (one per line)
   (d) D, C, A (one per line)
25. Write `Flyer` with `fly()` printing "<name> flies" and `Swimmer` with `swim()` printing "<name> swims", where name is `type(self).__name__`. Write `Duck` inheriting from both, call both methods on a `Duck`, and print the names in the MRO of `Duck`.
26. Write a hierarchical example: `Shape` with `describe()` that prints "<ClassName>: area <area>", and two children `Circle(r)` and `Rectangle(w, h)` that each define `area()` (use 3.14 for pi). Print `Circle(2)` and `Rectangle(3, 4)`.
27. Build the diamond `Person` → `Employee`, `Student` → `Intern(Employee, Student)`. Each `__init__` calls `super().__init__()` first and then prints "<Class> ready". Create an `Intern` and print the names in its MRO. Each class must print once.

## D. Differences

28. Hierarchical vs multiple inheritance?
29. Multiple vs hybrid inheritance?
30. `D.mro()` vs `D.__mro__`?
31. Multiple inheritance in Python vs Java vs C++?
32. Normal vs virtual inheritance in C++?

## E. Exam MCQs (Govt, bank and placement tests)

33. What problem in C++ multiple inheritance is resolved by declaring base classes with `virtual public Base`? _(Source: ISRO CSE 2026 Q21 (GATE Overflow, gateoverflow.in/559234); R3 PYQ #3, checked with g++)_
   (a) Slicing problem
   (b) Dangling pointer generation
   (c) Stack exhaustion
   (d) Diamond problem
34. Which of the following is NOT true (C++)? _(Source: UGC NET CS January 2025, Paper 2 Q21 (GATE Overflow, gateoverflow.in/485968); options shortened; R3 PYQ #18, checked with g++)_
   (a) A static data member is shared by all objects of the class
   (b) A friend function can be called without an object
   (c) The scope resolution operator :: can be overloaded
   (d) A virtual base class removes duplicate copies of the base in multiple inheritance
35. `B` and `C` pass different values to the virtual base `A`. What does this print? _(Source: Exam pattern P8 in research R3 (diamond / virtual base and who constructs it); output checked with g++ 14)_

```cpp
#include <iostream>
using namespace std;

struct A {
    A(int n) { cout << "A" << n << " "; }
};
struct B : virtual A {
    B() : A(1) { cout << "B "; }
};
struct C : virtual A {
    C() : A(2) { cout << "C "; }
};
struct D : B, C {
    D() : A(3) { cout << "D"; }
};

int main() {
    D d;
}
```
   (a) A1 B A2 C D
   (b) A1 B C D
   (c) A3 B C D
   (d) A1 A2 A3 B C D
36. No `virtual` here. What does this C++ program print?

```cpp
#include <iostream>
using namespace std;

struct Device {
    Device() { cout << "Device "; }
};
struct Camera : Device {
    Camera() { cout << "Camera "; }
};
struct Phone : Device {
    Phone() { cout << "Phone "; }
};
struct Smartphone : Camera, Phone {
    Smartphone() { cout << "Smartphone"; }
};

int main() {
    Smartphone s;
}
```
   (a) Device Camera Phone Smartphone
   (b) Device Camera Device Phone Smartphone
   (c) Smartphone Phone Camera Device
   (d) Compile error: Device is ambiguous
37. Both `B` and `C` override `hello()`, and both inherit `A` virtually. What happens when you compile this?

```cpp
#include <iostream>
using namespace std;

struct A { void hello() { cout << "A"; } };
struct B : virtual A {
    void hello() { cout << "B"; }
};
struct C : virtual A {
    void hello() { cout << "C"; }
};
struct D : B, C { };

int main() {
    D d;
    d.hello();
}
```
   (a) It prints B
   (b) It prints C
   (c) It prints A
   (d) Compile error: request for member hello is ambiguous
38. In C++, `class B : public A {};`, `class C : public A {};`, `class D : public B, public C {};`. How many `A` subobjects does a `D` object contain?
   (a) 0
   (b) 1
   (c) 2
   (d) 3
39. In C++, `class C : public A, public B { };` is an example of:
   (a) Multilevel inheritance
   (b) Multiple inheritance
   (c) Hierarchical inheritance
   (d) Single inheritance
40. In C++, `class B : public A {};` and `class C : public B {};` together show:
   (a) Multiple inheritance
   (b) Hierarchical inheritance
   (c) Multilevel inheritance
   (d) Hybrid inheritance
41. Hybrid inheritance is:
   (a) A class derived from two base classes
   (b) A combination of two or more types of inheritance
   (c) A chain of three or more classes
   (d) Inheritance from an interface only
42. What happens when you compile this Java program? _(Source: checked with javac 21)_

```java
class B { }
class C { }
class D extends B, C { }

public class Main {
    public static void main(String[] args) {
        System.out.println("ok");
    }
}
```
   (a) It prints ok
   (b) Compile error: a class can extend only one class
   (c) It compiles; D inherits from B only
   (d) Run-time error
43. Java supports multiple inheritance of type through: _(Source: Oracle Java tutorial, "Multiple Inheritance of State, Implementation, and Type")_
   (a) abstract classes
   (b) interfaces
   (c) inner classes
   (d) the final keyword
44. Two interfaces give the same default method. What happens when you compile this? _(Source: checked with javac 21: "inherits unrelated defaults")_

```java
interface Camera {
    default void describe() {
        System.out.println("Camera");
    }
}
interface Phone {
    default void describe() {
        System.out.println("Phone");
    }
}
class Smartphone implements Camera, Phone { }

public class Main {
    public static void main(String[] args) {
        new Smartphone().describe();
    }
}
```
   (a) It prints Camera (the first interface listed)
   (b) It prints Phone
   (c) Compile error: Smartphone inherits unrelated defaults for describe()
   (d) It prints Camera and Phone
45. Which type of inheritance is NOT possible between Java classes?
   (a) Single
   (b) Multilevel
   (c) Hierarchical
   (d) Multiple

## F. True or false (common misconceptions)

46. Java supports multiple inheritance of classes.
   (True / False)
47. A Java class can implement more than one interface.
   (True / False)
48. In Python, `super()` always calls the parent class of the class where it is written.
   (True / False)
49. Every Python 3 class has `object` at the end of its MRO.
   (True / False)
50. For `class D(B, C)`, where `B` and `C` inherit from `A`, the MRO is D, B, A, C.
   (True / False)
51. Multilevel inheritance means one class has many parents.
   (True / False)
52. In C++, virtual inheritance is the same thing as a virtual function.
   (True / False)
53. Swapping the parents in `class D(B, C)` to `class D(C, B)` can change which method runs.
   (True / False)
54. `D().mro()` returns the MRO of `D`.
   (True / False)


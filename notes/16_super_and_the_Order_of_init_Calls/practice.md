# Lesson 16 Practice: super() and the Order of __init__ Calls

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/super-function), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is the function of the super keyword? What does `super()` do in Python? _(Source: Simplilearn "OOPs Interview Questions" B6 "What is the function of a super keyword?"; GUVI "Object Oriented Programming Interview Questions" Q8; Hackr.io "50+ OOP Interview Questions" Q53; SoftwareTestingHelp "Top 30+ OOPS Interview Questions" Q19; Final Round AI "25 Most Common OOPs Interview Questions" Q16 (5 of 16 general lists); GeeksforGeeks "Python OOP Interview question" Q12; PYnative "Python OOP Interview Questions" Q8 (both Python lists))_
2. Explain the `super` keyword in Java. What are its uses? _(Source: HCLTech GET interview, 2023 (GeeksforGeeks interview experience): "Super function in Java"; GeeksforGeeks "Java Interview Questions and Answers" Q168; Tpoint Tech "300+ Core Java Interview Questions" Q65–Q70; HowToDoInJava "Java OOP Interview Questions" Q2.3 (3 of 4 Java lists))_
3. What is constructor chaining? _(Source: Tpoint Tech "Top 40 OOPs Interview Questions" Q25 "What is constructor chaining?"; GeeksforGeeks "Java Interview Questions and Answers" Q168; Tpoint Tech "300+ Core Java Interview Questions" Q55, Q66; HowToDoInJava "Java OOP Interview Questions" Q2.3)_

## B. Concepts

4. How do you call the parent class’s `__init__` from a child class in Python? _(Source: the super() question on both Python lists (GeeksforGeeks "Python OOP Interview question" Q12; PYnative "Python OOP Interview Questions" Q8))_
5. Why must a child’s `__init__` call the parent’s `__init__`?
6. What happens if you forget `super().__init__(...)` in the child’s `__init__`? When does the error appear?
7. Does `super().__init__(name)` create a separate `Animal` object inside the dog?
8. In Python, must `super().__init__()` be the first line of the child’s `__init__`?
9. Why is `super().__init__(name)` preferred to `Animal.__init__(self, name)`?
10. With multiple inheritance, does `super()` always mean the parent class?
11. When does a child class not need an `__init__` (and so no `super()` call) at all?

## C. Code: predict the output and write it

12. Each `__init__` calls `super().__init__()` first. What does this print?

```python
class A:
    def __init__(self):
        print("A")

class B(A):
    def __init__(self):
        super().__init__()
        print("B")

class C(B):
    def __init__(self):
        super().__init__()
        print("C")

C()
```
   (a) A, B, C (one per line)
   (b) C, B, A (one per line)
   (c) C only
   (d) A and C only
13. Now each child prints before calling `super().__init__()`. What does this print?

```python
class A:
    def __init__(self):
        print("A")

class B(A):
    def __init__(self):
        print("B")
        super().__init__()

class C(B):
    def __init__(self):
        print("C")
        super().__init__()

C()
```
   (a) A, B, C (one per line)
   (b) C, B, A (one per line)
   (c) C only
   (d) B, C, A (one per line)
14. What does this print?

```python
class Animal:
    def __init__(self):
        print("Animal")

class Dog(Animal):
    def __init__(self):
        print("start Dog")
        super().__init__()
        print("end Dog")

Dog()
```
15. `Puppy` has no `__init__` of its own. What does this print?

```python
class Animal:
    def __init__(self, name):
        print("Animal init")
        self.name = name

class Dog(Animal):
    def __init__(self, name, breed):
        print("Dog init")
        super().__init__(name)
        self.breed = breed

class Puppy(Dog):
    pass

p = Puppy("Tommy", "Pug")
print(p.name, p.breed)
```
   (a) Animal init, Dog init, Tommy Pug
   (b) Dog init, Animal init, Tommy Pug
   (c) TypeError: Puppy() takes no arguments
   (d) Dog init, Tommy Pug
16. The child forgets `super().__init__()`. What does this print?

```python
class Employee:
    def __init__(self, name):
        self.name = name

class Manager(Employee):
    def __init__(self, name, team):
        self.team = team

m = Manager("Diya", 5)
print(m.team)
try:
    print(m.name)
except AttributeError as e:
    print("Error:", e)
```
   (a) 5, then Diya
   (b) 5, then Error: 'Manager' object has no attribute 'name'
   (c) TypeError when Manager("Diya", 5) runs
   (d) 5, then None
17. The child sets `sound`, then calls the parent. What does this print?

```python
class Animal:
    def __init__(self):
        self.sound = "..."

class Dog(Animal):
    def __init__(self):
        self.sound = "Woof"
        super().__init__()

print(Dog().sound)
```
   (a) Woof
   (b) ...
   (c) Woof...
   (d) AttributeError
18. What does this print?

```python
class Shape:
    def describe(self):
        return "a shape"

class Circle(Shape):
    def describe(self):
        return super().describe() + ", round"

print(Circle().describe())
print(Shape().describe())
```
   (a) a shape, round, then a shape
   (b) a shape, round, then a shape, round
   (c) , round, then a shape
   (d) RecursionError
19. What does this print?

```python
class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name):
        super().__init__(self, name)

try:
    Dog("Tommy")
except TypeError as e:
    print(type(e).__name__, e)
```
   (a) Nothing: the dog is created
   (b) TypeError Animal.__init__() takes 2 positional arguments but 3 were given
   (c) TypeError Animal.__init__() missing 1 required positional argument: 'name'
   (d) AttributeError 'Dog' object has no attribute 'name'
20. Write `Employee(name, salary)` with a method `show()` that prints "<name>: Rs.<salary>". Write `Manager(name, salary, team)` that calls the parent’s `__init__` with `super()`, stores `team`, and extends `show()` with `super()` to also print "Team size: <team>".
21. Write a three-level chain `Vehicle(brand)` → `Car(brand, doors)` → `ElectricCar(brand, doors, range_km)`. Each `__init__` calls `super().__init__(...)` first, sets its own attribute and prints "<Class> ready". Create `ElectricCar("Tata", 4, 315)` and print its three attributes.
22. Write `Rectangle(width, height)` with `area()`, and a child `Square(side)` whose `__init__` uses `super()` so that a square is a rectangle with equal sides. Print the width, height and area of `Square(5)`.

## D. Differences

23. `super().__init__(...)` vs `Parent.__init__(self, ...)`: what is the difference?
24. What is the difference between `this` and `super` in Java? _(Source: Tpoint Tech "300+ Core Java Interview Questions" Q68, Q70 and HowToDoInJava "Java OOP Interview Questions" Q2.3 (headings counted for both this and super in R2 §4.1))_
25. How do Python, Java and C++ call the parent’s constructor, and in what order do the constructors run?
26. Overriding a method vs extending it with `super()`: what is the difference?

## E. Exam MCQs (Govt, bank and placement tests)

27. Which statements about C++ constructors are CORRECT? I. A constructor is called automatically. II. A constructor has no return type. III. A constructor is not inherited, though a derived class can call the base class constructor. IV. A constructor can be virtual. _(Source: UGC NET CS December 2023 Paper 2 Q48 (GATE Overflow, gateoverflow.in/485236); R3 PYQ #21, checked with g++)_
   (a) I, II and IV only
   (b) I, II and III only
   (c) II, III and IV only
   (d) I, III and IV only
28. What does this Java program print? _(Source: Exam pattern P16 in research R3 (Java constructor chaining; output checked with Java 21))_

```java
class A {
    A() { System.out.print("A "); }
}
class B extends A {
    B() { System.out.print("B "); }
}
class C extends B {
    C() { System.out.print("C "); }
}
public class Main {
    public static void main(String[] args) {
        new C();
    }
}
```
   (a) C B A
   (b) A B C
   (c) C
   (d) Compile error: B and C do not call super()
29. What does this Java program print?

```java
class A {
    A(int x) { System.out.print("A" + x + " "); }
}
class B extends A {
    B(int x) {
        super(x + 1);
        System.out.print("B" + x + " ");
    }
}
class C extends B {
    C() {
        super(5);
        System.out.print("C");
    }
}
public class Main {
    public static void main(String[] args) {
        new C();
    }
}
```
   (a) C B5 A6
   (b) A5 B5 C
   (c) A6 B5 C
   (d) A6 B6 C
30. What happens when you compile this Java program? _(Source: Oracle Java tutorial, "Using the Keyword super"; checked with javac 21)_

```java
class Animal {
    Animal(String n) { }
}
class Dog extends Animal {
    Dog(String n) {
        System.out.println(n);
        super(n);
    }
}
public class Main {
    public static void main(String[] args) { }
}
```
   (a) It compiles; the name is printed before Animal is built
   (b) Compile error: call to super must be first statement in constructor
   (c) It compiles, but Animal’s constructor never runs
   (d) Run-time error
31. What happens when you compile this Java program? _(Source: Oracle Java tutorial, "Using the Keyword super" (the compiler inserts super()); checked with javac 21)_

```java
class Animal {
    String name;
    Animal(String n) { name = n; }
}
class Dog extends Animal {
    Dog(String n) {
        name = n;
    }
}
public class Main {
    public static void main(String[] args) { }
}
```
   (a) It compiles: Dog sets name itself
   (b) Compile error: Animal has no no-argument constructor for the implicit super()
   (c) It compiles, but name stays null
   (d) Compile error: name is private
32. What does this C++ program print? _(Source: Exam pattern P1 in research R3 (C++ constructor/destructor order); output checked with g++ 14)_

```cpp
#include <iostream>
using namespace std;

struct Animal {
    Animal(int n) { cout << "Animal" << n << " "; }
    ~Animal() { cout << "~Animal "; }
};
struct Dog : Animal {
    Dog() : Animal(4) { cout << "Dog "; }
    ~Dog() { cout << "~Dog "; }
};

int main() {
    Dog d;
    cout << "| ";
}
```
   (a) Dog Animal4 | ~Animal ~Dog
   (b) Animal4 Dog | ~Animal ~Dog
   (c) Animal4 Dog | ~Dog ~Animal
   (d) Dog | ~Dog
33. What happens when you compile this C++ program? _(Source: cppreference "Constructors and member initializer lists" (a base that cannot be default-initialized must be given an initializer); checked with g++ 14)_

```cpp
#include <iostream>
using namespace std;

struct Animal {
    Animal(int legs) { cout << legs; }
};
struct Dog : Animal {
    Dog() { cout << "Dog"; }
};

int main() {
    Dog d;
}
```
   (a) It prints Dog
   (b) It prints 0Dog
   (c) Compile error: no matching function for call to Animal::Animal()
   (d) It prints Dog, then calls Animal(int) at the end
34. In a Java constructor, where must an explicit call `super(...)` be written?
   (a) Anywhere in the constructor
   (b) As the first statement
   (c) As the last statement
   (d) Only in the main method
35. Can one Java constructor call both `this(...)` and `super(...)`? _(Source: checked with javac 21: "call to this must be first statement in constructor")_
   (a) Yes, in any order
   (b) Yes, but super(...) must come first
   (c) No: each must be the first statement, so only one is allowed
   (d) Only in an abstract class
36. In Python, which line correctly runs the parent’s `__init__` from `Dog.__init__(self, name, breed)`?
   (a) super.__init__(name)
   (b) super().__init__(name)
   (c) super().__init__(self, name)
   (d) Animal.__init__(name)

## F. True or false (common misconceptions)

37. `super().__init__()` creates a separate parent object inside the child object.
   (True / False)
38. In Python, `super().__init__()` must be the first statement of `__init__`.
   (True / False)
39. In Java (up to Java 24, and in exams), `super(...)` must be the first statement of a constructor.
   (True / False)
40. If a Java constructor does not call `super(...)`, the compiler inserts a call to the parent’s no-argument constructor.
   (True / False)
41. Forgetting `super().__init__()` in a child’s `__init__` raises an error as soon as the object is created.
   (True / False)
42. A child class with no `__init__` of its own still runs the parent’s `__init__` when an object is created.
   (True / False)
43. In C++, the body of the derived class’s constructor runs before the base class’s constructor.
   (True / False)
44. `super().__init__(self, name)` is the correct way to pass `self` to the parent.
   (True / False)
45. With single inheritance, `super()` refers to the parent class.
   (True / False)


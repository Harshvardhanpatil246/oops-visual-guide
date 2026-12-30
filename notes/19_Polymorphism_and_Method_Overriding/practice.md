# Lesson 19 Practice: Polymorphism and Method Overriding

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/polymorphism-overriding), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is polymorphism? _(Source: GeeksforGeeks "OOP Interview Questions" Q9 "What is Polymorphism? and types of Polymorphism?"; Edureka "Top 50 OOPs Interview Questions" Q18; Hackr.io "50+ OOP Interview Questions" Q15; Final Round AI "25 Most Common OOPs Interview Questions" Q7 (14 of 16 general lists); GeeksforGeeks "Python OOP Interview question" Q10; PYnative "Python OOP Interview Questions" Q11; TCS Ninja interview (PrepInsta interview experience, account P8b): "What is polymorphism?")_
2. Give a real-life example of polymorphism. _(Source: TCS NQT interview, 2020-21 (GeeksforGeeks interview experience): "Definition of Polymorphism with real-life examples."; 7 of 10 companies asked for a real-life example with OOP answers (research R1))_
3. What are the types of polymorphism? _(Source: Wipro Elite NTH interview, 2021 (GeeksforGeeks): "Explain the types of polymorphism."; Cognizant GenC Next interview, 2021: "Type of Polymorphism with example"; Hexaware GET interview, 2024: "Explain Polymorphism. What are its types? Explain both the types.")_
4. What is method overriding? _(Source: Edureka "Top 50 OOPs Interview Questions" Q22 "What is method overriding?"; Unstop "Top 50 OOPs Interview Questions" Q41; GUVI "Object Oriented Programming Interview Questions" Q15; Hackr.io "50+ OOP Interview Questions" Q18; SoftwareTestingHelp "Top 30+ OOPS Interview Questions" Q24; Final Round AI "25 Most Common OOPs Interview Questions" Q6; DataCamp "Top Object-Oriented Programming Interview Questions" Q19 (7 of 16 general lists); GeeksforGeeks "Java Interview Questions and Answers" Q103; Tpoint Tech "300+ Core Java Interview Questions" Q78 (4 of 4 Java lists))_
5. What is run-time polymorphism (dynamic method dispatch)? _(Source: the compile-time vs run-time polymorphism question on 12 of 16 general lists (GeeksforGeeks "OOP Interview Questions" Q9; InterviewBit OOPs Interview Questions (PDF copy) Q13); "dynamic method dispatch" is in the VTU BCS306A and Anna University CS3391 syllabi (research R4))_
6. What is the difference between method overloading and method overriding? (short answer) _(Source: GeeksforGeeks "OOP Interview Questions" Q11 "What is the difference between overloading and overriding?" (12 of 16 general lists); Infosys Specialist Programmer interview, 2022: "Explain the method of overriding and overloading."; Wipro Elite NTH, 2021 and Cognizant GenC Next, 2021 (GeeksforGeeks))_
7. Explain polymorphism in Java with a small program. _(Source: HCLTech GET interview, 2023 (GeeksforGeeks interview experience): "Explanation of Polymorphism in Java")_

## B. Concepts

8. Can we override a static method in Java? _(Source: GeeksforGeeks "Java Interview Questions and Answers" Q105; Tpoint Tech "300+ Core Java Interview Questions" Q79 "Can we override the static method?"; upGrad "Java OOPs Interview Questions" I6 (3 of 4 Java lists))_
9. Can we change the access modifier (scope) of an overridden method in Java? _(Source: GeeksforGeeks "Java Interview Questions and Answers" Q110 = Tpoint Tech "300+ Core Java Interview Questions" Q84 "Can we change the scope of the overridden method in the subclass?"; HowToDoInJava "Java OOP Interview Questions" Q3.6)_
10. Can we override a private method in Java? _(Source: Tpoint Tech "300+ Core Java Interview Questions" Q83 "Can we override the private methods?"; GeeksforGeeks "Java Interview Questions and Answers" Q109)_
11. Can we override an overloaded method in Java? _(Source: Tpoint Tech "300+ Core Java Interview Questions" Q81 "Can we override the overloaded method?"; GeeksforGeeks "Java Interview Questions and Answers" Q106)_
12. What is a covariant return type? _(Source: Covariant return type is asked on GUVI, DataCamp, GeeksforGeeks Java and Tpoint Tech Core Java lists (research R2 §5); Oracle "Overriding and Hiding Methods")_
13. Can a constructor be overridden? Can a final method be overridden?
14. What does `@Override` do in Java? Is it required?
15. How does Python decide which `speak()` runs in `a.speak()`?
16. Why is polymorphism useful? What does it replace?
17. After `Dog` overrides `speak()`, what does `Animal().speak()` return?
18. In Python, does a child method need the same parameters to override the parent’s?
19. Is writing your own `__str__` an example of overriding?

## C. Code: predict the output and write it

20. `Cow` does not override `speak()`. What does this print?

```python
class Animal:
    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return "Woof"

class Cow(Animal):
    pass

for a in [Dog(), Cow(), Animal()]:
    print(a.speak())
```
   (a) Woof, ..., ... (one per line)
   (b) Woof, Moo, ...
   (c) Woof, then AttributeError
   (d) ..., ..., ...
21. A parent method calls a method that the child overrides. What does this print?

```python
class Shape:
    def area(self):
        return 0

    def report(self):
        print("Area:", self.area())

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side ** 2

Square(3).report()
Shape().report()
```
   (a) Area: 0, then Area: 0
   (b) Area: 9, then Area: 0
   (c) Area: 9, then Area: 9
   (d) AttributeError: side
22. Three levels. What does this print?

```python
class Animal:
    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return "Woof"

class Puppy(Dog):
    pass

class Husky(Dog):
    def speak(self):
        return "Awoo"

for a in [Puppy(), Husky(), Dog()]:
    print(a.speak())
```
   (a) ..., Awoo, Woof
   (b) Woof, Awoo, Woof
   (c) Woof, Woof, Woof
   (d) Awoo, Awoo, Woof
23. What does this print?

```python
class Notifier:
    def send(self, msg):
        return f"[{msg}]"

class SMS(Notifier):
    def send(self, msg):
        return "SMS " + super().send(msg)

print(SMS().send("OTP 4821"))
```
   (a) SMS OTP 4821
   (b) [OTP 4821]
   (c) SMS [OTP 4821]
   (d) RecursionError
24. What does this print?

```python
class Payment:
    def pay(self, amt):
        return f"Paid Rs.{amt}"

class UPI(Payment):
    def Pay(self, amt):
        return f"UPI Rs.{amt}"

print(UPI().pay(100))
```
   (a) UPI Rs.100
   (b) Paid Rs.100
   (c) AttributeError
   (d) TypeError
25. `Circle` changes the parameters of `area()`. What does this print?

```python
class Shape:
    def area(self):
        return 0

class Circle(Shape):
    def area(self, r):
        return 3 * r * r

shapes = [Shape(), Circle()]
try:
    for s in shapes:
        print(s.area())
except TypeError:
    print("TypeError")
```
   (a) 0, then 0
   (b) 0, then TypeError
   (c) TypeError only
   (d) 0, then 3
26. A class attribute is overridden. What does this print?

```python
class Animal:
    sound = "..."

    def speak(self):
        return self.sound * 2

class Dog(Animal):
    sound = "Woof"

print(Dog().speak(), Animal().speak())
```
27. Only `Topper` overrides `__str__`. What does this print?

```python
class Student:
    def __init__(self, name):
        self.name = name

class Topper(Student):
    def __str__(self):
        return f"Topper {self.name}"

print(Topper("Diya"))
s = Student("Kabir")
print(str(s).startswith("<__main__.Student"))
```
   (a) Topper Diya, then True
   (b) Topper Diya, then False
   (c) <__main__.Topper ...>, then True
   (d) Diya, then Kabir
28. Write `Shape` with `area()` returning 0, and children `Square(side)` and `Triangle(base, height)` that override it. Put `Square(4)`, `Triangle(6, 3)` and `Square(2)` in a list, print each class name with its area, then the total. _(Source: DataCamp "Top Object-Oriented Programming Interview Questions" Q63 "Implement a shape hierarchy" (research R4))_
29. Write `Employee(name, salary)` with `pay()` returning the salary. `Intern` overrides `pay()` to return a fixed stipend of 15000. `Manager` extends `pay()` with `super()` to add 10000. Print each name with its pay for Aarav (40000), Kabir (intern) and Diya (manager, 60000), then the total payroll. _(Source: DataCamp "Top Object-Oriented Programming Interview Questions" Q62 "Model employees with different compensation rules" (research R4))_
30. Write a `Notification` class with `send(msg)` and three children, `Email`, `SMS` and `Push`, that each override it to print "<Type>: <msg>". Write `notify_all(channels, msg)` that sends one message through every channel, and call it with all three.

## D. Differences

31. Method hiding vs method overriding in Java? _(Source: GUVI "Object Oriented Programming Interview Questions" Q26 "What is method hiding, and how is it different from method overriding?"; Oracle "Overriding and Hiding Methods"; exam pattern P15 in research R3)_
32. Reference type vs object type: which one decides the overridden method in Java?
33. Type checks with `if` and `elif` vs polymorphism: what is the difference?

## E. Exam MCQs (Govt, bank and placement tests)

34. Match List I with List II. List I: A. Method overloading, B. Early binding, C. Method overriding, D. Late binding. List II: I. Slow, done at run time; II. Fast, done at compile time; III. Compile-time polymorphism; IV. Run-time polymorphism. _(Source: UGC NET CS June 2025 Paper 2 Q79 (GATE Overflow, gateoverflow.in/486061); R3 PYQ #17: the GO key was unclear, R3 checked option 1)_
   (a) A-III, B-II, C-I, D-IV
   (b) A-IV, B-II, C-III, D-I
   (c) A-III, B-I, C-IV, D-II
   (d) A-IV, B-I, C-III, D-II
35. Compile-time polymorphism in C++ is mainly achieved using ___ and ___. _(Source: SEBI Grade A (IT) 2025, Phase II sample question (official SEBI PDF, no key printed); R3 PYQ #25, checked with g++)_
   (a) Inheritance and pointers
   (b) Virtual functions and inheritance
   (c) Function overloading and operator overloading
   (d) Dynamic binding and base class references
   (e) Constructors and destructors
36. Which of the following are essential features of an object-oriented programming language? (i) Abstraction and encapsulation (ii) Strictly-typedness (iii) Type-safe property coupled with sub-type rule (iv) Polymorphism in the presence of inheritance _(Source: GATE CSE 2005 (GATE Overflow, gateoverflow.in/1346; tagged non-gatecse, practice only); R3 PYQ #1)_
   (a) (i) and (ii) only
   (b) (i) and (iv) only
   (c) (i), (ii) and (iv) only
   (d) (i), (iii) and (iv) only
37. Which statement about method binding in Java is correct? _(Source: IBPS SO IT Officer Mains, 2025 cycle Q23 (Adda247 memory-based PDF); R3 PYQ #34, checked with a Java demo. The full options were not recorded in R3)_
38. What does this Java program print? _(Source: Exam pattern P15 in research R3 (Java static hiding vs overriding vs field hiding); output checked with Java 21)_

```java
class P {
    int x = 10;
    static void who() { System.out.println("P.who"); }
    void me() { System.out.println("P.me"); }
}
class Q extends P {
    int x = 20;
    static void who() { System.out.println("Q.who"); }
    @Override
    void me() { System.out.println("Q.me"); }
}
public class Main {
    public static void main(String[] args) {
        P r = new Q();
        r.who();
        r.me();
        System.out.println(r.x);
    }
}
```
   (a) Q.who, Q.me, 20
   (b) P.who, Q.me, 10
   (c) P.who, P.me, 10
   (d) Q.who, Q.me, 10
39. What does this C++ program print? _(Source: Exam pattern P2 in research R3 (virtual vs non-virtual call through a base pointer); output checked with g++ 14)_

```cpp
#include <iostream>
using namespace std;

struct Base {
    void show() { cout << "Base::show "; }
    virtual void vshow() { cout << "Base::vshow "; }
};
struct Derived : Base {
    void show() { cout << "Derived::show "; }
    void vshow() override { cout << "Derived::vshow "; }
};

int main() {
    Derived d;
    Base* p = &d;
    p->show();
    p->vshow();
}
```
   (a) Derived::show Derived::vshow
   (b) Base::show Base::vshow
   (c) Base::show Derived::vshow
   (d) Derived::show Base::vshow
40. What does this Java program print?

```java
class Animal {
    void speak() { System.out.println("..."); }
}
class Dog extends Animal {
    @Override
    void speak() { System.out.println("Woof"); }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.speak();
    }
}
```
   (a) ...
   (b) Woof
   (c) Compile error: a is an Animal
   (d) ClassCastException
41. What happens when you compile this Java program? _(Source: Oracle "Overriding and Hiding Methods" (access rule); checked with javac 21)_

```java
class Animal {
    public void speak() { }
}
class Dog extends Animal {
    @Override
    protected void speak() { }
}
public class Main {
    public static void main(String[] args) { }
}
```
   (a) It compiles
   (b) Compile error: attempting to assign weaker access privileges
   (c) It compiles, but Dog.speak() is never called
   (d) Compile error: @Override not allowed on protected methods
42. What happens when you compile this Java program? _(Source: JLS SE 21 §8.2 (private members are not inherited); checked with javac 21)_

```java
class Animal {
    private void speak() { }
}
class Dog extends Animal {
    @Override
    void speak() { }
}
public class Main {
    public static void main(String[] args) { }
}
```
   (a) It compiles: Dog overrides speak()
   (b) Compile error: method does not override or implement a method from a supertype
   (c) Compile error: speak() is private
   (d) It compiles, with a warning
43. Which of these gives run-time polymorphism?
   (a) Method overloading
   (b) Operator overloading
   (c) Method overriding
   (d) Constructor overloading
44. In Java, which kind of method can be overridden in a subclass?
   (a) A final method
   (b) A static method
   (c) A private method
   (d) A protected instance method
45. The word "polymorphism" means:
   (a) Many classes
   (b) Many forms
   (c) Many objects
   (d) Many parents

## F. True or false (common misconceptions)

46. Method overriding needs inheritance: the method must come from a parent class.
   (True / False)
47. When `Dog` overrides `speak()`, `Animal.speak()` is changed for all objects.
   (True / False)
48. In Python, a child method overrides the parent’s only if the parameters are the same.
   (True / False)
49. In `for a in animals: a.speak()`, Python decides which `speak()` to run while the program runs.
   (True / False)
50. Static methods in Java can be overridden.
   (True / False)
51. In Java, an overriding method may change a public method to protected.
   (True / False)
52. In Java, a method must be marked `@Override` to override a parent method.
   (True / False)
53. In `Animal a = new Dog();`, the object becomes an `Animal`, so `a.speak()` runs `Animal.speak()`.
   (True / False)


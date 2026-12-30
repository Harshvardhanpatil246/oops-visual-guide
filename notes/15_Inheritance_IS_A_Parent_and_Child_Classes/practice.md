# Lesson 15 Practice: Inheritance: IS-A, Parent and Child Classes

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/inheritance), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is inheritance? What is its purpose? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q8; InterviewBit "OOPs Interview Questions" (PDF) Q15, Q24; Edureka "Top 50 OOPs Interview Questions" Q10; PrepInsta "Top 50+ OOPS Interview Questions" Q13; DataCamp "Top OOP Interview Questions" Q17 (14 of 16 general lists; also all 3 C++ and both Python lists))_
2. Explain inheritance with a real-life example. _(Source: Infosys Digital Specialist Engineer interview, 2021 (GeeksforGeeks interview experience): "What are inheritance and its types? explain it with real life examples?"; interviewers at 7 of the 10 companies researched asked for real-life examples (R1))_
3. Are there any limitations of inheritance? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q12 "Are there any limitations on Inheritance?"; InterviewBit "OOPs Interview Questions" (PDF) Q25; Tpoint Tech "Top 40 OOPs Interview Questions" Q26; Edureka "Top 50 OOPs Interview Questions" Q15; PrepInsta "Top 50+ OOPS Interview Questions" Q36; DataCamp "Top OOP Interview Questions" Q20 (11 of 16 lists))_
4. What is a superclass? _(Source: InterviewBit "OOPs Interview Questions" (PDF) Q28 "Define a superclass?"; Unstop "Top 50 OOPs Interview Questions" Q20; Edureka "Top 50 OOPs Interview Questions" Q16; PrepInsta "Top 50+ OOPS Interview Questions" Q7; Indeed India "Top 50 OOPs Interview Questions" L36 (8 of 16 lists))_
5. What is a subclass? _(Source: InterviewBit "OOPs Interview Questions" (PDF) Q27 "What is a subclass?"; Unstop "Top 50 OOPs Interview Questions" Q19; Edureka "Top 50 OOPs Interview Questions" Q17; Indeed India "Top 50 OOPs Interview Questions" L35 (7 of 16 lists))_
6. What is the difference between a base class and a superclass? _(Source: Tpoint Tech "Top 40 OOPs Interview Questions" Q34; Simplilearn "OOPs Interview Questions" A9 (same wording); Guru99 "50+ OOPs Interview Questions" Q43; SoftwareTestingHelp "Top 30+ OOPS Interview Questions" Q28; DataCamp "Top OOP Interview Questions" Q18 (5 of 16 lists))_
7. Is it possible for a class to inherit the constructor of its base class? _(Source: Tpoint Tech "Top 40 OOPs Interview Questions" Q20 "Is it possible for a class to inherit the constructor of its base class?" (also on 2 Java lists))_
8. What is the difference between an "is-a" and a "has-a" relationship? _(Source: DataCamp "Top OOP Interview Questions" Q34 "What is the difference between an “is-a” and a “has-a” relationship?" (also on 2 Java lists))_

## B. Concepts

9. Which class is the superclass of all classes, in Java and in Python? _(Source: Tpoint Tech "300+ Core Java Interview Questions" Q59: "Which class is the superclass for all the classes?")_
10. In Python, how do you make `Dog` a child of `Animal`, and what does `Dog` then have?
11. Explain step by step what Python does for `d.eat()` when `d` is a `Dog` and `eat()` is defined only in `Animal`.
12. Why does a fix to a method in the parent class reach every child class at once?
13. What happens to a private attribute such as `self.__chip` of the parent inside a child class?
14. If a child class defines its own `__init__`, does the parent’s `__init__` still run?
15. People say "a child class inherits from its parent, like children from their parents". What does this family picture get wrong?
16. A developer writes `class Car(Engine):` so that `Car` can reuse `start()`. What is wrong, and what is better?

## C. Code: predict the output and write it

17. What does this program print?

```python
class Vehicle:
    def __init__(self, brand):
        self.brand = brand

    def start(self):
        print(self.brand, "starts")

class Car(Vehicle):
    def open_boot(self):
        print("Boot open")

c = Car("Tata")
c.start()
c.open_boot()
```
   (a) Tata starts, then Boot open
   (b) Only Boot open
   (c) TypeError: Car() takes no arguments
   (d) AttributeError: Car has no start()
18. What does this print?

```python
class Animal:
    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return "Woof"

class Cat(Animal):
    pass

for pet in [Dog(), Cat(), Animal()]:
    print(pet.speak())
```
   (a) Woof, ..., ... (one per line)
   (b) ..., ..., ... (one per line)
   (c) Woof, Woof, ... (one per line)
   (d) An error: Cat has no speak()
19. A parent method calls another method that the child overrides. What does this print?

```python
class Animal:
    def intro(self):
        print("I say", self.sound())

    def sound(self):
        return "..."

class Dog(Animal):
    def sound(self):
        return "Woof"

Dog().intro()
Animal().intro()
```
   (a) I say ..., then I say ...
   (b) I say Woof, then I say ...
   (c) I say Woof, then I say Woof
   (d) AttributeError
20. What does this print?

```python
class Vehicle:
    pass

class Car(Vehicle):
    pass

class Bike(Vehicle):
    pass

c = Car()
print(isinstance(c, Vehicle), isinstance(c, Bike))
print(issubclass(Bike, Vehicle), issubclass(Vehicle, Car))
print(issubclass(Car, Car), issubclass(Car, object))
```
21. What does this print?

```python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.__salary = salary

class Manager(Employee):
    def bonus(self):
        return self.__salary // 10

m = Manager("Diya", 60000)
try:
    print(m.bonus())
except AttributeError as e:
    print(type(e).__name__, e)
```
   (a) 6000
   (b) AttributeError 'Manager' object has no attribute '_Manager__salary'
   (c) AttributeError 'Manager' object has no attribute '__salary'
   (d) 0
22. The child writes its own `__init__`. What does this print?

```python
class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, breed):
        self.breed = breed

d = Dog("Pug")
print(d.breed)
try:
    print(d.name)
except AttributeError as e:
    print(type(e).__name__, e)
```
   (a) Pug, then Pug
   (b) Pug, then AttributeError 'Dog' object has no attribute 'name'
   (c) TypeError at Dog("Pug")
   (d) Pug, then None
23. What does this print?

```python
class Animal:
    def eat(self):
        print("eats")

class Dog(Animal):
    def bark(self):
        print("Woof")

Dog().eat()
try:
    Animal().bark()
except AttributeError as e:
    print(type(e).__name__, e)
```
   (a) eats, then Woof
   (b) eats, then AttributeError 'Animal' object has no attribute 'bark'
   (c) AttributeError at Dog().eat()
   (d) eats only
24. Write a class `Vehicle` with `__init__(self, brand)` and a method `start()` that prints "<brand> starts". Write two child classes: `Car`, which adds `open_boot()` (prints "Boot open"), and `Bike`, which adds `kick_start()` (prints "<brand> kick-started"). Create `Car("Maruti")` and `Bike("Bajaj")` and call all their methods.
25. Write a small program that uses inheritance and overriding: an `Employee` with a name, a salary, a method `role()` and a method `show()`, and a `Manager` that overrides `role()` and adds `approve(days)`. _(Source: Infosys Digital Specialist Engineer interview, 2021 (GeeksforGeeks interview experience): "Write down a code using inheritance and overriding.")_
26. Write a function `describe(x)` that prints "dog" if `x` is a `Dog`, "some animal" if it is any other `Animal`, and "not an animal" otherwise. Test it with a `Dog`, a `Cat` and the string "Tommy". Why does the order of the checks matter?

## D. Differences

27. What is the difference between inheritance and polymorphism? _(Source: Tpoint Tech "Top 40 OOPs Interview Questions" Q27 "What are the differences between Inheritance and Polymorphism?"; IBM Associate System Engineer interview, 2022 (GeeksforGeeks): "Difference between inheritance polymorphism")_
28. What is the difference between `isinstance()` and `type()`? _(Source: PYnative "Top 35+ Python OOP Interview Questions" Q18 (isinstance() vs type()))_
29. `isinstance()` vs `issubclass()`: what does each take and check?
30. How do Python, Java and C++ write "Dog inherits from Animal", and what happens to constructors in each?

## E. Exam MCQs (Govt, bank and placement tests)

31. In object-oriented programming, what is the method called where one type is defined based on another type? _(Source: IBPS SO IT Officer Mains, 2022 cycle (held 29 Jan 2023), Q17, memory-based paper (Adda247 PDF, wording read on 2026-12-30); R3 PYQ #27, checked by reasoning)_
   (a) Inheritance
   (b) Class
   (c) Object
   (d) Polymorphism
   (e) Encapsulation
32. Which of the following is the most fundamental benefit provided by inheritance in object-oriented programming? _(Source: IBPS SO IT Officer Mains, 2023 cycle (held 28 Jan 2024), Q27, memory-based paper (Adda247 PDF, wording read on 2026-12-30); R3 PYQ #29, checked by reasoning)_
   (a) Faster execution of programs
   (b) Enhanced code readability
   (c) Increased code reusability
   (d) Simplified debugging process
   (e) Improved memory management
33. In object-oriented programming, a subclass inherits all members of its base class except: _(Source: IBPS SO IT Officer Mains, 2025 cycle (held 9 Nov 2025), Q24, memory-based paper (Adda247 PDF, wording read on 2026-12-30); R3 PYQ #35, checked with Java and C++)_
   (a) Public members from the base class
   (b) Protected members from the base class
   (c) Private members from the base class
   (d) Static members from the base class
   (e) Friend functions of the base class
34. Which statements about C++ constructors are CORRECT? I. A constructor is called automatically. II. A constructor has no return type. III. A constructor is not inherited, though a derived class can call the base class constructor. IV. A constructor can be virtual. _(Source: UGC NET CS December 2023 Paper 2 Q48 (GATE Overflow, gateoverflow.in/485236); R3 PYQ #21, checked with g++)_
   (a) I, II and IV only
   (b) I, II and III only
   (c) II, III and IV only
   (d) I, III and IV only
35. What problem in C++ multiple inheritance is resolved by declaring base classes with `virtual public Base`? _(Source: ISRO CSE 2026 Q21 (GATE Overflow, gateoverflow.in/559234); R3 PYQ #3, checked with g++)_
   (a) Slicing problem
   (b) Dangling pointer generation
   (c) Stack exhaustion
   (d) Diamond problem
36. Which of the following is NOT true (C++)? _(Source: UGC NET CS January 2025, Paper 2 Q21 (GATE Overflow, gateoverflow.in/485968); options shortened; R3 PYQ #18, checked with g++)_
   (a) A static data member is shared by all objects of the class
   (b) A friend function can be called without an object
   (c) The scope resolution operator :: can be overloaded
   (d) A virtual base class removes duplicate copies of the base in multiple inheritance
37. Which of the following are essential features of an object-oriented programming language? (i) Abstraction and encapsulation (ii) Strictly-typedness (iii) Type-safe property coupled with sub-type rule (iv) Polymorphism in the presence of inheritance _(Source: GATE CSE 2005 (GATE Overflow, gateoverflow.in/1346; marked out of the current syllabus, practice only))_
   (a) (i) and (ii) only
   (b) (i) and (iv) only
   (c) (i), (ii) and (iv) only
   (d) (i), (iii) and (iv) only
38. What happens when you compile this C++ program?

```cpp
#include <iostream>
using namespace std;

class Base {
    int secret = 7;
public:
    int open = 5;
};

class Derived : public Base {
public:
    void show() { cout << secret; }
};

int main() {
    Derived d;
    d.show();
}
```
   (a) It prints 7
   (b) It prints 5
   (c) Compile error: secret is private in Base
   (d) It compiles but crashes at run time
39. What happens when you compile this Java program?

```java
class Animal {
    String name;
    Animal(String n) { name = n; }
}

class Dog extends Animal { }

public class Main {
    public static void main(String[] a) {
        System.out.println("hi");
    }
}
```
   (a) It prints hi
   (b) Compile error: Dog has no constructor that can call Animal(String)
   (c) Dog inherits Animal(String n), so it compiles
   (d) Run-time error when Dog is loaded
40. Which keyword does Java use to make one class inherit from another class?
   (a) implements
   (b) extends
   (c) inherits
   (d) super
41. Which line makes `Dog` inherit publicly from `Animal` in C++?
   (a) class Dog extends Animal
   (b) class Dog(Animal)
   (c) class Dog : public Animal
   (d) class Dog inherits Animal
42. In `class SavingsAccount(BankAccount):`, `BankAccount` is the:
   (a) subclass
   (b) derived class
   (c) base class
   (d) child class

## F. True or false (common misconceptions)

43. Inheritance copies the parent’s methods into the child class.
   (True / False)
44. A child class can add methods that its parent does not have.
   (True / False)
45. In Python, a child class with no `__init__` uses its parent’s `__init__`.
   (True / False)
46. An `Animal` object can call a method that is defined only in `Dog`.
   (True / False)
47. Base class and superclass mean different things.
   (True / False)
48. `issubclass(Dog, Dog)` returns `False`.
   (True / False)
49. Two classes that share some code should always be joined by inheritance.
   (True / False)
50. In Python, `Dog("Tommy")` creates two objects: an `Animal` and a `Dog`.
   (True / False)
51. In Java, a subclass inherits the constructors of its superclass.
   (True / False)
52. `isinstance(d, Animal)` is `True` when `d` is a `Dog` and `Dog` inherits from `Animal`.
   (True / False)


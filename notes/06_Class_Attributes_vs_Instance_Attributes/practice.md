# Lesson 6 Practice: Class Attributes vs Instance Attributes

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/class-vs-instance), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is the difference between static (class) members and instance members? _(Source: GUVI "Top 45+ Object Oriented Programming Interview Questions" Q12; Guru99 "50+ OOPs Interview Questions" Q25, Q36, Q42; Final Round AI "25 Most Common OOPs Interview Questions" Q23; DataCamp "Top Object-Oriented Programming Interview Questions" Q25 (4 of 16 general lists))_
2. In Python, what is the difference between a class variable and an instance variable? Show it in code. _(Source: GeeksforGeeks "Python OOP Interview Questions" Q6; PYnative "Python OOP Interview Questions" Q4 (both Python lists ask static vs instance members))_
3. What are the types of variables in OOP? _(Source: Tpoint Tech "Top 40 OOPs Interview Questions" Q37; Hackr.io "50+ OOP Interview Questions" Q29; DataCamp "Top Object-Oriented Programming Interview Questions" Q8; Coursera "OOPs interview questions" (4 of 16 lists; the wording is copied between them))_
4. What is a static variable in Java or C++? _(Source: GeeksforGeeks Java Q25, Q28, Q66; Tpoint Tech Core Java Q18, Q39-Q41, Q47; HowToDoInJava 4.3; GeeksforGeeks C++ Q36; Unstop C++ Q26; Hackr.io C++ Q30 (static members: 3 of 4 Java lists, 3 of 3 C++ lists))_

## B. Concepts

5. A class has a class attribute and 100 objects. How many copies of the class attribute exist, and where?
6. How does Python find the value of `obj.attr`?
7. `school` is a class attribute. What happens when you write `a.school = "Blue Hills"` on one object `a`?
8. How do you change a class attribute so that every object sees the new value?
9. How do you count how many objects of a class have been created?
10. Why is a list (or dict) as a class attribute dangerous?
11. Why does `self.count += 1` NOT change a shared counter, while `self.tricks.append(x)` DOES change a shared list?
12. Can you use a class attribute without creating any object?
13. When should you use a class attribute? Give three uses.
14. What does `__dict__` show for an object, and for a class?
15. Give a real-life example of a class attribute and an instance attribute.

## C. Code: predict the output and write it

16. What does this program print?

```python
class Car:
    wheels = 4

a = Car()
b = Car()
Car.wheels = 6
print(a.wheels, b.wheels)
```
   (a) 4 4
   (b) 6 6
   (c) 4 6
   (d) An error
17. What does this program print?

```python
class Car:
    wheels = 4

a = Car()
b = Car()
a.wheels = 3
print(a.wheels, b.wheels, Car.wheels)
```
   (a) 3 3 3
   (b) 3 4 4
   (c) 3 4 3
   (d) 4 4 4
18. What does this print? Explain both values.

```python
class Car:
    wheels = 4

a = Car()
b = Car()
a.wheels = 3
Car.wheels = 6
print(a.wheels, b.wheels)
```
19. What does this program print?

```python
class Car:
    wheels = 4

a = Car()
a.wheels = 3
del a.wheels
print(a.wheels)
```
   (a) 3
   (b) 4
   (c) None
   (d) AttributeError
20. What does this program print?

```python
class Ticket:
    sold = 0

    def __init__(self):
        self.sold += 1

t1 = Ticket()
t2 = Ticket()
t3 = Ticket()
print(Ticket.sold, t3.sold)
```
   (a) 3 3
   (b) 0 3
   (c) 0 1
   (d) 1 1
21. What does this program print?

```python
class Team:
    members = []

    def join(self, name):
        self.members.append(name)

a = Team()
b = Team()
a.join("Aarav")
b.join("Diya")
print(len(a.members), len(b.members))
```
   (a) 1 1
   (b) 2 2
   (c) 1 2
   (d) 0 0
22. What does this print, and what does it show?

```python
class Car:
    wheels = 4

    def __init__(self, colour):
        self.colour = colour

a = Car("red")
print(a.__dict__)
print("wheels" in a.__dict__, "wheels" in Car.__dict__)
```
23. This class gives each student a roll number. What does it print?

```python
class Student:
    count = 0

    def __init__(self, name):
        self.name = name
        Student.count += 1
        self.roll = Student.count

a = Student("Aarav")
d = Student("Diya")
k = Student("Kabir")
print(a.roll, d.roll, k.roll, Student.count)
```
   (a) 1 2 3 3
   (b) 3 3 3 3
   (c) 1 1 1 3
   (d) 0 1 2 3
24. Write a class `Employee` that counts how many employees have been created and gives each one an id like "E1", "E2". Create Priya and Rahul, print each id and name, then the total.
25. This code gives every student the same subjects. Fix it so each student has their own list.

```python
class Student:
    subjects = []

    def __init__(self, name):
        self.name = name

    def add(self, subject):
        self.subjects.append(subject)
```
26. Write a `BankAccount` class with a class attribute `rate` (interest in percent, the same for all accounts) and a method `add_interest()`. Show that changing the rate through the class affects later interest for every account.

## D. Differences

27. Class (static) variable vs local variable: what is the difference?
28. `Student.count += 1` vs `self.count += 1` inside `__init__`: what is the difference?
29. Assigning through `self` vs changing a mutable object through `self`: what is the difference?
30. `static` vs `final` in Java: what is the difference?
31. Python class attribute vs Java static variable: one way they behave differently.

## E. Exam MCQs (Govt, bank and placement tests)

32. Which of these statements are TRUE (C++)? I. The ++ operator can be overloaded to decrement a value. II. A constructor must always be public. III. The size of an object is the total size of its data members and member functions. IV. A static data member is shared by all objects of the class. V. The this pointer holds the address of the object that called the member function. _(Source: UGC NET CS December 2025, Paper 2 Q17 (GATE Overflow, gateoverflow.in/529354); statements shortened. Answer checked in R3 by compiling each statement.)_
   (a) I, II and III
   (b) II, III and V
   (c) I, IV and V
   (d) II, IV and V
33. Which of the following is NOT true (C++)? _(Source: UGC NET CS January 2025, Paper 2 Q21 (GATE Overflow, gateoverflow.in/485968); options shortened. Answer checked in R3 by compiling.)_
   (a) A static data member is shared by all objects of the class
   (b) A friend function can be called without an object
   (c) The scope resolution operator :: can be overloaded
   (d) A virtual base class removes duplicate copies of the base in multiple inheritance
34. What does this C++ program print? _(Source: Exam pattern P5 in research R3 (static counter with a destructor))_

```cpp
#include <iostream>
using namespace std;

class Obj {
public:
    static int n;
    Obj() { ++n; }
    ~Obj() { --n; }
};
int Obj::n = 0;

int main() {
    Obj a;
    {
        Obj b, c, d;
        cout << Obj::n << " ";
    }
    cout << Obj::n << endl;
    return 0;
}
```
   (a) 4 1
   (b) 4 4
   (c) 3 1
   (d) 1 1
35. A class has a static data member and 5 objects. How many copies of the static data member exist?
   (a) 5
   (b) 1
   (c) 6
   (d) 0 until it is used
36. What does this C++ program print?

```cpp
#include <iostream>
using namespace std;

class Counter {
public:
    static int total;
    void add() { total++; }
};
int Counter::total;   // no initial value given

int main() {
    Counter x, y;
    cout << Counter::total << " ";
    x.add();
    y.add();
    cout << Counter::total << endl;
    return 0;
}
```
   (a) garbage value, then 2
   (b) 0 2
   (c) 0 1
   (d) 0 0
37. In C++ (before C++17 inline variables), where must a static data member such as `static int n;` be defined?
   (a) Inside the constructor
   (b) Once, outside the class, as int Obj::n = 0;
   (c) Inside every object
   (d) Only inside main()
38. Which keyword in C++ and Java makes a data member shared by all objects of a class?
   (a) const
   (b) static
   (c) friend
   (d) virtual
39. In Python, which line creates a class attribute?
   (a) self.count = 0 inside __init__
   (b) count = 0 written directly in the class body
   (c) count = 0 inside a method
   (d) global count at the top of the file
40. What does this Java program print?

```java
public class Shadow {
    static int count = 0;

    public static void main(String[] args) {
        Shadow a = new Shadow();
        Shadow b = new Shadow();
        a.count = 5;
        System.out.println(b.count + " " + Shadow.count);
    }
}
```
   (a) 0 0
   (b) 0 5
   (c) 5 0
   (d) 5 5
41. A C++ class has one int data member, one static int data member and three member functions. With g++ on a 64-bit PC (int is 4 bytes), what is sizeof one object?

```cpp
#include <iostream>
using namespace std;

class Box {
public:
    int width;
    static int made;
    void show() {}
    void grow() { width++; }
    void reset() { width = 0; }
};
int Box::made = 0;

int main() {
    Box b;
    cout << sizeof(b) << endl;
    return 0;
}
```
   (a) 4
   (b) 8
   (c) 16
   (d) 28

## F. True or false (common misconceptions)

42. A static variable is a constant: its value cannot change.
   (True / False)
43. Each object stores its own copy of a class attribute.
   (True / False)
44. A class attribute can be read through an object, like `a.count`.
   (True / False)
45. In Python, writing `a.count = 10` changes `count` for every object of the class.
   (True / False)
46. If a list is a class attribute, calling `append` on it through one object changes what every object sees.
   (True / False)
47. A class attribute exists before any object of the class is created.
   (True / False)
48. In C++, a static data member adds to the sizeof of every object.
   (True / False)


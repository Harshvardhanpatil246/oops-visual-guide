# Lesson 9 Practice: Encapsulation: Getters, Setters and @property

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/encapsulation), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is encapsulation? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q6; InterviewBit "OOPs Interview Questions" (PDF) Q11; Edureka "Top 50 OOPs Interview Questions" Q25; PrepInsta "Top 50+ OOPS Interview Questions" Q12 (13 of 16 lists); asked in Cognizant (GenC Next 2022), Capgemini (2023), HCLTech (GET 2023) and Tech Mahindra (2022) interviews)_
2. Give a real-life example of encapsulation. _(Source: Part of the encapsulation question group (R2 #8: what, example, advantages, data hiding); interviewers at 7 of the 10 companies asked for real-life examples (R1))_
3. What are the advantages of encapsulation? _(Source: Encapsulation group on 13 of 16 lists (R2 #8: what, example, advantages, data hiding), e.g. upGrad "Top 40 OOPs Interview Questions" Q4-Q6, DataCamp "Top Object-Oriented Programming Interview Questions" Q10-Q12)_
4. What is the difference between encapsulation and data hiding? _(Source: Wipro Elite NTH 2022 interview (GeeksforGeeks, R1 G9): "encapsulation vs data-hiding")_
5. What is data hiding? _(Source: Data hiding came up in Infosys (off-campus 2023) and Wipro (NTH 2022) interviews (GeeksforGeeks, R1))_
6. What are getter and setter methods, and why are they used? _(Source: PrepInsta "Top 50+ OOPS Interview Questions" Q33 "What is a getter method and a setter method, and why are they used?"; Final Round AI "25 Most Common OOPs Interview Questions" Q3, Q15)_
7. How is encapsulation achieved in Java (or C++)? _(Source: All 4 Java lists: GeeksforGeeks "Java Interview Questions and Answers" Q85-Q87; Tpoint Tech "300+ Core Java Interview Questions" Q121-Q123; upGrad "Java OOPs Interview Questions" I4, C4; HowToDoInJava "Java OOP Interview Questions" Q1.3. All 3 C++ lists: GeeksforGeeks "C++ Interview Questions and Answers" Q19; Unstop "51 C++ Interview Questions" Q31; Hackr.io "Top 40 C++ Interview Questions" Q5)_
8. How do you achieve encapsulation in Python? _(Source: Both Python lists: GeeksforGeeks "Python OOP Interview question" Q11, Q21; PYnative "Top 35+ Python OOP Interview Questions" Q9 (R2 section 4.3))_

## B. Concepts

9. What is an invariant? Give two examples.
10. Why is a public attribute with no checks risky in a large program?
11. What does `@property` do?
12. With a `balance` property and setter, why should `__init__` write `self.balance = balance` and not `self._balance = balance`?
13. What goes wrong if a property’s getter returns `self.balance` instead of `self._balance`?
14. What is a read-only property, and when would you use one?
15. Should every attribute get a getter and a setter?
16. Python has no `private` keyword. Can a Python class still be encapsulated?

## C. Code: predict the output and write it

17. What does this program print?

```python
class Rectangle:
    def __init__(self, w, h):
        self.w = w
        self.h = h

    @property
    def area(self):
        return self.w * self.h

r = Rectangle(4, 5)
print(r.area)
r.w = 10
print(r.area)
```
   (a) 20, then 20
   (b) 20, then 50
   (c) An error: area needs brackets
   (d) The method itself, then 50
18. What does this program print?

```python
class Student:
    def __init__(self, marks):
        self.marks = marks

    @property
    def marks(self):
        return self._marks

    @marks.setter
    def marks(self, value):
        if not 0 <= value <= 100:
            raise ValueError("0 to 100 only")
        self._marks = value

s = Student(72)
try:
    s.marks = 120
except ValueError as e:
    print(e)
print(s.marks)
```
   (a) 120
   (b) 0 to 100 only, then 72
   (c) 0 to 100 only, then 120
   (d) The program stops with a ValueError
19. What does this print?

```python
class Circle:
    def __init__(self, r):
        self._r = r

    @property
    def radius(self):
        return self._r

c = Circle(7)
print(c.radius)
try:
    c.radius = 10
except AttributeError as e:
    print("AttributeError:", e)
print(c.radius)
```
20. What does this program print?

```python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    @property
    def salary(self):
        return self._salary

    @salary.setter
    def salary(self, value):
        if value <= 0:
            raise ValueError("salary must be positive")
        self._salary = value

try:
    e = Employee("Kabir", -5000)
    print("created")
except ValueError as err:
    print("ValueError:", err)
```
   (a) created
   (b) ValueError: salary must be positive
   (c) created, then ValueError: salary must be positive
   (d) Nothing
21. What does this program print?

```python
class Car:
    def __init__(self, speed):
        self._speed = speed

    @property
    def speed(self):
        return self._speed

c = Car(60)
print(c.speed)
try:
    print(c.speed())
except TypeError as e:
    print("TypeError:", e)
```
   (a) 60, then 60
   (b) 60, then TypeError: 'int' object is not callable
   (c) A bound method, then 60
   (d) TypeError, then 60
22. What does this Java program print?

```java
class Student {
    private int marks;

    public void setMarks(int m) {
        if (m >= 0 && m <= 100) marks = m;
    }

    public int getMarks() { return marks; }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.setMarks(85);
        s.setMarks(150);
        System.out.println(s.getMarks());
    }
}
```
   (a) 150
   (b) 85
   (c) 0
   (d) Compile error: marks is private
23. Write a class `Student` with a `name` and a `marks` property. The setter must raise ValueError unless marks are between 0 and 100. Create Aarav with 72, try to set 150, and print his marks.
24. Rewrite this Java-style class with `@property`, so callers can write `t.celsius` and `t.celsius = 25`, and values below -273 are refused with ValueError.

```python
class Temperature:
    def __init__(self, c):
        self._c = c

    def get_celsius(self):
        return self._c

    def set_celsius(self, c):
        if c < -273:
            raise ValueError("too cold")
        self._c = c
```
25. Write a `BankAccount` whose `balance` is read-only from outside. `deposit(amount)` and `withdraw(amount)` must refuse amounts of 0 or less, and `withdraw` must refuse more than the balance; each returns True or False. Show it with Rahul and Rs. 800.

## D. Differences

26. Encapsulation vs abstraction (short answer; Lesson 10 goes deeper). _(Source: Simplilearn "OOPs Interview Questions" A5; Edureka "Top 50 OOPs Interview Questions" Q33; PrepInsta "Top 50+ OOPS Interview Questions" Q37; Hackr.io "50+ OOP Interview Questions" Q40; Final Round AI "25 Most Common OOPs Interview Questions" Q8; DataCamp "Top Object-Oriented Programming Interview Questions" Q14 (7 of 16 lists); HCLTech GET 2023 interview)_
27. `get_balance()` / `set_balance()` methods vs a `balance` property.
28. A plain public attribute vs a property.
29. Read-only property vs a property with a setter.

## E. Exam MCQs (Govt, bank and placement tests)

30. Which OOP concept means hiding the implementation details and exposing only the necessary functions? _(Source: IBPS SO IT Officer 2024 cycle (held 14 Dec 2024), Q11, memory-based paper (Adda247; R3 PYQ #30, checked by reasoning))_
   (a) Inheritance
   (b) Abstraction
   (c) Encapsulation
   (d) Polymorphism
   (e) Overloading
31. Wrapping data and the functions that work on it into a single unit is called:
   (a) Abstraction
   (b) Inheritance
   (c) Encapsulation
   (d) Polymorphism
32. In C++ and Java, data hiding is mainly achieved by declaring data members as:
   (a) public
   (b) private
   (c) static
   (d) virtual
33. What does this C++ program print?

```cpp
#include <iostream>
using namespace std;

class Account {
    int balance = 0;
public:
    void deposit(int amt) {
        if (amt > 0) balance += amt;
    }
    int getBalance() { return balance; }
};

int main() {
    Account a;
    a.deposit(500);
    a.deposit(-200);
    a.deposit(300);
    cout << a.getBalance() << endl;
}
```
   (a) 600
   (b) 800
   (c) 1000
   (d) Compile error: balance is private
34. Which of these is a direct benefit of encapsulation?
   (a) The program always runs faster
   (b) Invalid changes to data can be refused in one place
   (c) A class can have two parents
   (d) Programs need fewer classes
35. Getter and setter methods are also called:
   (a) constructors and destructors
   (b) accessors and mutators
   (c) static and dynamic methods
   (d) virtual and pure virtual functions
36. A fully encapsulated Java class has:
   (a) all fields public
   (b) private fields with public getter and setter methods
   (c) only static methods
   (d) no constructor
37. In Python, how do you make an attribute that outside code can read but not assign?
   (a) Name it in capital letters
   (b) Use @property with no setter
   (c) Use @staticmethod
   (d) Put it in __init__ only
38. Which statement about encapsulation and data hiding is correct?
   (a) They mean exactly the same thing
   (b) Data hiding is one part of encapsulation
   (c) Data hiding needs inheritance
   (d) Encapsulation means hiding how a method works

## F. True or false (common misconceptions)

39. Encapsulation and data hiding are exactly the same thing.
   (True / False)
40. A Python class cannot be encapsulated, because Python has no private keyword.
   (True / False)
41. If you turn a plain attribute into a property, code that reads `obj.balance` does not need to change.
   (True / False)
42. You can assign to a property that has no setter.
   (True / False)
43. Every attribute of a class should have both a getter and a setter.
   (True / False)
44. Encapsulation means showing only the essential features of an object and hiding how they work.
   (True / False)
45. A property is called with brackets, like `acc.balance()`.
   (True / False)


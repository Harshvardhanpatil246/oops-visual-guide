# Lesson 3 Practice: Your First Class: Attributes, Methods and self

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/first-class), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is self in Python classes? _(Source: GeeksforGeeks "Python OOP Interview question" Q5; PYnative "Top 35+ Python OOP Interview Questions" Q3 (both Python lists))_
2. What is the purpose of the this keyword (Java / C++)? _(Source: Simplilearn "OOPs Interview Questions" B10; GUVI "Top 45+ Object Oriented Programming Interview Questions" Q8; Guru99 "50+ OOPs Interview Questions" Q23; SoftwareTestingHelp "Top 30+ OOPS Interview Questions" Q20 (4 of 16 general lists; all 4 Java lists))_
3. What are the types of variables in OOP? _(Source: Tpoint Tech "Top 40 OOPs Interview Questions" Q37; Hackr.io "50+ OOP Interview Questions" Q29; DataCamp "Top Object-Oriented Programming Interview Questions" Q8; Coursera "OOPs interview questions" Q11 (4 of 16 lists))_
4. What is a method? _(Source: DataCamp "Top Object-Oriented Programming Interview Questions" Q7)_
5. Write a program for the Fibonacci series using objects and classes. _(Source: Cognizant GenC Next interview experience (GeeksforGeeks, 5 Oct 2021): "Write a program for the Fibonacci series using objects and classes" (asked for Java there; here in Python))_

## B. Concepts

6. What does d1.speak() do under the hood?
7. Why does a method need self at all?
8. What is an instance attribute, and where is it usually created?
9. In def __init__(self, name): self.name = name, the two names are not the same thing. Explain.
10. What does the dot operator do?
11. How does one method call another method of the same object?
12. You wrote def speak(): (no self) inside a class. What happens when you call d1.speak(), and why?
13. Can you add an attribute to one object from outside the class? Does every object get it?
14. Can you call an instance method without an object, as Dog.speak()?

## C. Code: predict the output and write it

15. What does this program print?

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def result(self):
        return "Pass" if self.marks >= 40 else "Fail"

    def report(self):
        return f"{self.name}: {self.result()}"

print(Student("Aarav", 72).report())
print(Student("Diya", 35).report())
```
   (a) Aarav: Pass, then Diya: Fail
   (b) Aarav: Pass, then Diya: Pass
   (c) An error: result() needs an argument
   (d) An error: report() cannot call result()
16. What does this program print?

```python
class Account:
    def __init__(self, balance):
        self.balance = balance

    def bad_deposit(self, amount):
        balance = self.balance + amount

    def deposit(self, amount):
        self.balance = self.balance + amount

acc = Account(1000)
acc.bad_deposit(500)
print(acc.balance)
acc.deposit(500)
print(acc.balance)
```
   (a) 1000, then 1500
   (b) 1500, then 2000
   (c) 1500, then 1500
   (d) An error
17. What does this print? Is anything wrong with it?

```python
class Dog:
    def __init__(me, name):
        me.name = name

    def speak(me):
        return me.name + " says Woof"

print(Dog("Tommy").speak())
```
18. What does this program print?

```python
class Dog:
    def __init__(self, age):
        self.age = age

    def birthday(self):
        self.age += 1

d = Dog(3)
d.birthday()
Dog.birthday(d)
print(d.age)
```
   (a) 5
   (b) 4
   (c) 3
   (d) An error: Dog.birthday needs no argument
19. What does this print?

```python
class Dog:
    def __init__(self, name):
        self.name = name

d1 = Dog("Tommy")
d2 = Dog("Bruno")
d1.colour = "brown"
print(d1.__dict__)
print(d2.__dict__)
```
20. What does this print?

```python
class Dog:
    def speak(self):
        return "Woof"

try:
    print(Dog.speak())
except TypeError as e:
    print(type(e).__name__, e)
print(Dog.speak(Dog()))
```
21. What does this program print?

```python
class Counter:
    def __init__(self):
        self.count = 0

    def tick(self):
        count = self.count + 1
        return count

c = Counter()
print(c.tick(), c.tick(), c.count)
```
   (a) 1 1 0
   (b) 1 2 2
   (c) 1 2 0
   (d) 0 0 0
22. Write a class `Car` with a brand and a speed that starts at 0. Add `accelerate(amount)`, which increases the speed, and `brake()`, which sets it to 0. Accelerate a Nexon by 30 and then 20, print it, brake, and print it again.
23. Write a class `Student` that keeps a name and a list of marks. Add `add_mark(mark)` and `average()`. Give Diya the marks 70, 80 and 90 and print her name and average.
24. This class has two self mistakes. Fix them so that it prints `Kabir: 88`.

```python
class Student:
    def __init__(self, name, marks):
        name = name
        self.marks = marks

    def show():
        print(f"{self.name}: {self.marks}")

s = Student("Kabir", 88)
s.show()
```

## D. Differences

25. self (Python) vs this (Java / C++): what is the difference?
26. Instance attribute vs local variable: what is the difference?
27. obj.method() vs Class.method(obj): what is the difference?

## E. Exam MCQs (Govt, bank and placement tests)

28. In C++, the this pointer points to: _(Source: IBPS SO IT Officer Mains, 2025 cycle (held 09 Nov 2025) Q26, memory-based paper (Adda247 PDF). Research R3 records the options in short form; the full wording here is rebuilt from that)_
   (a) the base class
   (b) null
   (c) the current object
   (d) a static member
   (e) the class name
29. What does this C++ program print?

```cpp
#include <iostream>
using namespace std;

class Box {
    int size;
public:
    void set(int size) { this->size = size; }
    int get() { return size; }
};

int main() {
    Box b;
    b.set(7);
    cout << b.get() << endl;
    return 0;
}
```
   (a) 7
   (b) 0
   (c) A garbage value
   (d) Compile error: size is declared twice
30. What does this C++ program print?

```cpp
#include <iostream>
using namespace std;

class Car {
public:
    bool isMe(Car* p) { return this == p; }
};

int main() {
    Car a, b;
    cout << a.isMe(&a) << " " << a.isMe(&b) << endl;
    return 0;
}
```
   (a) 1 0
   (b) 1 1
   (c) 0 0
   (d) 0 1
31. What happens when you compile this C++ code?

```cpp
#include <iostream>
using namespace std;

class Counter {
    int n = 0;
public:
    static void reset() { this->n = 0; }
};

int main() {
    Counter::reset();
    return 0;
}
```
   (a) It compiles and sets n to 0
   (b) Compile error: this cannot be used in a static member function
   (c) It compiles but crashes when run
   (d) It compiles, but reset() does nothing
32. In Java, which keyword refers to the current object inside a method?
   (a) self
   (b) this
   (c) super
   (d) new
33. In Python, the first parameter of an instance method is named, by convention:
   (a) this
   (b) self
   (c) cls
   (d) obj
34. For an object d1 of class Dog, the call d1.speak() is the same as:
   (a) Dog.speak(d1)
   (b) Dog.speak()
   (c) speak(Dog, d1)
   (d) d1.speak(Dog)
35. Which kind of variable exists only while one method call is running?
   (a) Instance variable
   (b) Class variable
   (c) Local variable
   (d) Global variable
36. In Python, instance attributes are usually created:
   (a) in __init__, with self.name = ...
   (b) with the global keyword
   (c) outside every class
   (d) with the this keyword

## F. True or false (common misconceptions)

37. self is a reserved keyword in Python.
   (True / False)
38. To call speak on d1 you must pass the object yourself: d1.speak(d1).
   (True / False)
39. A local variable created inside a method is still on the object after the method returns.
   (True / False)
40. In Python, d1.speak() and Dog.speak(d1) do the same thing.
   (True / False)
41. The dot operator works only with methods, not with attributes.
   (True / False)
42. In Java, you must always write this. to use a field inside a method.
   (True / False)
43. In C++, this is a pointer to the object whose member function is running.
   (True / False)
44. All objects of a class run the same method code, each with its own attribute values.
   (True / False)


# Lesson 2 Practice: Class and Object

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/class-and-object), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is a class? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q3; InterviewBit "OOPs Interview Questions" (PDF) Q9; Tpoint Tech "Top 40 OOPs Interview Questions" Q10; Edureka "Top 50 OOPs Interview Questions" Q6 (11 of 16 lists); asked in a Tech Mahindra fresher interview (GeeksforGeeks, 2022); on PrepInsta's Infosys and Cognizant GenC lists)_
2. What is an object? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q4; InterviewBit "OOPs Interview Questions" (PDF) Q10; Tpoint Tech "Top 40 OOPs Interview Questions" Q10; Edureka "Top 50 OOPs Interview Questions" Q5 (11 of 16 lists))_
3. What is the difference between a class and an object? _(Source: Edureka "Top 50 OOPs Interview Questions" Q9; Tpoint Tech "Top 40 OOPs Interview Questions" Q11; Unstop "Top 50 OOPs Interview Questions" Q48; Hackr.io "50+ OOP Interview Questions" Q8 (11 of 16 lists))_
4. Give a real-life example of a class and its objects. _(Source: Real-life examples were demanded in interviews at 7 of the 10 companies studied (TCS, Infosys, Wipro, Cognizant, Capgemini, Tech Mahindra, Deloitte), for OOP answers in general)_
5. How much memory does a class occupy? Does a class occupy memory at all? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q16; InterviewBit "OOPs Interview Questions" (PDF) Q17; Hackr.io "50+ OOP Interview Questions" Q27 "Does the class consume memory space?" (5 of 16 lists))_
6. Is it always necessary to create objects from a class? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q17; InterviewBit "OOPs Interview Questions" (PDF) Q18; Unstop "Top 50 OOPs Interview Questions" Q7; Hackr.io "50+ OOP Interview Questions" Q30 (5 of 16 lists))_

## B. Concepts

7. What are the state, behaviour and identity of an object? Explain with a mobile phone.
8. What is an instance? What is instantiation?
9. Can a class have zero objects? Can it have many?
10. You change s1.marks to 90. Does s2.marks change too, if both are Student objects? Why?
11. Two Student objects both have name "Aarav" and marks 72. Are they the same object?
12. In Python, is a class itself an object? How can you check?
13. In Python, are an object's methods copied into every object?
14. Find the classes and the objects in this sentence: "Priya uses her debit card at an SBI ATM to withdraw Rs. 2000 from her savings account."
15. Why is a class called a user-defined data type?

## C. Code: predict the output and write it

16. What does this program print?

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

a = Student("Aarav", 72)
b = Student("Diya", 35)
a.marks = a.marks + 10
print(a.marks, b.marks)
```
   (a) 82 35
   (b) 82 45
   (c) 72 35
   (d) 82 82
17. What does this program print?

```python
class Box:
    def __init__(self, size):
        self.size = size

b1 = Box(10)
b2 = Box(10)
print(b1.size == b2.size)
print(b1 is b2)
```
   (a) True, then False
   (b) True, then True
   (c) False, then False
   (d) False, then True
18. What does this program print?

```python
class Car:
    pass

c = Car()
print(type(c).__name__)
print(isinstance(c, Car))
print(isinstance(5, Car))
```
   (a) Car, True, False
   (b) Car, True, True
   (c) object, True, False
   (d) An error: a class needs __init__
19. What does this program print?

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

names = ["Aarav", "Diya", "Kabir"]
marks = [72, 35, 88]
students = []
for i in range(3):
    students.append(Student(names[i], marks[i]))
print(len(students))
print(students[2].name, students[2].marks)
```
   (a) 3, then Kabir 88
   (b) 1, then Kabir 88
   (c) 3, then Diya 35
   (d) An error
20. What does this print, and what does the first line tell you?

```python
class Dog:
    pass

print(type(Dog))
print(type(Dog()))
```
21. What does this print? Where does the method start live?

```python
class Car:
    def __init__(self, colour):
        self.colour = colour

    def start(self):
        return "Started"

c = Car("Red")
print(c.__dict__)
print("start" in c.__dict__, "start" in Car.__dict__)
```
22. Write a class `Book` with a title and a price, and a method `is_costly()` that returns True when the price is more than 400. Create three books and print the title of every costly one.
23. Write a class `Rectangle` with a length and a width, and a method `area()`. Create two rectangles, print both areas, then use isinstance() to check that the first is a Rectangle.
24. A program keeps three students in loose variables: name1, marks1, name2, marks2, name3, marks3. Rewrite it with a `Student` class and a list of objects, and print the topper's name and marks.

## D. Differences

25. Class vs method: what is the difference? _(Source: Edureka "Top 50 OOPs Interview Questions" Q42 ("Differentiate between a class and a method."))_
26. type() vs isinstance(): what is the difference? _(Source: PYnative "Top 35+ Python OOP Interview Questions" Q18 (isinstance() vs type()))_
27. Attribute vs method: what is the difference?
28. Object vs instance: are they different?

## E. Exam MCQs (Govt, bank and placement tests)

29. Which of the following is the correct definition of a class? _(Source: IBPS SO IT Officer Mains, 2025 cycle (held 09 Nov 2025) Q49, memory-based paper (Adda247 PDF). Research R3 records the options in short form; the full wording here is rebuilt from that)_
   (a) An instance
   (b) A type that defines properties and behaviours
   (c) A collection of functions only
   (d) A set of method signatures only
   (e) A holder for variables only
30. What does this C++ program print on g++ (64-bit, where an int is 4 bytes)?

```cpp
#include <iostream>
using namespace std;

class Counter {
    int n;
public:
    void up() { n++; }
    void down() { n--; }
    int get() { return n; }
};

int main() {
    cout << sizeof(Counter) << endl;
    return 0;
}
```
   (a) 4
   (b) 16
   (c) 12
   (d) 0
31. What does this C++ program print on g++?

```cpp
#include <iostream>
using namespace std;

class Empty {};

int main() {
    Empty a, b;
    cout << sizeof(a) << " " << (&a != &b) << endl;
    return 0;
}
```
   (a) 0 1
   (b) 1 1
   (c) 0 0
   (d) Compile error: a class cannot be empty
32. An object is a/an ______ of a class.
   (a) instance
   (b) blueprint
   (c) method
   (d) attribute
33. Creating an object from a class is called:
   (a) Inheritance
   (b) Instantiation
   (c) Encapsulation
   (d) Abstraction
34. Which statement about a class is NOT true?
   (a) It is a template for creating objects
   (b) Many objects can be created from it
   (c) It stores the attribute values of every object made from it
   (d) It defines attributes and methods
35. The state of an object means:
   (a) its methods
   (b) the current values of its attributes
   (c) its class name
   (d) the file it is defined in
36. Which statement is true in Python?
   (a) A class must have at least one object
   (b) Every value, even 5, is an object of some class
   (c) Objects are stored inside their class
   (d) type(obj) returns True or False
37. In Java, which keyword creates a new object?
   (a) class
   (b) new
   (c) this
   (d) object
38. In s1 = Student("Aarav", 72), what are Student and s1?
   (a) Student is the class; s1 refers to the new object
   (b) Student is an object; s1 is its class
   (c) Student is a method; s1 is its return value
   (d) Both are names for the same class

## F. True or false (common misconceptions)

39. In Python, a class is itself an object.
   (True / False)
40. Objects are stored inside their class, as parts of it.
   (True / False)
41. Changing an attribute of one object changes it for all objects of that class.
   (True / False)
42. Two objects with exactly the same attribute values are the same object.
   (True / False)
43. A class must have at least one object, or the program gives an error.
   (True / False)
44. In Python, objects are created with the new keyword.
   (True / False)
45. In Python, each object gets its own copy of every method.
   (True / False)
46. type(obj) tells you which class an object was made from.
   (True / False)


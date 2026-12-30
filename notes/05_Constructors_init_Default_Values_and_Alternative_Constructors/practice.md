# Lesson 5 Practice: Constructors: __init__, Default Values and Alternative Constructors

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/constructors), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is a constructor? Why is it used? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q19; InterviewBit "OOPs Interview Questions" (PDF) Q19; Edureka "Top 50 OOPs Interview Questions" Q36; PrepInsta "Top 50+ OOPS Interview Questions" Q4 (13 of 16 lists); TCS Digital interview experience (GeeksforGeeks))_
2. Write the syntax of a constructor in Python and create one object with it. _(Source: TCS Digital interview experience (GeeksforGeeks): "Syntax of writing a constructor.")_
3. What is `__init__` in Python? _(Source: GeeksforGeeks "Python OOP Interview question" Q4; PYnative "Python OOP Interview Questions" Q3 (both Python lists ask "What is a constructor?"))_
4. What are the types of constructors? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q20 = InterviewBit "OOPs Interview Questions" (PDF) Q20 ("What are the various types of constructors in C++?"); Edureka "Top 50 OOPs Interview Questions" Q38; Unstop "Top 50 OOPs Interview Questions" Q9 (10 of 16 lists))_
5. Can we overload the constructor in a class? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q22; Tpoint Tech "Top 40 OOPs Interview Questions" Q38; Hackr.io "50+ OOP Interview Questions" Q45; SoftwareTestingHelp "Top 30+ OOPS Interview Questions" Q25 (4 of 16 lists))_
6. What are the rules for creating a constructor? _(Source: Tpoint Tech "Top 40 OOPs Interview Questions" Q15; Hackr.io "50+ OOP Interview Questions" Q42; Coursera "OOPs interview questions" (same wording, 3 of 16 lists))_
7. What is the difference between a constructor and a method? _(Source: PrepInsta "Top 50+ OOPS Interview Questions" Q17; Tpoint Tech "Top 40 OOPs Interview Questions" Q16; SoftwareTestingHelp "Top 30+ OOPS Interview Questions" Q15; GeeksforGeeks "Java Interview Questions and Answers" Q80; Tpoint Tech "Core Java Interview Questions" Q35)_
8. What is a default constructor in Java? When does the compiler add one? _(Source: Hackr.io "50+ OOP Interview Questions" Q55 ("What is the default constructor in Java?"); on all 4 Java lists (GeeksforGeeks "Java Interview Questions and Answers" Q75, Q77; Tpoint Tech "Core Java Interview Questions" Q29; upGrad Java B6; HowToDoInJava 2.4))_
9. Does a constructor return any value? _(Source: Tpoint Tech "Core Java Interview Questions" Q30 ("Does the constructor return any value?"))_
10. Can a class inherit the constructor of its base class? _(Source: Tpoint Tech "Top 40 OOPs Interview Questions" Q20 ("Is it possible for a class to inherit the constructor of its base class?"); also on two Java lists)_
11. What is the difference between `__new__` and `__init__`? _(Source: PYnative "Python OOP Interview Questions" Q22)_
12. What is a conversion constructor (C++)? _(Source: PrepInsta "TCS NQT Technical Interview Questions" ("What is a conversion constructor?"))_

## B. Concepts

13. When exactly does `__init__` run, and how many times?
14. What is `self` inside `__init__`?
15. How can one `__init__` act as both a default and a parameterised constructor?
16. Why should a default value in `__init__` never be a list or dict?
17. What is an alternative constructor? When would you write one?
18. "A constructor only copies its arguments into attributes." Is that right?

## C. Code: predict the output and write it

19. What does this print?

```python
class Student:
    def __init__(self, name):
        print("init", name)
        self.name = name

a = Student("Aarav")
b = Student("Diya")
c = b
print(c.name)
```
   (a) init Aarav, init Diya, Diya
   (b) init Aarav, init Diya, init Diya, Diya
   (c) Diya
   (d) init Aarav, Diya
20. What does this print?

```python
class Student:
    def __init__(self, name):
        self.name = name
        self.marks = 0

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

s = Student("Kabir", 64)
print(s.name, s.marks)
try:
    Student("Diya")
except TypeError as e:
    print(e)
```
21. What does this print?

```python
class Point:
    def __init__(self, x=0, y=0):
        self.x = x
        self.y = y

p = Point(y=5)
q = Point(3)
print(p.x, p.y, q.x, q.y)
```
   (a) 0 5 3 0
   (b) 5 0 3 0
   (c) 0 5 0 3
   (d) An error
22. What does this print?

```python
class Student:
    def __init__(self, name, subjects=None):
        self.name = name
        if subjects is None:
            subjects = []
        self.subjects = subjects

a = Student("Aarav")
b = Student("Diya")
a.subjects.append("Maths")
print(a.subjects, b.subjects)
```
   (a) ['Maths'] []
   (b) ['Maths'] ['Maths']
   (c) [] []
   (d) An error
23. This class has no `__init__`. What does the program print?

```python
class Car:
    pass

c = Car()
print(type(c).__name__)
print(c.__dict__)
```
24. What does this print?

```python
class Counter:
    def __init__(self):
        print("init")
        self.value = 0

c = Counter()
c.value = 5
c.__init__()
print(c.value)
```
   (a) init, 5
   (b) init, init, 0
   (c) init, 0
   (d) An error
25. What does this print, and what does it show about Python?

```python
class Animal:
    def __init__(self, name):
        print("Animal __init__")
        self.name = name

class Dog(Animal):
    pass

d = Dog("Tommy")
print(d.name)
```
26. What does this print?

```python
class Box:
    def __init__(self, w):
        self.w = w
        return w * 2

try:
    b = Box(5)
    print(b.w)
except TypeError as e:
    print(e)
```
   (a) 5
   (b) 10
   (c) __init__() should return None, not 'int'
   (d) None
27. Write a `BankAccount` class whose constructor takes a holder and a balance that defaults to 0, and refuses a negative balance with a `ValueError`.
28. Add an alternative constructor `Car.from_dict(data)` to a `Car(brand, color="White")` class.
29. Write a `Rectangle` class whose constructor takes `width` (default 1) and `height`; if no height is given, make it a square. Add `area()`.

## D. Differences

30. Default constructor vs parameterised constructor.
31. Constructor overloading in Java/C++ vs Python.

## E. Exam MCQs (UGC NET, IBPS SO, placement tests)

32. Which statements about constructors are correct? I. A constructor has the same name as its class. II. A constructor can return a value. III. A constructor is called automatically when an object is created. IV. Constructors can be overloaded. V. Constructors are inherited by derived classes. _(Source: UGC NET CS June 2026 Paper 2 Q10 (GATE Overflow, gateoverflow.in/544472))_
   (a) I, II, III and IV
   (b) I, III and IV only
   (c) II, III and IV only
   (d) III, IV and V only
33. Which of the following is NOT true about constructors in C++? _(Source: UGC NET CS December 2025 Paper 2 Q12 (GATE Overflow, gateoverflow.in/529359))_
   (a) A copy constructor is called when an object is created and initialised from another object of the same class
   (b) A constructor has no return type
   (c) A constructor can be declared virtual
   (d) Constructors are not inherited
34. Which are TRUE about constructors? (a) They can be overloaded. (b) They have no return type. (c) A constructor must be a friend function. (d) A constructor is called when an object is destroyed. _(Source: UGC NET CS August 2024 Paper 2 Q72 (GATE Overflow, gateoverflow.in/485375))_
   (a) (b), (c) and (d)
   (b) (b) and (c)
   (c) (a), (b) and (c)
   (d) (a) and (b)
35. Which statements about C++ constructors are CORRECT? I. A constructor is called automatically. II. A constructor has no return type. III. A constructor is not inherited, though a derived class can call the base class constructor. IV. A constructor can be virtual. _(Source: UGC NET CS December 2023 Paper 2 Q48 (GATE Overflow, gateoverflow.in/485236))_
   (a) I, II and IV only
   (b) I, II and III only
   (c) II, III and IV only
   (d) I, III and IV only
36. Which statements are TRUE (C++)? I. The ++ operator can be overloaded so that it decrements a value. II. A constructor must always be public. III. The size of an object is the size of its data members plus its member functions. IV. A static data member is shared by all objects of the class. V. The this pointer holds the address of the object that called the member function. _(Source: UGC NET CS December 2025 Paper 2 Q17 (GATE Overflow, gateoverflow.in/529354))_
   (a) I, II and III
   (b) II, III and V
   (c) I, IV and V
   (d) II, IV and V
37. A copy constructor is invoked when: _(Source: UGC NET CS December 2008 Paper 2 Q27 (GATE Overflow, gateoverflow.in/155188))_
   (a) a function returns by value
   (b) an argument is passed by value
   (c) a function returns by reference
   (d) none of these
38. What happens if a Java class has no constructors defined? _(Source: IBPS SO IT Officer Mains 2025 cycle Q20 (memory-based paper, Adda247))_
   (a) A compile-time error occurs
   (b) The compiler adds a default (no-argument) constructor
   (c) The compiler adds a parameterised constructor
   (d) Objects of the class cannot be created with new
   (e) Only static methods can be used
39. A constructor that accepts no parameters is called a:
   (a) copy constructor
   (b) default constructor
   (c) parameterised constructor
   (d) conversion constructor
40. C++: what does this print?

```cpp
#include <iostream>
using namespace std;

class Box {
public:
    int w;
    Box() : w(1) { cout << "A" << w << " "; }
    Box(int x) : w(x) { cout << "B" << w << " "; }
};

int main() {
    Box b1;
    Box b2(5);
    Box b3 = Box(7);
    cout << endl;
    return 0;
}
```
   (a) A1 B5 B7
   (b) A1 A5 A7
   (c) B1 B5 B7
   (d) A1 B5 A1 B7
41. C++: this class has only a parameterised constructor. What happens?

```cpp
class Box {
public:
    int w;
    Box(int x) { w = x; }
};

int main() {
    Box b;
    return 0;
}
```
   (a) It compiles; b.w is 0
   (b) Compile error: no matching constructor for Box()
   (c) It compiles; b.w is garbage
   (d) Run-time error
42. Java: what does this print?

```java
class NoCtor {
    int x;
}
public class Test {
    public static void main(String[] args) {
        NoCtor n = new NoCtor();
        System.out.println(n.x);
    }
}
```
   (a) 0
   (b) null
   (c) Compile error: no constructor
   (d) Garbage value

## F. True or false (common misconceptions)

43. In Python you can define two `__init__` methods with different parameters, and Python picks the right one for each call.
   (True / False)
44. `__init__` can return a value to the code that created the object.
   (True / False)
45. `__init__` runs automatically every time a new object of the class is created.
   (True / False)
46. If a Java class has only a parameterised constructor, the compiler still adds a default constructor.
   (True / False)
47. In C++ and Java, constructors are inherited by derived classes like other methods.
   (True / False)
48. A constructor may only copy its arguments into attributes; it cannot check them.
   (True / False)
49. In Python, `__new__` runs before `__init__`.
   (True / False)
50. In C++, a constructor must always be public.
   (True / False)


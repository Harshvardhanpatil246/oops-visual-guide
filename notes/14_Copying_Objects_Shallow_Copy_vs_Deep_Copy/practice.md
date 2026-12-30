# Lesson 14 Practice: Copying Objects: Shallow Copy vs Deep Copy

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/copying-objects), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is the difference between a shallow copy and a deep copy? _(Source: GeeksforGeeks OOP Interview Questions Q29, GUVI Q25 and FAQ F10, Guru99 Q29, GeeksforGeeks C++ Q35, Unstop C++ Q30, Hackr.io C++ Q36 (7 of 25 lists); asked in a Cognizant GenC Next interview (2022 report on GeeksforGeeks))_
2. What is a copy constructor? _(Source: InterviewBit Q21, Simplilearn A21, Unstop Q14, Indeed India L40, Edureka Q39, Guru99 Q41, Hackr.io Q58 (7 of 16 general lists). InterviewBit Q21: "What is a copy constructor?")_
3. What are the differences between a copy constructor and an assignment operator? _(Source: Tpoint Tech OOPs Interview Questions Q23: "What are the differences between copy constructor and assignment operator?"; Hackr.io Q43 (2 of 16 general lists))_
4. What is object cloning in Java? _(Source: Tpoint Tech Core Java Interview Questions Q71: "What is object cloning?"; also on the GeeksforGeeks Java list)_

## B. Concepts

5. Does `backup = s1` make a copy of the object?
6. What exactly does `copy.copy(obj)` do for an object of your own class?
7. How does `copy.deepcopy` differ from `copy.copy`?
8. After copying, how do you check whether the copy shares an inner list with the original?
9. Name four ways to copy a list in Python. Which of them make a deep copy?
10. When is a shallow copy enough?
11. Is a deep copy always the better choice?
12. How can a class control how it is copied in Python?
13. Why is the default copy constructor a problem for a C++ class that holds a raw pointer?
14. What is the rule of three in C++?
15. When is the copy constructor called in C++?

## C. Code: predict the output and write it

16. What does this print?

```python
import copy

class Team:
    def __init__(self, name, members):
        self.name = name
        self.members = members

t1 = Team("Red", ["Aarav", "Diya"])
t2 = copy.copy(t1)
t2.members.append("Kabir")
t2.name = "Blue"
print(t1.name, t1.members)
```
   (a) Red ['Aarav', 'Diya']
   (b) Blue ['Aarav', 'Diya', 'Kabir']
   (c) Red ['Aarav', 'Diya', 'Kabir']
   (d) Blue ['Aarav', 'Diya']
17. What does this print?

```python
import copy

class Student:
    def __init__(self, marks):
        self.marks = marks

s1 = Student([72, 85])
s2 = copy.copy(s1)
s2.marks = [50, 60]
print(s1.marks)
print(s2.marks is s1.marks)
```
   (a) [50, 60] / True
   (b) [72, 85] / True
   (c) [72, 85] / False
   (d) [50, 60] / False
18. What does this print?

```python
a = [1, [2, 3]]
b = a[:]
b[0] = 9
b[1].append(4)
print(a)
print(b)
```
   (a) [1, [2, 3]] / [9, [2, 3, 4]]
   (b) [9, [2, 3, 4]] / [9, [2, 3, 4]]
   (c) [1, [2, 3, 4]] / [9, [2, 3, 4]]
   (d) [1, [2, 3]] / [9, [2, 3]]
19. What does this print?

```python
fees = {"Aarav": [5000]}
f2 = fees.copy()
f2["Aarav"].append(2000)
f2["Diya"] = [3000]
print(fees)
print(len(f2))
```
   (a) {'Aarav': [5000]} / 2
   (b) {'Aarav': [5000, 2000]} / 2
   (c) {'Aarav': [5000, 2000], 'Diya': [3000]} / 2
   (d) {'Aarav': [5000]} / 1
20. What does this print?

```python
import copy

class Engine:
    def __init__(self, hp):
        self.hp = hp

class Car:
    def __init__(self, model, hp):
        self.model = model
        self.engine = Engine(hp)

c1 = Car("Nexon", 110)
c2 = copy.copy(c1)
c3 = copy.deepcopy(c1)
c2.engine.hp = 120
c3.engine.hp = 150
print(c1.engine.hp, c2.engine.hp, c3.engine.hp)
print(c1.engine is c2.engine, c1.engine is c3.engine)
```
   (a) 110 120 150 / False False
   (b) 120 120 150 / True False
   (c) 150 120 150 / True True
   (d) 110 110 150 / True False
21. C++: what does this print?

```cpp
#include <iostream>
using namespace std;

struct T {
    T() {}
    T(const T&) { cout << "C "; }
    T& operator=(const T&) { cout << "A "; return *this; }
};

int main() {
    T x;
    T y(x);
    T z = y;
    z = x;
    T w;
    w = z;
    cout << endl;
}
```
   (a) C A A A
   (b) C C A A
   (c) C C C A
   (d) A A A A
22. Java: what does this print?

```java
import java.util.ArrayList;

class Student implements Cloneable {
    String name = "Aarav";
    ArrayList<Integer> marks = new ArrayList<>();

    Student copy() throws CloneNotSupportedException {
        return (Student) super.clone();
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Student s1 = new Student();
        s1.marks.add(72);
        Student s2 = s1.copy();
        s2.marks.add(85);
        System.out.println(s1 == s2);
        System.out.println(s1.marks == s2.marks);
        System.out.println(s1.marks);
    }
}
```
   (a) true / true / [72, 85]
   (b) false / false / [72]
   (c) false / true / [72, 85]
   (d) false / false / [72, 85]
23. A game stores its board as a list of lists. Write `snapshot(board)` that returns a copy for an "undo" button, so that later moves on the board do not change the snapshot. Show that it works.
24. Write a `Team` class (a name and a list of member names) with a method `clone()` that returns an independent copy without using the `copy` module.
25. C++: an `Account` keeps its balance in memory it allocates with `new int(...)` and frees in its destructor. Write a copy constructor that makes a deep copy, and show that changing the copy does not change the original.

## D. Differences

26. Assignment vs shallow copy vs deep copy in Python.
27. `b = a` in Python vs `T b = a;` in C++.
28. `==` vs `is` after copying an object.
29. Java `clone()` vs a copy constructor.
30. `copy.copy(x)` vs `x.copy()` (or `x[:]`).

## E. Exam MCQs (Govt, bank and placement tests)

31. A copy constructor is invoked when: _(Source: UGC NET CS December 2008 Paper 2 Q27 (GATE Overflow, gateoverflow.in/155188; research R3 PYQ #23). GO's answer (2) was checked in R3 with g++)_
   (a) a function returns by value
   (b) an argument is passed by value
   (c) a function returns by reference
   (d) none of these
32. Which of the following is NOT true about constructors in C++? _(Source: UGC NET CS December 2025 Paper 2 Q12 (GATE Overflow, gateoverflow.in/529359; research R3 PYQ #12))_
   (a) A copy constructor is called when an object is created and initialised from another object of the same class
   (b) A constructor has no return type
   (c) A constructor can be declared virtual
   (d) Constructors are not inherited
33. What does this print? _(Source: Exam pattern P9 in research R3 (copy constructor vs assignment count; output checked with g++ 14))_

```cpp
#include <iostream>
using namespace std;

struct T {
    T() {}
    T(const T&) { cout << "copy "; }
    T& operator=(const T&) { cout << "assign "; return *this; }
};

void take(T t) {}

int main() {
    T a;
    T c;
    c = a;
    T b(a);
    take(b);
    b = c;
    cout << endl;
}
```
   (a) assign assign copy assign
   (b) assign copy copy assign
   (c) copy copy copy assign
   (d) assign copy assign assign
34. Which is the correct declaration of a copy constructor for class `Box`?
   (a) `Box(Box b)`
   (b) `Box(const Box& b)`
   (c) `void Box(const Box& b)`
   (d) `Box(Box* b)`
35. What happens when you compile this?

```cpp
class Box {
public:
    int w;
    Box() : w(1) {}
    Box(Box b) : w(b.w) {}
};

int main() {
    Box a;
    Box c = a;
}
```
   (a) It compiles; c is a copy of a
   (b) Compile error: the copy constructor must take its parameter by reference
   (c) It compiles, but it recurses for ever at run time
   (d) It compiles; the default copy constructor is used instead
36. If a C++ class defines no copy constructor, the copy constructor that the compiler provides:
   (a) does not exist, so objects cannot be copied
   (b) copies the object member by member
   (c) always makes a deep copy of pointed-to memory
   (d) calls the assignment operator
37. A class has an `int*` member that the constructor allocates with `new[]` and the destructor frees with `delete[]`. It has no copy constructor. What goes wrong with `Report b = a;`?
   (a) Compile error: the class needs a copy constructor
   (b) b gets its own copy of the array
   (c) a and b share one array, and it is deleted twice when both are destroyed
   (d) The destructor of b is never called
38. The rule of three says that a C++ class which needs one of these usually needs all three. Which three?
   (a) constructor, destructor, copy constructor
   (b) destructor, copy constructor, copy assignment operator
   (c) copy constructor, move constructor, friend function
   (d) default constructor, copy constructor, virtual destructor
39. In Java, what does the default `Object.clone()` do for a class that implements `Cloneable`?
   (a) It makes a deep copy of every field
   (b) It makes a shallow copy: the fields are copied as if by assignment
   (c) It returns the same object
   (d) It always throws CloneNotSupportedException
40. Which statements call the copy constructor of `Box`? I. `Box b2(b1);` II. `Box b3 = b1;` III. `b3 = b1;` (b3 already exists) IV. `show(b1);` where `void show(Box b)`
   (a) I and II only
   (b) I, II and IV
   (c) II and III only
   (d) I, II, III and IV
41. In Python, which call returns a copy that shares NO inner lists with `data = [[1, 2], [3, 4]]`?
   (a) `data[:]`
   (b) `list(data)`
   (c) `copy.copy(data)`
   (d) `copy.deepcopy(data)`

## F. True or false (common misconceptions)

42. In Python, `b = a` creates a copy of the object that `a` refers to.
   (True / False)
43. `copy.copy(obj)` also copies the lists stored in `obj`'s attributes.
   (True / False)
44. Slicing a list of lists, `rows[:]`, makes a deep copy.
   (True / False)
45. After `s3 = copy.deepcopy(s1)`, `s3.marks == s1.marks` is True but `s3.marks is s1.marks` is False.
   (True / False)
46. In C++, `T b = a;` calls the assignment operator.
   (True / False)
47. The default C++ copy constructor makes a deep copy of the memory that a pointer member points to.
   (True / False)
48. Java's `Object.clone()` makes a deep copy by default.
   (True / False)
49. A shallow copy is enough for an object whose attributes are only strings and numbers.
   (True / False)


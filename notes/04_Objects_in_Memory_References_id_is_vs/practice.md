# Lesson 4 Practice: Objects in Memory: References, id(), is vs ==

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/objects-in-memory), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is the difference between object identity and object equality? How do you check each in Python? _(Source: DataCamp "Top Object-Oriented Programming Interview Questions" Q74; the same question (== vs equals(), identity vs equality) is on the upGrad Java, HowToDoInJava and PYnative lists (4 of 25 lists))_
2. In Java, what is the difference between `==` and `equals()` for objects? _(Source: upGrad "Java OOPs Interview Questions" and HowToDoInJava "Java OOP Interview Questions" (both ask about == / equals() / object identity: R2 canonical question 97))_
3. Is Python pass-by-value or pass-by-reference?
4. Is Java pass-by-value or pass-by-reference for objects?
5. What is meant by garbage collection? _(Source: InterviewBit "OOPs Interview Questions" (PDF) Q39; Edureka "Top 50 OOPs Interview Questions" Q41; Unstop "Top 50 OOPs Interview Questions" Q22; Guru99 "50+ OOPs Interview Questions" Q39 (9 of 16 lists))_
6. What will be the initial value of an object reference that is defined as an instance variable (Java)? _(Source: GeeksforGeeks "Java Interview Questions and Answers" Q69; Tpoint Tech "Core Java Interview Questions" Q26 (same wording))_
7. What is the lifecycle of an object? _(Source: Guru99 "50+ OOPs Interview Questions" Q13; DataCamp "Top Object-Oriented Programming Interview Questions" Q27 (2 of 16 lists))_
8. Does `b = a` make a copy of the object in Python?
9. What are mutable and immutable objects? Give two examples of each.

## B. Concepts

10. What is a reference? What does a Python variable actually hold?
11. What is aliasing, and why can it surprise you?
12. What does `id()` return? Is it the same every time you run the program?
13. When should you use `is`, and why should you not use it to compare numbers or strings?
14. You print `id(a)` early in a program and later see the same number for a different object `b`. Is that possible?
15. What is `None`, and how should you test for it?
16. What happens to an object when no name refers to it any more?
17. A function receives a list `items` and does `items = items + [4]`. Does the caller's list change? What if it did `items.append(4)` instead?
18. Two `Student` objects have the same name and marks, but `a == b` is False. Why?

## C. Code: predict the output and write it

19. What does this print?

```python
a = [1, 2]
b = a
b += [3]
x = 5
y = x
y += 1
print(a, x)
```
   (a) [1, 2, 3] 5
   (b) [1, 2] 5
   (c) [1, 2, 3] 6
   (d) [1, 2] 6
20. What does this print?

```python
def change(items):
    items.append(4)
    items = [9]

nums = [1, 2, 3]
change(nums)
print(nums)
```
   (a) [1, 2, 3]
   (b) [1, 2, 3, 4]
   (c) [9]
   (d) [9, 4]
21. What does this print, and why?

```python
s = "hi"
t = s
t += "!"
print(s, t)
print(s is t)
```
22. What does this print?

```python
grid = [[0] * 2] * 2
grid[0][0] = 5
print(grid)
```
   (a) [[5, 0], [0, 0]]
   (b) [[5, 0], [5, 0]]
   (c) [[5, 5], [0, 0]]
   (d) An error
23. What does this print?

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

k1 = Student("Kabir", 64)
k2 = Student("Kabir", 64)
k3 = k1
print(k1 == k2, k1 == k3)
```
   (a) True True
   (b) False True
   (c) True False
   (d) False False
24. What does this print?

```python
x = [10, 20]
y = x
del x
y.append(30)
print(y)
try:
    print(x)
except NameError as e:
    print(type(e).__name__, e)
```
25. What does this print?

```python
class Car:
    def __init__(self, color):
        self.color = color

cars = [Car("Red")]
my_car = cars[0]
my_car.color = "Blue"
print(cars[0].color)
```
   (a) Red
   (b) Blue
   (c) An error
   (d) None
26. What does this print?

```python
class Box:
    pass

a = Box()
b = a
a = Box()
print(a is b)
```
   (a) True
   (b) False
   (c) An error
   (d) None
27. Write a function `reset_marks(student)` that sets a student's marks to 0. Show that the caller's object changes.
28. Write a function `compare(a, b)` that returns "same object", "equal, different objects" or "different".
29. Keep a backup of a list of marks so that later changes to the list do not affect the backup. Print both and show they are different objects.
30. Write `with_bonus(marks, bonus)` that returns a new list with the bonus added, without changing the caller's list.

## D. Differences

31. `del x` vs `x = None`: what is the difference?
32. Inside a function, changing the object vs re-binding the parameter: what does the caller see in each case?
33. Python vs C++: what does `b = a` do with an object in each language?

## E. Exam MCQs (Govt, placement tests)

34. In Python, which operator checks whether two names refer to the same object?
   (a) ==
   (b) is
   (c) in
   (d) =
35. Which of these Python types is immutable?
   (a) list
   (b) dict
   (c) tuple
   (d) set
36. C++: what does this program print? (Parameter passing is in the UGC NET CS C++ syllabus.)

```cpp
#include <iostream>
using namespace std;

void f(int x) { x = 10; }
void g(int &x) { x = 20; }

int main() {
    int a = 1;
    f(a);
    cout << a << " ";
    g(a);
    cout << a << endl;
    return 0;
}
```
   (a) 1 1
   (b) 1 20
   (c) 10 20
   (d) 10 1
37. C++: what does this print?

```cpp
#include <iostream>
using namespace std;

struct Box {
    int x;
};

int main() {
    Box a{1};
    Box b = a;
    b.x = 5;
    cout << a.x << " " << b.x << endl;
    return 0;
}
```
   (a) 5 5
   (b) 1 5
   (c) 1 1
   (d) Compile error
38. Java: what does this print?

```java
public class Str {
    public static void main(String[] args) {
        String a = "hi";
        String b = new String("hi");
        System.out.println(a == b);
        System.out.println(a.equals(b));
    }
}
```
   (a) true, then true
   (b) false, then true
   (c) true, then false
   (d) false, then false
39. How does Java pass an object to a method?
   (a) By reference: the method gets the caller’s variable itself
   (b) By value: the method gets a copy of the reference
   (c) By copying the whole object
   (d) By name
40. Java: what does this print?

```java
class Car {
    String color;
}
public class Defaults {
    public static void main(String[] args) {
        Car c = new Car();
        System.out.println(c.color);
    }
}
```
   (a) null
   (b) An empty line
   (c) A compile error
   (d) NullPointerException
41. In CPython, when is an ordinary object (not part of a reference cycle) usually freed?
   (a) Only when the program ends
   (b) As soon as its reference count drops to zero
   (c) When `del` is called on its class
   (d) Every few seconds, by a timer
42. In CPython, `id(obj)` returns:
   (a) the memory address of the object
   (b) the hash of the object
   (c) the number of references to it
   (d) the line where it was created
43. What does this print?

```python
result = None
print(result is None)
print(type(result).__name__)
```
   (a) True, then NoneType
   (b) False, then None
   (c) True, then None
   (d) An error

## F. True or false (common misconceptions)

44. In Python, `b = a` makes a copy of the object.
   (True / False)
45. If `a == b` is True, then `a is b` must be True.
   (True / False)
46. Java passes objects to methods by reference.
   (True / False)
47. A Python string can be changed in place.
   (True / False)
48. `del x` always destroys the object that `x` referred to.
   (True / False)
49. The `id()` of an object can change while the object is alive.
   (True / False)
50. A function can change a list that the caller passed to it, and the caller will see the change.
   (True / False)
51. For objects of a class that does not define `__eq__`, `==` behaves like `is`.
   (True / False)


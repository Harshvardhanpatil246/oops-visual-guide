# Lesson 12 Practice: Operator Overloading

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/operator-overloading), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is operator overloading? Give an example. _(Source: Unstop Q40, Indeed India L4, Edureka Q23, Guru99 Q35, Hackr.io Q19, SoftwareTestingHelp Q29, Final Round AI Q22 (7 of 16 general lists); GeeksforGeeks C++ Q42, Unstop C++ Q22, Hackr.io C++ Q18; GeeksforGeeks Python Q24, PYnative Q16; HCLTech GET 2023 interview: "Operation overloading")_
2. Which operators cannot be overloaded in C++? _(Source: Simplilearn A4: "Name three operators that can't be overloaded."; Tpoint Tech Q29; Hackr.io Q47)_
3. How do you overload an operator in Python? _(Source: PYnative Q16: "What are dunder (magic) methods, and how do you overload operators?"; GeeksforGeeks Python OOP Q24)_
4. What are friend functions and friend classes in C++? _(Source: GeeksforGeeks OOP Q24: "What are friend functions and friend classes?"; Indeed India L11; PrepInsta Q9; Guru99 Q14; all 3 C++ lists (GeeksforGeeks C++ Q46, Unstop C++ Q24, Hackr.io C++ Q17); Infosys SP 2022 interview: "What is a Friend Function?")_
5. Does Java support operator overloading? How is C++ different? _(Source: PrepInsta Infosys interview questions (R1 P3): "What are the differences between C++ and JAVA?", with an operator-overloading row in its answer)_
6. What is the difference between operator overloading and method overriding? _(Source: IBM ASE 2022 interview (GeeksforGeeks): "Overriding and overloading operator difference")_

## B. Concepts

7. What exactly does Python do when it runs `a + b`?
8. Why should `__add__` return a new object instead of changing `self`?
9. What is `NotImplemented`, and how is it different from `NotImplementedError`?
10. When do you need `__radd__`?
11. Does `+=` work if a class defines only `__add__`?
12. Why is operator overloading called polymorphism? Which kind is it?
13. Can operator overloading change the precedence of an operator, or create a new operator?
14. A class defines only `__eq__` and `__lt__`. Which comparisons work?
15. Which Python operators cannot be overloaded?
16. In C++, why does a member `operator+` take one argument, while a non-member (friend) `operator+` takes two?

## C. Code: predict the output and write it

17. What does this program print?

```python
class Money:
    def __init__(self, rs):
        self.rs = rs

    def __add__(self, other):
        return Money(self.rs + other.rs)

    def __repr__(self):
        return f"Money({self.rs})"

m1 = Money(500)
m2 = Money(300)
print(m1 + m2, m1)
```
   (a) Money(800) Money(800)
   (b) Money(800) Money(500)
   (c) 800 500
   (d) TypeError
18. This `__add__` changes `self`. What does the program print?

```python
class Money:
    def __init__(self, rs):
        self.rs = rs

    def __add__(self, other):
        self.rs += other.rs
        return self

m1 = Money(500)
m2 = Money(300)
m3 = m1 + m2
print(m3.rs, m1.rs, m3 is m1)
```
   (a) 800 500 False
   (b) 800 800 False
   (c) 800 800 True
   (d) 500 800 True
19. The class has only `__add__`. What does this print?

```python
class Money:
    def __init__(self, rs):
        self.rs = rs

    def __add__(self, other):
        return Money(self.rs + other.rs)

a = Money(500)
b = a
a += Money(100)
print(a.rs, b.rs, a is b)
```
20. Only `__lt__` is defined. What does this print?

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def __lt__(self, other):
        return self.marks < other.marks

d = Student("Diya", 91)
k = Student("Kabir", 78)
print(k < d, d > k)
try:
    print(d >= k)
except TypeError:
    print("TypeError")
```
   (a) True True, then True
   (b) True False, then TypeError
   (c) True True, then TypeError
   (d) TypeError on the first print
21. The class has `__add__` but no `__radd__`. What does this print?

```python
class Money:
    def __init__(self, rs):
        self.rs = rs

    def __add__(self, other):
        return Money(self.rs + other.rs)

wallet = [Money(200), Money(50)]
print(sum(wallet, Money(0)).rs)
try:
    sum(wallet)
except TypeError as e:
    print(e)
```
   (a) 250, then 250
   (b) 250, then unsupported operand type(s) for +: 'int' and 'Money'
   (c) An error on the first print
   (d) 0, then 250
22. What does this print?

```python
class Money:
    def __init__(self, rs):
        self.rs = rs

    def __eq__(self, other):
        if not isinstance(other, Money):
            return NotImplemented
        return self.rs == other.rs

print(Money(5) == Money(5))
print(Money(5) == 5, Money(5) != 5)
```
23. What does this print?

```python
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __add__(self, o):
        return Vector(self.x + o.x, self.y + o.y)

    def __mul__(self, k):
        return Vector(self.x * k, self.y * k)

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

v1 = Vector(1, 1)
v2 = Vector(2, 3)
print(v1 + v2 * 2)
```
   (a) Vector(6, 8)
   (b) Vector(5, 7)
   (c) Vector(3, 4)
   (d) TypeError
24. This C++ `++` is overloaded to decrement (a UGC NET idea). What does the program print?

```cpp
#include <iostream>
using namespace std;

class Counter {
    int n;
public:
    Counter(int v) : n(v) {}
    void operator++() { --n; }
    int get() { return n; }
};

int main() {
    Counter c(10);
    ++c;
    ++c;
    cout << c.get() << endl;
}
```
   (a) 12
   (b) 10
   (c) 8
   (d) Compile error: ++ must increment
25. What does this C++ program print?

```cpp
#include <iostream>
using namespace std;

class Money {
    int rs;
public:
    Money(int r) : rs(r) {}
    Money operator+(Money o) { return Money(rs + o.rs); }
    friend ostream& operator<<(ostream& out, Money m) {
        return out << "Rs." << m.rs;
    }
};

int main() {
    Money a(500), b(300);
    cout << a + b << " " << a << endl;
}
```
26. Write a class `Time` (hours, minutes) where `+` adds two times and carries minutes over 60, and `==` compares two times. Show that `Time(1, 45) + Time(2, 30)` is `Time(4, 15)`.
27. Write a 2-D `Vector` class where `v1 + v2`, `v * 3` and `3 * v` all work, and `==` compares coordinates.
28. C++: write a class `Complex` (real and imaginary parts, both `int`) with a member `operator+` and a friend `operator<<`, so that `cout << a + b` prints `4+6i` for `a(1, 2)` and `b(3, 4)`.

## D. Differences

29. Operator overloading vs function (method) overloading.
30. `__add__` vs `__radd__` vs `__iadd__`.
31. Operator overloading in Python vs C++ vs Java.
32. C++: member operator function vs friend (non-member) operator function.

## E. Exam MCQs (Govt, bank and placement tests)

33. Compile-time polymorphism in C++ is mainly achieved using ________ and ________. _(Source: SEBI Grade A (IT) 2025, Phase II, official sample question 1 (sebi.gov.in, Feb 2026 PDF; R3 PYQ #25). No key is printed; answer checked in R3 by running C++ code)_
   (a) Inheritance ; pointers
   (b) virtual functions ; inheritance
   (c) function overloading ; operator overloading
   (d) dynamic binding ; base class reference
   (e) Constructors ; destructors
34. Which operator cannot be overloaded? _(Source: NIELIT Scientist-B December 2021, Section B Q54 (GATE Overflow, gateoverflow.in/378709). Answer checked in R3 by compiling)_
   (a) `++`
   (b) `::`
   (c) `~`
   (d) `()`
35. Which of the following is NOT true (C++)? _(Source: UGC NET CS January 2025, Paper 2 Q21 (GATE Overflow, gateoverflow.in/485968); options shortened. Answer checked in R3 by compiling)_
   (a) A static data member is shared by all objects of the class
   (b) A friend function can be called without an object
   (c) The scope resolution operator :: can be overloaded
   (d) A virtual base class removes duplicate copies of the base in multiple inheritance
36. Which statements are TRUE (C++)? I. The ++ operator can be overloaded so that it decrements a value. II. A constructor must always be public. III. The size of an object is the size of its data members plus its member functions. IV. A static data member is shared by all objects of the class. V. The this pointer holds the address of the object that called the member function. _(Source: UGC NET CS December 2025, Paper 2 Q17 (GATE Overflow, gateoverflow.in/529354); statements shortened. Answer checked in R3 by compiling each statement)_
   (a) I, II and III
   (b) II, III and V
   (c) I, IV and V
   (d) II, IV and V
37. Which of these operators CAN be overloaded in C++?
   (a) `sizeof`
   (b) `?:`
   (c) `[]`
   (d) `.`
38. A C++ member function that overloads the binary `+` operator takes how many explicit arguments?
   (a) 0
   (b) 1
   (c) 2
   (d) Any number
39. Which keyword is used to define an overloaded operator in C++?
   (a) `overload`
   (b) `operator`
   (c) `friend`
   (d) `virtual`
40. To print an object with `cout << obj`, `operator<<` is usually written as:
   (a) a member function of the object's class
   (b) a friend (non-member) function
   (c) a virtual function
   (d) a static member function
41. In C++, an overloaded operator must have at least one operand that is:
   (a) an `int`
   (b) a pointer
   (c) an object of a class (or enum) type
   (d) a `const` value
42. Which statement about Java is correct?
   (a) Java lets you overload any operator with the `operator` keyword
   (b) Java has no user-defined operator overloading; only the built-in `+` for String joining
   (c) Java allows overloading only the arithmetic operators
   (d) Java overloads `==` through `equals()`
43. In Python, `x * y` makes Python call first:
   (a) `x.__mul__(y)`
   (b) `y.__mul__(x)`
   (c) `x.__times__(y)`
   (d) `y.__rmul__(x)`
44. `__add__` returns `NotImplemented` for anything that is not a Money, and there is no `__radd__`. What does this program print?

```python
class Money:
    def __init__(self, rs):
        self.rs = rs

    def __add__(self, other):
        if not isinstance(other, Money):
            return NotImplemented
        return Money(self.rs + other.rs)

try:
    print((Money(500) + 100).rs)
except TypeError:
    print("TypeError")
```
   (a) 600
   (b) NotImplemented
   (c) TypeError
   (d) 500

## F. True or false (common misconceptions)

45. Operator overloading lets you invent brand-new operator symbols.
   (True / False)
46. Overloading `+` and `*` for a class can change which one runs first.
   (True / False)
47. Java lets you overload `+` for your own classes.
   (True / False)
48. In C++, the scope resolution operator `::` can be overloaded.
   (True / False)
49. If `__add__` returns `NotImplemented`, Python raises an error at once.
   (True / False)
50. A class that defines only `__add__` still supports `+=`.
   (True / False)
51. A C++ friend function is a member of the class.
   (True / False)
52. In C++, operator overloading is a form of compile-time polymorphism.
   (True / False)


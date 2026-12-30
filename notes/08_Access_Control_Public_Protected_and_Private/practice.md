# Lesson 8 Practice: Access Control: Public, _Protected and __Private

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/access-control), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What are access specifiers (access modifiers)? What is their significance in OOP? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q10; InterviewBit "OOPs Interview Questions" (PDF) Q36; Tpoint Tech "Top 40 OOPs Interview Questions" Q13; Edureka "Top 50 OOPs Interview Questions" Q26, Q27 (14 of 16 lists); Python lists: GeeksforGeeks "Python OOP Interview question" Q21, PYnative "Top 35+ Python OOP Interview Questions" Q9)_
2. Explain public, protected and private with a real-world example. _(Source: Zoho Java developer interview, HR round (GeeksforGeeks, 2019): "A real-world example for public, private, protected")_
3. What are the access modifiers in Java? _(Source: Cognizant GenC Next 2021 interview (GeeksforGeeks): "Access modifiers in java"; Java lists: GeeksforGeeks "Java Interview Questions and Answers" Q68; Tpoint Tech "300+ Core Java Interview Questions" Q17; HowToDoInJava "Java OOP Interview Questions" Q2.7, Q2.8)_
4. Does Python have access modifiers? How do you make an attribute protected or private in Python? _(Source: Access-specifier question on both Python lists: GeeksforGeeks "Python OOP Interview question" Q21; PYnative "Top 35+ Python OOP Interview Questions" Q9 (R2 section 4.3))_
5. What is the difference between a class and a structure (struct) in C++? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q18; InterviewBit "OOPs Interview Questions" (PDF) Q23; Tpoint Tech "Top 40 OOPs Interview Questions" Q12; Edureka "Top 50 OOPs Interview Questions" Q7 (10 of 16 lists))_
6. What access does a member get if you write no access modifier: in Java, and in a C++ class? _(Source: Access specifiers on all 3 C++ lists: GeeksforGeeks "C++ Interview Questions and Answers" Q45; Unstop "51 C++ Interview Questions" Q12; Hackr.io "Top 40 C++ Interview Questions" Q8; and Java lists (R2 section 4))_
7. Can we override a private method in Java? _(Source: Tpoint Tech "300+ Core Java Interview Questions" Q83 "Can we override the private methods?"; same question in GeeksforGeeks "Java Interview Questions and Answers" (R2 #135))_

## B. Concepts

8. What is name mangling in Python?
9. Why does Python use naming conventions instead of access keywords?
10. When should you use a single underscore, and when a double underscore?
11. Is name mangling a security feature? Could you keep a password safe by naming it `__password`?
12. Why are `__init__` and `__str__` not name-mangled, although they start with two underscores?
13. Inside the class, can a method use `self.__balance`? Why does it work there but not outside?
14. In a UML class diagram, what do `+`, `#`, `-` and `~` before a member mean?

## C. Code: predict the output and write it

15. What does this program print?

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self._marks = marks

s = Student("Aarav", 82)
print(s.name, s._marks)
```
   (a) Aarav 82
   (b) AttributeError
   (c) Aarav None
   (d) SyntaxError
16. What does this program print?

```python
class Student:
    def __init__(self, roll):
        self.__roll = roll

s = Student(17)
try:
    print(s.__roll)
except AttributeError:
    print("hidden")
print(s._Student__roll)
```
   (a) 17, then 17
   (b) hidden, then 17
   (c) hidden, then an AttributeError
   (d) 17, then hidden
17. What does this print?

```python
class Car:
    def __init__(self):
        self.brand = "Tata"
        self._speed = 60
        self.__engine_no = "E42"

c = Car()
print(c.__dict__)
```
18. What does this program print?

```python
class Wallet:
    def __init__(self):
        self.__cash = 100

    def cash(self):
        return self.__cash

w = Wallet()
w.__cash = 999
print(w.cash(), w.__cash)
```
   (a) 999 999
   (b) 100 999
   (c) 100 100
   (d) AttributeError
19. Child classes come in Lesson 15; `Savings(Account)` means Savings gets everything Account has. What does this print?

```python
class Account:
    def __init__(self):
        self.__pin = 1234

class Savings(Account):
    def show(self):
        return self.__pin

try:
    print(Savings().show())
except AttributeError as e:
    print(e)
```
   (a) 1234
   (b) 'Savings' object has no attribute '_Savings__pin'
   (c) 'Savings' object has no attribute '__pin'
   (d) None
20. Private methods: what does this print?

```python
class Account:
    def __init__(self, balance):
        self.balance = balance

    def __log(self, msg):
        print("LOG:", msg)

    def deposit(self, amount):
        self.balance += amount
        self.__log(f"deposit {amount}")

a = Account(100)
a.deposit(50)
print(a.balance)
print(hasattr(a, "__log"), hasattr(a, "_Account__log"))
```
21. Write a class `ATMCard` with a public `holder` and a private PIN (`__pin`), and a method `check_pin(pin)` that returns True or False. Show that `card.__pin` cannot be read from outside.
22. Write a class `Employee` with a public `name`, a protected `_salary` and a private `__bank_account`. Add `summary()` that returns the name and salary. Print `summary()` and the object’s `__dict__`.
23. This child class fails with an AttributeError because the parent stores `self.__balance`. Fix the parent so the child can add interest, and print the new balance for Rs. 1000.

```python
class Account:
    def __init__(self, balance):
        self.__balance = balance

class Savings(Account):
    def add_interest(self):
        self.__balance += self.__balance // 10
```

## D. Differences

24. Public vs protected vs private: who can use each?
25. `_name` vs `__name` in Python.
26. Java: `protected` vs default (no modifier).
27. How is private in Python different from private in Java?

## E. Exam MCQs (Govt, bank and placement tests)

28. Public data can be accessed _(Source: IBPS SO IT Officer, CRP SPL-XIV Mains information handout (2024), official sample question (Bankersadda copy; R3 PYQ #26). No key is printed; answer checked by running C++ code)_
   (a) only from the base class itself
   (b) both from the base class and from its derived classes
   (c) cannot be accessed by any method
   (d) only from derived classes
   (e) Other than those given as options
29. A subclass inherits all the members of its base class except: _(Source: IBPS SO IT Officer 2025 cycle (held 9 Nov 2025), Q24, memory-based paper (Adda247; R3 PYQ #35))_
   (a) public members
   (b) protected members
   (c) private members
   (d) static members
   (e) friend functions
30. In C++, if no access specifier is written, the members of a class are:
   (a) public
   (b) private
   (c) protected
   (d) it depends on the compiler
31. In C++, the members of a struct are by default:
   (a) private
   (b) protected
   (c) public
   (d) static
32. What happens when you compile this C++ program?

```cpp
#include <iostream>
using namespace std;

class Account {
    int balance = 500;
public:
    int get() { return balance; }
};

int main() {
    Account a;
    cout << a.get() << endl;
    cout << a.balance << endl;
}
```
   (a) It prints 500 twice
   (b) It prints 500, then crashes
   (c) Compile error: balance is private
   (d) It prints 500 and 0
33. Which access specifier lets a member be used in its own class and in derived classes, but not by unrelated outside code?
   (a) public
   (b) private
   (c) protected
   (d) friend
34. In Java, a member declared with no access modifier can be used from:
   (a) only the same class
   (b) any class in the same package
   (c) any class anywhere
   (d) only subclasses
35. Which is the most restrictive access level in Java?
   (a) public
   (b) protected
   (c) default
   (d) private
36. Inside `class Point`, the attribute `self.__x` is actually stored as:
   (a) __x
   (b) _x
   (c) _Point__x
   (d) Point.__x
37. In a UML class diagram, the sign `#` before an attribute means:
   (a) public
   (b) private
   (c) protected
   (d) static

## F. True or false (common misconceptions)

38. Python has a `private` keyword.
   (True / False)
39. Reading `obj._name` from outside the class raises an error.
   (True / False)
40. A double underscore makes an attribute impossible to reach from outside the class.
   (True / False)
41. `__init__` is renamed by name mangling.
   (True / False)
42. In C++, members of a class are public by default.
   (True / False)
43. In Java, protected members can also be used by other classes in the same package.
   (True / False)
44. A child class can use its parent’s `__secret` by writing `self.__secret`.
   (True / False)
45. Writing `acc.__balance = 0` outside the class changes the private balance.
   (True / False)


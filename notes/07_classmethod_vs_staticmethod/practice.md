# Lesson 7 Practice: @classmethod vs @staticmethod

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/classmethod-staticmethod), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is the difference between @staticmethod and @classmethod? _(Source: GeeksforGeeks "Python OOP Interview Questions" Q16, Q17; PYnative "Python OOP Interview Questions" Q5; DataCamp "Top Object-Oriented Programming Interview Questions" Q49 (both Python lists))_
2. Can you call a (base class) method without creating an instance? _(Source: Edureka "Top 50 OOPs Interview Questions" Q8; PrepInsta "Top 50+ OOPS Interview Questions" Q15, Q16; Simplilearn "OOPs Interview Questions" B8 (3 of 16 general lists))_
3. What is a static method in Java, and what can it not do? _(Source: HCLTech GET 2023 interview experience (GeeksforGeeks): "Static method in Java"; static members are on 3 of 4 Java lists (GeeksforGeeks Java, Tpoint Tech Core Java, HowToDoInJava))_
4. Can we override a static method? _(Source: Tpoint Tech "Core Java Interview Questions" Q43, Q79, Q80; GeeksforGeeks "Java Interview Questions" Q105; upGrad "Java OOPs Interview Questions" I6 (3 of 4 Java lists))_
5. Why is the main() method static in Java? _(Source: Tpoint Tech "Core Java Interview Questions" Q42 ("Why the main() method is static?"); ISRO CSE 2026 Q67 also builds on it)_

## B. Concepts

6. What is `cls` in a class method?
7. What is an alternative constructor, and why is it written as a class method?
8. Can a static method use class attributes?
9. Can a class method use instance attributes like `self.balance`?
10. What happens when you call a class method on an object, like `acc.kind()`?
11. Why does `BankAccount.show()` raise a TypeError when `show` is an instance method?
12. When would you write a plain function instead of a static method?
13. What does the `@` line above `def` do in `@classmethod`?
14. Inside a factory, why write `return cls(holder)` and not `return Account(holder)`?
15. Give one real use each of an instance method, a class method and a static method, for a `Student` class.

## C. Code: predict the output and write it

16. What does this program print?

```python
class Shop:
    city = "Pune"

    @classmethod
    def where(cls):
        return cls.city

    @staticmethod
    def hello():
        return "hello"

print(Shop.where(), Shop.hello())
```
   (a) Pune hello
   (b) TypeError
   (c) city hello
   (d) None hello
17. What does this program print?

```python
class Shop:
    def open(self):
        return "open"

try:
    print(Shop.open())
except TypeError:
    print("TypeError")
print(Shop.open(Shop()))
```
   (a) open, then open
   (b) TypeError, then open
   (c) TypeError, then TypeError
   (d) None, then open
18. What does this program print?

```python
class Pet:
    @classmethod
    def make(cls):
        return cls()

    @staticmethod
    def make_static():
        return Pet()

class Dog(Pet):
    pass

print(type(Dog.make()).__name__, type(Dog.make_static()).__name__)
```
   (a) Dog Dog
   (b) Pet Pet
   (c) Dog Pet
   (d) Pet Dog
19. What does this print? Why does every account change?

```python
class Account:
    rate = 4

    def __init__(self, holder):
        self.holder = holder

    @classmethod
    def set_rate(cls, new_rate):
        cls.rate = new_rate

a = Account("Priya")
b = Account("Rahul")
Account.set_rate(5)
print(a.rate, b.rate, Account.rate)
```
20. What does this program print?

```python
class Tool:
    @staticmethod
    def helper():
        return self.x

try:
    Tool.helper()
except NameError as e:
    print(type(e).__name__, e)
```
   (a) None
   (b) AttributeError 'Tool' has no attribute 'x'
   (c) NameError name 'self' is not defined
   (d) TypeError
21. What does this program print?

```python
class Box:
    @classmethod
    def who(cls):
        return cls.__name__

b = Box()
print(b.who(), Box.who())
```
   (a) b Box
   (b) Box Box
   (c) TypeError
   (d) Box b
22. In Python, a child class defines a static method with the same name as its parent. What does this print?

```python
class Parent:
    @staticmethod
    def kind():
        return "parent"

    def describe(self):
        return self.kind()

class Child(Parent):
    @staticmethod
    def kind():
        return "child"

print(Child().describe())
print(Parent.kind(), Child.kind())
```
   (a) parent, then parent child
   (b) child, then parent child
   (c) child, then child child
   (d) An error
23. Write a class `Employee` with name and salary, and a class method `from_string` that builds an employee from text like "Priya-50000". Print the new employee's name and salary.
24. Write a `Student` class whose `__init__` refuses marks outside 0 to 100. Put the check in a static method `is_valid_marks(m)`, and show that it can also be called without any student.
25. Write a class `Temperature` that stores degrees Celsius, with a class method `from_fahrenheit(f)` as an alternative constructor. Build one from 212 degrees F and print its Celsius value.

## D. Differences

26. Instance method vs class method vs static method.
27. Python @staticmethod vs Java static method.
28. `__init__` vs an alternative constructor (class method).
29. Overriding vs hiding (Java).
30. Static method vs a plain function outside the class.

## E. Exam MCQs (Govt, bank and placement tests)

31. In Java, which keyword is used to declare class-level members that can be used without creating an instance of the class? _(Source: IBPS SO IT Officer Mains, 2022 cycle (held 29 Jan 2023), Q49; memory-based paper (Adda247 PDF); question reworded from the recalled text. Answer checked in R3 by running Java.)_
   (a) final
   (b) static
   (c) transient
   (d) volatile
   (e) synchronized
32. Why is Java not considered a pure object-oriented language? _(Source: ISRO CSE 2026 Q67 (GATE Overflow, gateoverflow.in/559188); options shortened. Answer checked in R3 by reasoning.)_
   (a) It has primitive types (int, char) that are not objects
   (b) It has static members that are used without any object
   (c) A program starts from the static main() method, with no object
   (d) All of the above
33. Which of the following is NOT correct for a virtual function in C++? _(Source: UGC NET CS November 2017, Paper 2 Q14 (GATE Overflow, gateoverflow.in/166248); options shortened. Answer checked in R3 by compiling.)_
   (a) It must be declared public
   (b) It can be a static function
   (c) It is accessed through object pointers
   (d) It is defined in the base class
34. What does this Java program print? _(Source: Exam pattern P15 in research R3 (Java static method hiding))_

```java
class P {
    int x = 10;
    static void who() {
        System.out.println("P.who");
    }
    void me() {
        System.out.println("P.me");
    }
}

class Q extends P {
    int x = 20;
    static void who() {
        System.out.println("Q.who");
    }
    void me() {
        System.out.println("Q.me");
    }
}

public class Main {
    public static void main(String[] args) {
        P r = new Q();
        r.who();
        r.me();
        System.out.println(r.x);
    }
}
```
   (a) Q.who, Q.me, 20
   (b) P.who, Q.me, 10
   (c) P.who, P.me, 10
   (d) Q.who, Q.me, 10
35. What happens when you compile this Java program?

```java
public class Counter {
    int count = 0;

    static void show() {
        System.out.println(count);
    }

    public static void main(String[] args) {
        show();
    }
}
```
   (a) It prints 0
   (b) It prints nothing
   (c) Compile error: non-static variable count cannot be referenced from a static context
   (d) Run-time NullPointerException
36. What happens when you compile this C++ program?

```cpp
class A {
    int x;
public:
    static void f() { x = 5; }
};

int main() {
    A::f();
    return 0;
}
```
   (a) It compiles and sets x to 5
   (b) Compile error: a static member function cannot use the non-static member x
   (c) Run-time error
   (d) It compiles, but x stays 0
37. A static member function in C++ does NOT have:
   (a) a return type
   (b) a this pointer
   (c) parameters
   (d) access to static data members
38. In Python, which decorator makes a method receive the class as its first argument?
   (a) @staticmethod
   (b) @classmethod
   (c) @property
   (d) No decorator is needed
39. A method in a class needs no object data and no class data; it only checks its argument. The best choice in Python is:
   (a) An instance method
   (b) A class method
   (c) A static method
   (d) A constructor
40. How is a static method of a Java class usually called?
   (a) Only through an object: obj.method()
   (b) Through the class name: ClassName.method()
   (c) Only from main()
   (d) Only with the new keyword

## F. True or false (common misconceptions)

41. A static method receives the class as its first argument.
   (True / False)
42. A class method can be called without creating any object.
   (True / False)
43. In Java, a static method can be overridden in a subclass.
   (True / False)
44. A Python static method cannot use class attributes in any way.
   (True / False)
45. When a class method is called on a subclass, `cls` is the subclass.
   (True / False)
46. main() in Java is static so that the JVM can call it without creating an object.
   (True / False)
47. `cls` is a reserved keyword in Python.
   (True / False)
48. An instance method can be called through the class name if you pass an object yourself.
   (True / False)


# Lesson 7: @classmethod vs @staticmethod  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/classmethod-staticmethod/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/classmethod-staticmethod) · Module: Building Classes · ~14 min

**In one line:** The three kinds of method in Python: instance methods get self, class methods get cls, static methods get nothing. Alternative constructors, helpers, the subclass difference, and Java’s static methods.

**📌 Asked as:**
- "What is the difference between staticmethod and classmethod?" _(GeeksforGeeks Python OOP Interview Questions Q17; also PYnative Q5 and DataCamp Q49 (on both Python lists))_
- "Can you call the base class method without creating an instance?" _(Edureka "Top 50 OOPs Interview Questions" Q8; the same wording on PrepInsta Q15 (3 of 16 lists))_
- "Static method in Java" _(HCLTech GET 2023 interview experience (GeeksforGeeks))_
- "Can we override the static method?" _(Tpoint Tech Core Java Interview Questions Q79; asked on 3 of 4 Java lists)_

**You'll learn:**
- Why some methods should not need an object
- Instance vs class vs static methods: self, cls or nothing
- Alternative constructors with @classmethod, helpers with @staticmethod
- The deciding difference: cls follows the subclass
- Java static methods, the static main, and hiding

---

## 1. Not every method needs an object  _(Why it matters)_

So far every method was an **instance method**: it gets the object as `self` and works on that object’s data, like `deposit` adding money to Priya’s balance.

But some jobs belong to the class, not to one object. Building an account from a line of text like "Rahul,800" happens **before** the object exists. Checking that a PAN number has the right format needs **no account at all**. Python has two more kinds of method for these jobs.

> **📌 Note:** You used `@classmethod` in Lesson 5 for an alternative constructor, and you met class attributes like `Student.count` in Lesson 6. This lesson explains how class methods work, and how they differ from `@staticmethod`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/classmethod-staticmethod/1)

## 2. Three kinds of method: self, cls, or nothing  _(Concept)_

An **instance method** gets the object as its first parameter, `self`. A **class method**, marked with `@classmethod`, gets the **class** itself as its first parameter, named `cls` by convention.

A **static method**, marked with `@staticmethod`, gets **nothing extra**: it is a plain function that lives inside the class. In every case Python passes that first argument for you; you never write it in the call.

`kinds.py`
```python
class BankAccount:
    rate = 4             # class data

    def __init__(self, holder):
        self.holder = holder  # object

    def show(self):
        print("Account of", self.holder)

    @classmethod
    def get_rate(cls):
        return cls.rate

    @staticmethod
    def is_valid_pan(text):
        return len(text) == 10

acc = BankAccount("Priya")
acc.show()
print(BankAccount.get_rate())
pan = "ABCDE1234F"
print(BankAccount.is_valid_pan(pan))
```
Output:
```
Account of Priya
4
True
```
_The decorator line (`@classmethod`, `@staticmethod`) above `def` tells Python what to pass. Step 5 writes the full PAN check._

> **✅ Tip:** `self` and `cls` are names chosen by convention, not keywords. Always use them: every Python reader expects them.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/classmethod-staticmethod/2)

## 3. Calling them: on an object or on the class  _(How it works)_

Class methods and static methods can be called **on the class itself**, with no object: `BankAccount.kind()`. They also work on an object; a class method called on an object still gets the class as `cls`.

An instance method needs an object. Call it on the class with no object, `BankAccount.show()`, and Python raises a `TypeError`, because nothing can be passed as `self`.

`calls.py`
```python
class BankAccount:
    def __init__(self, holder):
        self.holder = holder

    def show(self):
        print("show gets", self.holder)

    @classmethod
    def kind(cls):
        print("kind gets", cls.__name__)

    @staticmethod
    def info():
        print("info gets nothing")

acc = BankAccount("Priya")
acc.show()
acc.kind()
BankAccount.kind()
acc.info()
BankAccount.info()
try:
    BankAccount.show()
except TypeError as e:
    print(type(e).__name__)
```
Output:
```
show gets Priya
kind gets BankAccount
kind gets BankAccount
info gets nothing
info gets nothing
TypeError
```
_The full message is `BankAccount.show() missing 1 required positional argument: 'self'`. `cls.__name__` is the class’s name as text._

> **💡 Key idea:** Recall Lesson 3: `acc.show()` really runs `BankAccount.show(acc)`. So an instance method *can* be called through the class, if you pass the object yourself.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/classmethod-staticmethod/3)

## 4. @classmethod: another way to build objects  _(In code)_

The most common use of a class method is an **alternative constructor**, also called a factory method. `from_string` receives the class as `cls`, splits the text, and returns a new object made by calling `cls`, which runs `__init__` as usual.

Python has no constructor overloading (Lesson 5), so named class methods like this are how one class offers several ways to create objects. Class methods also suit class-level data, such as the counter from Lesson 6.

`factory.py`
```python
class BankAccount:
    count = 0

    def __init__(self, holder, balance):
        self.holder = holder
        self.balance = balance
        BankAccount.count += 1

    @classmethod
    def from_string(cls, text):
        holder, amount = text.split(",")
        return cls(holder, int(amount))

    @classmethod
    def total(cls):
        return cls.count

p = BankAccount("Priya", 5000)
r = BankAccount.from_string("Rahul,800")
print(r.holder, r.balance)
print(BankAccount.total())
```
Output:
```
Rahul 800
2
```
_`from_string` builds an object; `total` reads class-level data. Neither needs an existing account._

`builtin.py`
```python
print(dict.fromkeys(["a", "b"], 0))
print(int.from_bytes(b"\x01\x00", "big"))
```
Output:
```
{'a': 0, 'b': 0}
256
```
_Python itself uses class methods as alternative constructors: `dict.fromkeys` and `int.from_bytes`._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/classmethod-staticmethod/4)

## 5. @staticmethod: a helper that belongs with the class  _(In code)_

A **static method** is for a helper that is about the class’s topic but needs neither an object nor the class. `is_valid_pan` checks that a PAN has five letters, four digits and one letter, all in capitals. It uses only its argument.

We keep it in `BankAccount` because it belongs with accounts, and we can call it before any account exists. `__init__` can use it too, to refuse a bad PAN.

`pan.py`
```python
class BankAccount:
    def __init__(self, holder, pan):
        if not self.is_valid_pan(pan):
            raise ValueError("bad PAN")
        self.holder = holder
        self.pan = pan

    @staticmethod
    def is_valid_pan(text):
        return (len(text) == 10
                and text[:5].isalpha()
                and text[5:9].isdigit()
                and text[9].isalpha()
                and text.isupper())

good, bad = "ABCDE1234F", "ABC123"
print(BankAccount.is_valid_pan(good))
print(BankAccount.is_valid_pan(bad))
acc = BankAccount("Priya", good)
print(acc.holder, acc.pan)
try:
    BankAccount("Rahul", "12345")
except ValueError as e:
    print(type(e).__name__, e)
```
Output:
```
True
False
Priya ABCDE1234F
ValueError bad PAN
```
_`ABCDE1234F` is a made-up PAN in the right format. Inside the class, `self.is_valid_pan(...)` and `BankAccount.is_valid_pan(...)` both work; either way the method gets no `self` and no `cls`._

> **⚠️ Careful:** Inside a static method there is no `self` and no `cls`. Writing `self.x` there gives `NameError: name 'self' is not defined`. If the method needs class data, make it a class method instead.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/classmethod-staticmethod/5)

## 6. With inheritance: cls follows the subclass  _(Example)_

Here is the real difference between the two. `SavingsAccount` is a child of `Account`: it **inherits** all its methods (Lesson 15 explains inheritance). Call the class method `open` on `SavingsAccount`, and `cls` is `SavingsAccount`, so you get a savings account.

The static method has no `cls`, so it must name `Account` itself, and it builds a plain `Account` even when called on the child. That is why factories are class methods.

`subclass.py`
```python
class Account:
    def __init__(self, holder):
        self.holder = holder

    @classmethod
    def open(cls, holder):
        return cls(holder)

    @staticmethod
    def open_static(holder):
        return Account(holder)

class SavingsAccount(Account):
    pass

a = SavingsAccount.open("Priya")
b = SavingsAccount.open_static("Rahul")
print(type(a).__name__)
print(type(b).__name__)
```
Output:
```
SavingsAccount
Account
```
_`class SavingsAccount(Account)` means "a SavingsAccount is an Account". `pass` means the child adds nothing new yet._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/classmethod-staticmethod/6)

## 7. Instance vs class vs static method: which one to use  _(Differences)_

Choose by asking what the method needs. If it needs one object’s data, write an instance method. If it needs the class, to build objects or to read and change class-level data, write a class method.

If it needs neither, but belongs with the class, write a static method. A function that has nothing to do with the class can simply stay outside it, as a plain function.

| Method | Gets | Use it for |
|---|---|---|
| Instance method | `self`: the object | Work on one object’s data: `deposit()` |
| `@classmethod` | `cls`: the class | Factories (`from_string()`), class-level data |
| `@staticmethod` | Nothing extra | A helper that belongs with the class: `is_valid_pan()` |

|  | `@classmethod` | `@staticmethod` |
|---|---|---|
| No object needed? | Yes | Yes |
| Class data | Through `cls` | Only by naming the class |
| On a subclass | `cls` is the subclass | Does not know it |
| Has `self`? | No | No |

_The classmethod vs staticmethod question, in four rows._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/classmethod-staticmethod/7)

## 8. How to answer "classmethod vs staticmethod"  _(Interview)_

Begin with what each one receives: a class method gets the class as `cls`, a static method gets nothing. Then give one use of each: a factory like `from_string`, and a helper like `is_valid_pan`.

Finish with the deciding point: a class method knows which class it was called on, even a subclass, while a static method does not. Mention that both can be called without creating an object.

> 🗣️ **Definition:** A class method, marked with @classmethod, receives the class as its first argument, cls, so it can create objects and use class-level data. A static method, marked with @staticmethod, receives neither the object nor the class; it is a plain function kept inside the class.

> 🗣️ **30-second answer:** Python has three kinds of methods. An instance method gets the object as self and works on its data. A class method gets the class as cls; I use it for alternative constructors, like BankAccount.from_string, and for class-level data such as a counter. A static method gets nothing extra; I use it for a helper that belongs with the class, like is_valid_pan. Both class and static methods can be called on the class without an object. The key difference: a class method knows which class it was called on, so a factory called on a subclass builds the subclass; a static method does not.

- **Can you call a method without creating an instance?** Yes, if it is a class method or a static method: `BankAccount.from_string("Rahul,800")`. An instance method needs an object, or you pass one yourself: `BankAccount.show(acc)`.
- **Why is a factory a class method and not a static method?** `cls(...)` builds whatever class the method was called on, so `SavingsAccount.open()` returns a `SavingsAccount`. A static method must name one class and always builds that one.
- **Can a static method use class attributes?** Only by naming the class, like `BankAccount.rate`. It receives no `cls`, so it cannot tell which class called it.
- **Can a class method use instance attributes?** Not directly: it has no `self`. It can create an object with `cls(...)` and then use that object.
- **Is a static method the same as a plain function?** It behaves like one, but it lives inside the class and is called through it. Use it when the helper belongs with the class; otherwise keep a plain function.
- **Can static methods be overridden?** In Python a subclass can define its own static method with the same name, and normal lookup finds it. In Java static methods are not overridden, only hidden (step 9).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/classmethod-staticmethod/8)

## 9. Exam corner: static methods in Java  _(Govt / GATE)_

Java has only one keyword here, **static**. A static method belongs to the class, has no `this`, and is called through the class name, like a Python static method. Java has no class method. `main` is static so the JVM can call it before any object exists.

Static methods are **not overridden**. A child’s static method with the same name only **hides** the parent’s, and the type of the reference decides which one runs.

**Hiding**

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
    public static void main(String[] a) {
        P r = new Q();
        r.who();  // static: hidden
        r.me();   // overridden
        System.out.println(r.x);
    }
}
```
Output:
```
P.who
Q.me
10
```
_`r` has type `P` but points to a `Q`. The static `who()` is chosen by the type `P`; the instance `me()` by the object `Q`. Fields are not overridden either: `r.x` is 10._

**static method**

```java
class Student {
    static int count = 0;

    Student() {
        count++;
    }

    static int total() { // no object
        return count;
    }
}

public class Main {
    public static void main(String[] a) {
        new Student();
        new Student();
        int n = Student.total();
        System.out.println(n);
    }
}
```
Output:
```
2
```

> **Why is main() static?:** The JVM starts a program by calling `main` before any object exists, so `main` must belong to the class. Inside a static method there is no `this`, so instance fields cannot be used directly: javac reports "non-static variable count cannot be referenced from a static context".

> **Where it is tested (research, Dec 2026):** **IBPS SO IT Officer** (2022 cycle, memory-based): the Java keyword for class-level members usable without an instance is **static**. **ISRO CSE 2026**: Java is not a pure OOP language because of primitive types, static members and the static `main`. **UGC NET CS** (November 2017): a virtual function cannot be static; C++ refuses `virtual static`. All three are in the bank.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/classmethod-staticmethod/9)

## 10. Recap  _(Recap)_

An instance method gets the object as `self`; a class method gets the class as `cls`; a static method gets nothing extra. Class and static methods can be called on the class, with no object.

Use class methods for alternative constructors and class-level data, because `cls` follows subclasses. Use static methods for helpers that belong with the class. In Java, static methods are hidden, never overridden.

- ✅ **Instance method**: first parameter `self`, the object. Needs an object to call.
- ✅ **`@classmethod`**: first parameter `cls`, the class. For factories like `from_string()` and class-level data.
- ✅ **`@staticmethod`**: no `self`, no `cls`. For helpers like `is_valid_pan()` that belong with the class.
- ✅ Class and static methods can be called without an object: `BankAccount.from_string(...)`.
- ✅ Java: one keyword, **static** (like a Python static method); `main` is static; static methods are **hidden**, not overridden.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/classmethod-staticmethod/10)


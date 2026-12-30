# Lesson 8: Access Control: Public, _Protected and __Private  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/access-control/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/access-control) · Module: Building Classes · ~13 min

**In one line:** Why a class controls who may use its members, the three levels (public, protected, private), how Python does it with names and name mangling instead of keywords, and the Java and C++ rules that interviews and exams ask about.

**📌 Asked as:**
- "What are access specifiers? What is their significance in OOPs?" _(GeeksforGeeks OOP Interview Questions Q10; on 14 of 16 general interview lists and on both Python lists)_
- "Access modifiers in java" _(Cognizant GenC Next interview experience, 2021 (GeeksforGeeks))_
- "A real-world example for public, private, protected" _(Zoho interview experience, HR round, 2019 (GeeksforGeeks))_
- "Public data can be accessed ..." _(IBPS SO IT Officer: the official sample question in the CRP SPL-XIV Mains handout (2024))_

**You'll learn:**
- Why a class controls who may use its data
- The three levels: public, protected and private
- Python’s way: `name`, `_name`, `__name` and name mangling
- Java’s four modifiers, and C++ class vs struct defaults
- How to answer access questions in interviews and exams

---

## 1. Why control who touches an object’s data?  _(Why it matters)_

In Lesson 1 we saw that Python lets any code write `acc1.balance = -900`. In a big program, many files can reach the same object. If every attribute is open to all of them, one careless line can break the data or read a secret, like the PIN.

So OOP languages let a class decide **which code may use each member**. This is called **access control**, and its keywords or rules are called **access modifiers**, or **access specifiers**.

`open_account.py`
```python
class BankAccount:
    def __init__(self, balance, pin):
        self.balance = balance
        self.pin = pin

acc1 = BankAccount(5000, 4321)
acc1.balance = -900    # no check at all
print(acc1.pin)        # a secret, read
print(acc1.balance)
```
Output:
```
4321
-900
```
_Nothing stops outside code: the balance goes negative and the PIN is read._

> **💡 Key idea:** **Access control** means: the class marks each attribute and method as open to everyone, open to its child classes, or for its own use only. It is the main tool for protecting an object’s data.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/access-control/1)

## 2. Three levels: public, protected and private  _(Concept)_

Most OOP languages use three levels. A **public** member can be used by any code. A **protected** member can be used by the class and by its **child classes**. A **private** member can be used only by the class’s own methods.

Picture rings around the class: private is the innermost ring and public the outermost. In UML class diagrams the signs are plus for public, hash for protected and minus for private.

| Level | Who can use it | UML sign |
|---|---|---|
| public | any code | `+` |
| protected | the class and its child classes | `#` |
| private | only the class’s own methods | `-` |

_Java adds a fourth level, default (package) access: step 7. A child class is a class built from another one (Lesson 15)._

> **Real-world example (Zoho asked for one):** A shop in the front room of a house. The **shop counter is public**: any customer walks in. The **living room is protected**: family members (the child classes) may enter. The **locker is private**: only its owner opens it.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/access-control/2)

## 3. Python has no access keywords: the name is the signal  _(How it works)_

Python has no `public`, `protected` or `private` keywords. Instead, the **name** tells other programmers how to treat a member. A plain name like `balance` is public. One leading underscore, `_balance`, means *internal, please don’t touch it from outside*; people call it protected.

Two leading underscores, `__balance`, make it private. Python then renames it inside the class. This is called **name mangling**.

| Name | Treated as | Python does |
|---|---|---|
| `balance` | public | nothing |
| `_balance` | protected | nothing (a convention) |
| `__balance` | private | renames it |

_Inside class `BankAccount`, `__balance` is renamed to `_BankAccount__balance` (step 5)._

> **What Python’s own style guide says:** PEP 8 calls a single leading underscore a "weak “internal use” indicator" and says "no attribute is really private in Python". It adds that the members meant for child classes are "often called “protected” in other languages". So *protected* is a word borrowed from Java and C++.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/access-control/3)

## 4. Public and _protected in code  _(In code)_

Here `holder` is public and `_balance` is protected. The child class `SavingsAccount` uses `self._balance` inside its own method, which is exactly what protected is meant for. Child classes come properly in Lesson 15.

Now look at the last line. Outside code reads `acc._balance`, and Python does not stop it. The single underscore is a promise between programmers, not a lock.

`protected.py`
```python
class BankAccount:
    def __init__(self, holder, balance):
        self.holder = holder
        self._balance = balance

class SavingsAccount(BankAccount):
    def add_bonus(self, amount):
        self._balance += amount

acc = SavingsAccount("Priya", 5000)
acc.add_bonus(500)
print(acc.holder)
print(acc._balance)
```
Output:
```
Priya
5500
```
_`class SavingsAccount(BankAccount)` makes a child class that gets everything `BankAccount` has. The child may use `_balance`; outside code *can* too, but should not._

> **✅ Tip:** In everyday Python code, a **single underscore** is the usual way to mark an internal detail. Use it when child classes may need the attribute.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/access-control/4)

## 5. __private and name mangling  _(In code)_

Now the balance is `self.__balance`. Inside the class, Python quietly renames it to `_BankAccount__balance`. So `acc.__balance` from outside gives an **AttributeError**: no attribute has that name. The method `get_balance()` still works, because its code is inside the class and is renamed too.

But `acc.__dict__` shows the real name, and `acc._BankAccount__balance` works. Private in Python means *hard to use by accident*, not impossible.

`private.py`
```python
class BankAccount:
    def __init__(self, balance):
        self.__balance = balance

    def get_balance(self):
        return self.__balance

acc = BankAccount(5000)
print(acc.get_balance())
try:
    print(acc.__balance)
except AttributeError as e:
    print(type(e).__name__, e)
print(acc.__dict__)
print(acc._BankAccount__balance)
```
Output:
```
5000
AttributeError 'BankAccount' object has no attribute '__balance'
{'_BankAccount__balance': 5000}
5000
```
_`__dict__` is the dictionary in which an object keeps its attributes. It shows the name Python really stored._

> **Honest note:** The Python tutorial (section 9.6) says: "“Private” instance variables that cannot be accessed except from inside an object don’t exist in Python." It also says the mangling rules "are designed mostly to avoid accidents". Name mangling is **not security**: never rely on it to hide a password.

> **✅ Tip:** Methods can be private too: `def __log(self):` becomes `_BankAccount__log`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/access-control/5)

## 6. Trap: writing acc.__balance from outside  _(Common mistake)_

A favourite trick question: what does `acc.__balance = 0` do outside the class? It does **not** change the private balance. Renaming happens only for names written *inside* the class, so this line simply creates a brand-new attribute called `__balance`.

The method still returns 5000, while `acc.__balance` shows 0. The object now holds two different attributes, as `__dict__` shows.

`trap.py`
```python
class BankAccount:
    def __init__(self, balance):
        self.__balance = balance

    def get_balance(self):
        return self.__balance

acc = BankAccount(5000)
acc.__balance = 0
print(acc.get_balance())
print(acc.__balance)
print(list(acc.__dict__))
```
Output:
```
5000
0
['_BankAccount__balance', '__balance']
```
_`list(acc.__dict__)` lists the names of the attributes the object holds._

> **❌ Common mistake:** Thinking that `obj.__x = value` from outside changes the private attribute. It creates a new public attribute named `__x`; the real one, `_ClassName__x`, is untouched.

> **Why name mangling exists:** Its real job is to avoid **name clashes**. If a child class also uses `__balance`, it gets its own `_SavingsAccount__balance`, so it cannot overwrite the parent’s value by accident.

> **📌 Note:** `__init__`, `__str__` and other dunder names are **not** renamed. Mangling needs two leading underscores and at most one trailing underscore; dunder names end with two.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/access-control/6)

## 7. Java and C++: real access keywords  _(Differences)_

Java and C++ check access when the code is **compiled**. Use a private field from outside, and the program does not even build. Java has four levels: `private`, default (no keyword: same package only), `protected` and `public`.

C++ has `private`, `protected` and `public`. In a C++ `class`, members are private unless you say otherwise; in a `struct`, they are public. Python checks nothing in advance: it relies on names.

| Java modifier | Who can use it | Nearest in Python |
|---|---|---|
| `private` | the same class only | `__name` |
| default (no keyword) | classes in the same package | no equivalent |
| `protected` | same package + subclasses | `_name` |
| `public` | every class | `name` |

_A **package** in Java is a folder of related classes._

**Python**

```python
class BankAccount:
    def __init__(self):
        self.__balance = 5000

acc = BankAccount()
try:
    print(acc.__balance)
except AttributeError as e:
    print("AttributeError:", e)
```
Output:
```
AttributeError: 'BankAccount' object has no attribute '__balance'
```
_Python finds out only when the line runs._

**Java**

```java
class BankAccount {
    private int balance = 5000;
}

public class Main {
    public static void main(String[] a) {
        BankAccount acc =
            new BankAccount();
        System.out.println(acc.balance);
    }
}
```
_Does not compile. javac says: `balance has private access in BankAccount`._

**C++**

```cpp
#include <iostream>
using namespace std;

class BankAccount {
    int balance = 5000;  // private
};

int main() {
    BankAccount acc;
    cout << acc.balance;
}
```
_Does not compile. g++ says: `'int BankAccount::balance' is private within this context`._

> **🧩 In C++:** A C++ `class` makes members **private by default**; a `struct` makes them **public by default**. That default is the main difference between the two, and it is what "class vs structure" questions want.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/access-control/7)

## 8. How to answer "What are access modifiers?"  _(Interview)_

Start with the definition, name the three levels, then show you know Python’s twist: naming conventions and name mangling instead of keywords. Finish with a small example, like a bank account with a private balance.

If the interviewer works in Java, add the default package level. If they work in C++, add that class members are private by default and struct members are public.

> 🗣️ **Definition:** Access modifiers, also called access specifiers, set the visibility of a class’s attributes and methods. Public members can be used by any code, protected members by the class and its subclasses, and private members only inside the class itself.

> 🗣️ **30-second answer:** Access modifiers control which code can use a class’s members. They protect an object’s data and hide internal details, so the class can check every change. Java and C++ have keywords: public, protected and private, and Java also has default, package-level access. Python has no such keywords. It uses names: a plain name is public, a single underscore means internal or protected, and a double underscore triggers name mangling, which renames `__balance` to `_BankAccount__balance`. So in Python privacy is a convention, not a lock. For example, a bank account’s holder name can be public while its balance is private and changes only through deposit and withdraw.

- **Why do we need access modifiers?** To protect data (only the class’s own methods, with their checks, can change private data), to hide details so they can change later without breaking other code, and to make the public part of a class clear and small.
- **Is private really private in Python?** No. `__x` is only renamed to `_ClassName__x`, which anyone can still use. Python’s style guide says "no attribute is really private in Python". It prevents accidents, not determined access.
- **What is name mangling?** Inside a class body, Python rewrites any name of the form `__x` (two leading underscores, at most one trailing) to `_ClassName__x`. It mainly stops child classes from clashing with the parent’s names.
- **Single or double underscore: which should I use?** Use a single underscore for internal details; it is the normal choice and child classes can use it. Use a double underscore only when you must stop a child class from overwriting the name by accident.
- **What is the default access in Java, and in C++?** Java: with no keyword, a member is package-private (usable only inside the same package). C++: members of a `class` are private by default, members of a `struct` are public.
- **Can we override a private method in Java?** No. A private method is not visible to subclasses, so a method with the same name in the child is a new, separate method. Putting `@Override` on it gives a compile error.
- **Are private members inherited?** Java: private members are not inherited (a subclass cannot use them). C++: they are part of the derived object but not accessible. Python: the attribute is in the object, but `self.__x` in the child is renamed to `_Child__x` and fails.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/access-control/8)

## 9. Exam corner: the IBPS SO sample question  _(Govt / GATE)_

The IBPS SO IT Officer handout prints one official sample question, and it is about access: "Public data can be accessed" from where? The best option is **both from the base class and from its derived classes**.

Public data can be used by outside code as well, but that is not among the options. And in the 2025 paper, a memory-based question asked which members a subclass does not inherit: the **private** ones.

> **Where access is tested (research, Dec 2026):** **IBPS SO IT Officer**: the official sample in the CRP SPL-XIV Mains handout (2024), and Q24 of the 2025 memory-based paper (private members are not inherited). **UGC NET CS**, **ISRO** and **NIELIT** ask OOP mostly in C++ style. The usual access pattern in tests is a C++ program that uses a private member from outside: it does not compile. Answers in this course were checked by running code.

`public_data.cpp`
```cpp
#include <iostream>
using namespace std;

class Base {
public:
    int pub = 1;
};

class Derived : public Base {
public:
    int get() { return pub; }
};

int main() {
    Derived d;
    cout << "outside=" << d.pub;
    cout << " derived=" << d.get();
    cout << endl;
}
```
Output:
```
outside=1 derived=1
```
_Public data is used from the derived class and from outside (`main`)._

> **✅ Tip:** In exam options, **public** is the widest level, **private** the narrowest. If "outside code" is missing from the options, pick the one that includes derived classes.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/access-control/9)

## 10. Recap  _(Recap)_

Access control decides which code may use each member: public for everyone, protected for the class and its children, private for the class alone. Java and C++ enforce it with keywords when the code is compiled.

Python uses names instead: `name`, `_name` and `__name`, where the double underscore triggers name mangling. It prevents accidents, not determined access.

- ✅ **Public**: any code · **protected**: the class and its child classes · **private**: only the class itself.
- ✅ Python has **no access keywords**: `name` is public, `_name` is internal (protected), `__name` is private.
- ✅ `__name` is **name-mangled** to `_ClassName__name`: an AttributeError from outside, but still reachable. Not security.
- ✅ `obj.__x = 1` written outside the class creates a **new** attribute; it does not touch the private one.
- ✅ Java: private, default (package), protected, public. C++: `class` members private by default, `struct` members public.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/access-control/10)


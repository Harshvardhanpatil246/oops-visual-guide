# Lesson 9: Encapsulation: Getters, Setters and @property  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/encapsulation/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/encapsulation) · Module: Building Classes · ~14 min

**In one line:** What encapsulation is (bundling data with its methods and controlling access), why it keeps an object’s rules true, data hiding, getters and setters the Java way, and the Pythonic @property with validation and read-only attributes.

**📌 Asked as:**
- "What is Encapsulation?" _(GeeksforGeeks OOP Interview Questions Q6; on 13 of 16 general lists; asked in interviews at 6 of the 10 companies researched)_
- "encapsulation vs data-hiding" _(Wipro Elite NTH 2022 interview experience (GeeksforGeeks))_
- "What is a getter method and a setter method, and why are they used?" _(PrepInsta "Top 50+ OOPS Interview Questions" Q33)_
- "Explain encapsulation." _(Cognizant GenC Next 2022 and Hexaware GET 2024 interview experiences (GeeksforGeeks))_

**You'll learn:**
- What encapsulation is: bundle data with methods, control access
- Why it matters: rules like "balance is never negative"
- Data hiding, and how it differs from encapsulation
- Getters and setters, and the Pythonic `@property`
- How to answer "What is encapsulation?" with a real example

---

## 1. Encapsulation: data and methods in one capsule  _(Concept)_

Encapsulation means two things together. First, **bundling**: a class keeps its data and the methods that work on that data in one unit, like medicine inside a capsule. Second, **controlling access**: outside code does not touch the data directly. It calls the methods, and the methods decide what is allowed.

You already know both halves. Lesson 1 bundled a balance with `deposit()` and `withdraw()`, and Lesson 8 marked internal members with an underscore.

> **💡 Key idea:** **Encapsulation** = bundling data with the methods that use it **+** restricting direct access to that data, so it changes only through those methods. It is the first of the four pillars.

> **🌍 Real world:** A **medicine capsule**: the shell holds the powder together and keeps it from spilling. You take the capsule; you never handle the powder. A class is the shell, its data is the powder, and its methods are the only way to use it.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/encapsulation/1)

## 2. Why encapsulate? To keep the rules true  _(Why it matters)_

Every class has rules that must always hold. For a bank account: **the balance is never negative**. A rule like this is called an **invariant**. If the balance is a plain public attribute, any line such as `acc.balance = -900` breaks it, and the class cannot even notice.

When every change goes through a method, the class checks the rule in one place. A bad withdrawal is refused, and the balance stays correct.

`withdraw.py`
```python
class BankAccount:
    def __init__(self, balance):
        self._balance = balance

    def withdraw(self, amount):
        if amount > self._balance:
            print("Refused: not enough")
        else:
            self._balance -= amount

    def get_balance(self):
        return self._balance

acc = BankAccount(5000)
acc.withdraw(9000)
acc.withdraw(2000)
print(acc.get_balance())
```
Output:
```
Refused: not enough
3000
```
_The check lives inside `withdraw()`, so no withdrawal can make the balance negative. 5000 - 2000 = 3000._

**Open attribute**
- any code can set any value
- rules are checked nowhere
- a bug can be anywhere

**Encapsulated**
- changes go through methods
- rules are checked in one place
- a bug is in one class

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/encapsulation/2)

## 3. Data hiding: keep the data in, expose methods  _(How it works)_

**Data hiding** is the part of encapsulation that keeps the data out of direct reach. In Python we mark the attribute as internal with an underscore, `_balance`, and give outside code only methods: `deposit()`, `withdraw()` and `get_balance()`.

Outside code now asks the object instead of reaching in. And if we later change how the balance is stored, only the class changes. The code that uses it stays the same.

1. Keep the data internal: `self._balance` (Lesson 8).
2. Give outside code public methods for what it really needs: `deposit()`, `withdraw()`, `get_balance()`.
3. Put every check inside those methods.

> **💡 Key idea:** **Data hiding** = restricting direct access to an object’s data. It is how encapsulation *protects* the data; bundling is how it *organises* it.

> **☕ In Java:** In Java and C++ the data is made truly unreachable with `private`. Python relies on the underscore convention, so data hiding there is a promise that good code keeps.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/encapsulation/3)

## 4. Getters and setters: the Java way  _(How it works)_

The classic way to control access is a pair of methods. A **getter** returns the value; a **setter** checks a new value and only then stores it. Here `set_balance(-900)` raises a **ValueError**, so the bad value never gets in.

Java code uses this pattern everywhere: a `private` field with `getBalance()` and `setBalance()`. It works in Python too, but every read and write becomes a method call.

**Python**

```python
class BankAccount:
    def __init__(self, balance):
        self._balance = balance

    def get_balance(self):
        return self._balance

    def set_balance(self, value):
        if value < 0:
            raise ValueError("negative")
        self._balance = value

acc = BankAccount(5000)
acc.set_balance(7000)
print(acc.get_balance())
try:
    acc.set_balance(-900)
except ValueError as e:
    print("ValueError:", e)
print(acc.get_balance())
```
Output:
```
7000
ValueError: negative
7000
```
_`raise ValueError(...)` stops the setter with an error; `try` / `except` catches it here so we can print it. Exceptions get their own lesson (Lesson 27)._

**Java**

```java
class BankAccount {
    private int balance;

    public int getBalance() {
        return balance;
    }

    public void setBalance(int value) {
        if (value < 0) {
            System.out.println("Refused");
            return;
        }
        balance = value;
    }
}

public class Main {
    public static void main(String[] a) {
        BankAccount acc =
            new BankAccount();
        acc.setBalance(7000);
        acc.setBalance(-900);
        int b = acc.getBalance();
        System.out.println(b);
    }
}
```
Output:
```
Refused
7000
```
_The field is `private`, so the setter is the only way to change it._

> **📌 Note:** Getters are also called **accessors** and setters **mutators**. Give a getter or setter only to what outside code really needs; not every attribute needs both.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/encapsulation/4)

## 5. The Pythonic way: @property and a setter  _(In code)_

Python offers something neater. Put `@property` above a method named `balance`, and `acc.balance` runs that method, the **getter**. Add `@balance.setter`, and `acc.balance = 7000` runs the **setter**, with your check inside.

The outside code looks like a plain attribute, but every read and write passes through your methods. Even `__init__` uses the setter, so an account cannot start with a negative balance.

`property.py`
```python
class BankAccount:
    def __init__(self, balance):
        self.balance = balance  # checked

    @property
    def balance(self):
        return self._balance

    @balance.setter
    def balance(self, value):
        if value < 0:
            raise ValueError("negative")
        self._balance = value

acc = BankAccount(5000)
acc.balance = 7000
print(acc.balance)
try:
    acc.balance = -900
except ValueError as e:
    print("ValueError:", e)
print(acc.balance)
try:
    BankAccount(-100)
except ValueError as e:
    print("ValueError:", e)
```
Output:
```
7000
ValueError: negative
7000
ValueError: negative
```
_The real value lives in `self._balance`. The property `balance` is the public door to it._

> **Classic bug:** Inside the getter and setter, use `self._balance`, not `self.balance`. Writing `self.balance` there calls the property again and again, until Python stops with a **RecursionError**.

> **✅ Tip:** Big advantage: you can start with a plain attribute and add a property later. Code that reads `acc.balance` does not change at all.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/encapsulation/5)

## 6. Read-only property: the ATM rule  _(Example)_

An ATM shows you the balance, but you cannot type in a new one. You can only press **withdraw** or **deposit**, and the machine checks first. A property **without a setter** does exactly this.

Here `acc.balance` can be read, and only `withdraw()` can change it. Trying `acc.balance = 1000000` gives an **AttributeError**, because the property has no setter.

`atm.py`
```python
class BankAccount:
    def __init__(self, holder, balance):
        self.holder = holder
        self._balance = balance

    @property
    def balance(self):  # read-only
        return self._balance

    def withdraw(self, amount):
        if 0 < amount <= self._balance:
            self._balance -= amount
            return True
        return False

acc = BankAccount("Diya", 3000)
print(acc.withdraw(5000), acc.balance)
print(acc.withdraw(1000), acc.balance)
try:
    acc.balance = 1000000
except AttributeError as e:
    print("AttributeError:", e)
```
Output:
```
False 3000
True 2000
AttributeError: property 'balance' of 'BankAccount' object has no setter
```
_This error text is from Python 3.14; older Python versions word it differently._

> **Real-life examples:** **ATM**: you see the balance and use buttons; the cash box stays inside. **Car speedometer**: you read the speed, you change it only with the pedals. Both are read-only views plus controlled actions.

> **✅ Tip:** A read-only property is also good for values computed from other data, such as a rectangle’s `area` from its width and height.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/encapsulation/6)

## 7. Encapsulation vs data hiding, and get/set vs @property  _(Differences)_

Encapsulation is the bigger idea: bundle the data with its methods and control how it is used. **Data hiding** is one part of it: keeping the data itself out of direct reach. You can bundle without hiding, but good encapsulation does both.

For access in Python, prefer `@property` to `get_` and `set_` methods: the caller writes `acc.balance`, and your checks still run.

|  | Encapsulation | Data hiding |
|---|---|---|
| Meaning | bundle data + methods; control access | restrict direct access to the data |
| Scope | the wider design idea | one part of encapsulation |
| Python | class, methods, `@property` | `_name`, `__name` |
| Java / C++ | class + getters and setters | `private` fields |

**`get_x()` / `set_x()` methods**
- explicit method calls
- the Java and C++ habit
- callers change if you add them later

**`@property`**
- reads like an attribute: `acc.balance`
- the Pythonic way
- add checks later; callers stay the same

> **Not the same as abstraction:** Abstraction shows *what* an object does and hides *how* it does it. Encapsulation bundles and protects the data. Lesson 10 compares them in detail.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/encapsulation/7)

## 8. How to answer "What is encapsulation?"  _(Interview)_

Give the definition in one sentence, then say why it matters: the object’s rules stay true because every change passes through its methods. Say how Python does it, with an underscore and `@property`, and end with a real example like the bank account or the ATM.

Expect the follow-up "encapsulation versus data hiding", and sometimes "versus abstraction".

> 🗣️ **Definition:** Encapsulation is bundling an object’s data and the methods that work on that data into one unit, the class, and restricting direct access to the data so that it can be changed only through those methods.

> 🗣️ **30-second answer:** Encapsulation means a class keeps its data and its methods together and controls how the data is used. Outside code does not change the data directly; it calls methods, and those methods enforce the rules. For example, a bank account keeps its balance internal, and deposit and withdraw refuse any change that would make it negative. In Java this is done with private fields and public getters and setters. In Python we mark the data internal with an underscore and use @property, so `acc.balance` still reads like an attribute but runs our checks. The benefits are safer data, rules checked in one place, and freedom to change the inside without breaking other code.

- **What are the advantages of encapsulation?** Data is protected (invalid values are refused), rules are checked in one place, the inside can change without breaking callers, classes are easier to test and reuse, and the public part of a class stays small and clear.
- **What is data hiding? How is it different from encapsulation?** Data hiding restricts direct access to an object’s data (private fields in Java, `_name` in Python). Encapsulation is the wider idea: bundling data with its methods and controlling access. Data hiding is one part of encapsulation.
- **How do you achieve encapsulation in Python?** Keep the data in internal attributes (`_balance`), expose methods for what callers need, and use `@property` with a setter to run checks when the value is read or written.
- **How do you achieve it in Java?** Declare the fields `private` and provide `public` getter and setter methods, with checks in the setters.
- **Why use getters and setters instead of public fields?** A setter can check a value before storing it, a getter can format or compute the value, and you can make a value read-only by giving only a getter. With a public field, none of this is possible.
- **What is `@property` in Python?** A decorator that turns a method into something you use like an attribute: `acc.balance` calls the getter, and with `@balance.setter`, `acc.balance = x` calls the setter.
- **Encapsulation vs abstraction?** Encapsulation bundles data with methods and protects the data. Abstraction shows only what an object does and hides how it does it. Lesson 10 covers this.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/encapsulation/8)

## 9. Exam corner: the encapsulation trap  _(Govt / GATE)_

In the 2024 IBPS SO paper, a memory-based question asked which concept hides the implementation and shows only the needed functions. Many students pick encapsulation, but the answer is **abstraction**.

Remember the cue words. "Wrapping data and functions into a single unit" means encapsulation. "Hiding how it works, showing only what is essential" means abstraction. "Data members made private" means data hiding.

> **Where encapsulation is tested (research, Dec 2026):** **SEBI Grade A (IT) 2025**: the official Phase II syllabus row "Abstraction, Encapsulation, Polymorphism, Inheritance" (20 of 100 marks). **UGC NET CS** Unit 3 lists "Class, Object, Inheritance, Encapsulation, Abstract Class, Polymorphism". **IBPS SO 2024**: the abstraction-vs-encapsulation trap above. Exam code is mostly C++.

`encapsulation.cpp`
```cpp
#include <iostream>
using namespace std;

class Account {
    int balance = 0;   // private
public:
    void deposit(int amt) {
        if (amt > 0) balance += amt;
    }
    int getBalance() { return balance; }
};

int main() {
    Account a;
    a.deposit(500);
    a.deposit(-200);
    cout << a.getBalance() << endl;
}
```
Output:
```
500
```
_The C++ exam pattern: private data, public functions with checks. The deposit of -200 is ignored._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/encapsulation/9)

## 10. Recap  _(Recap)_

Encapsulation bundles an object’s data with its methods and controls access, so rules like "balance is never negative" always hold. Data hiding is the part that keeps the data out of direct reach.

Java uses private fields with getters and setters. Python uses an underscore and `@property`, with a setter for checks, or no setter for a read-only value.

- ✅ **Encapsulation** = bundle data + methods in one class, and restrict direct access to the data.
- ✅ Why: the class checks its rules (invariants) in one place; the inside can change without breaking callers.
- ✅ **Data hiding** is one part of encapsulation: keep the data out of direct reach (`private`, `_name`).
- ✅ Getters read, setters check and then write. Java: `getBalance()` / `setBalance()`.
- ✅ Python: `@property` for the getter, `@x.setter` for checks (ValueError on bad values); no setter = read-only.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/encapsulation/10)


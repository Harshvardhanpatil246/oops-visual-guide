# Lesson 15: Inheritance: IS-A, Parent and Child Classes  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/inheritance) · Module: Inheritance · ~14 min

**In one line:** Inheritance lets a child class reuse a parent class. Learn the names (superclass, base class, subclass, derived class), the Python, Java and C++ syntax, how Python finds an inherited method, what is and is not inherited, the IS-A test with `isinstance()` and `issubclass()`, and the limitations interviewers ask about.

**📌 Asked as:**
- "What is Inheritance? What is its purpose?" _(GeeksforGeeks OOP Interview Questions Q8; on 14 of 16 general interview lists)_
- "What are inheritance and its types? explain it with real life examples?" _(Infosys Digital Specialist Engineer interview, 2021 (GeeksforGeeks interview experience))_
- "Are there any limitations on Inheritance?" _(GeeksforGeeks OOP Interview Questions Q12; on 11 of 16 lists)_
- "What is the difference between a base class and a superclass?" _(Tpoint Tech Top 40 OOPs Interview Questions Q34; on 5 of 16 lists)_

**You'll learn:**
- What inheritance is, and its names: parent, superclass, base class
- Writing it in Python, Java and C++
- How Python finds an inherited method, and what is inherited
- The IS-A test, `isinstance()` and `issubclass()`
- The limitations of inheritance, and the interview and exam answers

---

## 1. Why inheritance: stop writing the same code twice  _(Why it matters)_

Picture a pet-care app with a `Dog` class and a `Cat` class. Both keep a name, and both have an `eat()` method with exactly the same code. Only `bark()` and `meow()` are different.

Copying code like this is risky. When you fix a bug in one `eat()`, you must remember the other one too, and every new animal means one more copy. **Inheritance** lets you write the shared part once.

`duplicate.py`
```python
class Dog:
    def __init__(self, name):  # same
        self.name = name

    def eat(self):             # same
        print(self.name, "eats")

    def bark(self):
        print(self.name, "says Woof")

class Cat:
    def __init__(self, name):  # same
        self.name = name

    def eat(self):             # same
        print(self.name, "eats")

    def meow(self):
        print(self.name, "says Meow")

Dog("Tommy").eat()
Cat("Kitty").eat()
```
Output:
```
Tommy eats
Kitty eats
```
_The lines marked `# same` are copies: one idea, written twice._

> **💡 Key idea:** The idea of inheritance: put what several classes share into **one parent class**, and let each child class add only what is different.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance/1)

## 2. Inheritance: a child class gets its parent’s members  _(Concept)_

**Inheritance** lets a new class reuse an existing class. The existing class is the **parent**, and the new one is the **child**. The child automatically gets the parent’s attributes and methods, and adds its own. Here `Animal` keeps the name and `eat()`, while `Dog` adds only `bark()`.

A real-life example: a savings account is a bank account. It has everything an account has, plus interest.

|  | The class you reuse | The new class |
|---|---|---|
| Everyday word | parent class | child class |
| Java word | superclass | subclass |
| C++ and Python docs | base class | derived class |
| In this lesson | `Animal` | `Dog`, `Cat` |

_In UML the arrow with a hollow triangle points from the child to the parent and reads "inherits from"._

> **Base class vs superclass?:** A trick question: they are the **same thing**, named by different languages. Oracle’s Java tutorial says a subclass is "also a derived class, extended class, or child class", and a superclass is "also a base class or a parent class".

> **Real-life examples:** A **savings account** is a bank account (holder, balance, deposit, withdraw) plus interest. A **car** is a vehicle (brand, start, stop) plus a boot. A **manager** is an employee (name, salary) plus a team to lead.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance/2)

## 3. In code: `class Dog(Animal):`  _(In code)_

In Python, you write the parent’s name in brackets after the class name: `class Dog(Animal):`. `Dog` defines only `bark()`, yet `d.eat()` works, and `Dog("Tommy")` works too, because `Dog` uses the `__init__` of `Animal`.

Java writes `class Dog extends Animal`, and C++ writes `class Dog : public Animal`. Those two languages do not inherit constructors, so `Dog` writes a short one that passes the name up to the parent.

**Python**

```python
class Animal:                # parent
    def __init__(self, name):
        self.name = name

    def eat(self):
        print(self.name, "eats")

class Dog(Animal):           # child
    def bark(self):
        print(self.name, "says Woof")

class Cat(Animal):           # child
    def meow(self):
        print(self.name, "says Meow")

d = Dog("Tommy")  # Animal's __init__
d.eat()           # from Animal
d.bark()          # Dog's own
c = Cat("Kitty")
c.eat()
c.meow()
```
Output:
```
Tommy eats
Tommy says Woof
Kitty eats
Kitty says Meow
```
_`Dog` and `Cat` contain no `__init__` and no `eat()`: both come from `Animal`. Each child adds one method of its own._

**Java**

```java
class Animal {
    String name;
    Animal(String n) { name = n; }
    void eat() {
        String s = name + " eats";
        System.out.println(s);
    }
}

class Dog extends Animal {
    Dog(String n) { super(n); }
    void bark() {
        String s = name + " says Woof";
        System.out.println(s);
    }
}

public class Main {
    public static void main(
            String[] args) {
        Dog d = new Dog("Tommy");
        d.eat();
        d.bark();
    }
}
```
Output:
```
Tommy eats
Tommy says Woof
```
_`extends` names the parent. `super(n)` calls the parent’s constructor (Lesson 16). Without the `Dog(String n)` line, javac stops: "constructor Animal in class Animal cannot be applied to given types"._

**C++**

```cpp
#include <iostream>
#include <string>
using namespace std;

class Animal {
public:
    string name;
    Animal(string n) : name(n) {}
    void eat() {
        cout << name << " eats\n";
    }
};

class Dog : public Animal {
public:
    Dog(string n) : Animal(n) {}
    void bark() {
        cout << name << " says Woof\n";
    }
};

int main() {
    Dog d("Tommy");
    d.eat();
    d.bark();
}
```
Output:
```
Tommy eats
Tommy says Woof
```
_`: public Animal` names the parent, and `: Animal(n)` calls its constructor. Write `public`: with `class`, leaving it out makes the inheritance private, and g++ rejects `d.eat()` ("'Animal' is not an accessible base of 'Dog'")._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance/3)

## 4. How Python finds `d.eat()`  _(How it works)_

Nothing is copied into `Dog`. When you call `d.eat()`, Python first looks for `eat` in the object’s class, `Dog`. It is not there, so the search moves up to the parent, `Animal`, and finds it. `Dog("Tommy")` finds the `__init__` of `Animal` in the same way.

If `Dog` defines its own `speak()`, the search stops at `Dog`, and the parent’s `speak()` is never reached. That is **method overriding**, the topic of Lesson 19.

`lookup.py`
```python
class Animal:
    def __init__(self, name):
        self.name = name

    def eat(self):
        print(self.name, "eats")

    def speak(self):
        print(self.name, "makes noise")

class Dog(Animal):
    def speak(self):         # overrides
        print(self.name, "says Woof")

d = Dog("Tommy")
d.eat()      # not in Dog: Animal's
d.speak()    # found in Dog: stops
Animal("Moti").speak()
```
Output:
```
Tommy eats
Tommy says Woof
Moti makes noise
```
_`d.eat()` runs the method of `Animal`, with `self` being the Dog. `d.speak()` runs the Dog’s own version; a plain `Animal` still uses its own._

> **From the Python tutorial (9.5):** "If a requested attribute is not found in the class, the search proceeds to look in the base class. This rule is applied recursively if the base class itself is derived from some other class."

> **💡 Key idea:** Because nothing is copied, a fix to `Animal.eat()` reaches every `Dog` and `Cat` at once. The search ends at `object`, the class that every Python class inherits from.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance/4)

## 5. What a child gets, and the one Python twist  _(How it works)_

A child gets everything its parent defines: methods, class attributes such as `legs`, the attributes the parent’s `__init__` sets, and that `__init__` itself when the child has none. If the child writes its own `__init__`, the parent’s one no longer runs by itself; Lesson 16 fixes that with `super()`.

The one twist is private names. Python stores `self.__chip` as `_Animal__chip`, so code inside `Dog` cannot use `self.__chip`.

| From Animal | Does a Dog get it? |
|---|---|
| methods: `eat()` | Yes |
| class attribute: `legs = 4` | Yes, shared with the parent |
| `self.name`, set in `__init__` | Yes, because `Animal.__init__` runs |
| `__init__` itself | Yes, if `Dog` has no `__init__` |
| private `self.__chip` | Kept as `_Animal__chip`; `Dog` code cannot say `self.__chip` |

`inherited.py`
```python
class Animal:
    legs = 4
    def __init__(self, name):
        self.name = name
        self.__chip = "A-101"

class Dog(Animal):
    def show(self):
        print(self.name, self.legs)
        try:
            print(self.__chip)
        except AttributeError as e:
            print("Error:", e)

d = Dog("Tommy")
d.show()
print(d._Animal__chip)
```
Output:
```
Tommy 4
Error: 'Dog' object has no attribute '_Dog__chip'
A-101
```
_Inside `Dog`, `self.__chip` is renamed to `self._Dog__chip`, which does not exist. Name mangling (Lesson 8) keeps the private names of parent and child apart. If children need the value, use one underscore: `_chip`._

> **Java and C++: what is not inherited:** **Constructors** are not inherited. Oracle: "Constructors are not members, so they are not inherited by subclasses, but the constructor of the superclass can be invoked from the subclass." **Private members**: "A subclass does not inherit the private members of its parent class" (Java). In C++ the private part is still inside the object, but the derived class cannot use it (step 9).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance/5)

## 6. The IS-A test, in words and in code  _(Example)_

Use inheritance only when the sentence *the child IS-A parent* is true. A dog is an animal, and a savings account is a bank account, so inheritance fits. A car is not an engine: a car **has** an engine. That is a HAS-A relationship, built by keeping one object inside another (Lesson 18).

In code, `isinstance(d, Animal)` asks the IS-A question about an object, and `issubclass(Dog, Animal)` asks it about a class.

`isa.py`
```python
class Animal:
    pass

class Dog(Animal):
    pass

d = Dog()
a = Animal()
print(isinstance(d, Dog))       # True
print(isinstance(d, Animal))    # True
print(isinstance(a, Dog))       # False
print(issubclass(Dog, Animal))  # True
print(issubclass(Animal, Dog))  # False
print(issubclass(bool, int))    # True
print(type(d) == Animal)        # False
```
Output:
```
True
True
False
True
False
True
False
```
_A Dog is an Animal, but an Animal is not always a Dog. `bool` is a subclass of `int` (the Python tutorial’s own example). `type()` checks only the exact class; the docs recommend `isinstance()` "because it takes subclasses into account"._

| Parent | Child | Child IS-A parent? |
|---|---|---|
| Vehicle | Car, Bike | ✔ inherit |
| BankAccount | SavingsAccount | ✔ inherit |
| Employee | Manager | ✔ inherit |
| Engine | Car | ✘ a car HAS-A engine |

> **Where the family picture misleads:** The words *parent* and *child* come from families, and they get one thing right: the child receives things without defining them again. Two things are different. A real child is not *a kind of* its parent, but a `Dog` *is* a kind of `Animal`. And inheritance links **classes**, not objects: `Dog("Tommy")` makes one object, of class `Dog`; no separate `Animal` object is made or copied.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance/6)

## 7. Limitations of inheritance  _(Common mistake)_

Inheritance has costs, and 11 of 16 interview lists ask about them. Parent and child are **tightly coupled**: the child depends on the parent’s details, so one change in the parent can break every child. Long chains are hard to follow: to understand one method, you may read several classes.

The classic misuse is inheriting only to reuse code when there is no IS-A, like `class Car(Engine)`. Composition, in Lesson 18, is the better tool there.

**Before**

```python
class BankAccount:
    def __init__(self, holder, amount):
        self.holder = holder
        self.balance = amount

class SavingsAccount(BankAccount):
    def add_interest(self):
        self.balance *= 1.04

acc = SavingsAccount("Priya", 5000)
acc.add_interest()
print(acc.balance)
```
Output:
```
5200.0
```
_The child uses the parent’s attribute `balance` directly._

**After the parent changes**

```python
class BankAccount:
    def __init__(self, holder, amount):
        self.holder = holder
        # renamed from balance:
        self._balance = amount

class SavingsAccount(BankAccount):
    def add_interest(self):  # unchanged
        self.balance *= 1.04

acc = SavingsAccount("Priya", 5000)
try:
    acc.add_interest()
except AttributeError as e:
    print("Broken:", e)
```
Output:
```
Broken: 'SavingsAccount' object has no attribute 'balance'
```
_Only the parent changed, yet the child broke. With many child classes, one rename in the parent breaks all of them._

| Limitation | What it means |
|---|---|
| Tight coupling | The child depends on the parent’s details |
| Fragile parent | A change in the parent can break every child |
| Deep chains | To understand one class, you read all its parents |
| Misuse | Inheriting only to reuse code, with no IS-A |
| Hard to change | A wrong hierarchy is hard to redesign later |

> **✅ Tip:** Use inheritance for a true IS-A and keep hierarchies shallow. When the honest sentence is "X **has** a Y", give X a Y object instead (composition, Lesson 18).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance/7)

## 8. How to answer "What is inheritance?"  _(Interview)_

Answer in four parts: the definition, a real-life example, the purpose, and one honest limitation. In the interview reports researched, inheritance came up at seven of the ten companies, and interviewers often asked for a real-life example.

Then expect follow-ups: superclass and subclass, base class versus superclass, what is inherited, and the types of inheritance, which Lesson 17 covers.

> 🗣️ **Definition:** Inheritance is the mechanism by which one class, the child or subclass, acquires the attributes and methods of another class, the parent or superclass, and can add or change its own. It models an IS-A relationship and lets us reuse code.

> 🗣️ **30-second answer:** Inheritance lets a new class reuse an existing one. For example, a SavingsAccount is a BankAccount: it inherits the holder, the balance, deposit and withdraw, and adds interest. In Python I write class SavingsAccount(BankAccount); in Java I use extends. The main benefit is code reuse: shared code lives in one place. Its limitation is tight coupling: a change in the parent can break the children, so I use it only for a true IS-A relationship and prefer composition otherwise.

- **What are a superclass and a subclass?** The superclass (parent, base class) is the class that is inherited from; the subclass (child, derived class) inherits its members and adds its own. In `class Dog(Animal)`, `Animal` is the superclass and `Dog` the subclass.
- **Base class vs superclass?** The same thing. Java says superclass; C++ and the Python docs say base class.
- **Is a constructor inherited?** Python: `__init__` is inherited like any method if the child has none. Java and C++: no; the child’s constructor calls the parent’s (`super(...)`, or `: Base(...)` in C++).
- **Are private members inherited?** Java: no. C++: they are inside the object but the derived class cannot use them. Python: `__x` is mangled to `_Parent__x`, so child code cannot use `self.__x`.
- **What are the limitations of inheritance?** Tight coupling, a fragile parent (a change can break every child), deep chains that are hard to follow, and misuse when there is no IS-A.
- **Inheritance vs polymorphism?** Inheritance is about classes: a child reuses a parent. Polymorphism is about calls: the same call, such as `speak()`, behaves differently for different objects (Lesson 19).
- **What are the types of inheritance?** Single, multilevel, hierarchical, multiple and hybrid. Lesson 17 explains each, with the diamond problem.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance/8)

## 9. Exam corner: IBPS SO, UGC NET and ISRO  _(Govt / GATE)_

Inheritance is the second most tested OOP topic in the past papers researched. IBPS SO asks one-line definitions: defining one type based on another is inheritance, and its most basic benefit is code reusability.

The favourite trap is what is *not* inherited: private members in Java, and constructors in Java and C++. ISRO also asks which problem a virtual base class solves; that is the diamond problem of Lesson 17.

> **Where it is tested (research, Dec 2026):** **IBPS SO IT Officer** Mains, memory-based papers (Adda247): 2022 cycle Q17 (one type defined based on another: inheritance), 2023 cycle Q27 (most basic benefit: reusability), 2025 cycle Q24 (a subclass inherits all members except the private ones). **UGC NET CS** Dec 2023 Q48: constructors are not inherited. **ISRO CSE 2026** Q21: `virtual public Base` solves the diamond problem. **SEBI Grade A (IT) 2025** lists Inheritance in its official syllabus. **GATE CSE 2005** called polymorphism with inheritance an essential OOP feature (practice only).

`access.cpp`
```cpp
#include <iostream>
using namespace std;

class Base {
    int secret = 7;      // private
protected:
    int shared = 5;
};

class Derived : public Base {
public:
    void show() {
        cout << shared;  // fine
        cout << secret;  // error
    }
};

int main() {
    Derived d;
    d.show();
}
```
_g++: "'int Base::secret' is private within this context". The protected member `shared` is fine in the derived class; the private one is not._

> **✅ Tip:** Keyword test. *Reusability*, *one class based on another*, *IS-A*, *base and derived* point to inheritance. In "inherits everything except" questions, the answer is **private** members (and, for constructors, "not inherited").

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance/9)

## 10. Recap  _(Recap)_

Inheritance lets a child class reuse a parent class and add its own members. Parent, superclass and base class mean the same; so do child, subclass and derived class. Python finds inherited methods by searching up the chain.

Use it only for a true IS-A, check it with `isinstance()` and `issubclass()`, and remember its cost: tight coupling. Next, Lesson 16 shows `super()`.

- ✅ **Inheritance** = a child class gets the attributes and methods of a parent class, and adds or changes its own. Purpose: code reuse, and modelling IS-A.
- ✅ Names: parent = **superclass** = **base class**; child = **subclass** = **derived class**. Python `class Dog(Animal):`, Java `extends`, C++ `: public Animal`.
- ✅ Python **searches** `Dog`, then `Animal`, then `object`; the first match wins, so a child’s method **overrides** the parent’s (Lesson 19).
- ✅ Inherited: methods, class attributes, `__init__` (if the child has none). `__x` becomes `_Parent__x`. Java and C++: constructors are not inherited; Java: private members are not.
- ✅ **IS-A test**, in code `isinstance()` and `issubclass()`. Limitations: tight coupling, a fragile parent, deep chains, misuse without IS-A.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/inheritance/10)


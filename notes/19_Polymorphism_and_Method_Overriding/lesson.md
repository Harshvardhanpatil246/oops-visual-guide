# Lesson 19: Polymorphism and Method Overriding  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/polymorphism-overriding/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/polymorphism-overriding) · Module: Polymorphism · ~15 min

**In one line:** Polymorphism lets one call, like `speak()` or `area()`, behave differently for each object. Learn what it means and its two types, how a child class overrides a parent method, how one loop runs each object’s own version at run time, how to extend a method with `super()`, and the Java `@Override` rules that interviews and exams ask.

**📌 Asked as:**
- "What is Polymorphism? and types of Polymorphism?" _(GeeksforGeeks OOP Interview Questions Q9; polymorphism is on 14 of 16 general lists)_
- "Definition of Polymorphism with real-life examples." _(TCS NQT interview, 2020-21 (GeeksforGeeks interview experience); polymorphism was asked at 7 of 10 companies)_
- "What is method overriding?" _(Edureka Top 50 OOPs Interview Questions Q22; on 7 of 16 general lists, 14 of 25 in all)_
- "Explain the method of overriding and overloading." _(Infosys Specialist Programmer interview, 2022 (GeeksforGeeks interview experience))_

**You'll learn:**
- What polymorphism is, its two types, and a real-life example
- Method overriding: the child’s version is found first
- Run-time polymorphism: one loop, each object’s own method
- Extending a parent method with `super()` instead of replacing it
- Java `@Override` and the overriding rules

---

## 1. Polymorphism: one call, many forms  _(Concept)_

Polymorphism means "many forms". The same method call behaves differently depending on the object it is called on. Ask a dog, a cat and a cow to `speak()`, and you hear "Woof", "Meow" and "Moo": one call, three behaviours.

Without it, code checks the type in long chains of `if` and `elif`, and every new animal means editing them. With polymorphism, each class carries its own version, and the calling code never changes.

`without.py`
```python
def speak(kind):
    if kind == "dog":
        return "Woof"
    elif kind == "cat":
        return "Meow"
    elif kind == "cow":
        return "Moo"

for kind in ["dog", "cat", "cow"]:
    print(speak(kind))
```
Output:
```
Woof
Meow
Moo
```
_It works, but this function must know every kind. Add a duck, and this function, and every other function that checks `kind`, must be edited. Steps 2 and 3 replace the chain with classes._

| Type | How it is done | Lesson |
|---|---|---|
| Compile-time (static) | Overloading: methods, operators | 12, 21 |
| Run-time (dynamic) | Overriding a parent method | this one |

_Name both types in an interview. Lesson 21 compares them in depth._

> **Real life: one Pay button:** A shopping app shows one **Pay** button. With UPI it opens your UPI app, with a card it asks for the OTP, with a wallet it deducts the balance. The app sends the same request, `pay(amount)`; each payment method does it its own way. Step 5 writes it in code.

> **From the Oracle Java tutorial:** "The dictionary definition of polymorphism refers to a principle in biology in which an organism or species can have many different forms or stages." In OOP, the forms are the classes, and each one answers the same call in its own way.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/polymorphism-overriding/1)

## 2. Method overriding: the child redefines a parent method  _(Concept)_

**Method overriding** means a child class defines a method with the same name and the same parameters as a method it inherits. Remember the search from Lesson 15: Python looks in the object’s class first. So `d.speak()` finds `speak()` in `Dog` and stops there.

The parent’s version is not deleted. A plain `Animal` still uses it, and methods that `Dog` did not override, like `eat()`, are still inherited.

`override.py`
```python
class Animal:
    def eat(self):
        print("Eating")

    def speak(self):
        print("Some sound")

class Dog(Animal):
    def speak(self):    # overrides
        print("Woof")

d = Dog()
d.speak()           # Dog’s own
d.eat()             # inherited
Animal().speak()    # parent unchanged
```
Output:
```
Woof
Eating
Some sound
```
_`Dog` overrides `speak()` and inherits `eat()` unchanged. The parent class itself is not changed._

> **Formula:** `override = same name + same parameters, in the child class` — The search starts at the object’s own class, so the child’s version always wins for a child object.

> **From the Python tutorial (9.5):** "Derived classes may override methods of their base classes." And: "For C++ programmers: all methods in Python are effectively `virtual`." Every Python method is looked up on the object when it is called.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/polymorphism-overriding/2)

## 3. Run-time polymorphism: one loop, each object’s own version  _(How it works)_

Put a dog, a cat and a cow in one list and loop: `for a in animals`, then `a.speak()`. The line is the same every time, but each turn runs a different method, because Python looks up `speak()` on the object’s own class while the program runs.

This is **run-time polymorphism**, also called dynamic dispatch. Add a new animal class later, and the loop works with no change at all.

`chorus.py`
```python
class Animal:
    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return "Woof"

class Cat(Animal):
    def speak(self):
        return "Meow"

def chorus(animals):
    for a in animals:
        print(a.speak())

chorus([Dog(), Cat()])

class Cow(Animal):      # added later
    def speak(self):
        return "Moo"

chorus([Dog(), Cat(), Cow()])
```
Output:
```
Woof
Meow
Woof
Meow
Moo
```
_`chorus()` was written before `Cow` existed, yet it runs `Cow.speak()` correctly. The function depends only on "it has a `speak()`", never on a class name._

1. The loop gives `a` the next object.
2. `a.speak()` asks: what is `type(a)`? `Dog`, `Cat` or `Cow`.
3. Python searches that class first and runs the `speak()` it finds.
4. The choice is made at run time, for each object separately.

> **Java calls it the same thing:** Oracle: "The Java virtual machine (JVM) calls the appropriate method for the object that is referred to in each variable. It does not call the method that is defined by the variable’s type." Indian syllabi (VTU, Anna University) name it **dynamic method dispatch**.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/polymorphism-overriding/3)

## 4. Extend, don’t replace: `super().method()`  _(How it works)_

A plain override replaces the parent’s code completely. Often the child wants the parent’s result plus a little more. A manager is paid the normal salary plus a bonus, so `Manager.monthly_pay()` calls `super().monthly_pay()` and adds the bonus.

You saw `super()` in Lesson 16. Here it keeps the salary rule in one place, while the loop still treats every employee the same way.

`payroll.py`
```python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def monthly_pay(self):
        return self.salary

class Manager(Employee):
    def __init__(self, name, salary,
                 bonus):
        super().__init__(name, salary)
        self.bonus = bonus

    def monthly_pay(self):  # extends
        base = super().monthly_pay()
        return base + self.bonus

staff = [Employee("Aarav", 40000),
         Manager("Diya", 60000, 15000)]
for e in staff:
    pay = e.monthly_pay()
    print(f"{e.name}: Rs.{pay}")
```
Output:
```
Aarav: Rs.40000
Diya: Rs.75000
```
_One loop, two classes: `Employee` runs its own `monthly_pay()`; `Manager` runs its override, which reuses the parent’s through `super()`._

**Replace (plain override)**
- Only the child’s code runs
- Use it when the behaviour is really different: "Woof" vs "Meow"

**Extend (`super()` + more)**
- The parent’s code runs, then the child adds
- Use it when the child does the same thing and a bit more: salary + bonus

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/polymorphism-overriding/4)

## 5. Real examples: `area()` for shapes, `pay()` for payments  _(Example)_

Every shape has an area, but each computes it differently. `Circle` overrides `area()` with pi r squared, and `Rectangle` with width times height. A drawing app can now add up all the areas in one loop.

The payment button is the same idea: `checkout()` calls `pay(amount)`, and UPI, card and wallet each override it. A new payment method is one new class, not an edit to checkout.

**Shapes**

```python
import math

class Shape:
    name = "Shape"

    def area(self):
        return 0

class Circle(Shape):
    name = "Circle"

    def __init__(self, r):
        self.r = r

    def area(self):
        return math.pi * self.r ** 2

class Rectangle(Shape):
    name = "Rectangle"

    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h

shapes = [Circle(7), Rectangle(4, 5)]
for s in shapes:
    print(s.name, round(s.area(), 2))
total = sum(s.area() for s in shapes)
print("Total:", round(total, 2))
```
Output:
```
Circle 153.94
Rectangle 20
Total: 173.94
```
_`Shape.area()` is only a default. Lesson 23 makes it abstract, so every shape is forced to override it._

**Payments**

```python
class Payment:
    def pay(self, amt):
        print(f"Paying Rs.{amt}")

class UPI(Payment):
    def pay(self, amt):
        print(f"UPI app: Rs.{amt}")

class Card(Payment):
    def pay(self, amt):
        print(f"Card + OTP: Rs.{amt}")

class Wallet(Payment):
    def pay(self, amt):
        print(f"Wallet: Rs.{amt}")

def checkout(method, amt):
    method.pay(amt)   # one Pay button

checkout(UPI(), 499)
checkout(Card(), 1299)
checkout(Wallet(), 250)
```
Output:
```
UPI app: Rs.499
Card + OTP: Rs.1299
Wallet: Rs.250
```
_`checkout()` is the one Pay button. It never asks which method it got._

> **Say it in an interview:** "A payment app has one Pay button. `checkout()` calls `pay(amount)` on whatever method the user chose. UPI, Card and Wallet each override `pay()`. Adding a new method means adding one class; checkout does not change."

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/polymorphism-overriding/5)

## 6. Java: `@Override` and the overriding rules  _(Differences)_

Java interviews ask the rules. An override needs the same name and parameter list, and the same return type or a subtype. It may widen access, never narrow it. `static` methods are hidden, not overridden; `final` methods cannot be overridden; `private` methods and constructors are not inherited at all.

Write `@Override` above every override: if nothing is overridden, javac reports an error.

**Override**

```java
class Animal {
    void speak() {
        System.out.println("...");
    }
}

class Dog extends Animal {
    @Override
    void speak() {
        System.out.println("Woof");
    }
}

class Cat extends Animal {
    @Override
    void speak() {
        System.out.println("Meow");
    }
}

public class Main {
    public static void main(
            String[] args) {
        Animal[] zoo = {
            new Dog(), new Cat() };
        for (Animal a : zoo) a.speak();
    }
}
```
Output:
```
Woof
Meow
```
_The array holds `Animal` references, but each object is a `Dog` or a `Cat`. The object’s class decides which `speak()` runs._

**Narrower access**

```java
class Animal {
    public void speak() { }
}

class Dog extends Animal {
    @Override
    void speak() { }  // not public
}

public class Main {
    public static void main(
            String[] args) { }
}
```
_javac 21: "attempting to assign weaker access privileges; was public". Oracle: an override "can allow more, but not less, access"._

**final**

```java
class Animal {
    final void speak() { }
}

class Dog extends Animal {
    void speak() { }
}

public class Main {
    public static void main(
            String[] args) { }
}
```
_javac 21: "speak() in Dog cannot override speak() in Animal; overridden method is final". Lesson 26 covers `final`._

**static: hidden**

```java
class Animal {
    static void who() {
        System.out.println("Animal");
    }
    void me() {
        System.out.println("Animal");
    }
}

class Cat extends Animal {
    static void who() {
        System.out.println("Cat");
    }
    @Override
    void me() {
        System.out.println("Cat");
    }
}

public class Main {
    public static void main(
            String[] args) {
        Animal a = new Cat();
        a.who();   // hidden: Animal’s
        a.me();    // overridden: Cat’s
    }
}
```
Output:
```
Animal
Cat
```
_Oracle’s demo, shortened. A static method is chosen by the reference type (`Animal`), an instance method by the object (`Cat`). Putting `@Override` on a static method is an error: "static methods cannot be annotated with @Override"._

> **Oracle Java tutorial, "Overriding and Hiding Methods":** An override has "the same signature (name, plus the number and the type of its parameters) and return type". It "can also return a subtype", a **covariant return type**. A static method with the same signature "*hides*" the parent’s. JLS 8.2: "Members of a class that are declared `private` are not inherited by subclasses."

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/polymorphism-overriding/6)

## 7. Mistakes: when it is not really an override  _(Common mistake)_

Python matches methods by name only. A typo like `speek` creates a second method, so `speak()` silently runs the parent’s version. Change the parameters, and the child’s method still replaces the parent’s, so the old call fails with a `TypeError`.

In Java, different parameters make an overload, not an override. `@Override` catches both mistakes at compile time.

**Typo**

```python
class Animal:
    def speak(self):
        return "..."

class Dog(Animal):
    def speek(self):     # typo!
        return "Woof"

print(Dog().speak())
```
Output:
```
...
```
_No error at all: `Dog` now has `speek()` and inherits `speak()`. The bug shows only as wrong output._

**New parameters**

```python
class Animal:
    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self, times):
        return "Woof!" * times

print(Dog().speak(2))
try:
    print(Dog().speak())
except TypeError as e:
    print("Error:", e)
```
Output:
```
Woof!Woof!
Error: Dog.speak() missing 1 required positional argument: 'times'
```
_One name, one method: `Dog.speak(self, times)` hides `Animal.speak(self)`. Python has no overloading by parameters (Lesson 21)._

**Java + @Override**

```java
class Animal {
    void speak() { }
}

class Dog extends Animal {
    @Override
    void speak(int times) { }
}

public class Main {
    public static void main(
            String[] args) { }
}
```
_javac 21: "method does not override or implement a method from a supertype". Without `@Override` this compiles as a new, overloaded method._

| Mistake | What happens |
|---|---|
| Python: name misspelt | Parent’s method runs, no error |
| Python: parameters changed | Old calls raise `TypeError` |
| Java: parameters changed | Overload; `@Override` gives an error |

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/polymorphism-overriding/7)

## 8. How to answer "What is polymorphism?"  _(Interview)_

Answer in four parts: define it as many forms of one call, name the two types, explain overriding as the way to get run-time polymorphism, and give one real example. Interviewers at many companies asked for a real-life example.

Then expect Java follow-ups: static and private methods, changing access, `@Override`, and the difference from overloading.

> 🗣️ **Definition:** Polymorphism means "many forms": the same method call behaves differently depending on the object it is called on. Method overriding means a child class redefines a method of its parent with the same name and parameters, so that the child’s version runs for child objects.

> 🗣️ **30-second answer:** Polymorphism lets one interface work for many types. There are two types: compile-time polymorphism, done by method and operator overloading, and run-time polymorphism, done by method overriding. For example, Dog and Cat both override speak() from Animal; a loop over animals calls a.speak(), and each object runs its own version, chosen at run time. In real life, one Pay button calls pay(), and UPI, card and wallet each pay their own way. A new payment type needs no change to the button.

- **Can we override a static method in Java?** No. A static method with the same signature hides the parent’s; which one runs depends on the reference type, not the object (Oracle).
- **Can we override a private method?** No. Private methods are not inherited (JLS 8.2), so a child method with the same name is a new method.
- **Can an override change the access modifier?** Only to wider access: protected can become public. Narrower access is a compile error ("weaker access privileges").
- **Can a constructor be overridden?** No. Constructors are not inherited, so there is nothing to override. The child calls the parent’s with `super(...)` (Lesson 16).
- **What does `@Override` do?** It asks javac to check that the method really overrides one. A typo or wrong parameters become a compile error. It is optional, but always recommended.
- **Overloading vs overriding in one line?** Overloading: same name, different parameters, in one class, chosen at compile time. Overriding: same name and parameters, in a child class, chosen at run time. Lesson 21.
- **Does Python support overriding?** Yes. Any method can be overridden, and the Python tutorial says all methods are "effectively virtual". Python matches by name only.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/polymorphism-overriding/8)

## 9. Exam corner: overriding, binding and C++ `virtual`  _(Govt / GATE)_

Exams link overriding to binding. Overloading is resolved at compile time, called early binding. Overriding is resolved at run time, called late binding, which is why it gives run-time polymorphism. UGC NET asked exactly this as a matching question in 2025.

C++ exams add one rule: a call through a base pointer runs the child’s version only if the base method is `virtual`. Lesson 22 explains why.

> **Where it is tested (research, Dec 2026):** **UGC NET CS** June 2025 Q79: match overloading, early binding, overriding and late binding (answer: option 1). **IBPS SO IT Officer** 2025 cycle Q23 (memory-based): method binding in Java; static binding is faster, and dynamic binding does not apply to overloading. **SEBI Grade A (IT) 2025**: "Polymorphism" is in the official syllabus, and its sample question asks how C++ gets compile-time polymorphism. **GATE CS 2005** (practice only): polymorphism with inheritance is an essential OOP feature. All are in the question bank, with patterns P2 and P15 from research R3.

`zoo.cpp`
```cpp
#include <iostream>
using namespace std;

struct Animal {
    virtual void speak() {
        cout << "... ";
    }
};
struct Dog : Animal {
    void speak() override {
        cout << "Woof ";
    }
};
struct Cat : Animal {
    void speak() override {
        cout << "Meow ";
    }
};

int main() {
    Dog d;
    Cat c;
    Animal* zoo[] = { &d, &c };
    for (Animal* a : zoo) a->speak();
}
```
Output:
```
Woof Meow
```
_`virtual` in the base lets `a->speak()` run the object’s own version. C++11 `override` asks the compiler to check, like Java’s `@Override`. Without `virtual`, both calls would print "...": exam pattern P2, Lesson 22._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/polymorphism-overriding/9)

## 10. Recap  _(Recap)_

Polymorphism means one call, many forms. Its two types are compile-time, by overloading, and run-time, by overriding. Overriding is a child redefining a parent method with the same name and parameters, and the object decides which version runs.

Use `super()` to extend instead of replace, and `@Override` in Java. Next, Lesson 20: duck typing, polymorphism without inheritance.

- ✅ **Polymorphism** = "many forms": the same call (`speak()`, `area()`, `pay()`) behaves differently for each object. It replaces chains of `if` and `elif` on the type.
- ✅ Two types: **compile-time** (overloading of methods and operators, Lesson 21) and **run-time** (overriding).
- ✅ **Overriding**: the child redefines an inherited method with the same name and parameters. The search starts at the object’s class, so the child’s version wins; the parent is unchanged.
- ✅ **Run-time polymorphism / dynamic dispatch**: `for a in animals: a.speak()` runs each object’s own method. `super().method()` extends instead of replacing.
- ✅ **Java**: `@Override` checks it; same signature, access not narrower; `static` is hidden; `final`, `private` and constructors are not overridden. **C++** needs `virtual`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/polymorphism-overriding/10)


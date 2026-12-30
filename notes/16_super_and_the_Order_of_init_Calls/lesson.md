# Lesson 16: super() and the Order of __init__ Calls  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/super-function/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/super-function) · Module: Inheritance · ~14 min

**In one line:** When a child class writes its own `__init__`, the parent’s no longer runs by itself. Learn `super().__init__(...)`, what goes wrong if you forget it, how to extend a parent method with `super()`, the order of `__init__` calls in a chain, and the Java and C++ constructor-order rules that exams ask.

**📌 Asked as:**
- "What is the function of a super keyword?" _(Simplilearn OOPs Interview Questions B6; super is on 5 of 16 general lists, both Python lists and 3 of 4 Java lists)_
- "Super function in Java" _(HCLTech GET interview, 2023 (GeeksforGeeks interview experience))_
- "What is constructor chaining?" _(Tpoint Tech Top 40 OOPs Interview Questions Q25; also on 3 Java lists)_

**You'll learn:**
- Why a child’s `__init__` must call the parent’s
- What `super()` is, and `super().__init__(...)` step by step
- Extending a parent method with `super().method()`
- The order of `__init__` calls in a chain, and the mistakes
- The Java and C++ constructor-order rules for exams

---

## 1. Why: the child’s own `__init__` hides the parent’s  _(Why it matters)_

In Lesson 15, `Dog` had no `__init__`, so a new dog used the one in `Animal`. Now every dog also needs a breed, so `Dog` writes its own `__init__`. Python finds it first and stops searching, so the `__init__` of `Animal` never runs.

The dog gets a breed but **no name**. Copying `self.name = name` into `Dog` would repeat the parent’s work. We need a way to run the parent’s setup from inside the child.

`forgot.py`
```python
class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name, breed):
        self.breed = breed  # name?

d = Dog("Tommy", "Pug")
print(d.__dict__)
```
Output:
```
{'breed': 'Pug'}
```
_No error, yet the object holds only `breed`. `__dict__` (Lesson 2) shows what an object holds. Using `d.name` later raises `AttributeError` (step 7)._

**Copy the parent’s lines into `Dog`**
- `self.name = name` is written twice
- A later change in `Animal.__init__` (a check, a new attribute) never reaches `Dog`

**Call the parent’s `__init__` from `Dog`**
- The parent’s setup stays in one place
- Every change to `Animal.__init__` reaches `Dog` at once
- This is what `super()` does (next step)

> **From the Python data model docs:** "If a base class has an `__init__()` method, the derived class’s `__init__()` method, if any, must explicitly call it to ensure proper initialization of the base class part of the instance; for example: `super().__init__([args...])`."

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/super-function/1)

## 2. `super()` means "my parent class"  _(Concept)_

`super()` is a built-in function. Inside a method, it gives you the parent class, already tied to the same object, `self`. So `super().__init__(name)` runs the `__init__` of `Animal` on the dog being built, and then the dog’s own `__init__` sets the breed.

With one parent, `super()` simply means that parent. With several parents it means the next class in the MRO, the topic of Lesson 17.

> **Formula:** `super().__init__(name) → Animal.__init__(self, name)` — With one parent, both run the same code. `super()` finds the parent for you and passes `self` for you.

**New style: `super()`**
- Does not name the parent
- `self` is passed for you
- Rename or change the parent: nothing to edit here
- Correct with several parents too (Lesson 17)

**Old style: name the parent**
- Still works, as in the formula above
- You must pass `self` yourself
- Change the parent: edit every call
- With several parents, a shared class can run twice (Lesson 17)

> **From the Python docs (super):** "In a class hierarchy with single inheritance, super can be used to refer to parent classes without naming them explicitly, thus making the code more maintainable." The docs define `super()` as returning "a proxy object that delegates method calls to a parent or sibling class".

> **Java and C++:** Java writes `super(name);` as the first line of the child’s constructor. C++ names the base class in the initializer list: `Dog(string n) : Animal(n) {}`. Both come back in step 9.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/super-function/2)

## 3. How `Dog("Tommy", "Pug")` is built, layer by layer  _(How it works)_

Follow the call. Python first makes an empty `Dog` object. `Dog.__init__` starts, and its first line, `super().__init__(name)`, jumps to the `__init__` of `Animal`, which sets the name on that same object. Then control comes back to `Dog`, which sets the breed.

There is only **one** object. The parent’s code fills the parent’s part, and the child’s code adds its own part on top.

`super_init.py`
```python
class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)
        self.breed = breed

d = Dog("Tommy", "Pug")
print(d.name, d.breed)
print(d.__dict__)
```
Output:
```
Tommy Pug
{'name': 'Tommy', 'breed': 'Pug'}
```
_The object holds both attributes: `name` from the parent’s `__init__`, `breed` from the child’s._

1. `Dog("Tommy", "Pug")`: Python makes an empty object (`__new__`, Lesson 5).
2. `Dog.__init__` starts; `self` is that object.
3. `super().__init__(name)` runs `Animal.__init__`: `self.name` is set.
4. Back in `Dog.__init__`: `self.breed` is set.
5. The finished object is stored in `d`.

> **✅ Tip:** Pass the parent exactly the arguments its `__init__` needs (`name`), and keep the rest (`breed`) for the child.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/super-function/3)

## 4. Real example: a savings account reuses the account setup  _(Example)_

A `SavingsAccount` is a `BankAccount` with an interest rate. Its `__init__` passes the holder and the amount up to `BankAccount.__init__`, which also checks that the amount is not negative. Then it adds the one new attribute, `rate`.

The check lives only in the parent, yet it protects every child: Rahul’s account with a negative amount is rejected by the parent’s code.

`savings.py`
```python
class BankAccount:
    def __init__(self, holder, amount):
        if amount < 0:
            raise ValueError("negative")
        self.holder = holder
        self.balance = amount

class SavingsAccount(BankAccount):
    def __init__(self, holder, amount,
                 rate):
        super().__init__(holder, amount)
        self.rate = rate

    def add_interest(self):
        self.balance *= 1 + self.rate

p = SavingsAccount("Priya", 5000, 0.04)
p.add_interest()
print(p.holder, p.balance)
try:
    SavingsAccount("Rahul", -50, 0.04)
except ValueError as e:
    print("Rejected:", e)
```
Output:
```
Priya 5200.0
Rejected: negative
```
_`SavingsAccount` wrote one line of setup of its own (`self.rate`). Holder, balance and the check come from `BankAccount`._

> **The same pattern everywhere:** `Manager(Employee)` adds a team, `Car(Vehicle)` adds a boot size, `GraduateStudent(Student)` adds a thesis. Each child’s `__init__` calls `super().__init__(...)` with the shared part, then sets only what is new.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/super-function/4)

## 5. Calling a parent method: `super().describe()`  _(How it works)_

`super()` works for any method, not only `__init__`. Here `Dog` overrides `describe()`, but instead of rewriting the parent’s line, it calls `super().describe()` first and then prints the breed.

This is the usual way to **extend** a parent method instead of replacing it. Java writes `super.describe()`, with no brackets after `super`. Lesson 19 covers overriding in full.

**Python**

```python
class Animal:
    def __init__(self, name):
        self.name = name

    def describe(self):
        print("Name:", self.name)

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)
        self.breed = breed

    def describe(self):     # overrides
        super().describe()  # parent
        print("Breed:", self.breed)

Dog("Tommy", "Pug").describe()
```
Output:
```
Name: Tommy
Breed: Pug
```
_`Dog.describe()` runs first (it overrides), and its first line hands over to `Animal.describe()`._

**Java**

```java
class Animal {
    String name;
    Animal(String name) {
        this.name = name;
    }
    void describe() {
        System.out.println(
            "Name: " + name);
    }
}

class Dog extends Animal {
    String breed;
    Dog(String name, String breed) {
        super(name);   // first line
        this.breed = breed;
    }
    @Override
    void describe() {
        super.describe();
        System.out.println(
            "Breed: " + breed);
    }
}

public class Main {
    public static void main(
            String[] args) {
        Dog d = new Dog("Tommy", "Pug");
        d.describe();
    }
}
```
Output:
```
Name: Tommy
Breed: Pug
```
_Java’s `super` has three uses: `super(...)` calls the parent’s constructor, `super.describe()` a parent method, and `super.name` a parent field._

> **✅ Tip:** Without the `super().describe()` line, `Dog`’s version would replace the parent’s completely, and "Name: Tommy" would not print.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/super-function/5)

## 6. The order of `__init__` calls in a chain  _(How it works)_

Now three levels: `Puppy` inherits from `Dog`, and `Dog` from `Animal`. Creating a puppy calls the `__init__` of `Puppy` first, but its first line calls up to `Dog`, and `Dog` calls up to `Animal`. The calls go up, and the parts are finished from the base: `Animal`, then `Dog`, then `Puppy`.

In Python, the parent runs exactly where you write `super()`. Put a print above it, and that print comes first.

**super() first**

```python
class Animal:
    def __init__(self, name):
        self.name = name
        print("Animal part ready")

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)
        self.breed = breed
        print("Dog part ready")

class Puppy(Dog):
    def __init__(self, name, breed):
        super().__init__(name, breed)
        self.trained = False
        print("Puppy part ready")

p = Puppy("Tommy", "Pug")
print(p.name, p.breed, p.trained)
```
Output:
```
Animal part ready
Dog part ready
Puppy part ready
Tommy Pug False
```
_Each class prints after its `super().__init__(...)` returns, so the parent’s message comes first._

**print before super()**

```python
class Animal:
    def __init__(self):
        print("start Animal")

class Dog(Animal):
    def __init__(self):
        print("start Dog")
        super().__init__()

class Puppy(Dog):
    def __init__(self):
        print("start Puppy")
        super().__init__()

Puppy()
```
Output:
```
start Puppy
start Dog
start Animal
```
_The calls still go Puppy, Dog, Animal; only the prints moved above `super()`. Java and C++ give you no such choice (step 9)._

> **✅ Tip:** Make `super().__init__(...)` the **first line** of the child’s `__init__`, so the parent’s attributes exist before the child uses them. Java forces this; Python leaves it to you.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/super-function/6)

## 7. Mistakes: a forgotten or wrong `super()` call  _(Common mistake)_

The worst mistake is forgetting `super().__init__(...)`. Nothing fails when the dog is created. The error comes later, when some method uses `self.name`, far away from the real cause.

Two more traps raise a `TypeError` at once: passing `self` to `super().__init__`, which already passes it, and the old style `Animal.__init__(name)`, which forgets `self`.

**Forgot it**

```python
class Animal:
    def __init__(self, name):
        self.name = name

    def describe(self):
        print("Name:", self.name)

class Dog(Animal):
    def __init__(self, name, breed):
        self.breed = breed  # forgot!

d = Dog("Tommy", "Pug")  # no error
print("created", d.breed)
try:
    d.describe()        # fails here
except AttributeError as e:
    print("Error:", e)
```
Output:
```
created Pug
Error: 'Dog' object has no attribute 'name'
```
_The object was created without complaint; the `AttributeError` appears only in `describe()`._

**self twice**

```python
class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(self, name)
        self.breed = breed

try:
    Dog("Tommy", "Pug")
except TypeError as e:
    print("Error:", e)
```
Output:
```
Error: Animal.__init__() takes 2 positional arguments but 3 were given
```
_`super()` already passes `self`, so `Animal.__init__` receives self, self and name._

**self missing**

```python
class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name, breed):
        Animal.__init__(name)
        self.breed = breed

try:
    Dog("Tommy", "Pug")
except TypeError as e:
    print("Error:", e)
```
Output:
```
Error: Animal.__init__() missing 1 required positional argument: 'name'
```
_Called on the class, `__init__` is a plain function: `"Tommy"` lands in `self`, and `name` is missing._

| Mistake | What you see |
|---|---|
| No `super().__init__(...)` | `AttributeError` later, when `self.name` is used |
| `super().__init__(self, name)` | `TypeError`: 3 arguments given, 2 expected |
| `Animal.__init__(name)` | `TypeError`: `name` is missing |

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/super-function/7)

## 8. How to answer "What is super()?"  _(Interview)_

Answer in three parts: what `super()` gives you, why the child calls the parent’s `__init__`, and the order of the calls. Add one line on Java, because interviewers often ask about Java’s `super` keyword.

Then expect follow-ups: forgetting the call, `super()` versus naming the parent, constructor chaining, and what changes with multiple inheritance.

> 🗣️ **Definition:** super() is a built-in function that returns a proxy object for the parent class, bound to the current object. A child class uses it to call the parent’s methods, most often super().__init__(...), without naming the parent.

> 🗣️ **30-second answer:** When a child class has its own __init__, the parent’s __init__ no longer runs by itself. So the child calls super().__init__(...) to set up the parent’s part, then adds its own attributes. For example, SavingsAccount passes the holder and amount to BankAccount and then sets the rate. In a chain the calls go up, and the top parent’s part is finished first. Java has the same idea in super(...), which must be the first statement. With multiple inheritance, super() follows the MRO.

- **What happens if you forget `super().__init__()`?** The parent’s `__init__` never runs, so its attributes are never set. There is no error at creation; you get an `AttributeError` later, when the code uses one of them.
- **Why `super()` and not `Animal.__init__(self, ...)`?** It does not hard-code the parent’s name, passes `self` for you, and works correctly with multiple inheritance, where naming parents can run a shared class twice.
- **Must `super().__init__()` be the first line?** Python: no, it runs where you call it, but first is the usual choice. Java: `super(...)` must be the first statement (until Java 25 relaxed it).
- **What is constructor chaining?** One constructor calling another. In a hierarchy, each child constructor calls its parent’s, all the way up (in Java, to `Object`). Java’s `this(...)` also chains constructors inside one class.
- **What are the uses of `super` in Java?** `super(...)` calls the parent’s constructor, `super.method()` calls the parent’s version of an overridden method, and `super.field` reads a hidden parent field.
- **`this` vs `super` in Java?** `this` refers to the current object and its own members; `super` refers to the parent-class part of the same object. `this(...)` calls another constructor of the same class; `super(...)` calls the parent’s.
- **What does `super()` call with multiple inheritance?** The next class in the method resolution order (MRO), which may be a sibling, not the parent. Lesson 17.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/super-function/8)

## 9. Exam corner: constructor order in Java and C++  _(Govt / GATE)_

Exams ask the order of constructor calls in Java and C++. The rule in both: the parent’s constructor finishes before the child’s body runs. In Java, `super(...)` must be the first statement, and if you leave it out, the compiler adds `super()` for you. So creating a `C` prints A, B, C.

In C++, the base class is built from the initializer list before the body, and destructors run in reverse (Lesson 13).

> **Where it is tested (research, Dec 2026):** **UGC NET CS** Dec 2023 Q48: a constructor is not inherited, "though a derived class can call the base class constructor". Exam and placement-test patterns in research R3: **P16** Java constructor chaining (`new C()` prints `A B C`) and **P1** C++ constructor and destructor order (`A B C | ~C ~B ~A`, Lesson 13). Both are in the question bank, with variations.

**Java order**

```java
class A {
    A() { System.out.print("A "); }
}

class B extends A {
    B() { System.out.print("B "); }
}

class C extends B {
    C() { System.out.print("C "); }
}

public class Main {
    public static void main(
            String[] args) {
        new C();
    }
}
```
Output:
```
A B C
```
_No constructor writes `super()`, so javac adds it as the first line of each. `C()` calls `B()`, which calls `A()`: A prints first. Oracle calls this "constructor chaining"._

**Java rule**

```java
class Animal {
    Animal(String n) { }
}

class Dog extends Animal {
    Dog(String n) {
        System.out.println(n);
        super(n);   // too late
    }
}

public class Main {
    public static void main(
            String[] args) { }
}
```
_javac 21: "call to super must be first statement in constructor". Oracle: "Invocation of a superclass constructor must be the first line in the subclass constructor."_

**C++ order**

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Animal {
    Animal(string n) {
        cout << "Animal ";
    }
    ~Animal() { cout << "~Animal "; }
};

struct Dog : Animal {
    Dog(string n) : Animal(n) {
        cout << "Dog ";
    }
    ~Dog() { cout << "~Dog "; }
};

int main() {
    Dog d("Tommy");
    cout << "| ";
}
```
Output:
```
Animal Dog | ~Dog ~Animal
```
_`: Animal(n)` builds the base part before the body of `Dog` runs (cppreference: direct bases first, then members, "finally, the body"). Destruction runs the other way._

> **Newer Java:** Java 25 relaxed the first-line rule (Oracle’s Java SE 25 guide, "Flexible Constructor Bodies"): statements that do not use the object may come before `super(...)`. Exams, and the Java 21 used here, follow the classic rule.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/super-function/9)

## 10. Recap  _(Recap)_

A child with its own `__init__` must call `super().__init__(...)`, or the parent’s attributes are never set. `super()` gives the parent with the same `self`, and also extends parent methods, like `super().describe()`.

In a chain the calls go up and the parts finish from the base. Java and C++ always run the parent first. Next, Lesson 17: several parents and the MRO.

- ✅ A child’s own `__init__` hides the parent’s: call **`super().__init__(...)`** with the parent’s arguments, then set the child’s own attributes.
- ✅ Forget it and nothing fails at creation; an **`AttributeError`** comes later. `super().__init__(self, ...)` and `Animal.__init__(name)` raise `TypeError`.
- ✅ `super()` = the parent, bound to the same `self` (one object, no extra parent object). Prefer it to `Animal.__init__(self, ...)`. Several parents: next in the **MRO** (Lesson 17).
- ✅ `super().describe()` **extends** an overridden method instead of rewriting it (Lesson 19).
- ✅ Order: calls go up (`Puppy` → `Dog` → `Animal`), parts finish from the base. **Java**: `super(...)` first, added by javac if missing. **C++**: base before derived, destructors in reverse.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/super-function/10)


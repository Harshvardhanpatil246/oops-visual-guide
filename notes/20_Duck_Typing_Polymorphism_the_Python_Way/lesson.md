# Lesson 20: Duck Typing: Polymorphism the Python Way  🟡 IMPORTANT

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/duck-typing/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/duck-typing) · Module: Polymorphism · ~12 min

**In one line:** Duck typing: Python does not ask what class an object is, only whether it has the method you call. Learn how unrelated classes share one loop with no parent class, why `len()` works on strings, lists, dicts and your own classes, what happens when the method is missing, EAFP vs LBYL, and why Java and C++ need an interface or a base class instead.

**📌 Asked as:**
- "What is polymorphism, and what is duck typing?" _(PYnative "Python OOP Interview Questions" Q11 (Python list P02 in research R2))_
- "What is duck typing in Python?" _(FACE Prep "Polymorphism in Python: Complete Guide", FAQ (opened 2026-12-30))_
- "What is the difference between duck typing and interface-based polymorphism?" _(FACE Prep, "A Practical Note on Placement Interviews" (opened 2026-12-30))_

**You'll learn:**
- What duck typing is: the method matters, not the class
- Polymorphism without inheritance, checked at the call
- Why `len()` works on str, list, dict and your own class
- A missing method: `AttributeError`, EAFP vs LBYL
- Duck typing vs Java and C++ interfaces

---

## 1. "If it quacks like a duck": what duck typing means  _(Concept)_

In Lesson 19, a dog and a cat shared one loop because both came from `Animal`. Python does not need that parent. A `Duck`, a `Robot` and a `Person` have nothing in common except a `speak()` method, and one loop still works for all three.

This is **duck typing**: if it walks like a duck and quacks like a duck, treat it as a duck. Python cares what an object can do, not what class it is.

`ducks.py`
```python
class Duck:
    def speak(self):
        return "Quack"

class Robot:
    def speak(self):
        return "Beep boop"

class Person:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return f"Hi, I am {self.name}"

things = [Duck(), Robot(),
          Person("Priya")]
for t in things:
    print(t.speak())
```
Output:
```
Quack
Beep boop
Hi, I am Priya
```
_Three unrelated classes, no common parent. The loop only needs each object to have `speak()`._

> **Python glossary: duck-typing:** "A programming style which does not look at an object’s type to determine if it has the right interface; instead, the method or attribute is simply called or used (“If it looks like a duck and quacks like a duck, it must be a duck.”)." It adds that duck typing "avoids tests using `type()` or `isinstance()`".

> **Real life: a phone charger:** A USB-C charger does not ask which company made your phone. If the phone has a USB-C port, it charges. Duck typing is the same: the "port" is the method name.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/duck-typing/1)

## 2. How it works: the method is looked up when the call runs  _(How it works)_

When Python runs `thing.speak()`, it looks for `speak` on that object, in its class and then its parents, exactly as in Lesson 15. If it finds the method, it calls it. It never asks for a class name.

So `talk()` works with a `Radio` class written later, even though a radio is not a duck: `isinstance` says `False`. This is **polymorphism without inheritance**.

`talk.py`
```python
def talk(thing):
    print(thing.speak())

class Duck:
    def speak(self):
        return "Quack"

class Radio:     # written later
    def speak(self):
        return "News at nine"

talk(Duck())
talk(Radio())
print(isinstance(Radio(), Duck))
```
Output:
```
Quack
News at nine
False
```
_`talk()` has no `if` on the type and no parent class to require. Any object with `speak()` can be passed in._

1. Python reaches `thing.speak()`.
2. It looks up the name `speak` on the object: its class first, then the parents.
3. Found: it calls the method. Not found: `AttributeError` (step 4).
4. This happens on every call, while the program runs.

**Lesson 19: through inheritance**
- `Dog` and `Cat` extend `Animal`
- Each overrides `speak()`

**Duck typing: no parent**
- `Duck`, `Robot`, `Radio` share nothing
- Each simply has `speak()`

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/duck-typing/2)

## 3. Built-ins use duck typing too: `len()` and `__len__`  _(How it works)_

You have used duck typing since your first program. `len()` works on a string, a list and a dictionary, and these classes share no special parent. `len(x)` simply calls `x.__len__()`.

In Lesson 11 you gave a class its own `__len__`, and `len()` worked on it at once. An `int` has no `__len__`, so `len(5)` raises a `TypeError`.

`lengths.py`
```python
class Playlist:
    def __init__(self, songs):
        self.songs = songs

    def __len__(self):
        return len(self.songs)

p = Playlist(["Kesariya", "Jai Ho",
              "Naatu Naatu"])
print(len("Priya"))
print(len([10, 20, 30]))
print(len({"a": 1, "b": 2}))
print(len(p))
try:
    len(5)
except TypeError as e:
    print("TypeError:", e)
```
Output:
```
5
3
2
3
TypeError: object of type 'int' has no len()
```
_`Playlist` does not inherit from `list`. Writing `__len__` is enough for `len()` to accept it._

| You write | Python calls | Lesson |
|---|---|---|
| `len(x)` | `x.__len__()` | 11 |
| `print(x)` | `x.__str__()` | 11 |
| `a + b` | `a.__add__(b)` | 12 |

_Each built-in asks only "does this object have the method?"_

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/duck-typing/3)

## 4. No such method? `AttributeError`, at run time  _(Common mistake)_

Put a `Rock` in the loop. A rock has no `speak()`, but Python does not complain when the list is made. It fails only when it reaches `t.speak()` for the rock, with `AttributeError: 'Rock' object has no attribute 'speak'`.

The price of duck typing is that this mistake shows up while the program runs. Catch it with `try` and `except AttributeError`, and the loop can go on.

`rock.py`
```python
class Duck:
    def speak(self):
        return "Quack"

class Rock:
    pass

for t in [Duck(), Rock()]:
    try:
        print(t.speak())
    except AttributeError as e:
        print("AttributeError:", e)
```
Output:
```
Quack
AttributeError: 'Rock' object has no attribute 'speak'
```
_The first object works, the second raises `AttributeError`, and `except` prints the message. A misspelt call such as `t.speek()` gives the same error._

> **Do not undo duck typing:** Writing `if type(t) == Duck:` or `isinstance(t, Duck)` before the call brings back the class check, and a `Robot` or `Radio` is refused even though it can speak. Check for the behaviour, or just call it.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/duck-typing/4)

## 5. EAFP vs LBYL: try it, or look first  _(Differences)_

There are two ways to handle an object that may not have the method. **EAFP**, "easier to ask for forgiveness than permission", just calls it and catches the error with `try` and `except`. **LBYL**, "look before you leap", checks first with `if hasattr(thing, "speak")`.

Both give the same result here. The Python glossary calls EAFP the common Python style.

**EAFP**

```python
class Duck:
    def speak(self):
        return "Quack"

class Rock:
    pass

def talk(thing):
    try:
        print(thing.speak())
    except AttributeError:
        print("This one cannot speak")

talk(Duck())
talk(Rock())
```
Output:
```
Quack
This one cannot speak
```
_Assume the method is there; handle the error if it is not._

**LBYL**

```python
class Duck:
    def speak(self):
        return "Quack"

class Rock:
    pass

def talk(thing):
    if hasattr(thing, "speak"):
        print(thing.speak())
    else:
        print("This one cannot speak")

talk(Duck())
talk(Rock())
```
Output:
```
Quack
This one cannot speak
```
_`hasattr(obj, "speak")` is `True` if the object has an attribute with that name._

| Style | In one line (Python glossary) |
|---|---|
| EAFP | "assumes the existence of valid keys or attributes and catches exceptions if the assumption proves false" |
| LBYL | "explicitly tests for pre-conditions before making calls or lookups" |

> **Which one to say in an interview:** Say "Python prefers EAFP": the glossary calls it a "clean and fast style" and contrasts it with LBYL, "common to many other languages such as C". Keep the `try` block small, so it catches only the error you expect.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/duck-typing/5)

## 6. Real use: alerts by email, SMS or WhatsApp  _(Example)_

A bank app sends "Rs.500 credited" by email, SMS and WhatsApp. Each channel is its own class with a `send()` method, and `notify()` calls `c.send(msg)` on each one. To add a new channel, you write one class; `notify()` does not change.

Python itself works this way: `print()` writes to any object that has a `write()` method, not only to files.

**Alerts**

```python
class Email:
    def send(self, msg):
        print(f"Email: {msg}")

class SMS:
    def send(self, msg):
        print(f"SMS: {msg}")

class WhatsApp:
    def send(self, msg):
        print(f"WhatsApp: {msg}")

def notify(channels, msg):
    for c in channels:
        c.send(msg)

notify([Email(), SMS(), WhatsApp()],
       "Rs.500 credited")
```
Output:
```
Email: Rs.500 credited
SMS: Rs.500 credited
WhatsApp: Rs.500 credited
```
_No `Channel` parent class: each class only promises a `send(msg)` method._

**print(file=)**

```python
import sys

class Shouter:
    def write(self, text):
        sys.stdout.write(text.upper())

print("hello priya", file=Shouter())
```
Output:
```
HELLO PRIYA
```
_The Python docs for `print()`: "The *file* argument must be an object with a `write(string)` method". `Shouter` is not a file, but it has `write()`._

> **Say it in an interview:** "Take a bank alert system: `notify()` sends alerts through Email, SMS and WhatsApp classes. They share no parent; each just has `send()`. That is duck typing: adding a channel is one new class, with no change to `notify()`."

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/duck-typing/6)

## 7. Duck typing vs Java and C++: they need a shared type  _(Differences)_

Java and C++ check types when the program is compiled. A Java variable of type `Object` cannot call `speak()`, even if every object in it has one: the code does not compile. You must first make a shared type, an interface like `Speaker` or a parent class, and both classes must implement it.

Python skips that step. Lessons 23 to 25 cover abstract classes and interfaces.

**Java: no shared type**

```java
class Duck {
    void speak() {
        System.out.println("Quack");
    }
}
class Robot {
    void speak() {
        System.out.println("Beep");
    }
}
public class Main {
    public static void main(
            String[] args) {
        Object[] all = {
            new Duck(), new Robot() };
        for (Object t : all)
            t.speak();   // error
    }
}
```
_javac 21: "cannot find symbol ... method speak()". The type `Object` has no `speak()`, so Java refuses before the program runs._

**Java: interface**

```java
interface Speaker {
    void speak();
}
class Duck implements Speaker {
    public void speak() {
        System.out.println("Quack");
    }
}
class Robot implements Speaker {
    public void speak() {
        System.out.println("Beep");
    }
}
public class Main {
    public static void main(
            String[] args) {
        Speaker[] all = {
            new Duck(), new Robot() };
        for (Speaker t : all)
            t.speak();
    }
}
```
Output:
```
Quack
Beep
```
_With the `Speaker` interface it compiles: `Speaker[]` promises a `speak()` for every object. In C++ the same idea needs a base class with a `virtual` function (Lesson 22)._

> **Python can add a check too: typing.Protocol:** `typing.Protocol` (added in Python 3.8) describes "any class with a `speak()` method" without inheritance. A type checker such as mypy can then find a missing method before the program runs; Python itself still does not check. Lesson 24 teaches it. The glossary also notes that duck typing "can be complemented with abstract base classes" (Lesson 23).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/duck-typing/7)

## 8. How to answer "What is duck typing?"  _(Interview)_

Answer in four parts: define it with the duck test, give one example of unrelated classes in one loop or `len()`, say what happens if the method is missing, and compare with Java, which needs an interface.

Among the interview lists studied, only PYnative asks it, and it pairs it with "What is polymorphism?", so connect the two: duck typing is how Python gets polymorphism without inheritance.

> 🗣️ **Definition:** Duck typing is a style in which the type of an object is not checked. Python simply calls the method, and the object works if it has that method: "if it walks like a duck and quacks like a duck, it is a duck".

> 🗣️ **30-second answer:** In Python, what matters is what an object can do, not its class. If Duck, Robot and Person each have a speak() method, one loop can call speak() on all of them, with no common parent class. That is polymorphism without inheritance. Built-ins work the same way: len() works on any object with __len__. If a method is missing, Python raises AttributeError when the call runs, so we use try and except, the EAFP style. Java and C++ instead need a shared interface or base class, checked at compile time.

- **Is duck typing a kind of polymorphism?** Yes. One call, `speak()`, behaves differently for each object. It is run-time polymorphism that needs no inheritance.
- **Duck typing vs interface-based polymorphism?** Interface-based (Java): classes must implement a declared interface, and the compiler checks it. Duck typing (Python): no declaration; the method only has to exist when it is called.
- **What if the object does not have the method?** `AttributeError` at run time, when that line runs. Handle it with `try`/`except AttributeError` (EAFP) or check with `hasattr()` first (LBYL).
- **EAFP vs LBYL in one line?** EAFP: try it and catch the exception. LBYL: test first with `if`. The Python glossary calls EAFP the common Python style.
- **Why is `isinstance()` against duck typing?** It checks the class, so an object of another class that has the right method is refused. The glossary: duck typing "avoids tests using `type()` or `isinstance()`".
- **Can Python check duck typing before running?** Not by itself. `typing.Protocol` (Lesson 24) lets a type checker such as mypy check it; abstract base classes (Lesson 23) force subclasses to have the methods.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/duck-typing/8)

## 9. Recap  _(Recap)_

Duck typing means Python checks only that an object has the method, at the moment of the call. Unrelated classes can share one loop, and `len()` works on anything with `__len__`. A missing method raises `AttributeError`, handled with EAFP or LBYL.

Java and C++ need a shared interface or base class instead. Next, Lesson 21: method overloading and compile-time polymorphism.

- ✅ **Duck typing**: "if it walks like a duck and quacks like a duck, it is a duck". Python asks whether the object has the method, not what class it is.
- ✅ **Polymorphism without inheritance**: unrelated classes with the same method, like `speak()` or `send()`, work in one loop.
- ✅ **Built-ins** do it too: `len(x)` calls `x.__len__()`, `print(x, file=f)` needs only `f.write()`.
- ✅ **Missing method** → `AttributeError` at run time. **EAFP**: `try`/`except` (the Python style). **LBYL**: `if hasattr(...)` first.
- ✅ **Java / C++** need a shared interface or base class, checked at compile time. Python can add a static check with `typing.Protocol` (Lesson 24).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/duck-typing/9)


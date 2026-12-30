# Lesson 11: Magic (Dunder) Methods: __str__, __repr__, __len__ and More  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/dunder-methods/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/dunder-methods) · Module: Special Methods and Object Lifecycle · ~13 min

**In one line:** Dunder (magic) methods are the hooks Python calls when you use built-in syntax on your objects: `__str__` and `__repr__` for printing, `__len__` for `len()`, `__eq__` for `==` and `__lt__` for sorting.

**📌 Asked as:**
- "What are magic methods in Python?" _(GeeksforGeeks Python OOP Interview Questions Q18; magic methods are on both Python lists opened)_
- "What is the difference between __str__ and __repr__?" _(PYnative Python OOP Interview Questions Q10)_
- "What are dunder (magic) methods, and how do you overload operators?" _(PYnative Q16 (operators are Lesson 12))_
- "What is the difference between object identity and object equality?" _(DataCamp OOP Interview Questions Q74)_

**You'll learn:**
- What dunder methods are, and who calls them
- `__str__` vs `__repr__`, and the fallback rule
- `__len__` and `__eq__`, and why `__eq__` turns off hashing
- `__lt__`, so `sorted()` works on your objects
- How to answer it in an interview, with the Java equivalents

---

## 1. Why: Python's built-ins do not know your class  _(Why it matters)_

Make a `Cart` class and try the things you use every day. `print(c1)` shows a strange text with a memory address. `len(c1)` raises a `TypeError`. And `c1 == c2` is `False`, even though both carts hold the same items.

Built-in functions and operators already work for numbers, strings and lists. Your new class has to tell Python what they should mean for it.

`cart_problem.py`
```python
class Cart:
    def __init__(self, items):
        self.items = items

c1 = Cart(["pen", "book"])
c2 = Cart(["pen", "book"])
print(c1 == c2)
try:
    print(len(c1))
except TypeError as e:
    print(type(e).__name__)
    print(e)
```
Output:
```
False
TypeError
object of type 'Cart' has no len()
```
_`print(c1)` would show something like `<__main__.Cart object at 0x000001F2A3B4C5D0>`: the class name and a memory address that changes on every run, so it is not part of the checked output._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/dunder-methods/1)

## 2. Dunder methods: Python calls them for you  _(Concept)_

**Dunder methods**, also called **magic methods** or special methods, have names that start and end with two underscores. Dunder is short for double underscore. You already know one: `__init__` from Lesson 5.

You never call them yourself. When you write `len(cart)`, Python calls `cart.__len__()` for you. `print()` calls `__str__`, `==` calls `__eq__`, and so on. Write the method once, and the built-in syntax works for your objects.

| You write | Python calls |
|---|---|
| `print(x)`, `str(x)` | `x.__str__()` |
| `repr(x)` | `x.__repr__()` |
| `len(x)` | `x.__len__()` |
| `a == b` | `a.__eq__(b)` |
| `a < b` | `a.__lt__(b)` |
| `item in x` | `x.__contains__(item)` |
| `x[i]` | `x.__getitem__(i)` |
| `Cart(...)` | `__init__` sets up the new object (Lesson 5) |

`who_calls.py`
```python
class Cart:
    def __init__(self, items):
        self.items = items

    def __len__(self):
        print("Python called __len__")
        return len(self.items)

cart = Cart(["pen", "book", "bag"])
print(len(cart))
```
Output:
```
Python called __len__
3
```
_Proof: the program never calls `__len__` by name. `len(cart)` does it._

> **📌 Note:** Operators like `+` and `-` have dunders too (`__add__`, `__sub__`). Defining them is operator overloading: Lesson 12.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/dunder-methods/2)

## 3. `__str__`: a readable text for users  _(How it works)_

`__str__` returns a short, friendly text that describes the object. It is what an end user should see, like one line on a bank statement.

`print(acc)` calls `str(acc)`, which calls `acc.__str__()`. f-strings use it too. The method must **return** a string; Python does the printing. Java has the same idea in `toString()`.

**Python**

```python
class BankAccount:
    def __init__(self, holder, balance):
        self.holder = holder
        self.balance = balance

    def __str__(self):
        h, b = self.holder, self.balance
        return f"{h}: Rs.{b}"

acc = BankAccount("Priya", 5000)
print(acc)
print(str(acc))
print(f"Account -> {acc}")
```
Output:
```
Priya: Rs.5000
Priya: Rs.5000
Account -> Priya: Rs.5000
```
_`h, b = ...` only keeps the lines short. All three prints go through `__str__`._

**Java**

```java
class BankAccount {
    String holder;
    int balance;

    BankAccount(String h, int b) {
        holder = h;
        balance = b;
    }

    @Override
    public String toString() {
        return holder + ": Rs." + balance;
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount acc =
            new BankAccount("Priya", 5000);
        // println calls acc.toString()
        System.out.println(acc);
    }
}
```
Output:
```
Priya: Rs.5000
```
_Java's `toString()` plays the role of `__str__`. Without it, Java prints the class name, `@` and a hash code, such as `BankAccount@1b6d3586`._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/dunder-methods/3)

## 4. `__repr__`: an exact text for developers  _(How it works)_

`__repr__` returns the developer's view of the object: exact and unambiguous. A good one looks like the code that would rebuild the object, such as `BankAccount('Priya', 5000)`.

Python uses it where developers look: the `repr()` function, the interactive shell, the debugger, and the items inside a list or a dictionary. That is why printing a list of accounts shows each item's `__repr__`, not its `__str__`.

`bank_repr.py`
```python
class BankAccount:
    def __init__(self, holder, balance):
        self.holder = holder
        self.balance = balance

    def __str__(self):
        h, b = self.holder, self.balance
        return f"{h}: Rs.{b}"

    def __repr__(self):
        h, b = self.holder, self.balance
        return f"BankAccount({h!r}, {b})"

acc1 = BankAccount("Priya", 5000)
print(acc1)
print(repr(acc1))
print([acc1])
```
Output:
```
Priya: Rs.5000
BankAccount('Priya', 5000)
[BankAccount('Priya', 5000)]
```
_`{h!r}` inserts `repr(h)`, so the name keeps its quotes: `'Priya'`. A list prints every item with `__repr__`: `print([acc1, acc2])` would show both accounts that way._

> **📌 Note:** In the `>>>` shell, typing `acc1` and pressing Enter shows `repr(acc1)`; `print(acc1)` shows `str(acc1)`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/dunder-methods/4)

## 5. `__str__` vs `__repr__`, and the fallback rule  _(Differences)_

Here is the difference in one line: `__str__` is for users and should be readable; `__repr__` is for developers and should be exact. `print()` and `str()` use `__str__`; `repr()`, the shell and containers use `__repr__`.

If a class has no `__str__`, Python falls back to `__repr__`. The reverse never happens. So if you write only one, write `__repr__`.

|  | `__str__` | `__repr__` |
|---|---|---|
| Written for | End users | Developers (debugging, logs) |
| Goal | Readable, friendly | Exact; ideally code that rebuilds the object |
| Used by | `print(x)`, `str(x)`, f-strings | `repr(x)`, the `>>>` shell, items in lists and dicts |
| Example | `Priya: Rs.5000` | `BankAccount('Priya', 5000)` |
| If missing | Falls back to `__repr__` | `<__main__.X object at 0x...>` |

`only_repr.py`
```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __repr__(self):
        x, y = self.x, self.y
        return f"Point({x}, {y})"

p = Point(2, 3)
print(p)
print(str(p))
print(repr(p))
```
Output:
```
Point(2, 3)
Point(2, 3)
Point(2, 3)
```
_Only `__repr__` is written, so `print` and `str` fall back to it._

> **✅ Tip:** Write `__repr__` for every class you make; add `__str__` when end users need a friendlier text.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/dunder-methods/5)

## 6. `__len__` and `__eq__`: size and equal values  _(How it works)_

`__len__` returns a whole number, zero or more, and makes `len(cart)` work. `__eq__` decides what equal means; without it, `==` checks identity, like `is` in Lesson 4.

With `__eq__` comparing the items, `c1 == c2` is `True`, while `c1 is c2` stays `False`: still two objects. One side effect: defining `__eq__` sets `__hash__` to `None`, so these carts cannot go into a set or be dictionary keys.

`cart.py`
```python
class Cart:
    def __init__(self, items):
        self.items = items

    def __len__(self):
        return len(self.items)

    def __eq__(self, other):
        if not isinstance(other, Cart):
            return NotImplemented
        return self.items == other.items

c1 = Cart(["pen", "book"])
c2 = Cart(["pen", "book"])
print(len(c1))
print(c1 == c2, c1 is c2)
print(c1 == "pen")
try:
    hash(c1)
except TypeError as e:
    print(type(e).__name__, e)
```
Output:
```
2
True False
False
TypeError unhashable type: 'Cart'
```
_`isinstance(other, Cart)` checks the type (Lesson 15). Returning `NotImplemented` tells Python "I cannot compare with that", so `c1 == "pen"` is simply `False`._

> **☕ In Java:** In Java, `==` on objects compares references (like Python's `is`) and `equals()` compares values (like `__eq__`). Oracle's rule: if you override `equals()`, override `hashCode()` as well.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/dunder-methods/6)

## 7. `__lt__`: teach Python how to sort your objects  _(How it works)_

`sorted()` and `list.sort()` compare items with the less-than sign only. So one method, `__lt__`, is enough to sort your objects. Here one student is less than another when their marks are lower.

Python asks: is Diya less than Aarav? That calls `__lt__`, which compares 35 with 72 and returns `True`, so Diya goes first. Without `__lt__`, sorting students raises a `TypeError`.

`students.py`
```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def __lt__(self, other):
        return self.marks < other.marks

students = [Student("Aarav", 72),
            Student("Diya", 35),
            Student("Kabir", 88)]
for s in sorted(students):
    print(s.name, s.marks)
```
Output:
```
Diya 35
Aarav 72
Kabir 88
```

> **✅ Tip:** Without `__lt__` you get `TypeError: '<' not supported between instances of 'Student' and 'Student'`. For a one-off order, `sorted(students, key=lambda s: s.marks)` works with no dunder at all.

> **☕ In Java:** Java: implement `Comparable<Student>` and its `compareTo()` method to give `Collections.sort()` a natural order.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/dunder-methods/7)

## 8. Common mistakes with dunder methods  _(Common mistake)_

The most common bug is printing inside `__str__` instead of returning a string. The method then returns `None`, and `print()` fails with a `TypeError`.

Two smaller ones: calling `cart.__len__()` by hand, which works but is not Python style, so write `len(cart)`; and forgetting that `__eq__` makes objects unhashable. Also, dunder names are not private: they end with two underscores, so there is no name mangling.

**Wrong**

```python
class Cart:
    def __init__(self, items):
        self.items = items

    def __str__(self):
        n = len(self.items)
        print(f"Cart: {n} items")

try:
    print(Cart(["pen", "book"]))
except TypeError as e:
    print("Error:", type(e).__name__)
```
Output:
```
Cart: 2 items
Error: TypeError
```
_`__str__` printed its text and returned `None`, so `print()` failed. Python's message: "__str__ returned non-string (type NoneType)"._

**Right**

```python
class Cart:
    def __init__(self, items):
        self.items = items

    def __str__(self):
        n = len(self.items)
        return f"Cart: {n} items"

print(Cart(["pen", "book"]))
```
Output:
```
Cart: 2 items
```
_Return the string; Python prints it._

> **❌ Common mistake:** Using `print()` inside `__str__` or `__repr__`. Both must **return** a string.

> **📌 Note:** Name mangling (Lesson 8) applies only to names that start with two underscores and do **not** end with two. `__len__` is a normal public method name.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/dunder-methods/8)

## 9. How to answer "What are magic methods?"  _(Interview)_

Start with the definition, then show two or three examples of Python calling them: `print()` uses `__str__`, `len()` uses `__len__`, `sorted()` uses `__lt__`. Most interviewers then ask how `__str__` differs from `__repr__`, so keep that answer ready.

If the interview is in Java, map them: `toString()` and `equals()` play the same roles.

> 🗣️ **Definition:** Magic methods, also called dunder methods, are special methods whose names start and end with two underscores, like __init__, __str__ and __len__. Python calls them automatically when you use built-in functions and operators on an object.

> 🗣️ **30-second answer:** Dunder methods let my own classes work with Python's built-in syntax. I never call them directly: when I write len(cart), Python calls cart.__len__(); print(acc) calls acc.__str__(); a == b calls a.__eq__(b); and sorted() uses __lt__. The two most common are __str__, a readable text for users, and __repr__, an exact text for developers that ideally looks like code to rebuild the object. If only __repr__ is defined, print falls back to it.

- **What is the difference between `__str__` and `__repr__`?** `__str__` is a readable text for end users, used by `print()`, `str()` and f-strings. `__repr__` is an exact text for developers, used by `repr()`, the shell, debuggers and items inside containers; ideally it looks like code that rebuilds the object. If only `__repr__` exists, `print()` uses it.
- **What if a class defines only `__str__`?** `print()` uses it, but `repr()`, the shell and lists still show the default `<__main__.X object at 0x...>`. The fallback only goes from `__str__` to `__repr__`.
- **What does `==` do if `__eq__` is not defined?** It compares identity, the same as `is`: two separate objects are never equal, even with the same data.
- **Why does defining `__eq__` make objects unhashable?** Equal objects must have equal hashes, and Python cannot know which fields your `__eq__` uses, so it sets `__hash__` to `None`. If you need sets or dict keys, define `__hash__` from the same fields, for objects whose fields do not change.
- **Which dunder does `sorted()` need?** Only `__lt__`, because the sort compares with `<`. Or pass `key=` and skip the dunder.
- **Is `__init__` a magic method?** Yes. Python calls it right after the object is created, to set up its attributes (Lesson 5).
- **What are the Java equivalents?** `toString()` for `__str__`; `equals()` with `hashCode()` for `__eq__` with `__hash__`; `compareTo()` from `Comparable` for `__lt__`. Java has no separate `__repr__`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/dunder-methods/9)

## 10. Recap  _(Recap)_

Dunder methods are the hooks Python calls when you use built-in syntax on your objects. `__str__` gives users a readable text and `__repr__` gives developers an exact one; with only `__repr__`, print uses it.

`__len__` powers `len()`, `__eq__` powers `==` and turns off hashing, and `__lt__` is all that `sorted()` needs. Operators like plus come next, in Lesson 12.

- ✅ **Dunder (magic) methods**: methods named like `__len__` that **Python calls for you** when you use built-in syntax.
- ✅ `__str__` = readable text for users (`print`, `str`); `__repr__` = exact text for developers (`repr`, the shell, lists). Only `__repr__`? `print` uses it.
- ✅ `__len__` → `len()`; `__eq__` → `==` (and it sets `__hash__` to `None`); `__lt__` → `sorted()`.
- ✅ Dunders must **return** their value (a string for `__str__`); never call them by hand.
- ✅ Java: `toString()`, `equals()` with `hashCode()`, `compareTo()`. Operators like `+`: Lesson 12.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/dunder-methods/10)


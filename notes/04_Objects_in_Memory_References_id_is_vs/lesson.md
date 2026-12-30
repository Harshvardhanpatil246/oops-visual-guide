# Lesson 4: Objects in Memory: References, id(), is vs ==  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/objects-in-memory/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/objects-in-memory) · Module: Foundations · ~14 min

**In one line:** What a Python variable really is (a name that refers to an object), why `b = a` never copies, mutable vs immutable objects, identity vs equality (`id()`, `is` and `==`), what a function receives when you pass it an object, `None`, and when an object becomes garbage.

**📌 Asked as:**
- "What is the difference between object identity and object equality?" _(DataCamp OOP Interview Questions Q74; the same idea (== vs equals(), identity vs equality) is on the upGrad Java, HowToDoInJava and PYnative lists)_
- "What is meant by Garbage Collection in OOPs world?" _(InterviewBit OOPs Interview Questions Q39; garbage collection is on 9 of 16 general lists (Lesson 13 covers it fully))_
- "What will be the initial value of an object reference that is defined as an instance variable?" _(GeeksforGeeks Java Interview Questions Q69 = Tpoint Tech Core Java Q26)_

**You'll learn:**
- A variable is a name that refers to an object
- `b = a` makes a second name (an alias), not a copy
- Mutable vs immutable objects
- Identity vs equality: `id()`, `is` and `==`
- Passing objects to functions, `None`, and garbage

---

## 1. A variable is a name that refers to an object  _(Concept)_

When Python runs `s1 = Student("Aarav", 72)`, it first builds a **Student object** in memory. Then it ties the name `s1` to that object. The variable does not hold the object; it holds a **reference**, which you can picture as an arrow.

Every object has three things: a **type** (here `Student`), a **value** (its data), and an **identity**, a number that stays the same while the object lives. `id()` gives it to you.

`names.py`
```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

s1 = Student("Aarav", 72)
print(type(s1).__name__)
print(s1.name, s1.marks)
print(type(id(s1)).__name__)
```
Output:
```
Student
Aarav 72
int
```
_`id(s1)` is a large whole number that is different on every run, so this program prints only its type. `__init__` sets the attributes (Lesson 3); Lesson 5 explains it fully._

> **From the Python docs:** "Every object has an identity, a type and a value. An object’s *identity* never changes once it has been created; you may think of it as the object’s address in memory." (Python Language Reference, 3.1). The Python FAQ puts it simply: "Variables are simply names that refer to objects."

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/objects-in-memory/1)

## 2. Assignment shares the object; it never copies it  _(How it works)_

Now write `s2 = s1`. Python does **not** copy the student. It only adds a second name, so two arrows point at the **same** object. This is called **aliasing**.

So a change made through one name shows through the other. After `s2.marks = 90`, printing `s1.marks` gives 90, and `s1 is s2` is `True`. Believing that assignment makes a copy is one of the most common beginner mistakes.

`alias.py`
```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

s1 = Student("Aarav", 72)
s2 = s1          # no copy: same object
s2.marks = 90
print(s1.marks)
print(s1 is s2)
```
Output:
```
90
True
```

> **Assignment is not a copy:** `s2 = s1` never copies an object, in Python or for Java objects. If you need a separate copy you must ask for one, for example `marks.copy()` for a list, or the `copy` module (Lesson 14).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/objects-in-memory/2)

## 3. Mutable vs immutable: changed in place, or a new object  _(How it works)_

A **mutable** object can be changed in place: lists, dictionaries and most objects of your own classes. When `other` and `nums` name the same list, `other.append(3)` changes that one list, and both names see it.

An **immutable** object can never change: numbers, strings and tuples. `y = y + 1` cannot change the 10, so Python makes a **new** object, 11, and moves the name `y` to it. `x` still names 10.

`mutable.py`
```python
nums = [1, 2]
other = nums
other.append(3)     # changes the list
print(nums)

x = 10
y = x
y = y + 1           # y gets a new int
print(x, y)
```
Output:
```
[1, 2, 3]
10 11
```

| Type | Mutable? | So "changing" it… |
|---|---|---|
| `list`, `dict`, `set` | yes | changes the same object |
| objects of your classes | yes (usually) | changes the same object |
| `int`, `float`, `bool` | no | makes a new object |
| `str`, `tuple` | no | makes a new object |

_Python Language Reference 3.1: "numbers, strings and tuples are immutable, while dictionaries and lists are mutable."_

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/objects-in-memory/3)

## 4. Identity vs equality: `id()`, `is` and `==`  _(Concept)_

Python can ask two different questions about two names. `==` asks: do the objects have the **same value**? `is` asks: are both names pointing at the **same object**, that is, the same identity?

Here `x` and `y` are two separate lists with the same items, so `x == y` is `True` but `x is y` is `False`. `z` is an alias of `x`, so `x is z` is `True`: they have the same `id()`.

`identity.py`
```python
x = [1, 2]
y = [1, 2]
z = x
print(x == y)     # same value?
print(x is y)     # same object?
print(x is z)
print(id(x) == id(z))
```
Output:
```
True
False
True
True
```

> **When to use "is":** Use `is` to check for one special object, mostly `None`. Do not use it to compare numbers or strings: the Python FAQ warns that `int` and `str` values "aren’t guaranteed to be singletons", so `is` may give a different answer from `==`.

> **About id():** The docs: `id()` is "unique and constant for this object during its lifetime. Two objects with non-overlapping lifetimes may have the same `id()` value." In CPython it is the object’s memory address.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/objects-in-memory/4)

## 5. `is` vs `==`, and objects of your own class  _(Differences)_

Your own classes hold a surprise. Two `Student` objects with the same name and marks are still two objects, and by default `==` falls back to identity. So `a == b` is `False` until the class says how to compare values, with the `__eq__` method of Lesson 11.

Java works the same way: `==` on two objects compares references, like Python’s `is`, and `.equals()` compares content.

|  | `is` | `==` |
|---|---|---|
| Asks | same object? | same value? |
| Compares | identity (`id()`) | values (`__eq__`) |
| Two equal lists | `False` | `True` |
| Own class, no `__eq__` | identity | identity too |
| Use it for | `None` checks | comparing data |
| In Java | `==` on objects | `.equals()` |

`own_class.py`
```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

a = Student("Diya", 81)
b = Student("Diya", 81)
print(a == b)
print(a is b)
print(a.name == b.name)
```
Output:
```
False
False
True
```

`Equals.java`
```java
public class Equals {
    public static void main(String[] a) {
        String x = new String("Diya");
        String y = new String("Diya");
        System.out.println(x == y);
        System.out.println(x.equals(y));
    }
}
```
Output:
```
false
true
```
_Java: `new String(...)` makes two separate objects, so `x == y` is `false`, while `equals()` compares the characters._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/objects-in-memory/5)

## 6. Passing an object to a function  _(How it works)_

When you call `add_bonus(a1)`, the parameter `acc` becomes one more name for the **same** account object. Nothing is copied. So `acc.balance += 500` changes that object, and the caller sees 5500.

But giving `acc` a new object only moves the local name. The caller’s `a1` still points at Priya. The Python tutorial calls this **call by object reference**: the function receives a reference, passed by value.

**Python**

```python
class BankAccount:
    def __init__(self, holder, balance):
        self.holder = holder
        self.balance = balance

def add_bonus(acc):
    acc.balance += 500     # seen
    acc = BankAccount("Rahul", 0)

a1 = BankAccount("Priya", 5000)
add_bonus(a1)
print(a1.holder, a1.balance)
```
Output:
```
Priya 5500
```
_The second line of `add_bonus` re-binds only the local name `acc`; the caller never sees Rahul._

**Java**

```java
class Account {
    String holder;
    int balance;
    Account(String h, int b) {
        holder = h;
        balance = b;
    }
}
public class Pass {
    static void addBonus(Account acc) {
        acc.balance += 500;
        acc = new Account("Rahul", 0);
    }
    public static void main(String[] a) {
        Account a1 =
            new Account("Priya", 5000);
        addBonus(a1);
        System.out.println(a1.holder);
        System.out.println(a1.balance);
    }
}
```
Output:
```
Priya
5500
```

> **Java is pass-by-value, even for objects:** Oracle’s tutorial: "Reference data type parameters, such as objects, are also passed into methods *by value*." The value passed is the reference, so Java behaves exactly like Python here. "Java passes objects by reference" is a common wrong answer.

> **Where this is tested (research, Dec 2026):** **SEBI Grade A (IT) 2025** lists "Parameter passing" and "Binding of variables & functions" in its official Phase I syllabus. **UGC NET CS** lists "Functions Parameter Passing" under Programming in C++ (call by value vs call by reference; see the bank).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/objects-in-memory/6)

## 7. `None`: a name that refers to no real object  _(Concept)_

`None` is Python’s way of saying "no object here". It is one single object, of type `NoneType`. After `s2 = None`, the name `s2` no longer refers to the student. `s1` still does, so the student object is safe.

Check for it with `is None`, as the official style guide, PEP 8, asks. Using a name that is `None` as if it were an object raises an `AttributeError`.

`none.py`
```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

s1 = Student("Aarav", 72)
s2 = s1
s2 = None
print(s1.name)
print(s2 is None)
try:
    print(s2.name)
except AttributeError as e:
    print(type(e).__name__)
    print(e)
```
Output:
```
Aarav
True
AttributeError
'NoneType' object has no attribute 'name'
```

> **Java: null:** Java’s `null` plays the same role. A reference field that you never set starts as `null` (an interview question on two Java lists), and calling a method on it throws a `NullPointerException`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/objects-in-memory/7)

## 8. No references left: the object becomes garbage  _(Concept)_

Now set `s1 = None` as well. No name refers to the student object any more, so the program can never reach it again. Such an object is **garbage**, and Python frees its memory for you. This is **garbage collection**.

CPython does it mainly by **reference counting**: an object is freed as soon as nothing refers to it. Note that `del s1` removes only the name, not the object. Lesson 13 covers garbage collection in depth.

`garbage.py`
```python
a = [1, 2, 3]
b = a
del a          # removes the name a
print(b)       # the list is still here
b = None       # nothing refers to it
print(b)
```
Output:
```
[1, 2, 3]
None
```

> **From the Python docs:** "Objects are never explicitly destroyed; however, when they become unreachable they may be garbage-collected." CPython "uses a reference-counting scheme with (optional) delayed detection of cyclically linked garbage" (Python Language Reference, 3.1).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/objects-in-memory/8)

## 9. How to answer: identity, equality and passing  _(Interview)_

This topic is asked in three ways: identity versus equality, `is` versus `==`, and whether Python passes arguments by value or by reference. Picture two names and one object, then answer in a few sentences.

Always add one small example, such as two equal lists that are not the same object.

> 🗣️ **Definition:** A Python variable is a name that refers to an object. Assignment binds a name to an object; it never copies the object. Identity means "the same object", checked with `is` and shown by `id()`. Equality means "the same value", checked with `==`.

> 🗣️ **30-second answer: is vs ==:** `==` compares values and `is` compares identity. Two lists `[1, 2]` and `[1, 2]` are equal, so `==` is True, but they are two objects, so `is` is False. If I write `z = x`, then `x is z` is True, because both names refer to one object. I use `is` mainly for `None`, and `==` for comparing data. In Java the same split is `==` for references and `equals()` for content.

> 🗣️ **Pass by value or by reference?:** Python passes object references; the tutorial calls it call by object reference. The function gets a new name for the caller’s object. If it changes a mutable object, the caller sees the change; if it re-binds the parameter to a new object, the caller does not. Java is the same: it is pass-by-value, and for objects the value is the reference.

- **Does `b = a` copy the object?** No. It makes `b` a second name for the same object (aliasing). Use `copy()` or the `copy` module for a real copy (Lesson 14).
- **What does `id()` return?** An integer that is unique and constant for the object during its lifetime. In CPython it is the memory address. Two objects that are not alive at the same time may get the same id.
- **Why `is None` and not `== None`?** PEP 8 says comparisons to singletons like `None` "should always be done with `is` or `is not`". `None` is one single object, so an identity test is exact and cannot be fooled by a class that defines its own `==`.
- **Why not use `is` to compare numbers or strings?** Because equal numbers or strings are not guaranteed to be the same object. `is` might be True for some small values and False for others. Compare values with `==`.
- **What is the difference between mutable and immutable objects?** A mutable object (list, dict, your own objects) can change in place, so every name that refers to it sees the change. An immutable object (int, str, tuple) never changes; an operation that seems to change it creates a new object.
- **Java: what is the initial value of an object reference that is an instance variable?** `null`, if the constructor does not set it. Local variables get no default and must be assigned before use.
- **What happens to an object when nothing refers to it?** It becomes unreachable, so it is garbage, and the garbage collector frees its memory. CPython frees most such objects at once by reference counting (Lesson 13).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/objects-in-memory/9)

## 10. Recap  _(Recap)_

Names point to objects. Assignment and function calls share objects; they never copy them. Mutable objects change in place, immutable ones are replaced by new objects. `==` compares values and `is` compares identity.

When no name refers to an object any more, Python cleans it up. Next, Lesson 5 shows how a new object gets its first values: the constructor.

- ✅ A variable is a **name** holding a **reference** to an object; `b = a` makes an **alias**, never a copy.
- ✅ **Mutable** objects (list, dict, your objects) change in place; **immutable** ones (int, str, tuple) never change, so "changing" them makes a new object.
- ✅ `==` asks "same value?"; `is` asks "same object?" (same `id()`). Use `is` for `None`.
- ✅ A function gets a reference to the caller’s object: changing the object is visible, re-binding the parameter is not. Java: pass-by-value of references.
- ✅ An object that nothing refers to is **garbage**, and Python frees it (Lesson 13).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/objects-in-memory/10)


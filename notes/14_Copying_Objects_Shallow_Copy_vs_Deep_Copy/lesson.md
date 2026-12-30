# Lesson 14: Copying Objects: Shallow Copy vs Deep Copy  🟡 IMPORTANT

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/copying-objects/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/copying-objects) · Module: Special Methods and Object Lifecycle · ~14 min

**In one line:** Why `b = a` is not a copy, what a shallow copy (`copy.copy`) and a deep copy (`copy.deepcopy`) do to an object that holds a list, why slicing, `list()` and `.copy()` are shallow, when each kind is right, and the C++ notes exams ask: the copy constructor (shallow by default for pointers, deep when you write it) and copy constructor vs assignment operator. Java: `clone()` is shallow.

**📌 Asked as:**
- "What is the difference between shallow copy and deep copy?" _(GeeksforGeeks OOP Interview Questions Q29; also GUVI, Guru99 and all 3 C++ lists (7 of 25 lists); asked in a Cognizant GenC Next interview (2022 report))_
- "What is a copy constructor?" _(InterviewBit OOPs Interview Questions Q21; on 7 of 16 general lists)_
- "What are the differences between copy constructor and assignment operator?" _(Tpoint Tech OOPs Interview Questions Q23; also Hackr.io Q43)_
- "What is object cloning?" _(Tpoint Tech Core Java Interview Questions Q71; also on the GeeksforGeeks Java list)_

**You'll learn:**
- Assignment is not a copy, so you must ask for one
- Shallow copy (`copy.copy`): a new object that shares what is inside
- Deep copy (`copy.deepcopy`): the inner objects are copied too
- Slicing, `list()` and `.copy()` are shallow; when shallow is enough
- C++ copy constructor, and copy constructor vs assignment operator

---

## 1. Why copy? Because `b = a` is not a copy  _(Why it matters)_

Say a teacher wants a backup of Aarav’s report before changing his marks. Writing `backup = s1` looks like a copy, but you saw in Lesson 4 that it only adds a second **name** for the same object. Change the marks through `backup`, and `s1` changes too.

So for a real, separate copy you must ask Python for one. There are two kinds, **shallow** and **deep**, and interviewers ask for the difference.

`alias.py`
```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks   # a list

s1 = Student("Aarav", [72, 85])
backup = s1           # no copy!
backup.marks.append(90)
print(s1.marks)
print(backup is s1)
```
Output:
```
[72, 85, 90]
True
```
_The picture: `s1` and `backup` point at one Student, and its `marks` attribute points at one list._

> **From the Python docs:** "Assignment statements in Python do not copy objects, they create bindings between a target and an object." The `copy` module gives "generic shallow and deep copy operations". (Python docs, `copy` module)

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/copying-objects/1)

## 2. Shallow copy: a new object that shares what is inside  _(Concept)_

`copy.copy(s1)` makes a **shallow copy**. Python builds a **new** Student object, then fills its attributes with the **same references** that the original holds. So `s2 is s1` is `False`, but `s2.marks is s1.marks` is `True`: both students share one marks list.

Append to `s2.marks`, and Aarav’s marks change too. Giving `s2` a new name is safe, because that only re-binds the copy’s own attribute.

`shallow.py`
```python
import copy

class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks   # a list

s1 = Student("Aarav", [72, 85])
s2 = copy.copy(s1)      # shallow
print(s2 is s1)
print(s2.marks is s1.marks)
print(id(s2.marks) == id(s1.marks))
s2.marks.append(90)
print(s1.marks)         # changed!
s2.name = "Diya"
print(s1.name)          # not changed
```
Output:
```
False
True
True
[72, 85, 90]
Aarav
```
_`id(x) == id(y)` asks the same thing as `x is y`: are they one object? `s2.name = "Diya"` points the copy’s own attribute at a new string, so `s1` is not affected._

> **From the Python docs:** "A *shallow copy* constructs a new compound object and then (to the extent possible) inserts *references* into it to the objects found in the original."

> **Real life:** A shallow copy is like photocopying a notice that says "marks are in register 7". You get a new sheet, but both sheets point to the same register, so a change in the register is seen from both.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/copying-objects/2)

## 3. Deep copy: the inner objects are copied too  _(Concept)_

`copy.deepcopy(s1)` makes a **deep copy**. It builds a new Student and then, **recursively**, copies every object inside it: here, a new marks list too. So `s3.marks is s1.marks` is `False`, while `s3.marks == s1.marks` is still `True`: the same values, in two different objects.

Now the copy is fully independent. Appending to `s3.marks` leaves Aarav’s list as it was.

`deep.py`
```python
import copy

class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks   # a list

s1 = Student("Aarav", [72, 85])
s3 = copy.deepcopy(s1)  # deep
print(s3 is s1)
print(s3.marks is s1.marks)
print(s3.marks == s1.marks)
s3.marks.append(90)
print(s1.marks)
print(s3.marks)
```
Output:
```
False
False
True
[72, 85]
[72, 85, 90]
```

> **From the Python docs:** "A *deep copy* constructs a new compound object and then, recursively, inserts *copies* into it of the objects found in the original."

> **Prove it with is, not ==:** After any copy, `==` only tells you the values match. To see what is **shared**, test the inner objects with `is` (or compare `id()`), as in Lesson 4.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/copying-objects/3)

## 4. The trap: slicing, `list()` and `.copy()` are shallow too  _(Common mistake)_

Python has quick ways to copy a list or a dictionary: slicing with `rows[:]`, `list(rows)`, `rows.copy()` and `dict.copy()`. All of them are **shallow**. With a list of lists, the new outer list still holds the **same** inner lists.

So `c[0].append(99)` also changes `rows[0]`. Only `copy.deepcopy(rows)` gives new inner lists. This trap is a favourite output question.

`trap.py`
```python
import copy

rows = [[1, 2], [3, 4]]
a = rows[:]               # slice
b = list(rows)
c = rows.copy()
d = copy.deepcopy(rows)
print(a is rows, b is rows, c is rows)
print(a[0] is rows[0], d[0] is rows[0])
c[0].append(99)
print(rows)
print(d)
```
Output:
```
False False False
True False
[[1, 2, 99], [3, 4]]
[[1, 2], [3, 4]]
```
_Each of `a`, `b` and `c` is a new outer list (`is rows` is False), but its items are the same inner lists._

| Way to copy | What you get |
|---|---|
| `b = a` | no copy: an alias |
| `a[:]`, `list(a)`, `a.copy()` | shallow copy of a list |
| `d.copy()`, `dict(d)` | shallow copy of a dict |
| `copy.copy(x)` | shallow copy of any object |
| `copy.deepcopy(x)` | deep copy |

_The docs: shallow copies of collections can be made with their `copy()` method, "and of sequences ... by making a slice of the entire sequence (`sequence[:]`)"._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/copying-objects/4)

## 5. Assignment vs shallow copy vs deep copy  _(Differences)_

Put the three side by side. Assignment makes no new object. A shallow copy makes one new outer object and shares everything inside it. A deep copy makes new objects all the way down.

A shallow copy is faster and uses less memory. It is enough when the inner objects are **immutable**, like strings and numbers, or are meant to be shared. Use a deep copy when the copy must change its inner lists on its own.

|  | Shallow copy | Deep copy |
|---|---|---|
| Outer | new | new |
| Inside | shared (same references) | copied too |
| Change inside | the original sees it | the original is safe |
| Cost | fast, little memory | slower, more memory |
| Python | `copy.copy(x)` | `copy.deepcopy(x)` |
| Use when | inner objects are immutable or shared | the copy must be independent |

_Assignment (`b = a`) is neither: it makes no new object at all._

`immutable.py`
```python
import copy

class Student:
    def __init__(self, name, roll):
        self.name = name
        self.roll = roll

s1 = Student("Aarav", 7)
s2 = copy.copy(s1)
print(s2.name is s1.name)  # shared
s2.name += " Rao"          # new str
print(s1.name, "|", s2.name)
```
Output:
```
True
Aarav | Aarav Rao
```
_The shallow copy shares the string `"Aarav"`, but a string can never change. `+=` builds a new string for `s2` only, so sharing is harmless here._

> **Deep is not always better:** The docs warn that a deep copy "may copy too much, such as data which is intended to be shared between copies". It also costs time and memory on big objects.

> **Your own class can control copying:** A class may define `__copy__(self)` and `__deepcopy__(self, memo)` to decide what `copy.copy` and `copy.deepcopy` do with it. You rarely need them; just know the hooks exist.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/copying-objects/5)

## 6. C++: the copy constructor, shallow by default for pointers  _(How it works)_

In C++, `Report b = a;` really builds a new object `b`, using the **copy constructor**. If you do not write one, the compiler’s default copies member by member. For a raw pointer it copies only the **address**: a shallow copy.

Then both objects point at one array, and when both destructors delete it, that is a **double delete**, which is undefined behaviour. A copy constructor that allocates a new array makes a deep copy.

**Default (shallow)**

```cpp
#include <iostream>
using namespace std;

class Report {
public:
    int* marks;           // raw pointer
    Report() {
        marks = new int[3]{72, 85, 90};
    }
    // no copy constructor written,
    // so the default one is used
};

int main() {
    Report a;
    Report b = a;         // shallow
    b.marks[0] = 99;
    bool same = a.marks == b.marks;
    cout << a.marks[0] << " ";
    cout << same << endl;
}
```
Output:
```
99 1
```
_`same` is 1: both pointers hold one address, so `b.marks[0] = 99` changed `a` too. This class has no destructor on purpose: with `~Report() { delete[] marks; }` the program would delete the same array twice at the end of `main`._

**Your own (deep)**

```cpp
#include <iostream>
using namespace std;

class Report {
public:
    int* marks;
    Report() {
        marks = new int[3]{72, 85, 90};
    }
    Report(const Report& o) {  // deep
        marks = new int[3];
        for (int i = 0; i < 3; i++)
            marks[i] = o.marks[i];
    }
    ~Report() { delete[] marks; }
};

int main() {
    Report a;
    Report b = a;    // copy constructor
    b.marks[0] = 99;
    bool same = a.marks == b.marks;
    cout << a.marks[0] << " ";
    cout << same << endl;
}
```
Output:
```
72 0
```
_The copy constructor takes `const Report&`, allocates a new array and copies the values. Now each object frees its own array._

> **The rule of three:** cppreference: "If a class requires a user-defined destructor, a user-defined copy constructor, or a user-defined copy assignment operator, it almost certainly requires all three." So the deep class above also needs `operator=` (next step) before it is complete. Members like `std::string` and `std::vector` copy their own data, so the default copy is fine for them.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/copying-objects/6)

## 7. Copy constructor vs assignment operator (C++)  _(Differences)_

Both copy values, but at different moments. The **copy constructor** builds a **new** object from an existing one: `T b = a;`, `T b(a);`, or passing an object by value. The **copy assignment operator**, `operator=`, overwrites an object that **already exists**: `c = a;`.

So `T b = a;` is not an assignment, even with the equals sign. Exams test exactly that line.

`count.cpp`
```cpp
#include <iostream>
using namespace std;

struct T {
    T() {}
    T(const T&) { cout << "copy "; }
    T& operator=(const T&) {
        cout << "assign ";
        return *this;
    }
};

void take(T t) {}

int main() {
    T a;
    T b = a;    // b is new
    T c;
    c = a;      // c already exists
    take(a);    // passed by value
}
```
Output:
```
copy assign copy
```
_Three copies, two different functions. `take(a)` gets its own copy because the parameter is passed by value._

|  | Copy constructor | Assignment operator |
|---|---|---|
| Runs when | a new object is made | an existing object changes |
| Example | `T b = a;` `f(a)` | `c = a;` |
| Old contents | none yet | must be freed first |
| Form | `T(const T&)` | `T& operator=(const T&)` |
| Default | member-wise copy | member-wise assignment |

> **Java: clone() is shallow:** Oracle’s docs for `Object.clone()`: the class must implement `Cloneable` (else `CloneNotSupportedException`), and the fields are copied "as if by assignment; the contents of the fields are not themselves cloned. Thus, this method performs a “shallow copy” of this object, not a “deep copy” operation." Java has no automatic copy constructor; a class can write one, like `Student(Student other)`.

> **And in Python?:** Python has no copy constructor and no copying `=`. Assignment only binds names; copies are always explicit, with the `copy` module or a method such as `list.copy()`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/copying-objects/7)

## 8. How to answer "shallow copy vs deep copy"  _(Interview)_

Interviewers ask this as shallow copy versus deep copy, often with a follow-up on the C++ copy constructor. Start with the definitions, draw one object holding one list, and prove what is shared with `is`.

If the interview is in C++, add three points: the default copy is member-wise, raw pointers then lead to a double delete, and the rule of three.

> 🗣️ **Definition:** A shallow copy creates a new object but fills it with references to the same inner objects as the original. A deep copy creates a new object and recursively copies every object inside it, so nothing is shared. Plain assignment creates no copy at all.

> 🗣️ **30-second answer:** If a Student holds a marks list, `copy.copy` gives me a new Student whose `marks` is the same list, so appending through the copy changes the original. `copy.deepcopy` also copies the list, so the two are independent; `s2.marks is s1.marks` shows which case I have. Shallow is faster and fine for immutable contents; deep is safer when the copy changes nested data. In C++ the default copy constructor is shallow for raw pointers, so a class that owns memory needs its own copy constructor, assignment operator and destructor.

- **Does `b = a` make a copy?** No. It binds a second name to the same object (Lesson 4). Use `copy.copy` or `copy.deepcopy` for a real copy.
- **How do you make each kind of copy in Python?** Shallow: `copy.copy(x)`, or for built-ins `x.copy()`, `x[:]`, `list(x)`, `dict(x)`. Deep: `copy.deepcopy(x)`.
- **When is a shallow copy enough?** When the inner objects are immutable (strings, numbers, tuples of immutables) or are meant to be shared. Nobody can change them in place, so sharing is harmless.
- **What is a copy constructor?** In C++, a constructor that builds a new object from another object of the same class, `Report(const Report& other)`. It runs for `Report b = a;`, `Report b(a);` and when an object is passed by value.
- **Why can the default copy constructor be dangerous?** It copies member by member. A raw pointer is copied as an address, so two objects share one block of memory and both destructors delete it: a double delete, undefined behaviour. Write a deep copy constructor, or use `std::vector` / `std::string`.
- **Copy constructor vs assignment operator?** The copy constructor creates a new object (`T b = a;`). The assignment operator overwrites an object that already exists (`c = a;`), so it must deal with its old contents.
- **Is Java’s `clone()` shallow or deep?** Shallow by default: `Object.clone()` copies the field values "as if by assignment", and the class must implement `Cloneable`. For a deep copy, override `clone()` and copy the mutable fields yourself.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/copying-objects/8)

## 9. Exam corner: when is the copy constructor called?  _(Govt / GATE)_

Exams ask one thing most: **when** does C++ call the copy constructor? When a new object is made from another one, as in `T b = a;` or `T b(a);`, and when an object is **passed by value**. Passing by reference makes no copy.

Returning by value may copy, but compilers usually skip that copy; this is called **copy elision**. So "passed by value" is the safe answer.

> **Where it is tested (research, Dec 2026):** **UGC NET CS** lists "Constructors and Destructors" under Programming in C++. It asked "A copy constructor is invoked when" (December 2008 Q27) and used the copy-constructor rule as a true statement in December 2025 Q12. Placement tests (R3 pattern P9) count copy-constructor and assignment calls, as in step 7. All are in the question bank.

`when.cpp`
```cpp
#include <iostream>
using namespace std;

struct T {
    T() {}
    T(const T&) { cout << "copy "; }
};

void byValue(T t) {}
void byRef(T& t) {}
T make() { T t; return t; }

int main() {
    T a;
    cout << "by value: ";
    byValue(a);
    cout << "| by ref: ";
    byRef(a);
    cout << "| return: ";
    T r = make();
    cout << endl;
}
```
Output:
```
by value: copy | by ref: | return:
```
_Pass by value prints "copy"; pass by reference prints nothing. `make()` also prints nothing: g++ builds `t` directly in `r`, so no copy is made (copy elision). That is why "a function returns by value" is not the safe option._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/copying-objects/9)

## 10. Recap  _(Recap)_

Assignment never copies. A shallow copy makes a new outer object that shares the inner ones; a deep copy copies the inner objects too. Slicing, `list()` and `.copy()` are shallow, and `is` shows what is shared.

In C++ the default copy constructor is member-wise, so a raw pointer needs your own deep copy constructor. Next, Lesson 15 starts a new module: inheritance.

- ✅ `b = a` makes **no copy**: two names, one object (Lesson 4).
- ✅ **Shallow copy** (`copy.copy`, `x[:]`, `list(x)`, `x.copy()`, `dict.copy()`): a new outer object whose inner objects are **shared**.
- ✅ **Deep copy** (`copy.deepcopy`): new objects all the way down, fully independent, but slower. Prove sharing with `is` or `id()`, not `==`.
- ✅ Shallow is enough when the inner objects are immutable or meant to be shared.
- ✅ **C++:** the copy constructor `T(const T&)` runs for `T b = a;`, `T b(a);` and pass by value; the default is member-wise (shallow for raw pointers, so a double delete). `c = a;` calls `operator=`. **Java:** `clone()` is shallow.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/copying-objects/10)


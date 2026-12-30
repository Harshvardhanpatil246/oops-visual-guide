# Lesson 13: Object Lifetime: __del__, Destructors and Garbage Collection  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/object-lifetime/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/object-lifetime) · Module: Special Methods and Object Lifecycle · ~15 min

**In one line:** How an object’s life ends: what a destructor is, Python’s `__del__` and why not to rely on it, how CPython frees objects (reference counting plus the cycle collector in `gc`), what a memory leak is in Python, Java’s garbage collector and the deprecated `finalize()`, and the C++ constructor and destructor order that exams ask.

**📌 Asked as:**
- "What is a destructor?" _(GeeksforGeeks OOP Interview Questions Q21; on 12 of 16 general lists and all 3 C++ lists)_
- "What is meant by Garbage Collection in OOPs world?" _(InterviewBit OOPs Interview Questions Q39; garbage collection is on 9 of 16 general lists)_
- "What is the use of 'finalize'?" _(Edureka OOPs Interview Questions Q40; finalize() is on 4 of 16 general lists)_
- "What is the lifecycle of an object in OOP?" _(Guru99 OOPs Interview Questions Q13; also DataCamp Q27)_

**You'll learn:**
- The object lifecycle, and what a destructor is
- Reference counting: `del` removes a name, `__del__` runs at zero
- Reference cycles and the cycle collector (`gc`)
- Why not to rely on `__del__`, and memory leaks in Python
- Java GC and `finalize()`; C++ destructor order (exams)

---

## 1. Every object has a lifetime  _(Why it matters)_

An object does not live for ever. It is **created** when you call the class, and its constructor from Lesson 5 sets its first values. Then it is **used** through the names that refer to it, as in Lesson 4.

When no name refers to it any more, it is **unreachable**, and its memory is **freed**. That is the **object lifecycle**. Python and Java free it for you; in C++, the object’s scope or a `delete` decides.

`lifecycle.py`
```python
class Student:
    def __init__(self, name):
        self.name = name
        print("1 created", name)

    def __del__(self):
        print("4 freed", self.name)

s = Student("Aarav")       # 1
print("2 used:", s.name)   # 2
s = None                   # 3 and 4
print("end")
```
Output:
```
1 created Aarav
2 used: Aarav
4 freed Aarav
end
```
_`__del__` (next step) runs just before the object is freed. In CPython that happens as soon as the last name lets go, here at `s = None`._

> **From the Python docs:** Garbage collection is "the process of freeing memory when it is not used anymore. Python performs garbage collection via reference counting and a cyclic garbage collector that is able to detect and break reference cycles." (Python glossary). Steps 3 and 4 show both parts.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/object-lifetime/1)

## 2. A destructor runs when an object is destroyed  _(Concept)_

A **destructor** is a special method that runs automatically when an object is destroyed. It is the opposite of the constructor: the constructor sets an object up, and the destructor cleans up, for example by closing a file or a connection that the object opened.

In C++ it is named after the class with a tilde in front, like `~BankAccount()`. Python’s version is `__del__`. Java has no destructor at all.

**Python**

```python
class BankAccount:
    def __init__(self, holder):
        self.holder = holder
        print("open", holder)

    def __del__(self):
        print("close", self.holder)

acc = BankAccount("Priya")
print("using it")
del acc
print("end")
```
Output:
```
open Priya
using it
close Priya
end
```
_`del acc` removes the only name, so the object is freed at once and `__del__` runs. Step 3 shows that `del` by itself does not destroy an object._

**C++**

```cpp
#include <iostream>
#include <string>
using namespace std;

class BankAccount {
    string who;
public:
    BankAccount(string h) : who(h) {
        cout << "open " << who << "\n";
    }
    ~BankAccount() {
        cout << "close " << who << "\n";
    }
};

int main() {
    {
        BankAccount acc("Priya");
        cout << "using it\n";
    }   // acc goes out of scope
    cout << "end\n";
}
```
Output:
```
open Priya
using it
close Priya
end
```
_Nobody calls `~BankAccount()`: it runs by itself at the closing brace, when `acc` goes out of scope._

> **Rules for a C++ destructor:** Same name as the class with `~` in front; **no parameters** and **no return type**; so a class has only **one** destructor, and it **cannot be overloaded** (g++: "destructors may not have parameters"); it is called automatically; it can be `virtual` (step 8, Lesson 22).

> **Python calls it a finalizer:** The docs: `__del__` is "called when the instance is about to be destroyed. This is also called a finalizer or (improperly) a destructor." It runs before the memory is freed, but Python, not your code, decides when.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/object-lifetime/2)

## 3. Reference counting: freed when the count reaches 0  _(How it works)_

How does CPython, the standard Python, know when to free an object? Every object keeps a **reference count**: how many names, list items or attributes refer to it. `s2 = s1` raises it to two. `del s2` removes only the **name** `s2`, so the count drops to one and the object lives on.

When the count reaches **zero**, CPython frees the object at once, and `__del__` runs just before.

`refcount.py`
```python
import sys

class Student:
    def __init__(self, name):
        self.name = name

s1 = Student("Aarav")
print(sys.getrefcount(s1))
s2 = s1
print(sys.getrefcount(s1))
del s2
print(sys.getrefcount(s1))
```
Output:
```
2
3
2
```
_`sys.getrefcount()` shows **one more** than you expect: passing `s1` to it adds a temporary reference. The docs warn that the exact numbers can change between Python versions, so use it only to explore._

`del_name.py`
```python
class BankAccount:
    def __init__(self, holder):
        self.holder = holder
        print("open", holder)

    def __del__(self):
        print("close", self.holder)

a = BankAccount("Priya")
b = a
del a          # removes the name a
print("name a deleted")
b = None       # last reference gone
print("end")
```
Output:
```
open Priya
name a deleted
close Priya
end
```
_After `del a` the name `b` still refers to the account, so nothing is closed. Only `b = None` removes the last reference._

> **del deletes a name, not an object:** "Deletion of a name removes the binding of that name" (Python Language Reference, 7.5). The data model page adds: "`del x` doesn’t directly call `x.__del__()`". `__del__` runs only when the reference count reaches zero.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/object-lifetime/3)

## 4. Reference cycles and the cycle collector (`gc`)  _(How it works)_

Reference counting has one weak spot. If Aarav’s `buddy` is Diya and Diya’s `buddy` is Aarav, the two objects refer to each other: a **reference cycle**. Delete both names and each count is still one, so it never reaches zero.

So CPython has a second helper, the **cycle collector** in the `gc` module. From time to time it finds groups that nothing outside can reach, and frees them. `gc.collect()` runs it now.

`cycle.py`
```python
import gc

class Student:
    def __init__(self, name):
        self.name = name
        self.buddy = None

    def __del__(self):
        print("freed", self.name)

a = Student("Aarav")
b = Student("Diya")
a.buddy = b
b.buddy = a        # a cycle
del a, b
print("names deleted")
gc.collect()   # find cycles now
print("end")
```
Output:
```
names deleted
freed Aarav
freed Diya
end
```
_`del a, b` prints nothing: the cycle keeps both counts at one. `gc.collect()` finds the pair and frees it. You rarely call it yourself, because the collector also runs automatically._

> **From the Python docs:** The `gc` module: "Since the collector supplements the reference counting already used in Python, you can disable the collector if you are sure your program does not create reference cycles." So `gc.disable()` stops only the cycle collector; reference counting still frees objects.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/object-lifetime/4)

## 5. Do not rely on `__del__` for clean-up  _(Common mistake)_

You cannot be sure **when** `__del__` runs. In CPython it is usually at once, but in a cycle it waits for the collector, other Python implementations may run it later, and for objects still alive when the program exits it may not run at all. An error inside it is only printed as a warning.

So release files and connections yourself: call `close()` in a `finally` block, or use `with`.

`cleanup.py`
```python
class Connection:
    def __init__(self, name):
        self.name = name
        print("connect", name)

    def close(self):
        print("close", self.name)

conn = Connection("bank-db")
try:
    print("read balance")
finally:
    conn.close()      # always runs
```
Output:
```
connect bank-db
read balance
close bank-db
```
_`finally` runs even if the work in `try` raises an error (Lesson 27), so the connection is always closed, at a moment you choose._

> **From the Python docs:** "Do not depend on immediate finalization of objects when they become unreachable (so you should always close files explicitly)." And: "It is not guaranteed that `__del__()` methods are called for objects that still exist when the interpreter exits." (Python Language Reference 3.1 and 3.3.1)

> **✅ Tip:** For files, `with open("marks.txt") as f:` closes the file at the end of the block, even after an error. That is the everyday way to clean up in Python.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/object-lifetime/5)

## 6. Memory leak: objects you keep by mistake  _(Example)_

A **memory leak** is memory that a program keeps but no longer needs. In C++ it happens when you forget `delete`. In Python the garbage collector frees only **unreachable** objects, so a leak means a reference you forgot: a global list or a cache that only grows.

Picture a server that saves every request in a global list. Every request stays reachable, so memory keeps growing. The fix: remove what you no longer need, or limit the size.

**Leak**

```python
history = []           # global list

def handle(req):
    history.append(req)  # stays
    return "ok"

for i in range(10000):
    handle(f"req{i}")
print(len(history))
```
Output:
```
10000
```
_All 10,000 request strings stay in memory, because the global list refers to them until the program ends._

**Fixed**

```python
from collections import deque

history = deque(maxlen=3)  # last 3

def handle(req):
    history.append(req)  # drops old
    return "ok"

for i in range(10000):
    handle(f"req{i}")
print(len(history), list(history))
```
Output:
```
3 ['req9997', 'req9998', 'req9999']
```
_A `deque` with `maxlen=3` drops the oldest item when a new one comes in; the dropped strings have no references left, so they are freed._

> **Real life:** Caches leak the same way. Give them a limit, for example `functools.lru_cache(maxsize=128)`, so old entries are dropped and freed.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/object-lifetime/6)

## 7. Java and C++: garbage collector vs destructor  _(Differences)_

**Java** has no destructors. Its garbage collector frees an object when no live object can reach it, so cycles are no problem, but you cannot say when it happens. The old `finalize()` method is deprecated and marked for removal; Java code closes resources with try-with-resources instead.

**C++** has no garbage collector. A local object’s destructor runs when its scope ends; an object made with `new` is destroyed only by `delete`.

**Java**

```java
class Account implements AutoCloseable {
    String holder;
    Account(String h) {
        holder = h;
        System.out.println("open " + h);
    }
    public void close() {
        System.out.print("close ");
        System.out.println(holder);
    }
}

public class Main {
    public static void main(String[] a) {
        try (Account acc =
                 new Account("Priya")) {
            System.out.println("use");
        }
        System.out.println("done");
    }
}
```
Output:
```
open Priya
use
close Priya
done
```
_try-with-resources calls `close()` at the end of the `try` block, even after an exception. This replaces `finalize()`._

**C++**

```cpp
#include <iostream>
using namespace std;

struct Box {
    char id;
    Box(char c) : id(c) {
        cout << id << " ";
    }
    ~Box() {
        cout << "~" << id << " ";
    }
};

int main() {
    Box* p = new Box('p');  // heap
    Box* q = new Box('q');  // leak!
    delete p;   // ~p runs now
    cout << "| end";
}
```
Output:
```
p q ~p | end
```
_`~p` runs at `delete p`. `q` is never deleted, so its destructor never runs and its memory stays taken: a **memory leak**._

| Language | Who frees memory | Clean-up tool |
|---|---|---|
| Python | reference counting + `gc` | `close()`, `with` |
| Java | the garbage collector | try-with-resources |
| C++ | you: scope end or `delete` | the destructor |

> **finalize() is deprecated:** Oracle’s Java 21 docs mark `Object.finalize()` `@Deprecated(since="9", forRemoval=true)`: "Finalization is deprecated and subject to removal in a future release." The garbage collector called it when it found "no more references to the object", possibly "after an indefinite delay". `System.gc()` only "suggests" a collection.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/object-lifetime/7)

## 8. Exam corner: constructor and destructor order in C++  _(Govt / GATE)_

The top exam pattern here is the order of constructor and destructor calls in C++. Local objects live on the stack, so they are destroyed in **reverse** order of creation: made a, b, c; destroyed c, b, a. Last made, first destroyed.

With inheritance, the base part is built first and destroyed last. For C derived from B, derived from A, the output is `A B C`, then `~C ~B ~A`.

> **Where it is tested (research, Dec 2026):** **UGC NET CS** lists "Constructors and Destructors" under Programming in C++ (Unit 3). **NIELIT Scientist-B 2017** (IT) Q40 asks the destructor order with two base classes. **ISRO CSE 2026** Q72 asks final vs finally vs finalize(). Placement tests (Indiabix style) ask "a destructor is preceded by ___" and call-order programs. All are in the question bank.

`order.cpp`
```cpp
#include <iostream>
using namespace std;

struct Box {
    char id;
    Box(char c) : id(c) {
        cout << id << " ";
    }
    ~Box() {
        cout << "~" << id << " ";
    }
};

int main() {
    Box a('a');
    Box b('b');
    Box c('c');
    cout << "| ";
}   // c, b, a destroyed here
```
Output:
```
a b c | ~c ~b ~a
```
_The C++ standard: objects with automatic storage duration "are destroyed in the reverse order of their construction" when their scope ends._

`inherit.cpp`
```cpp
#include <iostream>
using namespace std;

struct A {
    A() { cout << "A "; }
    ~A() { cout << "~A "; }
};
struct B : A {
    B() { cout << "B "; }
    ~B() { cout << "~B "; }
};
struct C : B {
    C() { cout << "C "; }
    ~C() { cout << "~C "; }
};

int main() {
    C obj;
    cout << "| ";
}
```
Output:
```
A B C | ~C ~B ~A
```
_Building a `C` first builds its `B` part, which first builds its `A` part. Destruction runs the other way (research R3, pattern P1)._

> **Two more rules exams use:** **Members** are built in the order they are declared, before the constructor body, and destroyed in reverse order (cppreference). **Virtual destructor:** if you `delete` a derived object through a base pointer, the derived destructor runs only when the base destructor is `virtual`; then the output is `~Derived ~Base`. Without `virtual` it is undefined behaviour (Lesson 22).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/object-lifetime/8)

## 9. How to answer "What is a destructor?"  _(Interview)_

Give the definition first, then say how each language does it: C++ has real destructors, Python has `__del__` and a garbage collector, and Java has only the garbage collector.

Interviewers then ask about garbage collection, `finalize()`, memory leaks and the order of destructor calls. Keep each answer to two or three sentences, with one example.

> 🗣️ **Definition:** A destructor is a special member function that runs automatically when an object’s lifetime ends, to release what the object acquired, such as memory, files or connections. In C++ it is `~ClassName()`: no parameters, no return type, one per class.

> 🗣️ **30-second answer:** A constructor sets an object up and a destructor cleans it up. In C++ the destructor runs when a local object goes out of scope, in reverse order of creation, or when I call delete. Python has no true destructor: `__del__` is a finalizer, and CPython frees objects by reference counting plus a cycle collector, so I close files with `with` instead of relying on it. Java has no destructor: its garbage collector frees unreachable objects, and `finalize()` is deprecated.

- **What is garbage collection?** The automatic freeing of memory used by objects the program can no longer reach. Python: reference counting plus a cycle collector (`gc`). Java: the JVM’s garbage collector. C++ has none: destructors and `delete` free memory.
- **Can a destructor be overloaded?** No. A C++ destructor takes no parameters, so a class has exactly one. g++ rejects `~Box(int)` with "destructors may not have parameters".
- **What is `finalize()` in Java?** A method of `Object` that the garbage collector could call before freeing an object. It is deprecated since Java 9 and marked for removal, because it may run late or never. Use `close()` with try-with-resources.
- **Does `del x` delete the object?** No. It deletes the name `x`. The object is freed only when no reference to it is left (count zero in CPython).
- **What is a memory leak in Python?** Memory held by objects that are still reachable but no longer needed, such as a global list or a cache that only grows. Fix it by removing the references or limiting the size.
- **In which order are C++ destructors called?** In reverse order of construction. Local objects: last created, first destroyed. Inheritance: the derived part first, then the base.
- **final vs finally vs finalize() in Java?** `final` is a modifier (a constant, a method that cannot be overridden, a class that cannot be extended). `finally` is a block that runs after `try`/`catch`. `finalize()` is the deprecated clean-up method of `Object`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/object-lifetime/9)

## 10. Recap  _(Recap)_

Every object is created, used, becomes unreachable and is freed. A destructor is the method that runs at the end: `~ClassName()` in C++, `__del__` in Python, and none in Java.

CPython frees objects by reference counting and a cycle collector, so close resources yourself. C++ destroys local objects in reverse order. Next, Lesson 14 shows how to copy objects.

- ✅ **Lifecycle:** created (constructor) → used (references) → unreachable → freed.
- ✅ **Destructor** = runs automatically when an object is destroyed, to clean up. C++ `~ClassName()`: no parameters, no return type, one per class. Python `__del__` is a finalizer. Java has none.
- ✅ **CPython:** reference counting frees an object when its count reaches 0; `del x` removes only the name. The **cycle collector** (`gc`) frees reference cycles.
- ✅ Do not rely on `__del__`: close resources with `close()` in `finally`, or `with`. A **memory leak** in Python = references you forgot (growing lists, caches).
- ✅ **Java:** GC frees unreachable objects; `finalize()` is deprecated (since Java 9). **C++:** local objects die in **reverse** order; base built first, destroyed last.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/object-lifetime/10)


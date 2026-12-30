# Lesson 6: Class Attributes vs Instance Attributes  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-vs-instance/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/class-vs-instance) · Module: Building Classes · ~14 min

**In one line:** Where an attribute lives: in each object (instance attribute) or once on the class (class attribute, called static in Java and C++). Counting objects, how Python looks attributes up, and the two classic traps.

**📌 Asked as:**
- "What is the difference between static and instance members in OOP?" _(GUVI OOP Interview Questions Q12. Static vs instance members are on 4 of 16 general lists, 3 of 3 C++ lists, 3 of 4 Java lists and both Python lists.)_
- "What are the types of variables in OOP?" _(Tpoint Tech "Top 40 OOPs Interview Questions" Q37; on 4 of 16 general lists)_

**You'll learn:**
- Why some data should be stored once, on the class
- Class attributes vs instance attributes, and how Python finds them
- Counting objects with a class attribute
- The two traps: assigning through self, and a shared list
- static in Java and C++, and why static does not mean constant

---

## 1. Some data is the same for every object  _(Why it matters)_

Each student has their own name and marks. But Aarav, Diya and Kabir all study at the same school. If we store `school` inside every object, the same value is copied into each one.

Now the school changes its name. We must update every object, and if we miss one, the data disagrees. Data that is the same for all objects should live in **one place**.

`copies.py`
```python
class Student:
    def __init__(self, name, school):
        self.name = name
        self.school = school

a = Student("Aarav", "Green Valley")
d = Student("Diya", "Green Valley")
a.school = "Blue Hills"  # only a
print(a.school, "|", d.school)
```
Output:
```
Blue Hills | Green Valley
```
_Each object has its own copy of `school`, so a change to one copy does not reach the others._

> **💡 Key idea:** The attributes you set with `self` in `__init__` (Lessons 3 and 5) are stored **per object**. This lesson adds the other kind: an attribute stored **once, on the class**, and shared by all its objects.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-vs-instance/1)

## 2. A class attribute is stored once, on the class  _(Concept)_

A **class attribute** is a variable written directly in the class body, outside every method. Python stores it **once, on the class**, and every object can read it.

An **instance attribute** is set through `self`, usually in `__init__`, so each object gets its own copy. Here `school` is a class attribute shared by all students, while `name` and `marks` belong to each student.

`shared.py`
```python
class Student:
    school = "Green Valley"

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

a = Student("Aarav", 72)
d = Student("Diya", 85)
print(a.school, "|", d.school)
print(a.name, "|", d.name)
print(Student.school)
```
Output:
```
Green Valley | Green Valley
Aarav | Diya
Green Valley
```
_Both objects read the one `school`. It can also be read through the class itself: `Student.school`._

> **Other names for it:** **Class variable**, and in Java or C++ a **static** member. In UML class diagrams a class attribute is **underlined**, as on the stage.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-vs-instance/2)

## 3. Python looks in the object first, then in the class  _(How it works)_

When you write `a.school`, Python first looks in the object `a` itself. Each object keeps its own attributes in a dictionary called `__dict__`. `school` is not there, so Python looks next in the class, finds it, and returns it.

Because there is only one copy, changing it **through the class**, as in `Student.school = "Blue Hills"`, changes what every object sees, all at once.

`lookup.py`
```python
class Student:
    school = "Green Valley"

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

a = Student("Aarav", 72)
print(a.__dict__)
print("school" in a.__dict__)
print("school" in Student.__dict__)
Student.school = "Blue Hills"
print(a.school)
```
Output:
```
{'name': 'Aarav', 'marks': 72}
False
True
Blue Hills
```
_`a.__dict__` holds only the instance attributes. `school` lives in the class’s own `__dict__`._

1. Look in the object’s own `__dict__`.
2. Not found? Look in its class.
3. Still not found? `AttributeError` (with inheritance, the parent classes are searched first: Lesson 15).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-vs-instance/3)

## 4. Counting objects with a class attribute  _(In code)_

A classic use is counting how many objects have been made. `count` starts at zero on the class, and `__init__` adds one every time a new student is created.

Notice the line `Student.count += 1`. It names the **class**, so it changes the one shared counter. After three students, `Student.count` is 3, and any object, like `a.count`, reads the same 3.

`count.py`
```python
class Student:
    count = 0

    def __init__(self, name):
        self.name = name
        Student.count += 1

print(Student.count)
a = Student("Aarav")
d = Student("Diya")
k = Student("Kabir")
print(Student.count)
print(a.count)
```
Output:
```
0
3
3
```
_The class attribute exists before any object is made, so `Student.count` prints 0 first._

> **🌍 Real world:** Real code uses the same idea for an **account number generator**: each new `BankAccount` takes the next number from a counter kept on the class.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-vs-instance/4)

## 5. The trap: assigning through self creates a new attribute  _(Common mistake)_

Here is the classic bug: `self.count += 1` instead of `Student.count += 1`. Python first **reads** `self.count`, finds 0 on the class, and adds 1. Then it **assigns** the result to `self.count`, and assigning through an object always creates an attribute **on that object**.

So every student gets its own `count` of 1, which hides the class attribute, and `Student.count` stays 0.

`bug.py`
```python
class Student:
    count = 0

    def __init__(self, name):
        self.name = name
        self.count += 1    # bug

a = Student("Aarav")
d = Student("Diya")
print(Student.count)
print(a.count, d.count)
print(a.__dict__)
```
Output:
```
0
1 1
{'name': 'Aarav', 'count': 1}
```
_`count` is now inside `a.__dict__`: an instance attribute that **shadows** (hides) the class attribute._

> **❌ Common mistake:** **Read** a class attribute through `self` if you like, but **change** it through the class name: `Student.count += 1`.

> **When hiding is useful:** A class attribute can act as a **default**: `Account.rate = 4` for everyone, and one senior-citizen account sets its own `senior.rate = 4.5`. Only that object changes. `del senior.rate` brings back the class value.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-vs-instance/5)

## 6. The trap with lists: a mutable class attribute is shared  _(Common mistake)_

A list as a class attribute causes a different bug. `tricks = []` sits on the class, so there is **one list** for all dogs. Calling `append` on `self.tricks` does not assign anything; it changes that shared list in place.

Tommy learns "roll over", Bruno learns "play dead", and both dogs now know both tricks. The fix is to create the list in `__init__`, with `self.tricks = []`, so each dog gets its own.

`tricks_bug.py`
```python
class Dog:
    tricks = []      # ONE list for all

    def __init__(self, name):
        self.name = name

    def add_trick(self, trick):
        self.tricks.append(trick)

d1 = Dog("Tommy")
d2 = Dog("Bruno")
d1.add_trick("roll over")
d2.add_trick("play dead")
print(d1.tricks)
print(d1.tricks is d2.tricks)
```
Output:
```
['roll over', 'play dead']
True
```

`tricks_fixed.py`
```python
class Dog:
    def __init__(self, name):
        self.name = name
        self.tricks = []  # one per dog

    def add_trick(self, trick):
        self.tricks.append(trick)

d1 = Dog("Tommy")
d2 = Dog("Bruno")
d1.add_trick("roll over")
d2.add_trick("play dead")
print(d1.tricks)
print(d2.tricks)
```
Output:
```
['roll over']
['play dead']
```

> **💡 Key idea:** Compare with the last step. **Assigning** through `self` creates a new instance attribute. **Changing** a mutable object in place (`append`) changes the one shared object.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-vs-instance/6)

## 7. Class vs instance attributes, and static in Java and C++  _(Differences)_

Side by side: an instance attribute is set through `self` and stored in every object; a class attribute is written in the class body and stored once. Use class attributes for counters, constants and shared defaults.

Java and C++ call this a **static** member. Static means "belongs to the class", not "cannot change": a static counter changes all the time. A constant in Java is **static final**.

|  | Class attribute (static) | Instance attribute |
|---|---|---|
| Defined | In the class body | Through `self`, in `__init__` |
| Stored | Once, on the class | In every object |
| Shared? | Yes, by all objects | No, each object has its own |
| Change it | Through the class name | Through `self` or the object |
| Use for | Counters, constants, shared defaults | Each object’s own data |

**Python**

```python
class Student:
    count = 0               # shared

    def __init__(self, name):
        self.name = name    # per object
        Student.count += 1

Student("Aarav")
Student("Diya")
print(Student.count)
```
Output:
```
2
```

**Java**

```java
class Student {
    static int count = 0; // shared
    String name;          // per object

    Student(String name) {
        this.name = name;
        count++;
    }
}

public class Main {
    public static void main(String[] a) {
        new Student("Aarav");
        new Student("Diya");
        int n = Student.count;
        System.out.println(n);
    }
}
```
Output:
```
2
```

**C++**

```cpp
#include <iostream>
#include <string>
using namespace std;

class Student {
public:
    static int count;    // declared
    string name;
    Student(string n) : name(n) {
        count++;
    }
};
int Student::count = 0;  // defined

int main() {
    Student a("Aarav"), d("Diya");
    cout << Student::count << endl;
    return 0;
}
```
Output:
```
2
```
_In C++ a static data member is declared in the class and defined once outside it._

> **static does not mean constant:** **static** answers "whose is it?": the class’s. **final** answers "can it change?": no. So `static int count` keeps changing, `final String holder` is fixed per object, and `static final double RATE = 0.04` is a true constant. In C++ a constant is `static const` or `constexpr`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-vs-instance/7)

## 8. How to answer "static vs instance members"  _(Interview)_

Interviewers ask this as "static versus instance members" or "class versus instance variables". Start with where each one is stored, give the student counter as the example, and end with the trap: change a class attribute through the class, not through `self`.

If the interview is in Java or C++, say that the keyword is **static**, and that static does not mean constant.

> 🗣️ **Definition:** A class attribute, called a static member in Java and C++, is defined in the class body and stored once, on the class, so all objects share it. An instance attribute is set on self, usually in __init__, and every object has its own copy.

> 🗣️ **30-second answer:** Instance attributes hold each object’s own data, like a student’s name and marks; they are set with self in __init__, so every object has its own copy. Class attributes are defined once in the class body, like the school name or a counter of students; there is one copy, shared by all objects. You can read a class attribute through the class or through any object, but you change it through the class, Student.count += 1, because assigning through self creates a new instance attribute that hides the class one. In Java and C++ this is the static keyword.

- **Can you use a class attribute without creating an object?** Yes. It exists as soon as the class is defined: `Student.count` works before any student is made.
- **What happens if you write `a.count = 5`?** Python creates an instance attribute `count` on `a` only. It hides the class attribute for `a`; the class and other objects are unchanged. `del a.count` brings back the class value.
- **Where are they stored?** Instance attributes in each object’s own `__dict__`; class attributes in the class’s `__dict__`. Python looks in the object first, then in the class.
- **What are the types of variables in OOP?** Instance variables (one per object), class or static variables (one per class, shared), and local variables (inside a method, gone when it returns).
- **Why is a list as a class attribute risky?** All objects share that one list, so `append` through one object shows up in every object. Create mutable data in `__init__` instead.
- **Does static mean constant?** No. Static means one copy that belongs to the class; it can change, like a counter. A Java constant is `static final`; in C++ `static const` or `constexpr`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-vs-instance/8)

## 9. Exam corner: static data members in C++  _(Govt / GATE)_

Government exams ask this in **C++**, as **static data members**. One is declared inside the class with the word static and defined once outside it. All objects share that single copy.

This program adds one in the constructor and subtracts one in the destructor, which runs when an object goes out of scope. Inside the braces three objects are alive, so it prints 3. At the closing brace `c` is destroyed, so the last line prints 2.

`static_count.cpp`
```cpp
#include <iostream>
using namespace std;

class Obj {
public:
    static int n;      // one shared n
    Obj()  { ++n; }    // made: +1
    ~Obj() { --n; }    // destroyed: -1
};
int Obj::n = 0;        // defined once

int main() {
    Obj a, b;
    {
        Obj c;
        cout << Obj::n << " ";
    }   // c is destroyed here
    cout << Obj::n << endl;
    return 0;
}
```
Output:
```
3 2
```
_The destructor `~Obj()` runs when an object is destroyed (Lesson 13). This counter pattern appears in placement and exam MCQs._

> **Where it is tested (research, Dec 2026):** **UGC NET CS** asks true / false statements on C++ members, including whether a static member is shared by all objects (December 2025 Q17, January 2025 Q21). **IBPS SO IT Officer** asked which Java keyword makes a member belong to the class (2022 cycle, memory-based; it is in Lesson 7’s bank). The UGC NET questions are in this lesson’s bank.

> **✅ Tip:** A static data member is **not** part of each object’s size: `sizeof` of an object counts only its instance data.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-vs-instance/9)

## 10. Recap  _(Recap)_

An instance attribute is stored in each object; a class attribute is stored once, on the class, and shared by all objects. Python looks in the object first, then in the class.

Change shared data through the class name, never through `self`, and create lists inside `__init__`. In Java and C++ this is the static keyword, and static does not mean constant.

- ✅ **Instance attribute**: set with `self.x` in `__init__`; every object has its own copy.
- ✅ **Class attribute**: written in the class body; **one copy**, shared by all objects; usable without any object (`Student.count`).
- ✅ Lookup order: the object’s `__dict__` first, then the class.
- ✅ Traps: `self.count += 1` creates a new instance attribute; a list on the class is shared by every object.
- ✅ Java / C++: **static** member = class attribute. static ≠ constant (constant = `static final`).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/class-vs-instance/10)


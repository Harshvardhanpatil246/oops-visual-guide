# Lesson 5: Constructors: __init__, Default Values and Alternative Constructors  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/constructors/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/constructors) · Module: Building Classes · ~15 min

**In one line:** What a constructor is and why every class needs one, how Python runs `__init__` for each new object, default and parameterised constructors with default values, why Python has no constructor overloading (and the `@classmethod` alternative), the rules, `__new__` vs `__init__`, the Java and C++ constructor types, and the exam questions on them.

**📌 Asked as:**
- "What's constructors. Why are they used? Syntax of writing a constructor." _(TCS Digital interview experience (GeeksforGeeks))_
- "What is Constructor?" _(GeeksforGeeks OOP Interview Questions Q19; on 13 of 16 general lists (constructors are on all 16))_
- "What are the various types of constructors in C++?" _(GeeksforGeeks Q20 = InterviewBit Q20; types of constructors are on 10 of 16 lists)_
- "Can we overload the constructor in a class?" _(GeeksforGeeks OOP Interview Questions Q22; on 4 of 16 lists)_

**You'll learn:**
- What a constructor is, and why we need one
- How Python runs `__init__` for every new object
- Default and parameterised constructors; no overloading in Python
- Rules, constructor vs method, and `__new__` vs `__init__`
- Java and C++ constructor types, and the exam questions

---

## 1. Why constructors? Every new object should start complete  _(Why it matters)_

Without a constructor you make an empty object and then set each attribute by hand. That is easy to get wrong: here we set the name but forget the marks, and the program fails later with an `AttributeError`.

A **constructor** fixes this. It is a special method that runs **automatically** when an object is created and gives the object its starting values, so every object starts complete.

`by_hand.py`
```python
class Student:
    pass

s = Student()
s.name = "Aarav"     # forgot marks
try:
    print(s.name, s.marks)
except AttributeError as e:
    print(type(e).__name__)
    print(e)
```
Output:
```
AttributeError
'Student' object has no attribute 'marks'
```

`with_init.py`
```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

s = Student("Aarav", 72)
print(s.name, s.marks)
```
Output:
```
Aarav 72
```
_Now nothing can be forgotten: `Student("Aarav")` without marks raises a `TypeError` at once._

> **Asked at TCS Digital:** "What’s constructors. Why are they used? Syntax of writing a constructor." (TCS Digital interview experience, GeeksforGeeks). This lesson answers all three parts.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/constructors/1)

## 2. `__init__` runs by itself, once for every new object  _(How it works)_

In Python the constructor is the method `__init__`. When you write `Student("Aarav", 72)`, Python does three things: it creates an empty Student object, calls `__init__` with that object as `self` plus your two values, and hands the finished object back, to be stored in `s1`.

You never call `__init__` yourself. It runs once for each object you create, as the two printed lines show.

`trace.py`
```python
class Student:
    def __init__(self, name, marks):
        print("__init__ runs for", name)
        self.name = name
        self.marks = marks

s1 = Student("Aarav", 72)
s2 = Student("Diya", 81)
print(s1.name, s2.name)
```
Output:
```
__init__ runs for Aarav
__init__ runs for Diya
Aarav Diya
```

> **From the Python tutorial:** "When a class defines an `__init__()` method, class instantiation automatically invokes `__init__()` for the newly created class instance." And: "arguments given to the class instantiation operator are passed on to `__init__()`." `self` is the new object (Lesson 3).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/constructors/2)

## 3. Default and parameterised: one `__init__` with default values  _(How it works)_

Interviewers ask about the **types of constructors**. A **default constructor** takes no values; a **parameterised constructor** takes the values to store. Python has only one `__init__`, but default argument values let that one method act as both.

With `name="Unknown"` and `marks=0`, you can call `Student()`, `Student("Diya")` or `Student("Kabir", 64)`. Any value you leave out takes its default.

`defaults.py`
```python
class Student:
    def __init__(self, name="Unknown",
                 marks=0):
        self.name = name
        self.marks = marks

a = Student()
b = Student("Diya")
c = Student("Kabir", 64)
for s in (a, b, c):
    print(s.name, s.marks)
```
Output:
```
Unknown 0
Diya 0
Kabir 64
```

> **Never use a list as a default value:** The Python tutorial warns: "The default value is evaluated only once." So `subjects=[]` gives **every** Student the same list. Use `subjects=None`, then `if subjects is None: subjects = []` inside `__init__`.

`shared_default.py`
```python
class Student:
    def __init__(self, name,
                 subjects=[]):
        self.name = name
        self.subjects = subjects

a = Student("Aarav")
b = Student("Diya")
a.subjects.append("Maths")
print(b.subjects)
print(a.subjects is b.subjects)
```
Output:
```
['Maths']
True
```
_Diya "got" Maths too: both objects share the one default list (aliasing, Lesson 4)._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/constructors/3)

## 4. Constructor overloading? Python keeps only the last `__init__`  _(Common mistake)_

Java and C++ let you write several constructors with different parameters. In Python a second `def __init__` simply **replaces** the first, like a variable assigned twice. So `Student("Diya")` now fails with a `TypeError`: the one-argument version is gone.

The Python way is default values, or an **alternative constructor**: a `@classmethod` such as `Student.from_string("Aarav,72")` that builds the object another way. Lesson 7 explains `@classmethod`.

`overload.py`
```python
class Student:
    def __init__(self, name):
        self.name = name
        self.marks = 0

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

s = Student("Kabir", 64)
print(s.name, s.marks)
try:
    Student("Diya")
except TypeError as e:
    print(type(e).__name__)
```
Output:
```
Kabir 64
TypeError
```
_The full message is "Student.__init__() missing 1 required positional argument: 'marks'": only the second `__init__` exists._

`from_string.py`
```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    @classmethod
    def from_string(cls, text):
        name, marks = text.split(",")
        return cls(name, int(marks))

s = Student.from_string("Aarav,72")
print(s.name, s.marks)
print(type(s).__name__)
```
Output:
```
Aarav 72
Student
```
_`cls` is the class itself, so `cls(name, int(marks))` calls the normal constructor. Real code uses this to build objects from a line of a file, a dict or a database row._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/constructors/4)

## 5. Rules of a constructor, and constructor vs method  _(Differences)_

A Python constructor follows a few rules. Its name is always `__init__`, its first parameter is the new object, `self`, it runs automatically once per object, and it must return nothing. Returning a value raises a `TypeError`.

In Java and C++ the constructor has the same name as the class and no return type. A normal method is different: any name, called by you, as often as you like, and it can return a value.

|  | Constructor | Method |
|---|---|---|
| Name | `__init__` (Java/C++: the class name) | any name |
| Called | automatically, when the object is created | by your code |
| How often | once per object | any number of times |
| Returns | nothing (`None`) | any value |
| Job | set up the new object | do work with the object |
| None written? | a default is used | no method exists |

_"None written?": Python uses the `__init__` inherited from `object`; Java and C++ add a default constructor._

`return_value.py`
```python
class Student:
    def __init__(self, name):
        self.name = name
        return name       # not allowed

try:
    Student("Aarav")
except TypeError as e:
    print(type(e).__name__)
    print(e)
```
Output:
```
TypeError
__init__() should return None, not 'str'
```

> **A constructor can also check its values:** It is not only for copying arguments into attributes. A `BankAccount` constructor can refuse a negative balance with `raise ValueError(...)`, so a broken object is never created (see the bank).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/constructors/5)

## 6. `__new__` creates, `__init__` initialises  _(Concept)_

Strictly speaking, `__init__` does not create the object. Python first calls `__new__`, which **creates** the empty object and returns it. Then it calls `__init__`, which **initialises** it by filling in the attributes.

You will almost never write `__new__` yourself; it is for special cases such as subclassing an immutable type. In interviews, call `__init__` the constructor, and explain this split if you are asked.

`new_init.py`
```python
class Student:
    def __new__(cls, name):
        print("1. __new__ creates it")
        return super().__new__(cls)

    def __init__(self, name):
        print("2. __init__ fills it")
        self.name = name

s = Student("Kabir")
print("3. ready:", s.name)
```
Output:
```
1. __new__ creates it
2. __init__ fills it
3. ready: Kabir
```
_`super().__new__(cls)` asks the parent class, `object`, to make the object (Lesson 16 covers `super()`)._

> **From the Python docs:** "`__new__()` and `__init__()` work together in constructing objects (`__new__()` to create it, and `__init__()` to customize it), no non-`None` value may be returned by `__init__()`; doing so will cause a `TypeError` to be raised at runtime." (Python Language Reference, Data model)

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/constructors/6)

## 7. Java and C++: default, parameterised, copy and overloaded constructors  _(Differences)_

Java and C++ name the constructor after the class and allow **overloading**: several constructors with different parameter lists. The usual types are the **default** constructor (no arguments), the **parameterised** constructor, and in C++ the **copy constructor**, which builds an object from another one (Lesson 14).

If you write no constructor at all, the compiler adds a default one. If you write only a parameterised one, `new Student()` no longer compiles.

**Java**

```java
class Student {
    String name;
    int marks;
    Student() {                // default
        name = "Unknown";
    }
    Student(String n, int m) { // param.
        name = n;
        marks = m;
    }
}
public class Ctors {
    public static void main(String[] a) {
        Student s1 = new Student();
        Student s2 =
            new Student("Diya", 81);
        System.out.println(s1.name);
        System.out.println(s2.name);
    }
}
```
Output:
```
Unknown
Diya
```
_Two constructors in one class: Java picks one by the number and types of the arguments._

**C++**

```cpp
#include <iostream>
#include <string>
using namespace std;

class Student {
public:
    string name;
    Student() {
        name = "Unknown";
        cout << "default" << endl;
    }
    Student(string n) {
        name = n;
        cout << "parameterised" << endl;
    }
    Student(const Student& o) {
        name = o.name;
        cout << "copy" << endl;
    }
};

int main() {
    Student a;
    Student b("Diya");
    Student c = b;
    cout << c.name << endl;
    return 0;
}
```
Output:
```
default
parameterised
copy
Diya
```
_`Student c = b;` is not assignment: it builds `c` with the copy constructor._

> **The default constructor:** Oracle’s Java tutorial: "The compiler automatically provides a no-argument, default constructor for any class without constructors." Constructor declarations "use the name of the class and have no return type."

> **The same ideas in Python:** One `__init__` with default values covers default and parameterised; a `@classmethod` covers "another way to build it"; the `copy` module covers copying (Lesson 14).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/constructors/7)

## 8. Exam corner: constructor questions in UGC NET and IBPS SO  _(Govt / GATE)_

Constructors are the most-asked OOP topic in government exams: 7 of the 38 past questions in our research. UGC NET asks which statements about C++ constructors are true, and IBPS SO 2025 asked what Java does when a class has no constructor.

Remember five facts: same name as the class, no return type, called automatically, can be overloaded, and neither inherited nor virtual.

> **Where constructors are tested (research, Dec 2026):** **UGC NET CS** asked constructor statements in June 2026 (Q10), Dec 2025 (Q12, Q17), Aug 2024 (Q72) and Dec 2023 (Q48), all in C++. **IBPS SO IT Officer 2025** (memory-based paper) asked about a Java class with no constructors. **SEBI Grade A (IT) 2025** lists "Constructors" in its Phase I syllabus. All of these are in this lesson’s bank, with answers checked by compiling.

`return_type.cpp`
```cpp
class Box {
public:
    int Box() { return 0; }
};

int main() {
    return 0;
}
```
_This does not compile. g++ says: "return type specification for constructor invalid"._

> **✅ Tip:** In "which statements are true" questions, cross out every statement that says a constructor **returns** a value, is **inherited**, is **virtual**, must be a **friend** or must be **public**. Those are the usual traps.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/constructors/8)

## 9. How to answer "What is a constructor?"  _(Interview)_

Start with the definition, give the `Student("Aarav", 72)` example, name the types, and say how Python handles overloading. That already covers the follow-ups most interviewers ask next.

If the interview is in Java or C++, add the rules: same name as the class, no return type, and a default constructor when you write none.

> 🗣️ **Definition:** A constructor is a special method that runs automatically when an object is created, to give the new object its starting values. In Python it is `__init__`; in Java and C++ it has the same name as the class and no return type.

> 🗣️ **30-second answer:** A constructor initialises a new object. In Python, when I write `Student("Aarav", 72)`, Python creates the object and then calls `__init__` with `self` and those values, so every Student starts with a name and marks. It runs once per object and returns nothing. The common types are default, parameterised and, in C++, copy constructors, and Java and C++ allow overloading. Python keeps only one `__init__`, so I use default values, and `@classmethod` alternative constructors like `Student.from_string`.

- **What are the types of constructors?** Default (no arguments), parameterised (takes values) and, in C++, copy (builds an object from another object of the same class). Some lists add the conversion constructor (C++: one argument, used for implicit conversion). In Python one `__init__` with defaults plays default and parameterised.
- **Can we overload constructors in Python?** No. A second `def __init__` replaces the first. Use default argument values, or a `@classmethod` alternative constructor (Lesson 7).
- **Can a constructor return a value?** No. In Python, returning anything other than `None` from `__init__` raises `TypeError`. In Java and C++ a constructor has no return type at all.
- **What if a class has no constructor?** Python uses the `__init__` inherited from `object`, so `Car()` works and gives an object with no attributes. Java and C++ compilers add a default constructor, but only if you wrote none.
- **Is `__init__` really the constructor?** It is usually called that. Strictly, `__new__` creates the object and `__init__` initialises it.
- **Is a constructor inherited?** In Java and C++, no (C++11 can bring base constructors in with `using Base::Base;`). In Python, `__init__` is an ordinary method, so a child class without its own `__init__` uses the parent’s (Lesson 16).
- **Can a constructor be private?** In Java and C++, yes: then only the class itself can create objects, as in the Singleton pattern (Lesson 31). Python has no private methods, only conventions (Lesson 8).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/constructors/9)

## 10. Recap  _(Recap)_

A constructor gives every new object its starting values. In Python it is `__init__`, which runs by itself once per object and returns nothing. Default values let one `__init__` work as both default and parameterised constructor, and a `@classmethod` gives other ways to build objects.

Java and C++ add overloaded and copy constructors. Next, Lesson 6 looks at data that belongs to the class itself.

- ✅ A **constructor** is a special method that runs **automatically** when an object is created and sets its starting values.
- ✅ Python: `__init__(self, ...)` runs once per object, gets the new object as `self`, and must return `None`.
- ✅ **Default** and **parameterised** constructors: in Python, one `__init__` with default values (never a list as a default).
- ✅ No overloading in Python (the last `__init__` wins): use defaults or a `@classmethod` alternative constructor.
- ✅ Java/C++: same name as the class, no return type, can be overloaded, not inherited, not virtual; the compiler adds a default constructor only if you write none.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/constructors/10)


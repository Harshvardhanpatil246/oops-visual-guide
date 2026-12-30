# Lesson 3: Your First Class: Attributes, Methods and self  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/first-class/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/first-class) · Module: Foundations · ~13 min

**In one line:** Write a class step by step: attributes hold each object’s data, methods are functions inside the class, and `self` is the object a method was called on. See `d1.speak()` turn into `Dog.speak(d1)`, tell instance attributes from local variables, fix the two classic `self` mistakes, and compare `self` with `this` in Java and C++.

**📌 Asked as:**
- "What is self in Python classes?" _(GeeksforGeeks Python OOP Interview Questions Q5; also PYnative Python OOP list Q3 (both Python lists opened))_
- "What is the purpose of 'this' keyword?" _(Simplilearn OOPs Interview Questions B10; on 4 of 16 general lists and all 4 Java lists)_
- "What are the types of variables in OOP?" _(Tpoint Tech Top 40 OOPs Interview Questions Q37; on 4 of 16 general lists)_
- "Write a program for the Fibonacci series using objects and classes" _(Cognizant GenC Next interview experience (GeeksforGeeks, 2021))_

**You'll learn:**
- What attributes and methods are: the members of a class
- How instance attributes and the dot operator work
- What `self` is, and why `d1.speak()` runs as `Dog.speak(d1)`
- Instance attributes vs local variables
- How `self` compares with `this` in Java and C++

---

## 1. A class is made of attributes and methods  _(Concept)_

In Lesson 2 you saw that a class describes what its objects **have** and what they **do**. Now we write one. What an object has is stored in **attributes**: variables that belong to the object, like a dog’s `name` and `age`.

What an object does is written as **methods**: functions defined inside the class, like `speak()` and `birthday()`. Together, attributes and methods are called the **members** of the class.

| Member | What it is | In `Dog` |
|---|---|---|
| **Attribute** | data each object keeps | `name`, `age` |
| **Method** | a function defined in the class | `speak()`, `birthday()` |

> **Other names you will hear:** Attributes are also called **instance variables** or **fields**, and C++ books call them **data members**. Methods are **member functions** in C++. Exams use all of these words.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/first-class/1)

## 2. Instance attributes: each object stores its own data  _(How it works)_

Attributes are usually created in `__init__`, the method that runs when an object is made; Lesson 5 covers it fully. The line `self.name = name` means: store this value inside the new object, under the name `name`. Every object gets its own.

Outside the class, the **dot** reaches an attribute. `d1.name` reads Tommy’s name, and `d2.age = 6` changes only Bruno’s age. The dot works the same way for attributes and for methods.

`attributes.py`
```python
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

d1 = Dog("Tommy", 3)
d2 = Dog("Bruno", 5)
print(d1.name, d2.name)
d2.age = 6
print(d2.age, d1.age)
```
Output:
```
Tommy Bruno
6 3
```
_Changing `d2.age` leaves `d1.age` at 3: each object holds its own attributes._

> **✅ Tip:** Read the dot as "belonging to": `d1.name` is "the name belonging to `d1`".

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/first-class/2)

## 3. Methods: functions that use the object’s own data  _(In code)_

A method is written with `def` inside the class, and its first parameter is `self`. Inside the method, `self.name` and `self.age` mean the data of the object the method is working on.

You call a method with the dot and brackets: `d1.speak()`. The same `speak` code gives "Tommy says Woof" for `d1` and "Bruno says Woof" for `d2`. And `d1.birthday()` changes only Tommy’s age.

`dog.py`
```python
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def speak(self):
        return f"{self.name} says Woof"

    def birthday(self):
        self.age += 1

d1 = Dog("Tommy", 3)
d2 = Dog("Bruno", 5)
print(d1.speak())
print(d2.speak())
d1.birthday()
print(d1.age, d2.age)
```
Output:
```
Tommy says Woof
Bruno says Woof
4 5
```
_Each method is written once, in the class. Each object brings its own data to it._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/first-class/3)

## 4. `self` is the object the method was called on  _(Concept)_

How does `speak()` know which dog it is talking about? When you write `d1.speak()`, Python turns it into `Dog.speak(d1)`. It finds `speak` in the class and passes the object before the dot as the first argument. That argument is `self`.

So during `d1.speak()`, `self` is `d1`, and during `d2.speak()`, `self` is `d2`. You never pass it yourself: Python does it on every method call.

`self_demo.py`
```python
class Dog:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return f"{self.name} says Woof"

d1 = Dog("Tommy")
d2 = Dog("Bruno")
print(d1.speak())
print(Dog.speak(d1))
print(Dog.speak(d2))
```
Output:
```
Tommy says Woof
Tommy says Woof
Bruno says Woof
```
_`d1.speak()` and `Dog.speak(d1)` give the same result: they are the same call._

> **What the Python docs say:** The official tutorial says "the call `x.f()` is exactly equivalent to `MyClass.f(x)`". It also says the name `self` is "nothing more than a convention": it is not a keyword. Use it anyway; every Python programmer expects it.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/first-class/4)

## 5. Instance attributes vs local variables  _(Differences)_

Inside a method you can make two kinds of variable. `self.count` is an **instance attribute**: it is stored in the object, so it is still there after the method ends, and every method can use it.

A plain name like `step` is a **local variable**. It exists only while that one call runs, and it disappears when the method returns. Use `self.` for what the object must remember, and locals for temporary work.

|  | Instance attribute | Local variable |
|---|---|---|
| Written as | `self.count = 0` | `step = 1` |
| Stored in | the object | the method call |
| Lasts | as long as the object | until the method returns |
| Used from | any method, and outside: `c.count` | only inside that method |

_A third kind, the **class attribute**, is shared by all objects of a class: Lesson 6._

`counter.py`
```python
class Counter:
    def __init__(self):
        self.count = 0

    def tick(self):
        step = 1          # local
        self.count += step

c = Counter()
c.tick()
c.tick()
print(c.count)
print(c.__dict__)
```
Output:
```
2
{'count': 2}
```
_`count` survives both calls. `__dict__` (Lesson 2) shows what the object holds: no `step`, because it was only a local variable. Asking for `c.step` raises an AttributeError._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/first-class/5)

## 6. Two classic mistakes with `self`  _(Common mistake)_

The first mistake is leaving `self` out of the `def` line. Python still passes the object, so the method gets one argument it never asked for, and you see a TypeError. That error is the proof that the object is passed automatically.

The second mistake is writing `name = name` instead of `self.name = name`. That only makes a local variable, so the object never gets a `name`, and reading it later raises an AttributeError.

`mistakes.py`
```python
class Dog:
    def speak():        # no self
        return "Woof"

try:
    Dog().speak()
except TypeError as e:
    print(type(e).__name__)

class Cat:
    def __init__(self, name):
        name = name     # no self.

try:
    print(Cat("Kitty").name)
except AttributeError as e:
    print(type(e).__name__)
```
Output:
```
TypeError
AttributeError
```
_Each error is caught and its type printed. The picture shows the full messages Python gives._

> **✅ Tip:** If a method call says "takes 0 positional arguments but 1 was given", look for a missing `self` in its `def` line first.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/first-class/6)

## 7. `self` in Python, `this` in Java and C++  _(Differences)_

Java and C++ have the same idea under another name: **`this`**, the current object. The difference is that `this` is a keyword and never appears in the parameter list; the language passes it silently. In C++, `this` is a pointer, so you write `this->name`.

In Python, `self` is an ordinary first parameter that you write yourself, and you must always use `self.` to reach the object’s data.

**Python**

```python
class Dog:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return self.name + ": Woof"

d1 = Dog("Tommy")
print(d1.speak())
```
Output:
```
Tommy: Woof
```

**Java**

```java
class Dog {
    String name;

    Dog(String name) {
        this.name = name;
    }

    String speak() {
        return this.name + ": Woof";
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d1 = new Dog("Tommy");
        System.out.println(d1.speak());
    }
}
```
Output:
```
Tommy: Woof
```

**C++**

```cpp
#include <iostream>
#include <string>
using namespace std;

class Dog {
    string name;
public:
    Dog(string name) {
        this->name = name;
    }
    string speak() {
        return this->name + ": Woof";
    }
};

int main() {
    Dog d1("Tommy");
    cout << d1.speak() << endl;
    return 0;
}
```
Output:
```
Tommy: Woof
```

> **☕ In Java:** In Java you may leave `this` out: `return name;` works. You need it when a parameter has the same name as a field: `this.name = name;` means "the field gets the parameter". That is the usual answer to "What is the purpose of the `this` keyword?"

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/first-class/7)

## 8. How to answer "What is self?"  _(Interview)_

Start with one line: `self` refers to the object a method was called on. Then say how it arrives: Python passes it automatically as the first argument, so `d1.speak()` runs as `Dog.speak(d1)`.

Give the Dog example, add that `self` is a convention and not a keyword, and if the interviewer works in Java or C++, connect it to `this`. Then stop.

> 🗣️ **Definition:** `self` is the first parameter of an instance method. It refers to the object the method was called on, so `self.name` means that object’s name. Python passes it automatically: `d1.speak()` runs as `Dog.speak(d1)`.

> 🗣️ **30-second answer:** In Python, every instance method receives the object as its first parameter, and by convention we call it self. When I write d1.speak(), Python finds speak in the Dog class and calls Dog.speak(d1), so inside the method self is d1 and self.name is Tommy. That is how one method, written once, works for every object. self is not a keyword, only a convention. Java and C++ have the same idea in the keyword this, which is passed silently.

- **Is `self` a keyword in Python?** No. It is an ordinary parameter name used by convention: `keyword.iskeyword("self")` is `False`, and any name would work. Always write `self` anyway.
- **What does `d1.speak()` do under the hood?** Python finds `speak` in the class of `d1` and calls `Dog.speak(d1)`. The object before the dot becomes the first argument, `self`.
- **What happens if you forget `self`?** Left out of the `def` line: the call raises `TypeError: ... takes 0 positional arguments but 1 was given`. Left out of `self.name = name`: you only make a local variable, and reading `obj.name` later raises `AttributeError`.
- **What are the types of variables in OOP?** Instance variables (one copy per object, `self.x`), class or static variables (one copy shared by all objects; Lesson 6), and local variables (inside a method, gone when it returns).
- **What is the purpose of `this` in Java and C++?** It refers to the current object. It is needed to reach a field when a parameter has the same name (`this.name = name;`), and it can be passed to another method or returned. In C++ `this` is a pointer: `this->name`.
- **What is the difference between `self` and `this`?** Same meaning: the current object. Python’s `self` is written as the first parameter and must be used to reach attributes. Java and C++ `this` is a keyword passed silently, and it can usually be left out.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/first-class/8)

## 9. Exam corner: the `this` pointer  _(Govt / GATE)_

Government and bank exams ask this topic in C++ or Java. The IBPS SO 2025 paper asked what the `this` pointer points to in C++. The answer is the current object: the one whose member function is running.

Watch for two traps. `this` is not the class and not the base class. And a static member function has no `this` at all, because it runs without any object.

> **Where this is tested (research, Dec 2026):** **IBPS SO IT Officer 2025** (memory-based paper, Q26) asked what the C++ `this` pointer points to: the current object. **UGC NET CS Dec 2025** (Q17) had the true statement that `this` holds the address of the object. **SEBI Grade A (IT) 2025** lists "Scope of variables" in its Phase I syllabus: the local vs instance idea from step 5.

> **✅ Tip:** A **static** member function belongs to the class, not to one object, so using `this` inside it is a compile error (static methods are Lesson 7). The bank has the checked program.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/first-class/9)

## 10. Recap  _(Recap)_

A class is made of attributes, which hold each object’s data, and methods, which are functions that work on that data. The dot reaches both. Every method receives the object it was called on as its first parameter, `self`, so one method written once works for every object.

Use `self.` for what the object must remember, and plain local variables for temporary work. In Java and C++ the same idea is called `this`.

- ✅ **Attributes** = an object’s data (`self.name`); **methods** = functions in the class (`def speak(self)`).
- ✅ The **dot** reaches both: `d1.name` reads an attribute, `d1.speak()` calls a method.
- ✅ **`self`** = the object the method was called on: `d1.speak()` runs as `Dog.speak(d1)`.
- ✅ `self.x` is kept in the object; a plain `x` inside a method is a **local** variable, gone after the call.
- ✅ `self` is a convention, not a keyword. Java and C++ call it **`this`** (a hidden reference / pointer).

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/first-class/10)


# Lesson 20 Practice: Duck Typing: Polymorphism the Python Way

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/duck-typing), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is duck typing in Python? _(Source: PYnative "Python OOP Interview Questions" Q11 "What is polymorphism, and what is duck typing?"; FACE Prep "Polymorphism in Python: Complete Guide" (opened 2026-12-30), FAQ "What is duck typing in Python?")_
2. What is polymorphism, and what is duck typing? How are they related? _(Source: PYnative "Python OOP Interview Questions" Q11 "What is polymorphism, and what is duck typing?" (polymorphism itself is on 14 of 16 general lists, Lesson 19))_
3. What is the difference between duck typing and interface-based polymorphism? _(Source: FACE Prep "Polymorphism in Python: Complete Guide" (opened 2026-12-30), "A Practical Note on Placement Interviews": "What is the difference between duck typing and interface-based polymorphism?")_
4. When would you use an abstract base class instead of plain duck typing? _(Source: FACE Prep "Polymorphism in Python: Complete Guide" (opened 2026-12-30), FAQ "When should I use abstract base classes instead of duck typing?")_

## B. Concepts

5. What happens if an object does not have the method you call?
6. Why does `len()` work on a string, a list and a dictionary?
7. How do you make `len()` work on your own class?
8. When does Python check that an object has the method: when the code is written, when the object is made, or when the call runs?
9. Why do `type(x) == Duck` or `isinstance(x, Duck)` checks go against duck typing?
10. What does `hasattr(obj, name)` return?
11. Give an example of duck typing in Python’s own built-in functions, other than `len()`.
12. What are the advantages and the main drawback of duck typing?
13. What is `typing.Protocol`, in one line?

## C. Code: predict the output and write it

14. The classes share no parent. What does this print?

```python
class Circle:
    def __init__(self, r):
        self.r = r

    def area(self):
        return 3 * self.r * self.r

class Square:
    def __init__(self, s):
        self.s = s

    def area(self):
        return self.s * self.s

total = 0
for sh in [Circle(2), Square(3)]:
    total += sh.area()
print(total)
```
   (a) 21
   (b) 13
   (c) TypeError: no common parent
   (d) AttributeError
15. What does this print?

```python
class Duck:
    def speak(self):
        return "Quack"

class Rock:
    pass

for t in [Rock(), Duck()]:
    try:
        print(t.speak())
    except AttributeError:
        print("silent")
```
   (a) silent, then Quack
   (b) Quack, then silent
   (c) AttributeError and the program stops
   (d) silent only
16. What does this print?

```python
class Cart:
    def __init__(self, items):
        self.items = items

    def __len__(self):
        return len(self.items)

c = Cart(["pen", "book", "bag"])
print(len(c) + len("ab"))
```
   (a) 5
   (b) 3
   (c) TypeError
   (d) 2
17. What does this print?

```python
class Duck:
    def speak(self):
        return "Quack"

class Rock:
    pass

print(hasattr(Duck(), "speak"),
      hasattr(Rock(), "speak"),
      hasattr("hi", "upper"))
```
   (a) True False True
   (b) True False False
   (c) True True True
   (d) Quack False True
18. This function checks the class first. What does it print?

```python
class Duck:
    def speak(self):
        return "Quack"

class Robot:
    def speak(self):
        return "Beep"

def talk(x):
    if isinstance(x, Duck):
        print(x.speak())
    else:
        print("Not a duck")

talk(Duck())
talk(Robot())
```
   (a) Quack, then Not a duck
   (b) Quack, then Beep
   (c) Quack, then AttributeError
   (d) Not a duck, twice
19. The robot has `speak()`, but with a parameter. What does this print?

```python
class Duck:
    def speak(self):
        return "Quack"

class Robot:
    def speak(self, volume):
        return "BEEP" * volume

for t in [Duck(), Robot()]:
    try:
        print(t.speak())
    except AttributeError:
        print("AttributeError")
    except TypeError:
        print("TypeError")
```
   (a) Quack, then TypeError
   (b) Quack, then AttributeError
   (c) Quack, then BEEP
   (d) Quack, then BEEPBEEP
20. EAFP with a dictionary, the glossary’s "valid keys" case. What does this print?

```python
marks = {"Aarav": 82, "Diya": 91}

for name in ["Diya", "Kabir"]:
    try:
        print(name, marks[name])
    except KeyError:
        print(name, "no marks yet")
```
21. What does this print?

```python
class Upper:
    def write(self, text):
        print(text.upper(), end="")

class Stars:
    def write(self, text):
        print(text.replace("a", "*"), end="")

for out in [Upper(), Stars()]:
    print("rahul", file=out)
```
22. Write three unrelated classes `Car`, `Bicycle` and `Boat`, each with a `move()` method that returns a sentence, and a function `travel(vehicles)` that prints what each one does. Use no parent class.
23. Write `safe_speak(obj)` that returns what `obj.speak()` returns, or "(silent)" if the object has no `speak()`. Write it once in EAFP style and once in LBYL style.
24. Write a `Classroom` class that stores a list of student names, so that `len(room)` gives the number of students and `print(room)` shows "Classroom: N students".

## D. Differences

25. Polymorphism through inheritance (Lesson 19) vs duck typing?
26. EAFP vs LBYL?
27. Python vs Java: when is it checked that an object has the method?
28. `hasattr(obj, "speak")` vs `isinstance(obj, Duck)`?
29. `AttributeError` vs `TypeError` in duck-typed code?

## E. Exam and practice MCQs

30. Which of the following are essential features of an object-oriented programming language? (i) Abstraction and encapsulation (ii) Strictly-typedness (iii) Type-safe property coupled with sub-type rule (iv) Polymorphism in the presence of inheritance _(Source: GATE CSE 2005 (GATE Overflow, gateoverflow.in/1346; tagged non-gatecse, practice only); R3 PYQ #1)_
   (a) (i) and (ii) only
   (b) (i) and (iv) only
   (c) (i), (ii) and (iv) only
   (d) (i), (iii) and (iv) only
31. In Python, calling a method that an object does not have raises:
   (a) `TypeError`
   (b) `AttributeError`
   (c) `NameError`
   (d) `KeyError`
32. `len(obj)` works on an object of your own class if the class defines:
   (a) `__size__`
   (b) `__count__`
   (c) `__len__`
   (d) `length()`
33. In Python style guides, EAFP stands for:
   (a) Every Attribute Follows a Pattern
   (b) Easier to Ask for Forgiveness than Permission
   (c) Exceptions Are For Programmers
   (d) Early Attribute Fetch Policy
34. Duck typing means that an object can be used if:
   (a) it inherits from the expected class
   (b) it implements a declared interface
   (c) it has the methods and attributes that the code uses
   (d) its type is checked with `isinstance()`
35. In Java, two unrelated classes `Duck` and `Robot` both have `void speak()`. What is the usual way to call `speak()` on both through one variable type?
   (a) Store them in `Object` variables
   (b) Make both implement a shared interface, such as `Speaker`
   (c) Nothing is needed; Java uses duck typing
   (d) Use `hasattr()`
36. What happens when this Java program is compiled?

```java
class Duck {
    void speak() {
        System.out.println("Quack");
    }
}
public class Main {
    public static void main(String[] args) {
        Object d = new Duck();
        d.speak();
    }
}
```
   (a) It prints Quack
   (b) Compile error: cannot find symbol speak()
   (c) Run-time AttributeError
   (d) It prints nothing
37. Which code is in LBYL style?
   (a) `try: x.speak()` / `except AttributeError: ...`
   (b) `if hasattr(x, "speak"): x.speak()`
   (c) `x.speak()` with no check
   (d) `raise AttributeError`

## F. True or false (common misconceptions)

38. For duck typing, the classes must inherit from a common parent class.
   (True / False)
39. Python checks, when a list is created, that every object in it has the methods the loop will call.
   (True / False)
40. `len()` works only on built-in types such as `str`, `list` and `dict`.
   (True / False)
41. `hasattr(obj, "speak")` calls `obj.speak()` to see if it works.
   (True / False)
42. Catching `AttributeError` with `try` / `except` is an example of the EAFP style.
   (True / False)
43. Duck typing means that Python objects have no types.
   (True / False)
44. In Java, an `Object` variable can call `speak()` if the object stored in it has a `speak()` method.
   (True / False)
45. With `typing.Protocol`, Python itself refuses, while running, an object that lacks the method.
   (True / False)


# Lesson 11 Practice: Magic (Dunder) Methods: __str__, __repr__, __len__ and More

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/dunder-methods), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What are magic (dunder) methods in Python? _(Source: GeeksforGeeks "Python OOP Interview Questions" Q18; PYnative "Python OOP Interview Questions" Q16; DataCamp "Top OOP Interview Questions" Q52 (both Python lists ask it))_
2. What is the difference between `__str__` and `__repr__`? _(Source: PYnative "Python OOP Interview Questions" Q10)_
3. A class defines only `__repr__`. What does `print(obj)` show? And if it defines only `__str__`, what does `repr(obj)` show? _(Source: PYnative "Python OOP Interview Questions" Q10 (its answer: "If only __repr__ is defined, str() falls back to it"))_
4. What is the difference between object identity and object equality? How do you control equality in Python? _(Source: DataCamp "Top OOP Interview Questions" Q74: "What is the difference between object identity and object equality?")_
5. How are dunder methods related to operator overloading? _(Source: PYnative "Python OOP Interview Questions" Q16: "What are dunder (magic) methods, and how do you overload operators?"; GeeksforGeeks "Python OOP Interview Questions" Q24)_

## B. Concepts

6. Who calls a dunder method, and when?
7. What does `len(cart)` do under the hood?
8. Why should `__repr__` ideally look like code that rebuilds the object?
9. What does `==` do for two objects of a class that has no `__eq__`?
10. Why does defining `__eq__` make objects unhashable, and how do you fix it?
11. Which dunder does `sorted()` need, and why only that one?
12. Is `__init__` a dunder method?
13. In the `>>>` shell you type `acc` and press Enter. Which method decides what you see: `__str__` or `__repr__`? What about `print(acc)`?
14. Which dunders do `item in x` and `x[i]` call?

## C. Code: predict the output and write it

15. What does this program print?

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def __str__(self):
        return f"{self.name} ({self.marks})"

s = Student("Diya", 91)
print(s)
print(f"Topper: {s}")
```
   (a) Diya (91), then Topper: Diya (91)
   (b) <__main__.Student object at 0x...> twice
   (c) Diya (91), then Topper: <__main__.Student object at 0x...>
   (d) Student(Diya, 91) twice
16. Only `__repr__` is defined. What does this print?

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __repr__(self):
        return f"Point({self.x}, {self.y})"

p = Point(4, 7)
print(p)
print([p, Point(0, 0)])
```
   (a) Point(4, 7), then [Point(4, 7), Point(0, 0)]
   (b) <__main__.Point object at 0x...>, then the list
   (c) Point(4, 7), then [<__main__.Point object at 0x...>, ...]
   (d) An error: __str__ is missing
17. What does this print?

```python
class Book:
    def __init__(self, title):
        self.title = title

    def __str__(self):
        return self.title

    def __repr__(self):
        return f"Book({self.title!r})"

b = Book("Wings of Fire")
print(b)
print(repr(b))
print([b])
```
18. What does this print?

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        return (self.x, self.y) == (other.x, other.y)

p1 = Point(1, 2)
p2 = Point(1, 2)
print(p1 == p2, p1 is p2, p1 != p2)
```
   (a) True True False
   (b) True False False
   (c) False False True
   (d) True False True
19. The class defines `__eq__` but not `__hash__`. What does this print?

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        return (self.x, self.y) == (other.x, other.y)

p = Point(1, 2)
print(Point.__hash__)
try:
    print(hash(p))
except TypeError as e:
    print(type(e).__name__, e)
```
   (a) A number, then a second number
   (b) None, then TypeError unhashable type: 'Point'
   (c) None, then None
   (d) TypeError on the first print
20. What does this print?

```python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def __lt__(self, other):
        return self.salary < other.salary

team = [Employee("Rahul", 52000),
        Employee("Priya", 61000),
        Employee("Kabir", 45000)]
print([e.name for e in sorted(team)])
print(max(team).name)
```
21. What does this program print?

```python
class Ticket:
    def __str__(self):
        print("Ticket A1")

try:
    print(Ticket())
except TypeError as e:
    print(type(e).__name__, e)
```
   (a) Ticket A1
   (b) Ticket A1, then None
   (c) Ticket A1, then TypeError __str__ returned non-string (type NoneType)
   (d) Only the TypeError line
22. What does this print?

```python
class Cart:
    def __init__(self):
        self.items = []

    def __len__(self):
        return len(self.items)

cart = Cart()
if cart:
    print("has items")
else:
    print("empty")
cart.items.append("pen")
print(len(cart), bool(cart))
```
   (a) has items, then 1 True
   (b) empty, then 1 True
   (c) empty, then 1 False
   (d) has items, then 0 True
23. What does this print?

```python
class Playlist:
    def __init__(self, songs):
        self.songs = songs

    def __len__(self):
        return len(self.songs)

    def __getitem__(self, i):
        return self.songs[i]

    def __contains__(self, song):
        return song in self.songs

p = Playlist(["Kesariya", "Naatu Naatu", "Jai Ho"])
print(len(p), p[0], p[-1])
print("Jai Ho" in p, "Tum Hi Ho" in p)
```
24. Write a class `Book` with a title and an author. Add `__str__` that returns "Wings of Fire by A. P. J. Abdul Kalam" and `__repr__` that returns `Book('Wings of Fire', 'A. P. J. Abdul Kalam')`. Print the book, its repr, and a list holding it.
25. Write a class `Student` (roll number, name, marks) where `==` means "same roll number" and `sorted()` orders by marks. Show that two objects with the same roll number are equal, then print the names in sorted order.
26. Write a class `Classroom` that holds a list of student names, so that `len(room)`, `room[0]` and `"Diya" in room` all work.

## D. Differences

27. `==` vs `is` for objects of a class that defines `__eq__`.
28. Python `__str__` vs Java `toString()`.
29. Python `__eq__` vs Java `equals()` and `==`.
30. Defining `__lt__` vs passing `key=` to `sorted()`: when do you use which?

## E. MCQ practice

31. Which method does `print(obj)` use first?
   (a) `__repr__`
   (b) `__str__`
   (c) `__print__`
   (d) `__init__`
32. When you print a list of your objects, which method formats each item?
   (a) `__str__`
   (b) `__repr__`
   (c) `__format__` only
   (d) `__len__`
33. `len(obj)` makes Python call:
   (a) `obj.len()`
   (b) `obj.__len__()`
   (c) `obj.__size__()`
   (d) `obj.length`
34. For a class that does not define `__eq__`, `a == b` compares:
   (a) All attributes, one by one
   (b) Identity: whether `a` and `b` are the same object
   (c) The `__str__` texts
   (d) The class names
35. A class defines `__eq__` but not `__hash__`. What happens on `hash(obj)`?
   (a) It returns the id
   (b) It returns 0
   (c) It raises TypeError (unhashable type)
   (d) It calls `__eq__`
36. Which single method is enough for `sorted()` to sort your objects?
   (a) `__eq__`
   (b) `__lt__`
   (c) `__gt__` and `__eq__` together
   (d) `__len__`
37. `"Diya" in room` makes Python call:
   (a) `room.__in__("Diya")`
   (b) `room.__contains__("Diya")`
   (c) `room.__getitem__("Diya")`
   (d) `room.__eq__("Diya")`
38. In Java, which method plays the role of Python's `__str__`?
   (a) `equals()`
   (b) `hashCode()`
   (c) `toString()`
   (d) `compareTo()`
39. What must `__len__` return?
   (a) Any number, even negative
   (b) A whole number, zero or more
   (c) A string
   (d) True or False

## F. True or false (common misconceptions)

40. You should write `obj.__str__()` in your code instead of `str(obj)`.
   (True / False)
41. If a class defines only `__repr__`, `print(obj)` uses it.
   (True / False)
42. If a class defines only `__str__`, `repr(obj)` uses it.
   (True / False)
43. Defining `__eq__` without `__hash__` makes the objects unhashable.
   (True / False)
44. `sorted()` needs all six comparison methods (`__lt__`, `__le__`, `__gt__`, `__ge__`, `__eq__`, `__ne__`).
   (True / False)
45. `__init__` is a dunder method.
   (True / False)
46. Methods like `__len__` are private, because their names start with two underscores.
   (True / False)
47. `__str__` may return any type; Python converts it to a string.
   (True / False)


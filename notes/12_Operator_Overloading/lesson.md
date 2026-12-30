# Lesson 12: Operator Overloading  🟡 IMPORTANT

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/operator-overloading/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/operator-overloading) · Module: Special Methods and Object Lifecycle · ~13 min

**In one line:** Operator overloading gives operators like `+`, `==` and `<` a meaning for your own classes: in Python through dunder methods such as `__add__`, in C++ through `operator+` functions, and not at all in Java.

**📌 Asked as:**
- "What is operator overloading?" _(Edureka OOPs Interview Questions Q23; on 7 of 16 general lists and 12 of 25 lists in all, including all 3 C++ and both Python lists)_
- "Name three operators that can't be overloaded." _(Simplilearn OOPs Interview Questions A4; also Tpoint Tech Q29 and Hackr.io Q47)_
- "Compile-time polymorphism in C++ is mainly achieved using ________ and ________." _(SEBI Grade A (IT) 2025, Phase II, official sample question 1)_
- "What are friend functions and friend classes?" _(GeeksforGeeks OOP Interview Questions Q24; on all 3 C++ lists)_

**You'll learn:**
- What operator overloading is, and why `+` fails on a new class
- Write `__add__` so that `+` returns a new object
- Comparisons, `NotImplemented` and `__radd__`
- Python vs C++ vs Java (Java has none)
- Exam rules: compile-time polymorphism, operators C++ cannot overload, friend `operator<<`

---

## 1. Why: `+` does not know your class  _(Why it matters)_

The plus sign already means different things. For numbers it adds, so `2 + 3` is 5. For strings it joins the text, and for lists it joins the lists. Python picks the meaning from the types on each side.

Now make a `Money` class and add two Money objects. Python has no rule for that, so `m1 + m2` raises a `TypeError`. Your class has to say what plus means for it.

`money_problem.py`
```python
class Money:
    def __init__(self, rs):
        self.rs = rs      # rupees

m1 = Money(500)
m2 = Money(300)
print(2 + 3, "Rs." + "500", [1] + [2])
try:
    print(m1 + m2)
except TypeError as e:
    print(type(e).__name__)
    print(e)
```
Output:
```
5 Rs.500 [1, 2]
TypeError
unsupported operand type(s) for +: 'Money' and 'Money'
```
_The same `+` works for numbers, strings and lists, because each built-in type defines it. `Money` does not, yet._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/operator-overloading/1)

## 2. Operator overloading: give an operator a meaning for your class  _(Concept)_

**Operator overloading** means defining what an existing operator, such as plus, minus or double equals, does when its operands are objects of your class. In Python you do it by writing the matching dunder method from Lesson 11: `__add__` for plus.

When Python sees `m1 + m2`, it calls `m1.__add__(m2)` for you. One symbol now has many meanings, picked by the types of its operands. That is why operator overloading is a kind of **polymorphism**.

| You write | Python calls |
|---|---|
| `a + b` | `a.__add__(b)` |
| `a - b` | `a.__sub__(b)` |
| `a * b` | `a.__mul__(b)` |
| `a == b` | `a.__eq__(b)` |
| `a < b` | `a.__lt__(b)` |
| `a <= b` | `a.__le__(b)` |
| `a += b` | `a.__iadd__(b)`, else `a + b` |

> **💡 Key idea:** This is **polymorphism**: the same `+` adds numbers, joins strings and, once you write `__add__`, adds Money. C++ calls it **compile-time polymorphism**, because the compiler picks the function (exam corner, step 8).

> **📌 Note:** You only give **existing** operators a meaning. You cannot invent new symbols, change the precedence (`*` still runs before `+`), or change what `+` does for `int`: Python says "cannot set '__add__' attribute of immutable type 'int'".

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/operator-overloading/2)

## 3. `__add__`: `a + b` becomes `a.__add__(b)`  _(How it works)_

Inside `__add__`, `self` is the object on the left of the plus sign and `other` is the one on the right. Here the method adds the two amounts and builds a fresh `Money` object from the total.

It must **return a new object** and leave both operands alone, just as `2 + 3` gives 5 without changing the 2. After `m3 = m1 + m2`, `m3` holds 800, while `m1` and `m2` still hold 500 and 300.

`money.py`
```python
class Money:
    def __init__(self, rs):
        self.rs = rs      # rupees

    def __add__(self, other):
        return Money(self.rs + other.rs)

    def __repr__(self):
        return f"Money({self.rs})"

m1 = Money(500)
m2 = Money(300)
m3 = m1 + m2
print(m3)
print(m1, m2)
```
Output:
```
Money(800)
Money(500) Money(300)
```
_`__repr__` (Lesson 11) makes the objects print as `Money(800)`. `rs` stands for rupees._

> **❌ Common mistake:** Changing `self` inside `__add__` (`self.rs += other.rs`, then `return self`). The total looks right, but `m1` changes too, and `m3` is the very same object as `m1`. The question bank shows it.

> **📌 Note:** `m1 += m2` works with only `__add__`: Python runs `m1 = m1 + m2`, so the name `m1` now points to a new object. A class may define `__iadd__` to change the object in place instead.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/operator-overloading/3)

## 4. Comparison operators: `==` and `<` for Money  _(How it works)_

Comparisons are operators too. You met `__eq__` and `__lt__` in Lesson 11; here they make double equals and less-than compare Money by its rupees. Not-equals comes free: it is the opposite of `__eq__`.

With only `__lt__` written, greater-than still works: Python flips it around and calls `b.__lt__(a)` instead. Less-than-or-equal does not: it raises a `TypeError` until you also write `__le__`, or use the `total_ordering` helper.

`compare.py`
```python
class Money:
    def __init__(self, rs):
        self.rs = rs

    def __eq__(self, other):
        return self.rs == other.rs

    def __lt__(self, other):
        return self.rs < other.rs

a, b = Money(500), Money(300)
print(a == Money(500), a != b)
print(b < a, a > b)
try:
    print(b <= a)
except TypeError as e:
    print(type(e).__name__, e)
```
Output:
```
True True
True True
TypeError '<=' not supported between instances of 'Money' and 'Money'
```
_`a > b` has no `__gt__` to call, so Python tries the reflected `b.__lt__(a)`. For `<=` there is no `__le__` and no `__ge__`, so it fails._

> **✅ Tip:** Put `@total_ordering` (from `functools`) above the class: from `__eq__` and `__lt__` it fills in `<=`, `>` and `>=`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/operator-overloading/4)

## 5. Other types: `NotImplemented` and `__radd__`  _(How it works)_

What if the right side is not Money? Then `__add__` should return the special value `NotImplemented`. It is not an error: Python then asks the other operand, through its reflected method such as `__radd__`, and raises a clear `TypeError` only if that fails too.

You need `__radd__` for `sum()`, which starts from zero. Zero plus Money makes the integer give up, and `__radd__` on the Money finishes the job.

`wallet.py`
```python
class Money:
    def __init__(self, rs):
        self.rs = rs

    def __add__(self, other):
        if not isinstance(other, Money):
            return NotImplemented
        return Money(self.rs + other.rs)

    def __radd__(self, other):
        if other == 0:
            return Money(self.rs)
        return NotImplemented

    def __repr__(self):
        return f"Money({self.rs})"

wallet = [Money(500), Money(300),
          Money(200)]
print(sum(wallet))
try:
    Money(500) + "Rs.100"
except TypeError as e:
    print(type(e).__name__, e)
```
Output:
```
Money(1000)
TypeError unsupported operand type(s) for +: 'Money' and 'str'
```
_`sum()` first computes `0 + Money(500)`: `int` returns `NotImplemented`, so Python calls `Money(500).__radd__(0)`. Without the `isinstance` check, `"Rs.100"` would fail inside the method with a confusing `AttributeError`._

> **✅ Tip:** No `__radd__`? `sum(wallet, Money(0))` also works: it starts from a Money instead of 0. Write `__radd__` only when you need it.

> **⚠️ Careful:** `NotImplemented` is a value you **return** from an operator method. `NotImplementedError` is an exception you **raise**, for example in a method a child class must still write.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/operator-overloading/5)

## 6. Example: a 2-D `Vector` with `+`, `*` and `==`  _(Example)_

Vectors are the classic example. Adding two vectors puts the arrows head to tail: three, one plus one, two gives four, three. With `__add__`, `__mul__` and `__eq__`, the `Vector` class reads like maths on paper.

Precedence stays the same: in the last check, the plus runs before the double equals. Multiplying a vector by two works, but two times a vector fails until you add the reflected version.

`vector.py`
```python
class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        return Vector(self.x + other.x,
                      self.y + other.y)

    def __mul__(self, k):
        return Vector(self.x * k,
                      self.y * k)

    def __eq__(self, other):
        return (self.x == other.x and
                self.y == other.y)

    def __repr__(self):
        x, y = self.x, self.y
        return f"Vector({x}, {y})"

v1 = Vector(3, 1)
v2 = Vector(1, 2)
print(v1 + v2)
print(v1 * 2)
print(v1 + v2 == Vector(4, 3))
try:
    print(2 * v1)
except TypeError as e:
    print(type(e).__name__, e)
```
Output:
```
Vector(4, 3)
Vector(6, 2)
True
TypeError unsupported operand type(s) for *: 'int' and 'Vector'
```
_`2 * v1` asks `int` first, which gives up; with no `__rmul__` in `Vector`, Python raises `TypeError`. Adding `__rmul__` that returns `self * k` fixes it._

`real_world.py`
```python
from datetime import date, timedelta
from fractions import Fraction

start = date(2027, 2, 1)
print(start + timedelta(days=30))
print(Fraction(1, 3) + Fraction(1, 6))
```
Output:
```
2027-03-03
1/2
```
_Python's standard library overloads operators too: a date plus a duration, and exact fractions._

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/operator-overloading/6)

## 7. Python vs C++ vs Java  _(Differences)_

Python and C++ both let you overload operators. Python uses dunder methods like `__add__`; C++ uses a function with the special name operator plus.

**Java does not support operator overloading.** Its plus sign is overloaded only by the language itself, to join Strings. For your own classes you write a normal method, such as `a.add(b)`, which is how Java's `BigDecimal` works. Writing `a + b` on two objects does not compile.

**Python**

```python
class Money:
    def __init__(self, rs):
        self.rs = rs

    def __add__(self, other):
        return Money(self.rs + other.rs)

m = Money(500) + Money(300)
print(m.rs)
```
Output:
```
800
```

**C++**

```cpp
#include <iostream>
using namespace std;

class Money {
    int rs;
public:
    Money(int r) : rs(r) {}
    Money operator+(Money o) {
        return Money(rs + o.rs);
    }
    int get() { return rs; }
};

int main() {
    Money a(500), b(300);
    Money c = a + b;  // a.operator+(b)
    cout << c.get() << endl;
}
```
Output:
```
800
```
_The compiler turns `a + b` into `a.operator+(b)`. As a member, `operator+` takes **one** argument: the left operand is the object itself (`this`)._

**Java**

```java
class Money {
    int rs;
    Money(int rs) { this.rs = rs; }

    Money add(Money o) {
        return new Money(rs + o.rs);
    }
}

public class Main {
    public static void main(String[] a) {
        Money x = new Money(500);
        Money y = new Money(300);
        Money z = x.add(y); // not x + y
        String s = "Rs." + z.rs;
        System.out.println(s);
    }
}
```
Output:
```
Rs.800
```
_A method instead of an operator. `"Rs." + z.rs` uses the one `+` Java overloads itself: joining Strings._

`Main.java`
```java
class Money {
    int rs;
    Money(int rs) { this.rs = rs; }
}

public class Main {
    public static void main(String[] a) {
        Money x = new Money(500);
        Money y = new Money(300);
        Money z = x + y;
    }
}
```
_Does not compile. javac says: `bad operand types for binary operator '+'`._

| Language | Overload operators? | How |
|---|---|---|
| Python | Yes | `__add__`, `__eq__`, `__lt__`, ... |
| C++ | Yes, most of them | `operator+`, `operator==`, ... |
| Java | No (only the built-in `+` on String) | Methods: `add()`, `equals()`, `compareTo()` |

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/operator-overloading/7)

## 8. Exam corner: compile-time polymorphism and C++ rules  _(Govt / GATE)_

SEBI Grade A IT printed this sample question: compile-time polymorphism in C++ is mainly achieved using which two things? The answer is **function overloading and operator overloading**: the compiler picks the right function from the argument types.

Exams also ask which C++ operators cannot be overloaded. Learn five: scope resolution, dot, dot star, the ternary operator and size of. And to print an object with `cout`, the output operator is usually a **friend** function.

> **Where it is tested (research, Dec 2026):** **SEBI Grade A (IT) 2025**, Phase II: official sample question 1 (C++). **NIELIT Scientist-B 2021** Q54: "Which operator cannot be overloaded?" (answer `::`). **UGC NET CS** January 2025 Q21 (the false statement is "`::` can be overloaded") and December 2025 Q17 (an overloaded `++` may even decrement). All four are in the question bank.

`compile_time.cpp`
```cpp
#include <iostream>
using namespace std;

int add(int a, int b) { return a + b; }
double add(double a, double b) {
    return a + b;
}

struct V {
    int x;
    V operator+(V o) {
        return {x + o.x};
    }
};

int main() {
    V p{4}, q{5};
    cout << add(2, 3) << " ";
    cout << add(1.5, 2.0) << " ";
    cout << (p + q).x << endl;
}
```
Output:
```
5 3.5 9
```
_Two overloaded `add` functions and an overloaded `+`: the compiler chooses each one before the program runs. That is answer (3)._

| Cannot be overloaded in C++ | Name |
|---|---|
| `::` | scope resolution |
| `.` | member access (dot) |
| `.*` | pointer-to-member access |
| `?:` | ternary (conditional) |
| `sizeof` | size of a type or object |

_Checked with g++: each one fails to compile (for example "expected type-specifier before '::' token"). `typeid` cannot be overloaded either. `+`, `==`, `[]`, `()`, `++` and `<<` can._

> **Friend function:** A **friend function** is a non-member function that a class allows to use its private members; the class declares it with `friend`. In `cout << m` the left operand is `cout`, not a Money, so `operator<<` cannot be a member of Money; as a friend it can still read the private `rs`. It is called like a normal function, with no object, and friendship is not inherited.

`friend.cpp`
```cpp
#include <iostream>
using namespace std;

class Money {
    int rs;            // private
public:
    Money(int r) : rs(r) {}
    friend ostream& operator<<(
        ostream& out, const Money& m);
};

ostream& operator<<(ostream& out,
                    const Money& m) {
    return out << "Rs." << m.rs;
}

int main() {
    Money a(500);
    cout << a << endl;
}
```
Output:
```
Rs.500
```

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/operator-overloading/8)

## 9. How to answer "What is operator overloading?"  _(Interview)_

Start with the definition, then give one example: in Python, plus calls `__add__`, which returns a new object. Say that it is a kind of polymorphism, called compile-time polymorphism in C++.

Then be ready for the usual follow-ups: which operators C++ cannot overload, whether Java supports it, and why the output operator is a friend function.

> 🗣️ **Definition:** Operator overloading means giving an existing operator, like + or ==, a meaning for objects of my own class. In Python I write the matching dunder method, for example __add__ for +; in C++ I write a function named operator+.

> 🗣️ **30-second answer:** Operator overloading lets my own classes work with normal operators. In Python, m1 + m2 calls m1.__add__(m2), and I return a new Money object without changing the operands. Comparisons work the same way with __eq__ and __lt__, and for a type I do not support I return NotImplemented. It is a kind of polymorphism; in C++ it is compile-time polymorphism, and a few operators such as :: and sizeof cannot be overloaded. Java does not support it: only + on Strings is built in.

- **Is operator overloading compile-time or run-time polymorphism?** In C++, and in textbooks and exams, compile-time (static) polymorphism, together with function overloading: the compiler picks the operator function from the operand types. In Python every lookup happens when the line runs, but the idea is the same: one operator, many meanings.
- **Which operators cannot be overloaded in C++?** `::` (scope resolution), `.` (member access), `.*` (pointer-to-member), `?:` (ternary) and `sizeof`; also `typeid`. If asked for three, name `::`, `.` and `?:`.
- **Does Java support operator overloading?** No user-defined operator overloading. The only overloaded operator is the built-in `+` that joins Strings. For your classes you write methods: `add()`, `equals()`, `compareTo()`.
- **Why should `__add__` return a new object?** Because `+` should not change its operands, just as `2 + 3` does not change 2. If `__add__` changes `self`, then `m3 = m1 + m2` silently changes `m1` too.
- **What is `NotImplemented` for?** It is the value an operator method returns when it cannot handle the other operand's type. Python then tries the other operand's reflected method (such as `__radd__`) and raises `TypeError` if that fails too.
- **Why is `operator<<` usually a friend function in C++?** In `cout << m` the left operand is `cout` (an `ostream`), so the function cannot be a member of your class. It is written as a non-member, and `friend` lets it read the private data.
- **Can you change what `+` does for `int`?** No. Python refuses ("cannot set '__add__' attribute of immutable type 'int'"), and C++ requires at least one operand of a class or enum type. You only define operators for your own types.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/operator-overloading/9)

## 10. Recap  _(Recap)_

Operator overloading gives existing operators a meaning for your class. In Python each operator calls a dunder method: plus calls `__add__`, double equals calls `__eq__`, less-than calls `__lt__`. Return a new object, and return `NotImplemented` for types you cannot handle.

C++ writes operator functions and calls this compile-time polymorphism, but a few operators, such as scope resolution and size of, cannot be overloaded. Java does not allow it at all.

- ✅ **Operator overloading** = giving an existing operator (`+`, `==`, `<`) a meaning for your class: a form of **polymorphism**.
- ✅ Python: `a + b` calls `a.__add__(b)`; `==` → `__eq__`, `<` → `__lt__`; `+=` falls back to `__add__`.
- ✅ `__add__` returns a **new** object. Return `NotImplemented` for types you do not support; add `__radd__` only if `sum()` or `0 + x` must work.
- ✅ C++: `operator+` functions, **compile-time polymorphism**. Cannot overload `::`, `.`, `.*`, `?:`, `sizeof`. `operator<<` for `cout` is usually a **friend**.
- ✅ **Java has no operator overloading** (only the built-in `+` on String): use methods like `add()`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/oops-visual-guide/#/learn/operator-overloading/10)


# Lesson 10 Practice: Abstraction, and Abstraction vs Encapsulation

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/abstraction), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is abstraction? Give a real-life example. _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q7; InterviewBit "OOPs Interview Questions" (PDF) Q16; Tpoint Tech "Top 40 OOPs Interview Questions" Q35; Edureka "Top 50 OOPs Interview Questions" Q28 (14 of 16 lists); Cognizant GenC Next 2022 interview: "Explain abstraction.")_
2. How is data abstraction achieved? _(Source: InterviewBit "OOPs Interview Questions" (PDF) Q33; Tpoint Tech "Top 40 OOPs Interview Questions" Q35; Unstop "Top 50 OOPs Interview Questions" Q36; Edureka "Top 50 OOPs Interview Questions" Q29 (6 of 16 lists); HCLTech GET 2023 interview: "what is abstraction and how can we achieve it")_
3. What is the difference between abstraction and encapsulation? _(Source: PrepInsta "Top 50+ OOPS Interview Questions" Q37; Edureka "Top 50 OOPs Interview Questions" Q33; Simplilearn "OOPs Interview Questions" A5; DataCamp "Top OOP Interview Questions" Q14 (7 of 16 lists); HCLTech GET 2023 interview: "what is encapsulation the difference between the both?")_
4. Give two or three real-life examples of abstraction, and say what each one hides. _(Source: Wipro NTH Elite 2022 interview (GeeksforGeeks): "real-world examples of all four of them"; interviewers at 7 of the 10 companies researched asked for real-life examples (R1))_
5. What are the levels of data abstraction? _(Source: Tpoint Tech "Top 40 OOPs Interview Questions" Q36; Hackr.io "50+ OOP Interview Questions" Q44 (2 of 16 lists; one copies the other))_

## B. Concepts

6. Which part of a class is its abstraction?
7. Why does abstraction make code easier to change?
8. Is Python's `len()` an example of abstraction? Explain.
9. In a food-delivery app, what might the "Place order" button hide from the customer?
10. Which Python tools make abstraction formal?
11. Can you have abstraction without abstract classes or interfaces?
12. What are the advantages of abstraction?
13. A friend says "abstraction is achieved through encapsulation." Is that right?

## C. Code: predict the output and write it

14. What does this program print?

```python
class TV:
    def turn_on(self):
        self._power()
        self._load_channel()
        print("TV is on")

    def _power(self):
        print("Power: OK")

    def _load_channel(self):
        print("Channel: 1")

tv = TV()
tv.turn_on()
```
   (a) TV is on
   (b) Power: OK, Channel: 1, TV is on (one per line)
   (c) TV is on, Power: OK, Channel: 1 (one per line)
   (d) An error: _power cannot be called
15. What does this print?

```python
class BankAccount:
    def __init__(self, balance):
        self.__balance = balance

    @property
    def balance(self):
        return self.__balance

    def withdraw(self, amount):
        if 0 < amount <= self.__balance:
            self.__balance -= amount

acc = BankAccount(5000)
acc.withdraw(1500)
acc.withdraw(8000)
acc.withdraw(-100)
print(acc.balance)
```
16. What does this print?

```python
class BankAccount:
    def __init__(self, balance):
        self.__balance = balance

    @property
    def balance(self):
        return self.__balance

acc = BankAccount(5000)
try:
    acc.balance = 0
except AttributeError as e:
    print(type(e).__name__, e)
print(acc.balance)
```
   (a) 0
   (b) AttributeError property 'balance' of 'BankAccount' object has no setter, then 5000
   (c) 5000, then 0
   (d) Nothing: the assignment is silently ignored
17. What does this print?

```python
class BankAccount:
    def __init__(self, balance):
        self.__balance = balance

acc = BankAccount(5000)
try:
    print(acc.__balance)
except AttributeError as e:
    print(type(e).__name__, e)
```
   (a) 5000
   (b) AttributeError 'BankAccount' object has no attribute '__balance'
   (c) None
   (d) SyntaxError
18. What does this print?

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side * self.side

class Circle(Shape):
    def __init__(self, r):
        self.r = r

    def area(self):
        return 3.14 * self.r * self.r

for s in [Square(3), Circle(10)]:
    print(s.area())
```
19. The class stores the temperature in Fahrenheit inside, but callers only ever use `celsius()`. What does this print?

```python
class Thermometer:
    def __init__(self, celsius):
        self._f = celsius * 9 / 5 + 32

    def celsius(self):
        return (self._f - 32) * 5 / 9

t = Thermometer(25)
print(t.celsius())
```
   (a) 77.0
   (b) 25
   (c) 25.0
   (d) 45.0
20. Write a class `CoffeeMachine` with one public method `make_coffee()`. It should call three internal helpers, `_boil_water()`, `_grind_beans()` and `_brew()`, each printing one line, and then print "Coffee ready".
21. Write a class `Student` that shows both ideas: keep the marks in a private list, offer `add_mark(m)` that accepts only 0 to 100 (print "Invalid" otherwise), and a read-only property `average`.
22. Write an abstract class `Payment` with an abstract method `pay(amount)`, and two classes `UpiPayment` and `CardPayment` that print how they pay. Loop over one object of each and call `pay(500)`.

## D. Differences

23. Abstraction vs data hiding: what is the difference?
24. In "abstraction is design level, encapsulation is implementation level", what do the two levels mean?
25. Abstraction (the idea) vs abstract class (the tool): what is the difference?
26. Differentiate between polymorphism and abstraction. _(Source: Indeed India "Top 50 OOPs Interview Questions" L19: "Differentiate between polymorphism and abstraction.")_

## E. Exam MCQs (Govt, bank and placement tests)

27. Which OOP concept hides the implementation details and exposes only the functions that are needed? _(Source: IBPS SO IT Officer Mains, 2024 cycle (held 14 Dec 2024), Q11, memory-based paper (Adda247 PDF); answer checked in research R3. Question wording shortened.)_
   (a) Inheritance
   (b) Abstraction
   (c) Encapsulation
   (d) Polymorphism
   (e) Overloading
28. Which of the following are essential features of an object-oriented programming language? (i) Abstraction and encapsulation (ii) Strictly-typedness (iii) Type-safe property coupled with sub-type rule (iv) Polymorphism in the presence of inheritance _(Source: GATE CSE 2005 (GATE Overflow, gateoverflow.in/1346; marked out of the current syllabus))_
   (a) (i) and (ii) only
   (b) (i) and (iv) only
   (c) (i), (ii) and (iv) only
   (d) (i), (iii) and (iv) only
29. What makes a C++ class abstract? _(Source: ISRO CSE 2026 Q19 (GATE Overflow, gateoverflow.in/559236); checked with g++ in research R3)_
   (a) It has private members
   (b) It has at least one pure virtual function
   (c) It inherits from more than two classes
   (d) It is declared with the keyword Abstract
30. Abstraction is best described as:
   (a) Hiding an object's data from other classes
   (b) Showing the essential features and hiding the implementation details
   (c) Creating many objects from one class
   (d) Reusing the code of a parent class
31. Wrapping data and the methods that use it into a single unit and restricting access to the data is called:
   (a) Abstraction
   (b) Encapsulation
   (c) Inheritance
   (d) Polymorphism
32. In Java, abstraction is mainly achieved through:
   (a) Constructors and destructors
   (b) Abstract classes and interfaces
   (c) Static methods
   (d) Packages only
33. Which pairing is correct?
   (a) Abstraction: implementation level; encapsulation: design level
   (b) Abstraction: design level; encapsulation: implementation level
   (c) Both are design-level ideas
   (d) Both are implementation-level ideas
34. The buttons of a TV remote, which let you use the TV without knowing its circuits, are an example of:
   (a) Encapsulation
   (b) Abstraction
   (c) Inheritance
   (d) Overloading
35. Making attributes private and giving access only through getters and setters is an example of:
   (a) Abstraction
   (b) Polymorphism
   (c) Encapsulation
   (d) Inheritance

## F. True or false (common misconceptions)

36. Abstraction and encapsulation are two names for the same idea.
   (True / False)
37. Abstraction is possible only with abstract classes.
   (True / False)
38. Python cannot do abstraction because it has no `abstract` keyword.
   (True / False)
39. Python's `len()` and `sorted()` are examples of abstraction.
   (True / False)
40. Encapsulation hides data; abstraction hides complexity.
   (True / False)
41. A good abstraction lets you change a class's inside without changing the code that uses it.
   (True / False)
42. You can create an object directly from an abstract class.
   (True / False)
43. The TV remote example always means encapsulation.
   (True / False)


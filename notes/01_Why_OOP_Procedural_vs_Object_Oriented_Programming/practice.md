# Lesson 1 Practice: Why OOP? Procedural vs Object-Oriented Programming

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/oops-visual-guide/#/exercises/what-is-oop), which opens the model answer after you write yours.

## A. Most asked in interviews

1. What is object-oriented programming (OOP)? _(Source: InterviewBit "OOPs Interview Questions" (PDF) Q1; Tpoint Tech "Top 40 OOPs Interview Questions" Q1; Unstop "Top 50 OOPs Interview Questions" Q1; Edureka "Top 50 OOPs Interview Questions" Q2 (14 of 16 lists))_
2. What are the four pillars (main features) of OOP? Give a real-life example of each. _(Source: Tpoint Tech "Top 40 OOPs Interview Questions" Q4; GeeksforGeeks "OOP Interview Questions and Answers" Q5; Edureka "Top 50 OOPs Interview Questions" Q4 (15 of 16 lists); asked in TCS, Wipro and Cognizant interviews)_
3. What is the difference between procedural programming and OOP? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q1; Edureka "Top 50 OOPs Interview Questions" Q1; Hackr.io "50+ OOP Interview Questions" Q5 (9 of 16 lists))_
4. What is the need for OOPs? Why do we need it? _(Source: InterviewBit "OOPs Interview Questions" (PDF) Q2; Edureka "Top 50 OOPs Interview Questions" Q3 (9 of 16 lists))_
5. What are the advantages of OOP? _(Source: GeeksforGeeks "OOP Interview Questions and Answers" Q2; InterviewBit "OOPs Interview Questions" (PDF) Q7; Unstop "Top 50 OOPs Interview Questions" Q3)_
6. What are the limitations (disadvantages) of OOP? _(Source: Edureka "Top 50 OOPs Interview Questions" Q50; Tpoint Tech "Top 40 OOPs Interview Questions" Q6, Q7; Guru99 "50+ OOPs Interview Questions" (10 of 16 lists))_
7. Name some object-oriented programming languages. _(Source: Tpoint Tech "Top 40 OOPs Interview Questions" Q2; InterviewBit "OOPs Interview Questions" (PDF) Q3; Cognizant GenC 2022 interview (GeeksforGeeks))_
8. Besides OOP, what other programming paradigms are there? _(Source: InterviewBit "OOPs Interview Questions" (PDF) Q4; Simplilearn "OOPs Interview Questions" B13)_
9. What is structured programming? _(Source: InterviewBit "OOPs Interview Questions" (PDF) Q5; Simplilearn "OOPs Interview Questions" B14; Unstop "Top 50 OOPs Interview Questions" Q4)_
10. Why is OOP so popular? _(Source: InterviewBit "OOPs Interview Questions" (PDF) Q8; Tpoint Tech "Top 40 OOPs Interview Questions" Q5)_
11. Can a program run without using OOP? Answer for Java and for Python. _(Source: InterviewBit "OOPs Interview Questions" (PDF) Q40 ("Can we run a Java application without implementing the OOPs concept?"))_
12. What is the difference between object-oriented and object-based programming? _(Source: Cognizant prep list on PrepInsta (R1, P6): "What is the difference between object-oriented programming and object-based programming?")_

## B. Concepts

13. A procedural banking program keeps `balance` as a global variable used by 40 functions. The balance suddenly shows -900. Why is this hard to debug, and how would OOP help?
14. What does it mean that an object "bundles data and methods"?
15. What is a method? How is it different from a normal function?
16. How do objects work together in an OOP program?
17. Pick a food-delivery app. Name four objects it would have, and one method for each.
18. Is OOP always better than procedural programming? When would you choose plain functions?
19. Is Python object-oriented?

## C. Code: predict the output and write it

20. What does this program print?

```python
class Counter:
    def __init__(self):
        self.count = 0

    def tick(self):
        self.count += 1

a = Counter()
b = Counter()
a.tick()
a.tick()
b.tick()
print(a.count, b.count)
```
   (a) 2 1
   (b) 3 3
   (c) 1 2
   (d) 2 2
21. What does this procedural program print?

```python
count = 0

def tick():
    global count
    count += 1

tick()
tick()
tick()
print(count)
```
   (a) 0
   (b) 1
   (c) 3
   (d) An error
22. What does this print, and what does it tell you about Python?

```python
print(type(5))
print(type("hi"))
print(type(print))
```
23. What does this print?

```python
class Account:
    def __init__(self, balance):
        self.balance = balance

    def withdraw(self, amount):
        if amount > self.balance:
            print("Denied")
        else:
            self.balance -= amount

acc = Account(1000)
acc.withdraw(1500)
acc.withdraw(400)
print(acc.balance)
```
24. Rewrite this procedural counter as a class `Counter` with a `tick()` method, so that you can have many independent counters.

```python
count = 0

def tick():
    global count
    count += 1
```
25. Write a class `Student` with a name and marks, and a method `result()` that returns "Pass" when marks are 40 or more, else "Fail". Create two students and print their results.

## D. Differences

26. Compare how procedural code and OOP handle data.
27. Function vs method: what is the difference?
28. Top-down vs bottom-up design: which one goes with procedural and which with OOP?

## E. Exam MCQs (GATE, Govt, placement tests)

29. Which of the following are essential features of an object-oriented programming language? (i) Abstraction and encapsulation (ii) Strictly-typedness (iii) Type-safe property coupled with sub-type rule (iv) Polymorphism in the presence of inheritance _(Source: GATE CSE 2005 (GATE Overflow, gateoverflow.in/1346; marked out of the current syllabus))_
   (a) (i) and (ii) only
   (b) (i) and (iv) only
   (c) (i), (ii) and (iv) only
   (d) (i), (iii) and (iv) only
30. Which of these is NOT one of the four pillars of OOP?
   (a) Encapsulation
   (b) Polymorphism
   (c) Compilation
   (d) Inheritance
31. Wrapping data and the methods that work on it into a single unit is called:
   (a) Abstraction
   (b) Encapsulation
   (c) Inheritance
   (d) Polymorphism
32. Showing only the essential features of an object and hiding the internal details is called:
   (a) Abstraction
   (b) Encapsulation
   (c) Polymorphism
   (d) Overloading
33. Which OOP feature lets a new class reuse the attributes and methods of an existing class?
   (a) Encapsulation
   (b) Abstraction
   (c) Inheritance
   (d) Polymorphism
34. The same method call `area()` gives different results for a Circle object and a Square object. This is:
   (a) Encapsulation
   (b) Polymorphism
   (c) Abstraction
   (d) Composition
35. Which language is mainly procedural, not object-oriented?
   (a) Java
   (b) C
   (c) C#
   (d) Python
36. In an object-oriented program, the basic unit that holds data together with the functions that use it is:
   (a) a function
   (b) a variable
   (c) an object
   (d) a loop
37. Which design approach is usually linked with object-oriented programming?
   (a) Top-down
   (b) Bottom-up
   (c) Sequential
   (d) Random

## F. True or false (common misconceptions)

38. OOP programs always run faster than procedural programs.
   (True / False)
39. In Python, numbers and strings are objects.
   (True / False)
40. Every Python program must contain at least one class.
   (True / False)
41. Every Java program must contain at least one class.
   (True / False)
42. Encapsulation and abstraction mean exactly the same thing.
   (True / False)
43. In procedural programming, data and the functions that use it are kept together in one unit.
   (True / False)
44. In Python, outside code can never change an object's attribute directly.
   (True / False)


# R3: OOP in government, bank and GATE-type exams

Research for the OOP Visual Guide: is OOP tested in these exams, how is it worded, and which previous-year questions (PYQs) were asked. Every answer below was checked.

---

## 0. Method, labels, limits

- **Date:** 2026-12-29.
- **Method:** I read official PDFs where I could reach them (GATE 2026 syllabi, the SEBI 2025 advertisement and its Phase II document, and the IBPS CRP SPL-XIV information handout). I read memory-based papers from Adda247 in full, as PDFs turned into text. For UGC NET, ISRO and NIELIT, I read question pages on GATE Overflow (GO) one by one, plus 4 pages of GO's `object-oriented-programming` tag list.
- **How answers were checked:** C++ with g++ 14.2 (MSYS2 UCRT64), mostly with `-std=c++17 -Wall`. Java with javac/java 21.0.12. Every compile result and every output quoted below is real.
- **Labels**
  - **OFFICIAL:** read on the exam body's own site or PDF.
  - **SNIPPET:** seen only in a search result, not opened.
  - **MEMORY-BASED:** a paper rebuilt by a coaching site from what candidates remembered.
  - **GO:** the question and key as shown on GATE Overflow. For UGC NET and ISRO, GO usually shows the official key, but often there are no votes.
  - **CHECKED:** I compiled and ran it, or checked it by reasoning against the language rules. The check column says which.
- **Limits**
  - The official NTA UGC NET syllabus page could not be opened (403, then 404), so the UGC NET syllabus wording comes from a third-party copy.
  - nabard.org returned 503 for every PDF.
  - Sanfoundry returned 403.
  - I found no SBI SO, RBI or DRDO CEPTAM paper with OOP questions in it, so those rows are thin. See section 1.
  - In the Adda247 PDFs, some code was printed as images. Those questions could not be read or checked, and I left them out.

---

## 1. Exam by exam

### 1.1 GATE CS: OOP is **not** in the syllabus

- **OFFICIAL:** The GATE 2026 CS syllabus (IIT Guwahati), Section 4, reads in full:
  > "Section 4: Programming and Data Structures
  > Programming in C. Recursion. Arrays, stacks, queues, linked lists, trees, binary search trees, binary heaps, graphs."

  Searching the whole syllabus finds no "object", "C++", "Java", "class" or "inherit". Source: https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/CS_2026_Syllabus.pdf
- **GATE DA (OFFICIAL):** The only programming section reads: "Programming, Data Structures and Algorithms: Programming in Python, basic data structures: stacks, queues, linked lists, trees, hash tables; …" It has no OOP topic. Source: https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/DA_2026_Syllabus.pdf
- **Has GATE CS ever asked OOP? Once that I found: GATE CSE 2005** ("Which one of the following are essential features of an object-oriented programming language?"). GO tags it `gatecse-2005` and also `non-gatecse` (out of the present syllabus). Source: https://gateoverflow.in/1346
  - GO's `object-oriented-programming` tag pages at start=0, 30, 60 and 90 (115 questions) hold no `gatecse-YYYY` or `gateit-YYYY` tag.
  - GO files OOP under "not-in-gate-syllabus": https://db.gateoverflow.in/not-in-gate-syllabus/object-oriented-programming
  - I did not open the tag pages from start=120 on. There may be other pre-2010 GATE items there.
- **What this means for the course:** for GATE, OOP is only background knowledge. GATE asks for C programming, not C++ or Java.

### 1.2 IBPS SO I.T. Officer (Professional Knowledge)

- **Paper format (OFFICIAL, CRP SPL-XIV Mains information handout, exam date 14.12.2024).** For Law, IT, AFO, HR and Marketing Officer posts, the Mains is "Professional Knowledge (Objective)": 60 questions, 60 marks, 45 minutes, English and Hindi. A wrong answer costs one quarter of the marks for that question. The handout gives no syllabus, only: "Questions in this test will be relevant to the respective post."
  - Its one **IT Officer sample question is an OOP question**: "Public data can be accessed — (1) only from the base class itself (2) both from the base class and from its derived classes (3) cannot be accessed by any method (4) only from derived classes (5) Other than those given as options."
  - The handout is an IBPS document; I read the copy hosted by Bankersadda: https://bankersadda.com/wp-content/uploads/multisite/2024/12/06132235/IBPS-SPL-XIV-MAIN-IH-Eng-2024.pdf
- **SNIPPET:** a search result says the 2026 cycle (CRP SPL-XVI) changed the Mains structure. I did not open that notification, so I am not giving its numbers.
- **OOP questions per paper (MEMORY-BASED, Adda247, 55–57 questions recalled out of 60 each).** The counts are mine, from the full text. "Concept" means questions about OOP ideas; "C++/Java non-OOP" means syntax or output questions that are not about OOP.

| Paper (held on) | OOP-concept questions | C++/Java non-OOP questions | Language | Source |
|---|---|---|---|---|
| 2022 cycle (29 Jan 2023) | 2 (Q17 inheritance, Q49 Java `static`) | Q3 C++ output (code is an image), Q53 C++ namespaces | C++, Java | https://www.adda247.com/jobs/wp-content/uploads/2026/06/23153257/IBPS-SO-IT-Officer-Mains-Memory-Based-2022-Held-on-29-January-2023.pdf |
| 2023 cycle (28 Jan 2024) | 1 (Q27 inheritance benefit) | Q2/Q32 Java output, Q7/Q8/Q19 C++ | C++, Java | https://www.adda247.com/jobs/wp-content/uploads/2026/06/23153538/IBPS-SO-IT-Officer-Mains-Memory-Based-2023-Held-on-28-January-2024.pdf |
| 2024 cycle (14 Dec 2024) | 2 (Q11 abstraction, Q14 composition vs aggregation) | Q2 pointers, Q5 endl/setw, Q15 globals (C++) | C++ | https://www.adda247.com/jobs/wp-content/uploads/2026/06/23153527/IBPS-SO-IT-Officer-Mains-Memory-Based-2024-Held-on-14-December-2024-1.pdf |
| 2025 cycle (09 Nov 2025) | 5 (Q20, Q23, Q24, Q26, Q49) | Q22 ClassNotFoundException, Q25 Metaspace, Q48 C++ types | Mostly Java | https://www.adda247.com/jobs/wp-content/uploads/2026/04/27152006/IBPS-SO-IT-Officer-Mains-Memory-Based-2025-Held-on-09-November-2025-1.pdf |

- **Typical wording:** short, one-line concept questions with 5 options (a–e): "In object-oriented programming, what is …", "Which OOP concept …", "What happens if a Java class has no constructors defined?". There is no long code in the OOP questions. The count rises from 1–2 per paper to 5 in 2025, and the 2025 paper is Java-heavy.

### 1.3 SBI SO (Systems / IT)

- **SNIPPET only.** A Mahendras page about the 2023 SBI SO notice lists "programming language C, C++, and OOPS" and Java. Its OOPS part covers classes, abstraction, encapsulation, polymorphism, dynamic binding, aggregation/association, generalization and multiple inheritance. Source: https://mahendras.org/sbi-so
- I opened no official SBI syllabus and found no SBI SO memory-based paper from 2023–2025 with OOP items. **Not verified.**

### 1.4 RBI (Assistant Manager IT / Grade B DEPR-DSIM)

- **Nothing found.** The search turned up no RBI IT-stream syllabus or paper with OOP in it. DEPR and DSIM are economics and statistics streams, so OOP is not expected there. **Not verified.**

### 1.5 NABARD (Grade A / Assistant Manager, IT stream)

- **SNIPPET.** Search results say the earlier nabard.org "Computer/Information Technology" syllabus PDFs list **"Object Oriented Systems"**. I could not open them: https://nabard.org/auth/writereaddata/CareerNotices/0908241332computer-information-technology.pdf and https://www.nabard.org/auth/writereaddata/CareerNotices/2207224632computer-information-technology.pdf both returned 503.
- **SNIPPET.** The 2025-26 nabard.org advertisement found in search (No. 05/Grade A/2025-26) covers only the RDBS, Legal and P&SS streams, not IT: https://www.nabard.org/auth/writereaddata/CareerNotices/0512255230Final%20Advertisement%20Grade%20A%20(RDBS,%20Legal,%20P&SS)%202025%20(1).pdf

### 1.6 SEBI Grade A (IT stream): the clearest official OOP syllabus

- **OFFICIAL, 2025 advertisement**, "Syllabus for Paper 2 of Phase I in Information Technology Stream", row 3:
  > "Programming Concepts (Java /C C++): Program control (iteration, recursion, Functions), Scope of variables, Binding of variables & functions, Parameter passing, Functional and Logic Programming, OOPS Concepts, Inheritance, Class and object, Constructors, Functions, Exception Handling"

  Row 4 (Python / R) includes "Classes and Functions".
- **OFFICIAL, same advertisement**, "Syllabus for Paper 2 of Phase II in Information Technology Stream":

  | Topic | Concepts | Weightage* |
  |---|---|---|
  | Algorithms | Sorting, Searching, Greedy, DP, Backtracking, Divide and Conquer, Pattern Searching | 30 |
  | Data Structure | Array, Linked List, Stack, Queue, Binary Tree, Indexing, BST, Heap, Hashing, Matrix, JSON Objects | 40 |
  | String Manipulation | Length, Substring, Regex, Search | 10 |
  | **Object Oriented Programming** | **"Abstraction, Encapsulation, Polymorphism, Inheritance"** | **20** |

  `*` "Weightages are indicative only". pdftotext lost some table alignment; the four weights add up to 100. Source: https://www.sebi.gov.in/sebi_data/careerfiles/oct-2025/1761782417659.pdf
- **Paper format (OFFICIAL, Phase II document, Feb 2026).** IT Paper 2 is "Stream Specific Questions (MCQ/ Objective type questions) Mix of logic flow completion, debugging, syntax understanding, program dry run outputs, data analysis, etc.", 100 marks, 180 minutes, 40% cut-off.
  - Its **IT sample question 1 is OOP**: "Compile-time polymorphism in C++ is mainly achieved using ___ and ___."
  - Source: https://www.sebi.gov.in/sebi_data/careerfiles/feb-2026/1770879184074.pdf
- **History (OFFICIAL).**
  - In 2020, Paper 2 of Phase II was a coding test with **no OOP row**: Algorithms 40, Data Structure 40, String Manipulation 20, in "C++/JAVA/Python". Source: https://www.sebi.gov.in/sebi_data/careerfiles/oct-2020/1603191363585.pdf
  - In 2024 it was still a coding test: 9 questions, 3.5 hours, languages "C++ (GCC) 9.3, Java 1.8, Python 3.5". Source: https://www.sebi.gov.in/sebi_data/careerfiles/aug-2024/1723631121989.pdf
- **Language:** Phase I names Java, C and C++. Phase II's sample question is C++.

### 1.7 UGC NET Computer Science and Applications (code 87)

- **Syllabus (third-party copy of the NTA syllabus; the official NTA page could not be opened).** In **Unit 3: Programming Languages and Computer Graphics**, the sub-heads are:
  > "Object Oriented Programming: Class, Object, Inheritance, Encapsulation, Abstract Class, Polymorphism"
  > "Programming in C++: Tokens, Variables and Constants, Data types, Operators, Control statements, Functions Parameter Passing, Virtual Functions, Class and Objects, Constructors and Destructors, Overloading, Inheritance, Templates, Exception and Event Handling, Streams and Files Multifile Programs"
  > "Web Programming: HTML, DHTML, XML, Scripting, Java, Servlets, Applets"

  Source: GeeksforGeeks copy, https://www.geeksforgeeks.org/ugc-net-computer-science-and-applications-syllabus/
  - A search snippet of another copy has "Class, Object, Instantiation, …"; the GFG list leaves out "Instantiation".
  - Unit 6 (Software Engineering) also lists "Object-Oriented Design".
- **Question count per paper:** GO's OOP tag pages show the following Part 2 questions:
  - June 2026: 1 (Q10), plus Q41 on C++ data-type sizes (tagged C++, not OOP)
  - Dec 2025: 4–5 (Q12, Q14, Q16, Q17, and Q20 on C++ file modes)
  - June 2025: 1 (Q79)
  - Jan 2025: 1 (Q21)
  - Aug 2024: 3 (Q22, Q23, Q72)
  - Dec 2023: 4 (Q10, Q48, Q79, Q87)

  So it is **about 1–5 per 100-question paper**.
- **Format:** multiple-statement ("Which of the following are TRUE"), Assertion–Reason, Match List-I/List-II, and arrange-in-order. **Language: mainly C++**, with some Java (applets).
- Tag pages:
  - https://gateoverflow.in/tag/object-oriented-programming
  - https://gateoverflow.in/tag/object-oriented-programming?start=30
  - https://gateoverflow.in/tag/object-oriented-programming?start=60
  - https://gateoverflow.in/tag/object-oriented-programming?start=90

### 1.8 ISRO Scientist/Engineer CS, NIELIT, DRDO CEPTAM, others

- **ISRO CSE (GO).**
  - 2026 has 4 OOP-tagged questions: Q19 and Q21 in C++, Q67 and Q72 in Java. Q50 (C++ exceptions) is in the C++ tag.
  - Earlier: 2025 Q27 (C++ `new`), 2018 Q43, 2017 Q41/Q43/Q44, Dec 2017 Q65.
  - ISRO SDSC Scientific Assistant 2024 has 4 Java questions (Q47, Q50–52).
  - So: **1–4 per 80-question paper, C++ and Java.**
  - I did not open isro.gov.in papers. The keys below are GO's copies.
- **NIELIT (GO).** OOP-tagged items appear in Scientist B 2016 (IT: Q1, 3, 24, 46; CS: Q30), 2017 July (IT: Q39, 40), 2021 Dec (Q17, 36, 54, 63), and Scientific Assistant A 2017 and 2020. I opened only 2021 Q54.
- **Others on GO's tag pages:**
  - HPCL IS Officer 2022 (6 C++-tagged items, mostly output questions)
  - KPGCET 2019
  - Uttarakhand Asst. Prof. 2018 (destructor syntax, Java abstract method, multiple inheritance)
- **DRDO CEPTAM:** nothing found. **Not verified.**

---

## 2. PYQ table (checked)

Code checks were run with g++ 14.2 `-std=c++17` and Java 21. For C++ errors I quote the compiler's own text.

| # | Exam, year | Question (short) | Options | Answer | Label | Check result | URL |
|---|---|---|---|---|---|---|---|
| 1 | GATE CSE 2005 | Essential features of an OOP language: I abstraction & encapsulation, II strict typing, III type-safe + subtype rule, IV polymorphism with inheritance | A I,II; B I,IV; C I,II,IV; D I,III,IV | **B** | GO (tagged non-gatecse) | CHECKED (reasoning): dynamically typed OOP languages exist, so II and III are not essential. GeeksforGeeks prints different option labels and a different key; the GO/ExamSide labels are used here | https://gateoverflow.in/1346 |
| 2 | ISRO CSE 2026 Q19 | What makes a C++ class abstract? | private members / ≥1 pure virtual / >2 parents / `Abstract` keyword | **B** (≥1 pure virtual) | GO | CHECKED (code): `Shape s;` gives "cannot declare variable 's' to be of abstract type 'Shape'" | https://gateoverflow.in/559236/isro-cse-2026-question-19 |
| 3 | ISRO CSE 2026 Q21 | Problem solved by `virtual public Base` | slicing / dangling / stack / diamond | **D** (diamond) | GO | CHECKED (code): without `virtual`, `d.x` gives "request for member 'x' is ambiguous"; with `virtual` it prints 7 | https://gateoverflow.in/559234/isro-cse-2026-question-21 |
| 4 | ISRO CSE 2026 Q50 | `throw 20;` caught by `catch(double)` or `catch(...)`? | terminates / compile error / double / ellipsis | **D** (ellipsis) | GO | CHECKED (code): prints `ellipsis`. A catch clause does not convert int to double | https://gateoverflow.in/559205/isro-cse-2026-question-50 |
| 5 | ISRO CSE 2026 Q67 | Why Java is not pure OOP | primitives / static members / relies on main / all | **D** (all) | GO | CHECKED (reasoning): primitives are not objects; static members and the static `main` run with no object | https://gateoverflow.in/559188/isro-cse-2026-question-67 |
| 6 | ISRO CSE 2026 Q72 | final vs finally vs finalize() | A modifier / exception block / deprecated Object cleanup; B, C, D wrong | **A** | GO | CHECKED (code): javac 21 says "finalize() in Object has been deprecated and marked for removal"; the `finally` block ran | https://gateoverflow.in/559183/isro-cse-2026-question-72 |
| 7 | ISRO CSE 2025 Q27 | After `ptr = new int[4];`, which statement may crash the program? | `ptr++` / `ptr+=3` / `ptr[4]=0x16` / `ptr=null` | Site key **C**; a GO comment says the official key is **D** | GO | CHECKED (code): `ptr=null;` does not compile ("'null' was not declared in this scope"), so it cannot crash at run time. `ptr[4]` writes past the end, which is undefined behaviour and may crash. **C is right.** (Dynamic memory, not OOP) | https://gateoverflow.in/496473/isro-cse-2025-question-27 |
| 8 | ISRO CSE 2018 Q43 | `int b(int&)`, `int c(char&)`; calls `b(a(q))`, `a(c(r))`; what is printed? | compile error / 123 / 111 / 322 | ISRO key **D** (322); GO **A** | GO | CHECKED (code): even with the page's typos fixed, the compile fails: "cannot bind non-const lvalue reference of type 'int&' to an rvalue" and "…'char&' to a value of type 'int'". **A is right** | https://gateoverflow.in/213545/isro-cse-2018-question-43 |
| 9 | ISRO CSE 2017 Q41 | Overloaded `square(int*)` and `square(int*,int*)`; `square(&n,&n)` with n=30 | 910 / 920 / 870 / 900 | **C** (870) | GO | CHECKED (code): prints `870` at both -O0 and -O2. But `*x * --(*y)` reads and changes the same object with no order between them, which is undefined behaviour. 870 is the intended answer (overload resolution plus `--` first) | https://gateoverflow.in/128615/isro-cse-2017-question-41 |
| 10 | UGC NET June 2026 Q10 | Constructors: I same name, II return values, III automatic, IV overloadable, V inherited | I–IV / I,III,IV / II–IV / III–V | **B** (I, III, IV) | GO | CHECKED (code): a return type gives "return type specification for constructor invalid"; `D1 d(5)` without `using Base::Base` gives "no matching function". C++11 `using Base::Base` can bring them in | https://gateoverflow.in/544472/ugc-net-cse-june-2026-part-2-question-10 |
| 11 | UGC NET June 2026 Q41 | Order char, int, float, double by size | II,I,III,IV / I,II,IV,III / IV,III,II,I / I,II,III,IV | **D** | GO | CHECKED (code): sizes 1,4,4,8 on g++ 14 x64. The sizes are implementation-defined. (C++ basics, not OOP) | https://gateoverflow.in/544440/ugc-net-cse-june-2026-part-2-question-41 |
| 12 | UGC NET Dec 2025 Q12 | NOT true about constructors | copy ctor on create+init / no return type / can be virtual / not inherited | **C** | GO | CHECKED (code): "constructors cannot be declared 'virtual'" | https://gateoverflow.in/529359/ugc-net-cse-december-2025-part-2-question-12 |
| 13 | UGC NET Dec 2025 Q14 | A: an object can be built from a class with a pure virtual function. R: such a class is abstract | A–R standard 4 options | **D** (A false, R true) | GO | CHECKED (code): same abstract-type error as row 2 | https://gateoverflow.in/529357/ugc-net-cse-december-2025-part-2-question-14 |
| 14 | UGC NET Dec 2025 Q16 | Order of applet life-cycle methods: start, paint, init, stop | I,II,III,IV / III,I,II,IV / … | **B** (init, start, paint, stop) | GO | Source's answer, not checked by running (JDK 21 has no applet viewer). javac 21 confirms "Applet in java.applet has been deprecated and marked for removal" | https://gateoverflow.in/529355/ugc-net-cse-december-2025-part-2-question-16 |
| 15 | UGC NET Dec 2025 Q17 | True statements: I `++` can be made to decrement, II constructor must be public, III sizeof = data + functions, IV static is shared, V `this` holds the object's address | I,II,III / II,III,V / I,IV,V / II,IV,V | **C** (I, IV, V) | GO | CHECKED (code): `++` overloaded to decrement compiles (n: 10 → 9); a private constructor compiles (singleton); `sizeof(Counter)=4` with one int and several member functions (the static member is not counted either); static count is 2 across 2 objects; `this==&c` is 1 | https://gateoverflow.in/529354/ugc-net-cse-december-2025-part-2-question-17 |
| 16 | UGC NET Dec 2025 Q20 | Match ios::ate, ios::in, ios::nocreate, ios::noreplace with their meanings | 4 match sets | **Option 4** (A-I, B-III, C-IV, D-II) | GO | Partly CHECKED. ate and in are standard. nocreate and noreplace come from pre-standard C++: g++ 14 says "'nocreate' is not a member of 'std::ios'". The meanings of C and D are the source's answer, not checked | https://gateoverflow.in/529351/ugc-net-cse-december-2025-part-2-question-20 |
| 17 | UGC NET June 2025 Q79 | Match overloading, early binding, overriding, late binding with I slow/run time, II fast/compile time, III compile-time poly, IV run-time poly | 1: A-III,B-II,C-I,D-IV; 2: A-IV,B-II,C-III,D-I; 3: A-III,B-I,C-IV,D-II; 4: A-IV,B-I,C-III,D-II | GO page unclear (a bare "B" and an answer saying "A") | GO | CHECKED (reasoning plus Java demo). A-III and B-II are certain, and only option 1 has both. **Option 1 (A)**: overriding is resolved at run time (I), late binding gives run-time polymorphism (IV). Binding.java prints `f(Animal)` (overload chosen by static type) and `Dog.speak` (override chosen by object) | https://gateoverflow.in/486061/ugc-net-cse-june-2025-part-2-question-79 |
| 18 | UGC NET Jan 2025 Q21 | NOT true: static member shared / friend called without an object / `::` can be overloaded / virtual base removes duplication | — | **C** | GO | CHECKED (code): `operator::` fails ("expected type-specifier before '::'"); a friend called as `peek(b)` prints 42 | https://gateoverflow.in/485968/ugc-net-cse-january-2025-part-2-question-21 |
| 19 | UGC NET Aug 2024 Q72 | TRUE about constructors: a overloadable, b no return type, c must be friend, d called at destruction | b,c,d / b,c / a,b,c / a,b | **D** (a, b) | GO | CHECKED (code): see rows 10 and 12 | https://gateoverflow.in/485375/ugc-net-cse-august-2024-part-2-question-72 |
| 20 | UGC NET Dec 2023 Q10 | TRUE: virtual functions don't give polymorphism / don't allow derived calls through a base pointer / can never build an object of a class with a pure virtual function / pure virtual can never have a body | — | **C** | GO | CHECKED (code): a pure virtual function **with a body** compiles and runs ("pure virtual body runs"), so option 4 is false; instantiation fails, so 3 is true | https://gateoverflow.in/485275/ugc-net-cse-december-2023-part-2-question-10 |
| 21 | UGC NET Dec 2023 Q48 | CORRECT: I automatic, II no return type, III not inherited (base callable), IV can be virtual | I,II,IV / I,II,III / II,III,IV / I,III,IV | **B** (I, II, III) | GO | CHECKED (code): rows 10 and 12 | https://gateoverflow.in/485236/ugc-net-cse-december-2023-part-2-question-48 |
| 22 | UGC NET Nov 2017 Q14 | NOT correct for a virtual function | must be public / can be static / accessed through pointers / defined in base | **B** | GO | CHECKED (code): "member 'f' cannot be declared both 'virtual' and 'static'". Also, a **private** virtual function compiles and still dispatches (prints `Derived::step`), so option 1 is also not strictly true. B is the clear compile-error answer | https://gateoverflow.in/166248/ugc-net-cse-november-2017-part-2-question-14 |
| 23 | UGC NET Dec 2008 Q27 | A copy constructor is invoked when | function returns by value / argument passed by value / returns by reference / none | GO answer: **2** (written as "ans B") | GO | CHECKED (code): pass by value always prints `copy-ctor`. Return by value printed nothing because the copy is elided (it only shows with `-fno-elide-constructors` in C++11). Return by reference prints nothing. **2 is the safe answer** | https://gateoverflow.in/155188/ugc-net-cse-december-2008-part-2-question-27 |
| 24 | NIELIT Sci-B Dec 2021 Q54 | Which operator cannot be overloaded? | `++` / `::` / `~` / `()` | **B** (`::`) | GO | CHECKED (code): `++`, `~` and `()` overloads compile and run (`-2 20`); `::` cannot (row 18) | https://gateoverflow.in/378709/nielit-2021-dec-scientist-b-section-b-54 |
| 25 | SEBI Gr A 2025 (Phase II sample) | Compile-time polymorphism in C++ comes from ___ and ___ | inheritance;pointers / virtual;inheritance / function overloading;operator overloading / dynamic binding;base ref / ctors;dtors | **(3)** | OFFICIAL (no key printed) | CHECKED (code): `add(int,int)`, `add(double,double)` and `V+V` are resolved at compile time and print `5 3.5 9` | https://www.sebi.gov.in/sebi_data/careerfiles/feb-2026/1770879184074.pdf |
| 26 | IBPS SO CRP SPL-XIV (2024) handout sample | "Public data can be accessed …" | only base / base and derived / none / only derived / other | **(2)** | OFFICIAL (no key printed) | CHECKED (code): a public member is used from outside and from the derived class (`pub from outside=1 from derived=1`). (2) is the best option; public data can also be used from outside | IBPS handout (Bankersadda copy, URL in §1.2) |
| 27 | IBPS SO 2022 cycle Q17 | One type defined based on another type | Inheritance / Class / Object / Polymorphism / Encapsulation | **(a)** | MEMORY-BASED | CHECKED (reasoning) | Adda247 2022 PDF (§1.2) |
| 28 | IBPS SO 2022 cycle Q49 | Java keyword for class-level members usable without an instance | final / static / transient / volatile / synchronized | **(b)** | MEMORY-BASED | CHECKED (code): `Counter.get()` with no instance prints 2 | Adda247 2022 PDF |
| 29 | IBPS SO 2023 cycle Q27 | Most basic benefit of inheritance | speed / readability / reusability / debugging / memory | **(c)** | MEMORY-BASED | CHECKED (reasoning) | Adda247 2023 PDF |
| 30 | IBPS SO 2024 cycle Q11 | Hiding implementation, exposing only needed functions | Inheritance / Abstraction / Encapsulation / Polymorphism / Overloading | **(b)** | MEMORY-BASED | CHECKED (reasoning). Textbook definition of abstraction. **Trap:** encapsulation = bundling data with methods and restricting access | Adda247 2024 PDF |
| 31 | IBPS SO 2024 cycle Q14 | Composition vs aggregation | … | **(b)** child's life depends on the parent | MEMORY-BASED | CHECKED (reasoning) | Adda247 2024 PDF |
| 32 | IBPS SO 2025 cycle Q20 | Java class with no constructors | error / default added / parameterized added / no `new` / static only | **(b)** | MEMORY-BASED | CHECKED (code): `new NoCtor()` works (prints 0). With only `OnlyParam(int)` declared, `new OnlyParam()` fails: "constructor OnlyParam … cannot be applied" | Adda247 2025 PDF |
| 33 | IBPS SO 2025 cycle Q22 | Exception when a class is not found at run time | NPE / ClassNotFoundException / IOException / ArithmeticException / NoClassDefFoundError | **(b)** | MEMORY-BASED | CHECKED (code): `Class.forName("no.such.Klass")` throws `java.lang.ClassNotFoundException` | Adda247 2025 PDF |
| 34 | IBPS SO 2025 cycle Q23 | Method binding in Java | … | **(c)** static binding is faster; dynamic binding does not apply to overloading | MEMORY-BASED | CHECKED (code): Binding.java (row 17) | Adda247 2025 PDF |
| 35 | IBPS SO 2025 cycle Q24 | A subclass inherits all base members except | public / protected / private / static / friend functions | **(c)** | MEMORY-BASED | CHECKED (code). Java: "secret has private access in Base", and JLS says private members are not inherited, so (c) is right for Java. **C++ caveat:** private members are still in the derived object (`sizeof(Base)=16 = sizeof(Derived)`), only not accessible. Friend functions are not members, and friendship is not inherited (a friend of Base cannot see Derived's privates: "'int Derived::mine' is private") | Adda247 2025 PDF |
| 36 | IBPS SO 2025 cycle Q25 | Java 8+ memory area for class metadata | Stack / Heap / Metaspace / PermGen / none | **(c)** | MEMORY-BASED | CHECKED (code): Java 21 has `MaxMetaspaceSize`; `-XX:MaxPermSize` gives "Unrecognized VM option" | Adda247 2025 PDF |
| 37 | IBPS SO 2025 cycle Q26 | C++ `this` points to | base class / null / current object / static member / class name | **(c)** | MEMORY-BASED | CHECKED (code): `this==&c` is 1; `p.setX(4).setX(9)` chains to 9 | Adda247 2025 PDF |
| 38 | IBPS SO 2025 cycle Q49 | Correct definition of a class | instance / type with properties and behaviours / functions only / signatures only / variable holder | **(b)** | MEMORY-BASED | CHECKED (reasoning) | Adda247 2025 PDF |

**Totals.** 38 PYQs recorded. 28 were checked by compiling or running code, 8 by reasoning only, 1 was not checked (row 14), and 1 was partly checked (row 16).

**Source keys that are wrong or unclear:**
- Row 7: the reported official key D is wrong; C is right.
- Row 8: the ISRO key D is wrong; A is right.
- Row 17: GO's key is unclear; option 1 is right.
- Row 9: undefined behaviour inside an exam question.
- Rows 22, 23 and 35: the key is the best option, but another option is also arguable or language-dependent.

---

## 3. Topic frequency (38 PYQs above; a question counts for every topic it tests)

| Rank | Topic | Count | Rows | Main language |
|---|---|---|---|---|
| 1 | **Constructors** (properties, no return type, not virtual, not inherited, default ctor, copy ctor, private ctor) | 7 | 10, 12, 15, 19, 21, 23, 32 | C++ (Java in IBPS) |
| 2 | **Inheritance** (meaning, benefit, what is inherited, diamond / virtual base) | 6 | 1, 3, 18, 27, 29, 35 | C++, Java |
| 3 | **Polymorphism and binding** (overloading vs overriding, early vs late, compile time vs run time) | 5 | 1, 9, 17, 25, 34 | C++, Java |
| 3 | **Core definitions** (OOP features, class, abstraction vs encapsulation, composition vs aggregation, pure OOP) | 5 | 1, 5, 30, 31, 38 | language-neutral |
| 5 | **Virtual functions / pure virtual / abstract class** | 4 | 2, 13, 20, 22 | C++ |
| 5 | **static members, `this`, friend** | 4 | 15, 18, 28, 37 | C++, Java |
| 5 | Java specifics (final/finally/finalize, applets, Metaspace, ClassNotFound) | 4 | 6, 14, 33, 36 | Java |
| 5 | C++ odds and ends (references and rvalues, file modes, `new` out of bounds, type sizes) | 4 | 7, 8, 11, 16 | C++ |
| 9 | **Operator overloading** (which operators cannot be overloaded; what an overload may do) | 3 | 15, 18, 24 | C++ |
| 10 | **Access specifiers** (public/private/protected, private in a derived class) | 2 | 26, 35 | C++, Java |
| 10 | **Exceptions** (catch matching, finally) | 2 | 4, 6 | C++, Java |

**What this means for the course:**
- Govt exams ask most about **constructors, inheritance, polymorphism/binding, core definitions and virtual/abstract**. Most of these are "which statement is true or false" questions, not long programs.
- UGC NET, ISRO and NIELIT ask in **C++**; IBPS 2025 moved to **Java**. The course should show both, side by side, for the same idea.

---

## 4. Typical MCQ patterns (placement tests and govt exams), with one checked example each

Placement online tests (Indiabix/Sanfoundry style) use the same patterns. The Indiabix "Constructors and Destructors" page I opened has concept and error-finding items: "A constructor that accepts ___ parameters is called the default constructor", "a class has parameterized constructors but no default constructor; what happens?", "Can a class have a virtual destructor?", "destructor preceded by ___". Source: https://www.indiabix.com/cpp-programming/constructors-and-destructors/ (the answer keys did not load in the fetch). Every output below is the real output of my programs (g++ 14, Java 21).

| # | Pattern | Example (short) | Checked output / result |
|---|---|---|---|
| P1 | **Constructor/destructor order in inheritance** | `struct A{A(){cout<<"A ";}~A(){cout<<"~A ";}}; struct B:A{…}; struct C:B{…}; int main(){ C obj; cout<<"\| "; }` | `A B C \| ~C ~B ~A` (base built first, destroyed last) |
| P2 | **Virtual vs non-virtual call through a base pointer** | `Base* p=&d; p->show(); p->vshow();` (only `vshow` is virtual) | `Base::show Derived::vshow` |
| P3 | **Virtual destructor** | `Base* p = new Derived; delete p;` with `virtual ~Base()` | `~Derived ~Base`. Without `virtual` this is undefined behaviour, and usually only `~Base` runs |
| P4 | **Overload resolution / ambiguity** | `f(int)`, `f(float)`, call `f(5.0)` | Compile error: "call of overloaded 'f(double)' is ambiguous". With `f(int)`, `f(double)`, `f(char)`: `f('A') f(3.0f) f(true)` prints `char double int` |
| P5 | **Static data member shared by all objects** | `static int n; Obj(){++n;} ~Obj(){--n;}`; `Obj a,b; { Obj c; print } print` | `3 2` |
| P6 | **Access specifiers** | `Acc a; return a.pv;` (pv is private); a derived class uses protected `pt` | Compile error: "'int Acc::pv' is private within this context"; the protected use in the derived class compiles |
| P7 | **Abstract class instantiation** | C++ `Shape s;` with a pure virtual function; Java `new Shape()` on an abstract class | C++: "cannot declare variable 's' to be of abstract type"; Java: "Shape is abstract; cannot be instantiated" |
| P8 | **Diamond / virtual base and who constructs it** | `B: virtual A`, `C: virtual A`, `D: B, C`, with `D():A(3)` and B, C passing A(1), A(2) | `A(3) B C D` (the most-derived class builds the virtual base once); without `virtual`, `d.x` is ambiguous |
| P9 | **Copy constructor vs assignment count** | `T b = a; T c; c = a; take(a);` | `copy assign copy` (`T b = a` is copy construction, not assignment) |
| P10 | **Operators that cannot be overloaded** | overload `::`; overload `++`, `~`, `()` | `::` gives a compile error; the others run (`-2 20`) |
| P11 | **Object slicing** | `void byVal(Base b)` and `void byRef(const Base& b)`, both called with a Derived | `Base Derived` (by value cuts the object down to Base) |
| P12 | **Default argument with a virtual function** (tricky) | `Base::f(int x=1)`, `Derived::f(int x=2)`, `Base* p=&d; p->f();` | `Derived 1` (body chosen at run time, default argument taken from the static type) |
| P13 | **Virtual call inside a constructor** | `Base(){ hello(); }`, with `hello` virtual and overridden in Derived; `Derived d;` | `Base::hello` (inside a constructor, the object is still a Base) |
| P14 | **sizeof empty class / class with a vptr** | `sizeof(Empty)`, `sizeof(WithVirtual)` | `1 8` on g++ x64 (implementation-defined; options usually expect 1 for an empty class) |
| P15 | **Java: static method hiding vs overriding vs field hiding** | `P r = new Q(); r.who(); r.me(); print(r.x);` (`who` static, `me` instance, `x` field in both) | `P.who`, `Q.me`, `10` |
| P16 | **Java: constructor chaining** | `A(){print A} B extends A, C extends B; new C()` | `A B C` |
| P17 | **Java: overload choice with widening, boxing and varargs** | `m(long)`, `m(Integer)`, `m(int...)`, call `m(5)` | `long` (widening wins over boxing, and boxing over varargs) |

---

## 5. Failed pages

| URL | Result |
|---|---|
| https://ugcnet.nta.nic.in/syllabus/ | 403 in WebFetch, 404 with curl |
| https://ugcnet.nta.nic.in/sitemap/ and /information-bulletin/ | Opened, but no link to the syllabus for subject 87 found |
| https://nabard.org/auth/writereaddata/CareerNotices/0908241332computer-information-technology.pdf | 503 (also with www.) |
| https://www.nabard.org/auth/writereaddata/CareerNotices/2207224632computer-information-technology.pdf | 503 |
| https://www.sanfoundry.com/java-questions-answers-method-overriding/ | 403 |
| https://www.indiabix.com/cpp-programming/constructors-and-destructors/ | Opened, but the answer keys did not load |
| SEBI 2022 handouts (https://www.sebi.gov.in/sebi_data/careerfiles/mar-2022/1647420772278.pdf, …/mar-2022/1646729559300.pdf, …/sep-2022/1663228785415.pdf, …/aug-2022/1660128182718.pdf) | Opened; no OOP syllabus row in them (they are handouts and exam notices) |
| Adda247 IBPS PDFs: questions whose code is an image (2022 Q3/Q55, 2023 Q2/Q32) | Text not readable; left out |
| Not attempted / nothing found | RBI IT syllabus, SBI SO official syllabus, DRDO CEPTAM papers, isro.gov.in official papers, GO tag pages from start=120 on |

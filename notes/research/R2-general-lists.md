# R2: OOP interview questions, ranked by how often popular lists ask them

Course: OOP Visual Guide. Reader: 2026 B.Tech CSE graduate, fresher software-engineer interviews in India. Purpose: decide which questions the lessons must answer and what to cut.

## 0. Method and limits

- **Date of research:** 2026-12-29.
- **Searches:** 23 web searches (one per publisher or language list, plus retries with domain filters).
- **Pages:** 26 URLs opened and read (25 lists: 16 general, 4 Java, 3 C++, 2 Python; Tpoint Tech's Core Java list spans 2 URLs). 11 URLs failed (section 1.2). 18 publishers in all.
- **How headings were taken:** each page was opened with a fetch tool and asked for every question heading word for word with the page's own numbers. The fetch tool is a small reading model, so a heading may be slightly misquoted; numbers and counts come from what it returned. Nothing was taken from search snippets (those are listed in 1.4, marked SNIPPET, and not counted).
- **Normalising:** headings were mapped by hand to canonical questions (section 2). One heading can map to two canonicals (for example "advantages and disadvantages of OOP" counts for both). "Give a real-life example of X" and "write code that shows X" count as X. "What is polymorphism and its types?" counts for both "What is polymorphism?" and "compile-time vs runtime polymorphism".
- **Counting:** a page counts once per canonical question, however often it asks it. Publisher counts merge pages of one publisher (GeeksforGeeks has 4 lists, Tpoint Tech 2, Hackr.io 2, Unstop 2, upGrad 2). In the 16 general lists every publisher has exactly one page, so general pages = general publishers.
- **Separate counts:** general lists (G01-G16) drive the master ranking. Java (J01-J04), C++ (C01-C03) and Python (P01-P02) are counted separately in section 4, and added in the "All lists" columns.
- **Included:** numbered questions, scenario questions, coding tasks, FAQ entries that ask a concept. **Excluded:** MCQ / quiz items (Guru99 15, SoftwareTestingHelp 20), FAQ entries about preparation, behavioural questions.
- **Headings left unmapped (unique, no concept match):** G09 Q42-Q46 (OOP in AI/ML frameworks), G09 F1, F2, F11, F12; G10 Q30, Q56, S2, S5, S6, S7; G11 Q36 (predefined methods in Java); G13 Q19 (JavaScript closures); G14 Q30, Q78; G15 Q2 ("Tell us about yourself"); J01 Q9 ("Explain public static void main(String args[]) in Java."), Q93 (inheritance in C++ vs Java), Q138 ("Can you use any class as a Map key?"); J02 Q64 (why no pointers in Java); J04 Q5.4; C01 Q32-Q34 (new/malloc/delete), Q60, Q63; C02 Q49.

**Limits**

1. **InterviewBit is read from a copy.** All three live InterviewBit URLs returned 403. G02 is InterviewBit's own PDF (pages marked "(c) Copyright by Interviewbit"), uploaded to SlideShare; its file names suggest July 2022. The live page is likely longer (see 1.4).
2. **Long Java pages were cut off.** J01 (GeeksforGeeks Java) was readable up to Q206 of "200+". J02 (Tpoint Tech Core Java) was read for Q1-Q180 of 300; Set 3 (Q181-300) was not opened. For J01 and J02 only OOP-related headings were used.
3. **Blocked or missing:** Naukri Code360 (Coding Ninjas) and Great Learning blocked automated reading (403); Codecademy returned 503. No OOP list was found for Scaler (InterviewBit is Scaler's site), educative or Programiz.
4. **Copying.** Several lists copy each other (1.3). The ranking counts every page anyway, as the brief asks; questions whose count is raised by copying are marked `[copy]` in section 2.
5. **Small language samples.** 4 Java, 3 C++, 2 Python lists: language top-15 rankings have many ties.
6. **Interview frequency is not measured here.** These are published lists, not reports of real interviews.

## 1. Pages

### 1.1 Pages opened (25 lists, 26 URLs, 18 publishers)

| Code | Publisher | Title (as shown) | URL | Questions | Date shown |
|---|---|---|---|---|---|
| G01 | GeeksforGeeks | OOP Interview Questions and Answers - GeeksforGeeks | https://www.geeksforgeeks.org/oops-interview-questions/ | 29 | Last Updated 17 Aug 2026 |
| G02 | InterviewBit (PDF copy on SlideShare) | OOPs-Interview-Questions.pdf (marked "(c) Copyright by Interviewbit") | https://www.slideshare.net/slideshow/oopsinterviewquestionspdf/252153572 | 46 (40 theory + 6 output) | none shown; file names suggest Jul 2022 (inference) |
| G03 | Tpoint Tech (ex-javatpoint) | Top 40 OOPs Interview Questions and Answers (2026) - Tpoint Tech | https://www.tpointtech.com/oops-interview-questions | 40 | Last Updated 10 Apr 2026 |
| G04 | Simplilearn | OOPs Interview Questions and Answers 2027 | https://www.simplilearn.com/tutorials/java-tutorial/oops-interview-questions | 52 (17 basic B1-B17 + 35 advanced A1-A35) | Last updated Oct 23, 2026 |
| G05 | Unstop | Top 50 OOPs Interview Questions With Answers 2026 | https://unstop.com/blog/oops-interview-questions | 50 | none (copyright 2026) |
| G06 | Indeed India | Top 50 OOPs Interview Questions (With Example Answers) / Indeed.com India | https://in.indeed.com/career-advice/interviewing/oops-interview-questions | 50 (40 unnumbered L1-L40 + 10 numbered E1-E10) | none; page says "over 1 year old" |
| G07 | Edureka | Top 50 OOPs Interview Questions and Answers in 2025 | https://www.edureka.co/blog/interview-questions/oops-interview-questions/ | 50 | Last updated Dec 06, 2024 |
| G08 | PrepInsta | Top 50+ OOPS Interview Questions and Answers(2025) / PrepInsta | https://prepinsta.com/?p=1279591 | 50 | June 23, 2025 |
| G09 | GUVI | Top 45+ Object Oriented Programming Interview Questions and Answers in 2026 | https://www.guvi.in/blog/object-oriented-programming-interview-questions-and-answers/ | 60 (48 body + 12 FAQ F1-F12) | Sep 28, 2026 |
| G10 | Guru99 | 50+ OOPs Interview Questions and Answers (2026) | https://www.guru99.com/oops-interview-questions.html | 70 counted (60 main + 10 scenario S1-S10); 15 quiz items not counted | dateModified 2026-12-22 (structured data) |
| G11 | Hackr.io | 50+ OOP Interview Questions and Answers in 2026 | https://hackr.io/blog/oop-interview-questions | 58 | 30 Jan, 2025 |
| G12 | SoftwareTestingHelp | Top 30+ OOPS Interview Questions And Answers With Examples | https://www.softwaretestinghelp.com/oops-interview-questions-and-answers/ | 31 (+20 quiz, not counted) | Updated February 2, 2026 |
| G13 | Final Round AI | 25 Most Common OOPs Interview Questions You Need to Know | https://www.finalroundai.com/blog/oops-interview-questions | 25 | none shown |
| G14 | DataCamp | Top Object-Oriented Programming Interview Questions and Answers | https://www.datacamp.com/blog/oop-interview-questions | 80 (+5 unnumbered FAQ, not counted) | Published 2026-09-08 (structured data) |
| G15 | Coursera (India) | OOPs interview questions and How to Answer Them / Coursera | https://www.coursera.org/in/articles/oops-interview-questions | 11 (unnumbered; numbered Q2-Q12 here in page order; Q2 is an HR question) | Updated on Oct 7, 2024 |
| G16 | upGrad | Top 40 OOPs Interview Questions & Answers for Freshers & Experts | https://www.upgrad.com/blog/oops-interview-questions-answers-for-freshers-experienced/ | 40 | Updated on Jul 07, 2026 |
| J01 | GeeksforGeeks | Java Interview Questions and Answers - GeeksforGeeks | https://www.geeksforgeeks.org/java/oops-interview-questions-java-programming/ | 206 visible (page claims 200+); ~110 OOP-related used | Last Updated 21 Aug 2026 |
| J02 | Tpoint Tech (ex-javatpoint) | 300+ Core Java Interview Questions and Answers (2026) + Set 2 (two URLs, one list) | https://www.tpointtech.com/corejava-interview-questions and https://www.tpointtech.com/corejava-interview-questions-2 | Q1-Q180 read (300 claimed); OOP-related only used | Last Updated 10 Jun 2026 / 31 Mar 2026 |
| J03 | upGrad | Top 23+ Java OOPs Interview Questions and Answers For 2026 | https://www.upgrad.com/blog/top-java-oops-interview-questions/ | 35 (24 body in 4 sections of 6: B,I,A,C + 11 FAQ F1-F11) | Updated on Jun 30, 2026 |
| J04 | HowToDoInJava | Java OOP Interview Questions and Answers With Examples | https://howtodoinjava.com/interview-questions/java-oop-interview-questions/ | 30 | October 29, 2026 |
| C01 | GeeksforGeeks | C++ Interview Questions and Answers - GeeksforGeeks | https://www.geeksforgeeks.org/interview-prep/oops-interview-questions-c-programming/ | 77 (OOP-related subset used) | Last Updated 10 Aug 2026 |
| C02 | Unstop | 51 C++ Interview Questions For Freshers & Experienced (With Answers) | https://unstop.com/blog/cpp-interview-questions | 53 (31 OOP-related) | none (copyright 2026) |
| C03 | Hackr.io | Top 40 C++ Interview Questions and Answers in 2026 [Updated] | https://hackr.io/blog/cpp-interview-questions | 40 (24 OOP-related) | 30 Jan, 2025 |
| P01 | GeeksforGeeks | Python OOP Interview question - GeeksforGeeks | https://www.geeksforgeeks.org/python/python-oops-interview-question/ | 28 | Last Updated 27 Aug 2025 |
| P02 | PYnative | Top 35+ Python OOP Interview Questions & Answers - PYnative | https://pynative.com/python-oop-interview-questions/ | 38 (28 numbered + 6 output + 4 coding) | Updated on: December 22, 2026 |

Section prefixes used in question numbers: G04 `B` = basic, `A` = advanced; G06 `L` = 40-question list, `E` = example-answer list; G09 `F` = FAQ; G10 `S` = scenario section; G15 has no numbers (page order Q2-Q12); J03 `B` beginner, `I` intermediate, `A` advanced scenario, `C` coding, `F` FAQ (each numbered 1-6 or 1-11); J04 uses the page's section numbers (1.1, 2.3 ...); C02 uses the page's `Q` numbers; P02 `T` = tricky output, `CQ` = coding question.

### 1.2 Failed pages (not counted)

| URL | Result | How the URL was found |
|---|---|---|
| https://www.interviewbit.com/oops-interview-questions/ | 403 Forbidden | search result |
| https://www.interviewbit.com/oops-interview-questions/amp/ | 403 Forbidden | search result |
| https://interviewbit.com/oops-interview-questions | 403 Forbidden | search result |
| https://www.naukri.com/code360/library/commonly-asked-oops-interview-questions | 403 Forbidden | search result |
| https://www.naukri.com/code360/library/oops-interview-questions | 403 Forbidden | search result |
| https://www.mygreatlearning.com/blog/oops-interview-questions | 403 Forbidden | search result |
| https://www.codecademy.com/resources/blog/oops-interview-questions | 503 Service Unavailable | search result |
| https://flexiple.com/oops/interview-questions | 404 Not Found | search result |
| https://career.guru99.com/top-50-oops | 404 Not Found | search result (the live Guru99 page G10 was opened instead) |
| https://www.geeksforgeeks.org/java/java-oops-interview-questions/ | 404 Not Found | URL tried by pattern, not from search (J01 was found by search instead) |
| https://www.tpointtech.com/java-oops-interview-questions | 404 Not Found | URL tried by pattern, not from search (J02 was found by search instead) |

### 1.3 Copying between lists (identical or near-identical wording)

| Cluster | Evidence (page and question numbers) | Effect |
|---|---|---|
| **InterviewBit -> Simplilearn** | 32 of Simplilearn's 52 headings match InterviewBit's in wording and order: G04 B11-B17 = G02 Q1, Q3-Q8 (e.g. "What is meant by the term OOPs?", "What are some other programming paradigms other than OOPs?"); G04 A11-A35 = 25 of G02 Q9-Q40, same order (e.g. "How much memory does a class occupy?", "Define a superclass?", "What is meant by static polymorphism?", "Can we run a Java application without implementing the OOPs concept?"). | Simplilearn adds almost no independent signal. It also shares G03 Q34 word for word (G04 A9 "What is the difference between a base class and a superclass?"). |
| **InterviewBit -> GeeksforGeeks, PrepInsta** | Identical: G01 Q15 = G02 Q35 ("How is an abstract class different from an interface?"); G01 Q16 = G02 Q17; G01 Q17 = G02 Q18; G01 Q20 = G02 Q20 ("What are the various types of constructors in C++?"). G08 Q2 = G02 Q2 ("What is the need for OOPs?"); G08 Q25 = G02 Q33 ("How is data abstraction accomplished?"); G08 Q26 = G02 Q40. | "Class memory", "objects always necessary?", "Java without OOP?" counts come mostly from this one source. |
| **InterviewBit wording, reworded** | G11 Q27 "Does the class consume memory space?", Q30 "Do you always have to create objects from a class?"; G05 Q7 "Should the objects mandatorily be always created from the class?"; G06 L25 "Can you create an application in Java without the implementation of object-oriented programming concepts?"; G06 L25-L40 reword G02 Q21-Q40 in roughly reverse order (L27 garbage collector = Q39, L28-L29 exceptions = Q37-Q38, L30/L33 access specifiers = Q36, L31 data abstraction = Q33, L32/L34 static and dynamic polymorphism = Q30-Q31, L35-L36 subclass and superclass = Q27-Q28, L37-L38 inheritance limits and types = Q25-Q26, L39 destructor = Q22, L40 copy constructor = Q21). | Same. |
| **Tpoint Tech -> Hackr.io, Coursera** | G03 Q15 "What are the rules for creating a constructor?" = G15 Q12 (identical), ~ G11 Q42; G03 Q23 ~ G11 Q43 (copy constructor vs assignment operator); G03 Q36 ~ G11 Q44 (levels of data abstraction); G03 Q37 ~ G11 Q29, G15 Q11 (types of variables); G03 Q29 ~ G11 Q47 (operators that cannot be overloaded); G03 Q38-Q39 ~ G11 Q45-Q46 (overload constructor, overload main); G03 Q2 ~ G15 Q7 (name widely used OOP languages). | Constructor rules, variable types, abstraction levels, copy constructor vs assignment are raised. |
| **Edureka -> Unstop, PrepInsta** | G05 Q16-Q29 reword G07's run (hierarchical, multiple vs multilevel, hybrid, subclass, superclass, garbage collection, finalize, finally, try-catch, exception, error vs exception, final variable). G08 Q15 = G07 Q8 identical ("Can you call the base class method without creating an instance?"); G04 B8 near-identical. | finalize / finally / try-catch / hybrid / hierarchical counts are raised. |
| **GeeksforGeeks Java <-> Tpoint Tech Core Java** (javatpoint wording) | Identical: J01 Q63 = J02 Q25; J01 Q76-Q78 = J02 Q28, Q29, Q34; J01 Q80 = J02 Q35; J01 Q105 = J02 Q79; J01 Q106 = J02 Q81; J01 Q109 = J02 Q83; J01 Q110 = J02 Q84 ("Can we change the scope of the overridden method in the subclass?"); J01 Q111 = J02 Q85; J01 Q112 = J02 Q87 ("Can you have virtual functions in Java?"); J01 Q160 = J02 Q135. J01 Q69 = J02 Q26 ("initial value of an object reference ... instance variable"); J01 Q73 = J02 Q56 ("advantages of passing this into a method instead of the current class object itself"). | Java "trick" questions (override scope, throws clause, virtual in Java) rest on one source. |

### 1.4 Search snippets seen but not counted

- **SNIPPET (unverified):** InterviewBit live page title "Top 80+ OOPs Important Interview Questions and Answers (updated + 2026)", "last updated Jun 02, 2026"; snippets mention MRO with C3 linearisation. Page blocked (403), so its live question list could not be read.
- **SNIPPET (unverified):** GeeksforGeeks OOP page listed in search as "30 OOPs Interview Questions and Answers [2025 Updated]"; the opened page (G01) showed 29 questions and a different title.
- **SNIPPET (unverified):** Naukri Code360 OOPs list mentions the four pillars and types of variables; Naukri Code360 Java OOPs list "Last Updated: Jul 24, 2025". Both blocked.
- **SNIPPET (unverified):** Great Learning "Top 70 OOPs Interview Questions and Answers 2025"; Codecademy "13 common OOPs interview questions"; Indeed UK "38 common OOPs interview questions", Indeed Singapore "36 OOP Interview Questions" (same publisher as G06, not opened).

## 2. Master ranking (general OOP lists G01-G16)

Sorted by number of the 16 general lists that ask the question, then by publishers across all 25 lists. Each general publisher has one general page, so pages = publishers for G. "All lists" adds the 9 language lists (J/C/P); there GeeksforGeeks, Tpoint Tech, Hackr.io, Unstop and upGrad have more than one page, so publishers < pages. `Q` = page's own number; `B/A`, `L/E`, `S`, `F`, `I`, `C` = section prefixes explained in the page table. `[copy]` marks questions whose count is raised by lists copying each other's wording (see section 1.3); read those counts as lower in practice.

| # | Canonical question | General pages (of 16) | General publishers | All lists: pages (of 25) / publishers (of 18) | Page codes with question numbers (general lists) | Sample wording |
|---|---|---|---|---|---|---|
| 1 | Main features / four pillars of OOP | 15 | 15 | 23 / 17 | G01 Q5; G02 Q6; G03 Q4; G04 B15; G05 Q2; G06 E2; G07 Q4; G09 Q3; G10 Q2,S1; G11 Q3; G12 Q22; G13 Q1,Q2; G14 Q5; G15 Q5; G16 Q2 | G03 Q4: "What are the four main features of OOPs?" |
| 2 | Access specifiers / modifiers (public, private, protected; significance; default) | 14 | 14 | 22 / 16 | G01 Q10; G02 Q36; G03 Q13; G04 B5,A10,A31; G05 Q34; G06 L26,L30,L33; G07 Q26,Q27; G08 Q35,Q46; G09 Q6; G10 Q11,Q34,Q48; G11 Q48; G12 Q13; G13 Q14; G14 Q9,Q54,Q60 | G01 Q10: "What are access specifiers? What is their significance in OOPs?" |
| 3 | What is an abstract class / abstract method? | 14 | 14 | 22 / 16 | G01 Q26; G02 Q34; G03 Q19; G04 A3,A29; G05 Q35; G06 L15; G07 Q30; G08 Q47,Q48,Q50; G09 Q17; G10 Q32; G11 Q31,Q37,Q38; G12 Q14; G14 Q16; G16 Q37 | G01 Q26: "What is an abstract class?" |
| 4 | What is inheritance? (purpose, real-life example, code reuse) | 14 | 14 | 21 / 16 | G01 Q8; G02 Q15,Q24; G04 A1; G05 Q13; G06 L23,E7; G07 Q10; G08 Q13; G09 Q10; G10 Q47,Q49; G11 Q9; G12 Q7,Q11; G13 Q5,Q9; G14 Q17; G16 Q7,Q32 | G01 Q8: "What is Inheritance? What is its purpose?" |
| 5 | What is OOP? (define OOP / what does OOPs stand for) | 14 | 14 | 18 / 16 | G02 Q1; G03 Q1; G04 B11; G05 Q1; G06 E1; G07 Q2; G09 Q1; G10 Q1; G11 Q1; G12 Q1; G13 Q1; G14 Q1; G15 Q3; G16 Q1 | G02 Q1: "What is meant by the term OOPs?" |
| 6 | What is polymorphism? (types, real-world example) | 14 | 14 | 21 / 15 | G01 Q9; G02 Q12; G03 Q33; G04 A14; G05 Q45,Q46; G06 E3; G07 Q18; G09 Q11,F4; G10 Q10,S4; G11 Q15; G12 Q8; G13 Q7; G14 Q21,Q24,Q65; G16 Q10,Q22,Q40 | G01 Q9: "What is Polymorphism? and types of Polymorphism?" |
| 7 | What is abstraction / data abstraction? (real-life example) | 14 | 14 | 19 / 15 | G01 Q7; G02 Q16; G03 Q35; G04 B9,A16; G05 Q31,Q37; G06 E4; G07 Q28; G08 Q27; G09 Q5; G10 Q7,Q50; G12 Q6,Q11; G14 Q13; G15 Q10; G16 Q16,Q17,Q18,Q38 | G01 Q7: "What is Abstraction?" |
| 8 | What is encapsulation? (example, advantages, data hiding) | 13 | 13 | 22 / 16 | G01 Q6; G02 Q11; G04 B3,A13; G05 Q31,Q38,Q39; G06 L1; G07 Q25; G08 Q12; G09 Q4; G10 Q6,Q57,S8; G11 Q20; G13 Q3; G14 Q10,Q11,Q12; G16 Q4,Q5,Q6 | G01 Q6: "What is Encapsulation?" |
| 9 | What is a constructor? | 13 | 13 | 21 / 16 | G01 Q19; G02 Q19; G04 A19; G05 Q8; G07 Q36; G08 Q4; G09 Q7; G10 Q8; G11 Q54; G12 Q16; G13 Q12; G14 Q6,Q26,Q57; G16 Q19 | G01 Q19: "What is Constructor?" |
| 10 | What is an interface? (features, importance) | 13 | 13 | 17 / 15 | G01 Q14; G02 Q29; G04 A10,A26; G05 Q47; G06 L8,L9; G07 Q32; G08 Q24; G09 Q18; G10 Q33; G12 Q10; G13 Q10,Q11; G14 Q15; G16 Q36 | G01 Q14: "What is an interface?" |
| 11 | Compile-time (static) vs runtime (dynamic) polymorphism | 12 | 12 | 18 / 14 | G01 Q9; G02 Q13,Q14,Q30,Q31; G04 B7,A15,A27,A28; G05 Q43,Q44,Q45; G06 L32,L34; G07 Q19,Q20; G08 Q34; G09 Q11; G10 Q27; G11 Q16; G12 Q21; G14 Q22,Q23,Q76 | G02 Q13: "What is Compile time Polymorphism and how is it difference from Runtime Polymorphism?" |
| 12 | Overloading vs overriding | 12 | 12 | 17 / 13 | G01 Q11; G02 Q32; G03 Q31; G04 B4; G05 Q42; G06 E9; G07 Q24; G08 Q8; G09 Q16,F5; G10 Q5,Q31; G14 Q39,Q56; G16 Q12 | G01 Q11: "What is the difference between overloading and overriding?" |
| 13 | Abstract class vs interface (when to use which) | 12 | 12 | 15 / 13 | G01 Q15; G02 Q35; G04 A30; G05 Q30; G06 L16; G07 Q43; G09 Q19,F7; G10 Q9,Q33,Q58; G11 Q49; G13 Q10; G14 Q38,Q53; G16 Q37 | G01 Q15: "How is an abstract class different from an interface?" |
| 14 | What is a destructor? | 12 | 12 | 15 / 12 | G01 Q21; G02 Q22; G04 A22; G05 Q10; G06 L12,L39; G07 Q37; G08 Q5; G10 Q8,Q22; G11 Q39; G13 Q12; G14 Q57; G16 Q20 | G01 Q21: "What is a destructor?" |
| 15 | Types of inheritance | 12 | 12 | 13 / 12 | G01 Q13; G02 Q26; G04 A23; G05 Q15; G06 L38,E10; G07 Q11; G08 Q21,Q43; G09 Q10; G10 Q4; G11 Q10; G12 Q9; G16 Q8 | G01 Q13: "What different types of Inheritance are there?" |
| 16 | Class vs object | 11 | 11 | 13 / 12 | G03 Q11; G05 Q48; G06 E8; G07 Q9; G09 Q2; G10 Q3; G11 Q8; G12 Q4; G13 Q4; G14 Q4; G16 Q13,Q14 | G07 Q9: "What is the difference between a class and an object?" |
| 17 | What is an object? | 11 | 11 | 17 / 11 | G01 Q4; G02 Q10; G03 Q10; G04 A12; G05 Q6; G07 Q5; G08 Q3; G11 Q7; G12 Q3; G14 Q2; G16 Q15 | G01 Q4: "What is an Object?" |
| 18 | What is a class? | 11 | 11 | 16 / 11 | G01 Q3; G02 Q9; G03 Q10; G04 A11; G05 Q5; G06 E5; G07 Q6; G08 Q1; G11 Q7; G12 Q3; G14 Q3 | G01 Q3: "What is a Class?" |
| 19 | Limitations / drawbacks of inheritance | 11 | 11 | 13 / 11 | G01 Q12; G02 Q25; G03 Q26; G04 A6; G05 Q11; G06 L37; G07 Q15; G08 Q36; G11 Q13; G14 Q20,Q36,Q40; G16 Q9 | G01 Q12: "Are there any limitations on Inheritance?" |
| 20 | Types of constructors | 10 | 10 | 13 / 11 | G01 Q20; G02 Q20; G04 A20; G05 Q9; G07 Q38; G08 Q19,Q44; G09 Q7; G10 Q21; G11 Q56; G12 Q17 | G01 Q20: "What are the various types of constructors in C++?" |
| 21 | Class vs structure | 10 | 10 | 13 / 10 | G01 Q18; G02 Q23; G03 Q12; G04 A2; G05 Q12; G06 L2,L3; G07 Q7; G08 Q38,Q41; G10 Q24; G11 Q41 | G07 Q7: "What is the difference between a class and a structure?" |
| 22 | Limitations / disadvantages of OOP | 10 | 10 | 10 / 10 | G01 Q2; G03 Q6,Q7; G04 A8; G05 Q21; G07 Q50; G08 Q22,Q30; G10 Q16,Q37,Q54; G11 Q4; G14 Q80; G15 Q8 | G07 Q50: "What are the limitations of OOPs?" |
| 23 | Garbage collection / memory management (incl. memory leaks) | 9 | 9 | 12 / 11 | G02 Q39; G04 A34; G05 Q22; G06 L27; G07 Q41; G10 Q39,Q55; G11 Q26; G15 Q9; G16 Q28,Q29 | G02 Q39: "What is meant by Garbage Collection in OOPs world?" |
| 24 | Procedural / structured programming vs OOP | 9 | 9 | 9 / 9 | G01 Q1; G03 Q8,Q17; G06 E6; G07 Q1; G08 Q29; G10 Q40; G11 Q5; G15 Q6; G16 Q3 | G01 Q1: "What is the difference between Procedural Programming and OOP?" |
| 25 | Why do we need OOP? (need / purpose / importance) | 9 | 9 | 9 / 9 | G02 Q2; G03 Q3; G04 B1; G07 Q3; G08 Q2,Q18; G10 Q1; G11 Q2; G12 Q5; G15 Q4 | G02 Q2: "What is the need for OOPs?" |
| 26 | What is exception handling / how is it done in OOP? | 8 | 8 | 11 / 11 | G02 Q38; G04 A33; G06 L29; G07 Q46; G08 Q11; G10 Q17; G11 Q23; G16 Q27 | G02 Q38: "What is meant by exception handling?" |
| 27 | What is a virtual function? | 8 | 8 | 11 / 9 | G01 Q25; G04 A7; G05 Q33; G06 L10,L11; G07 Q34; G08 Q10; G10 Q15; G14 Q58 | G04 A7: "Define virtual functions." |
| 28 | What is a superclass? | 8 | 8 | 8 / 8 | G02 Q28; G04 A25; G05 Q20; G06 L36; G07 Q16; G08 Q7; G10 Q43; G12 Q28 | G02 Q28: "Define a superclass?" |
| 29 | What is method overriding? | 7 | 7 | 14 / 11 | G05 Q41; G07 Q22; G09 Q15; G11 Q18; G12 Q24; G13 Q6; G14 Q19,Q22 | G07 Q22: "What is method overriding?" |
| 30 | What is operator overloading? | 7 | 7 | 12 / 9 | G05 Q40; G06 L4; G07 Q23; G10 Q35; G11 Q19; G12 Q29; G13 Q22 | G07 Q23: "What is operator overloading?" |
| 31 | What is a copy constructor? | 7 | 7 | 10 / 9 | G02 Q21; G04 A21; G05 Q14; G06 L40; G07 Q39; G10 Q41; G11 Q58 | G02 Q21: "What is a copy constructor?" |
| 32 | Abstraction vs encapsulation | 7 | 7 | 8 / 8 | G04 A5; G07 Q33; G08 Q37; G09 Q5,F3; G11 Q40; G13 Q8; G14 Q14 | G08 Q37: "What is the difference between Abstraction and Encapsulation?" |
| 33 | What is a subclass? | 7 | 7 | 7 / 7 | G02 Q27; G04 A24; G05 Q19; G06 L35; G07 Q17; G10 Q43; G12 Q28 | G02 Q27: "What is a subclass?" |
| 34 | What is method overloading? | 6 | 6 | 12 / 9 | G07 Q21; G09 Q14; G11 Q17; G12 Q23; G13 Q21; G16 Q11 | G07 Q21: "What is method overloading?" |
| 35 | What is an exception? | 6 | 6 | 7 / 7 | G02 Q37; G04 A32; G05 Q27; G06 L28; G07 Q45; G11 Q22 | G02 Q37: "What is an exception?" |
| 36 | Advantages / benefits of OOP | 6 | 6 | 6 / 6 | G01 Q2; G02 Q7; G03 Q6; G04 B16; G05 Q3; G10 Q16 | G02 Q7: "What are some advantages of using OOPs?" |
| 37 | How is data abstraction achieved? | 6 | 6 | 6 / 6 | G02 Q33; G03 Q35; G05 Q36; G06 L31; G07 Q29; G08 Q25 | G02 Q33: "How is data abstraction accomplished?" |
| 38 | super keyword | 5 | 5 | 10 / 9 | G04 B6; G09 Q8; G11 Q53; G12 Q19; G13 Q16 | G04 B6: "What is the function of a super keyword?" |
| 39 | final keyword (variable / method / class) | 5 | 5 | 9 / 9 | G05 Q29; G07 Q44; G09 Q9; G11 Q50,Q51,Q52; G14 Q55 | G07 Q44: "What is a final variable?" |
| 40 | What is multiple inheritance (and how languages handle it)? | 5 | 5 | 10 / 8 | G04 B2; G10 Q38; G11 Q11; G13 Q13; G14 Q37,Q50,Q59 | G04 B2: "What is multiple inheritance?" |
| 41 | Composition vs inheritance (why prefer composition) | 5 | 5 | 8 / 7 | G03 Q24; G09 Q22,F8; G10 Q19,Q53,S3; G13 Q18; G14 Q33,Q35,Q64,Q67 | G03 Q24: "What is the difference between Composition and Inheritance?" |
| 42 | Static (early) vs dynamic (late) binding | 5 | 5 | 7 / 7 | G08 Q14; G09 Q24; G10 Q12,Q44; G12 Q27; G16 Q39 | G08 Q14: "What are Static Binding and Dynamic Binding?" |
| 43 | Association vs aggregation vs composition (incl. what is association / aggregation) | 5 | 5 | 7 / 6 | G01 Q27; G09 Q13,Q23; G11 Q21; G14 Q31; G16 Q21 | G01 Q27: "What is the difference between Association, Aggregation, and Composition?" |
| 44 | Coupling and cohesion (each, or difference) | 5 | 5 | 6 / 6 | G03 Q28,Q32; G06 L5,L6,L7; G09 Q39; G11 Q32,Q33; G14 Q71,Q73 | G06 L7: "What is the difference between coupling and cohesion?" |
| 45 | SOLID principles (any of SRP, OCP, LSP, ISP, DIP) | 5 | 5 | 6 / 5 | G08 Q32; G09 Q28,Q29,Q30,Q31,Q32,F9; G10 Q28,Q51; G14 Q41,Q42,Q43,Q44,Q45,Q46,Q47,Q68,Q69; G16 Q23 | G08 Q32: "What are the SOLID principles of object-oriented design?" |
| 46 | Base class vs superclass / base, sub and super class | 5 | 5 | 5 / 5 | G03 Q34; G04 A9; G10 Q43; G12 Q28; G14 Q18 | G03 Q34: "What is the difference between a base class and a superclass?" |
| 47 | Does a class occupy memory? (how much memory does a class occupy) [copy] | 5 | 5 | 5 / 5 | G01 Q16; G02 Q17; G04 A17; G10 Q18; G11 Q27 | G01 Q16: "How much memory does a class occupy?" |
| 48 | Is it always necessary to create objects from a class? [copy] | 5 | 5 | 5 / 5 | G01 Q17; G02 Q18; G04 A18; G05 Q7; G11 Q30 | G01 Q17: "Is it always necessary to create objects from class?" |
| 49 | Name some OOP languages [copy] | 5 | 5 | 5 / 5 | G02 Q3; G03 Q2; G04 B12; G11 Q6; G15 Q7 | G03 Q2: "Name any seven widely used OOP languages." |
| 50 | static vs instance members (static variable / static method) | 4 | 4 | 12 / 10 | G09 Q12; G10 Q25,Q36,Q42; G13 Q23; G14 Q25 | G09 Q12: "What is the difference between static and instance members in OOP?" |
| 51 | this keyword / this pointer | 4 | 4 | 10 / 10 | G04 B10; G09 Q8; G10 Q23; G12 Q20 | G04 B10: "What is the purpose of 'this' keyword?" |
| 52 | Friend function / friend class | 4 | 4 | 7 / 6 | G01 Q24; G06 L11; G08 Q9; G10 Q14 | G01 Q24: "What are friend functions and friend classes?" |
| 53 | try / catch block (exception keywords) [copy] | 4 | 4 | 7 / 6 | G05 Q26; G07 Q48; G08 Q20; G11 Q25 | G07 Q48: "What is a try/ catch block?" |
| 54 | Can a constructor be overloaded? / constructor overloading | 4 | 4 | 6 / 5 | G01 Q22; G03 Q38; G11 Q45,Q57; G12 Q25 | G01 Q22: "Can we overload the constructor in a class?" |
| 55 | Types of variables in OOP (instance / class / local) [copy] | 4 | 4 | 5 / 5 | G03 Q37; G11 Q29; G14 Q8; G15 Q11 | G03 Q37: "What are the types of variables in OOP?" |
| 56 | Pure virtual function (virtual vs pure virtual) | 4 | 4 | 5 / 4 | G01 Q25; G05 Q32; G07 Q35; G10 Q15 | G01 Q25: "What is the virtual function and pure virtual function?" |
| 57 | Can a Java application run without OOP concepts? [copy] | 4 | 4 | 4 / 4 | G02 Q40; G04 A35; G06 L25; G08 Q26 | G02 Q40: "Can we run a Java application without implementing the OOPs concept?" |
| 58 | Multiple vs multilevel inheritance (or: what is multilevel) [copy] | 4 | 4 | 4 / 4 | G05 Q17; G07 Q12; G08 Q6; G11 Q12 | G07 Q12: "What is the difference between multiple and multilevel inheritance?" |
| 59 | Other programming paradigms besides OOP [copy] | 4 | 4 | 4 / 4 | G02 Q4; G04 B13; G08 Q28; G10 Q60 | G02 Q4: "What are some other programming paradigms other than OOPs?" |
| 60 | finalize() method (vs destructor) [copy] | 4 | 4 | 4 / 4 | G05 Q23; G07 Q40; G10 Q22; G12 Q30 | G07 Q40: "What is the use of 'finalize'?" |
| 61 | Shallow copy vs deep copy | 3 | 3 | 7 / 6 | G01 Q29; G09 Q25,F10; G10 Q29 | G01 Q29: "What is the difference between shallow copy and deep copy?" |
| 62 | Constructor vs method | 3 | 3 | 6 / 5 | G03 Q16; G08 Q17; G12 Q15 | G08 Q17: "What are the differences between method and constructor?" |
| 63 | Error vs exception | 3 | 3 | 5 / 4 | G03 Q18; G05 Q28; G07 Q47 | G07 Q47: "What is the difference between an error and an exception?" |
| 64 | Singleton pattern | 3 | 3 | 5 / 4 | G09 Q33; G13 Q20; G16 Q24 | G13 Q20: "What is a singleton pattern? Write a code example in any programming language." |
| 65 | Design a class hierarchy / system with OOP (LLD-style coding task) | 3 | 3 | 4 / 4 | G10 S10; G14 Q32,Q61,Q62,Q63,Q64,Q65,Q66,Q70; G16 Q30,Q31 | G14 Q61: "Design a BankAccount class" |
| 66 | What is a pure OO language? Is Java pure OO? | 3 | 3 | 4 / 4 | G03 Q9; G08 Q42; G12 Q2 | G08 Q42: "Explain Is Java a pure Object Oriented language." |
| 67 | Tokens | 3 | 3 | 4 / 3 | G06 L20; G11 Q28; G12 Q31 | G12 Q31: "Explain Tokens." |
| 68 | Call a base-class method without creating an instance [copy] | 3 | 3 | 3 / 3 | G04 B8; G07 Q8; G08 Q15,Q16 | G07 Q8: "Can you call the base class method without creating an instance?" |
| 69 | Rules for creating a constructor [copy] | 3 | 3 | 3 / 3 | G03 Q15; G11 Q42; G15 Q12 | G03 Q15: "What are the rules for creating a constructor?" |
| 70 | What is hybrid inheritance? [copy] | 3 | 3 | 3 / 3 | G05 Q18; G07 Q13; G08 Q23 | G07 Q13: "What is hybrid inheritance?" |
| 71 | What is structured programming? [copy] | 3 | 3 | 3 / 3 | G02 Q5; G04 B14; G05 Q4 | G02 Q5: "What is meant by Structured Programming?" |
| 72 | Which operators cannot be overloaded? [copy] | 3 | 3 | 3 / 3 | G03 Q29; G04 A4; G11 Q47 | G04 A4: "Name three operators that can't be overloaded." |
| 73 | Why is OOP so popular? [copy] | 3 | 3 | 3 / 3 | G02 Q8; G03 Q5; G04 B17 | G02 Q8: "Why is OOPs so popular?" |
| 74 | extends vs implements | 3 | 3 | 3 / 3 | G08 Q49; G11 Q14; G12 Q12 | G08 Q49: "What is the difference between extends and implements?" |
| 75 | Why Java does not support multiple inheritance of classes | 2 | 2 | 6 / 6 | G08 Q40; G09 Q21 | G08 Q40: "Why Java does not support multiple inheritance?" |
| 76 | Can we overload main() in Java? [copy] | 2 | 2 | 5 / 4 | G03 Q39; G11 Q46 | G03 Q39: "Can we overload the main() method in Java also give an example?" |
| 77 | Covariant return type (or covariance/contravariance) | 2 | 2 | 4 / 4 | G09 Q48; G14 Q77 | G09 Q48: "What is a covariant return type in OOP?" |
| 78 | Immutable class / object | 2 | 2 | 4 / 4 | G09 Q20; G14 Q28,Q29,Q75 | G09 Q20: "What is an immutable class in OOP?" |
| 79 | finally block [copy] | 2 | 2 | 4 / 4 | G05 Q24,Q25; G07 Q49 | G07 Q49: "What is a finally block?" |
| 80 | Diamond problem (and its resolution / virtual inheritance) | 2 | 2 | 5 / 3 | G01 Q28; G09 Q21,F6 | G01 Q28: "What is the Diamond Problem? How can it be resolved?" |
| 81 | What is composition? | 2 | 2 | 4 / 3 | G03 Q22; G11 Q34 | G03 Q22: "What is composition?" |
| 82 | Can an abstract class be instantiated? | 2 | 2 | 3 / 3 | G07 Q31; G10 Q45,Q46 | G07 Q31: "Can you create an instance of an abstract class?" |
| 83 | Getters and setters / properties | 2 | 2 | 3 / 3 | G08 Q33; G13 Q3,Q15 | G08 Q33: "What is a getter method and a setter method, and why are they used?" |
| 84 | How to prevent inheritance (final / sealed class) | 2 | 2 | 3 / 3 | G08 Q31; G10 Q26 | G08 Q31: "How can you prevent inheritance in a class?" |
| 85 | Types of arguments / parameters | 2 | 2 | 3 / 3 | G08 Q39; G12 Q26 | G08 Q39: "What Are Different Types Of Arguments?" |
| 86 | Thread safety / synchronisation in OOP | 2 | 2 | 3 / 2 | G09 Q40; G16 Q33,Q34,Q35 | G09 Q40: "How do you ensure Thread Safety in OOP?" |
| 87 | Copy constructor vs assignment operator [copy] | 2 | 2 | 2 / 2 | G03 Q23; G11 Q43 | G03 Q23: "What are the differences between copy constructor and assignment operator?" |
| 88 | Dependency injection | 2 | 2 | 2 / 2 | G09 Q27; G14 Q72,Q79 | G09 Q27: "What is Dependency Injection in OOP?" |
| 89 | Factory pattern | 2 | 2 | 2 / 2 | G09 Q34; G16 Q25 | G09 Q34: "What is the Factory Pattern?" |
| 90 | How design patterns relate to OOP (general) | 2 | 2 | 2 / 2 | G10 Q20,Q52,S9; G13 Q25 | G10 Q20: "How do design patterns relate to OOP?" |
| 91 | Levels of data abstraction [copy] | 2 | 2 | 2 / 2 | G03 Q36; G11 Q44 | G03 Q36: "What are the levels of data abstraction?" |
| 92 | Lifecycle of an object | 2 | 2 | 2 / 2 | G10 Q13,Q59; G14 Q27 | G10 Q13: "What is the lifecycle of an object in OOP?" |
| 93 | Observer pattern | 2 | 2 | 2 / 2 | G09 Q35; G16 Q26 | G09 Q35: "What is the Observer Pattern?" |
| 94 | Other name for the ternary operator | 2 | 2 | 2 / 2 | G05 Q49; G06 L13,L14 | G05 Q49: "Tell me the other name for the ternary operator." |
| 95 | What is hierarchical inheritance? [copy] | 2 | 2 | 2 / 2 | G05 Q16; G07 Q14 | G07 Q14: "What is hierarchical inheritance?" |
| 96 | What is a default constructor? | 1 | 1 | 6 / 5 | G11 Q55 | G11 Q55: "What is the default constructor in Java?" |
| 97 | == vs equals() / equals & hashCode / identity vs equality | 1 | 1 | 4 / 4 | G14 Q74 | G14 Q74: "What is the difference between object identity and object equality?" |
| 98 | Casting / upcasting / downcasting / instanceof | 1 | 1 | 4 / 4 | G08 Q45 | G08 Q45: "What is casting?" |
| 99 | Predict-the-output code questions | 1 | 1 | 4 / 4 | G02 Q41,Q42,Q43,Q44,Q45,Q46 | G02 Q41: "What is the output of the below code?" |
| 100 | Constructor chaining (this() / super()) | 1 | 1 | 4 / 3 | G03 Q25 | G03 Q25: "What is constructor chaining?" |
| 101 | Scope resolution operator (::) | 1 | 1 | 4 / 3 | G05 Q50 | G05 Q50: "Draw the symbol of the scope resolution operator." |
| 102 | Exception types / hierarchy / checked vs unchecked | 1 | 1 | 3 / 3 | G11 Q24 | J02 Q134: "What is the difference between Checked Exception and Unchecked Exception?" |
| 103 | IS-A vs HAS-A relationship | 1 | 1 | 3 / 3 | G14 Q34 | G14 Q34: "What is the difference between an \"is-a\" and a \"has-a\" relationship?" |
| 104 | Magic / dunder methods | 1 | 1 | 3 / 3 | G14 Q52 | P01 Q18: "What are magic methods in Python?" |
| 105 | Method resolution order (MRO) | 1 | 1 | 3 / 3 | G14 Q50,Q51 | P01 Q27: "Explain Python's MRO with an example." |
| 106 | classmethod vs staticmethod (Python) | 1 | 1 | 3 / 3 | G14 Q49 | P01 Q17: "What is the difference between staticmethod and classmethod?" |
| 107 | self in Python | 1 | 1 | 3 / 3 | G14 Q48 | P01 Q5: "What is self in Python classes?" |
| 108 | Is a constructor inherited? | 1 | 1 | 3 / 2 | G03 Q20 | G03 Q20: "Is it possible for a class to inherit the constructor of its base class?" |
| 109 | Method hiding vs overriding | 1 | 1 | 2 / 2 | G09 Q26 | G09 Q26: "What is method hiding, and how is it different from method overriding?" |
| 110 | Mixins / traits | 1 | 1 | 2 / 2 | G13 Q17,Q24 | G13 Q17: "Write a code snippet in Ruby that demonstrates mixins." |
| 111 | Ways to create / initialise an object | 1 | 1 | 2 / 2 | G11 Q35 | G11 Q35: "What are the different ways to initialize an object?" |
| 112 | Can a destructor be overloaded? / multiple destructors | 1 | 1 | 2 / 1 | G01 Q23 | G01 Q23: "Can we overload the destructor in a class?" |
| 113 | Adapter pattern | 1 | 1 | 1 / 1 | G09 Q38 | G09 Q38: "What is the Adapter Pattern?" |
| 114 | Builder pattern | 1 | 1 | 1 / 1 | G09 Q36 | G09 Q36: "What is the Builder Pattern?" |
| 115 | Can C demonstrate polymorphism? | 1 | 1 | 1 / 1 | G06 L24 | G06 L24: "Can C language be used to demonstrate polymorphism?" |
| 116 | Class vs method | 1 | 1 | 1 / 1 | G07 Q42 | G07 Q42: "Differentiate between a class and a method." |
| 117 | First OO language / who created it | 1 | 1 | 1 / 1 | G06 L21,L22 | G06 L22: "Which is the first object-oriented programming language?" |
| 118 | Identify the OOP concept in a given scenario | 1 | 1 | 1 / 1 | G03 Q21,Q40 | G03 Q21: "Identify which OOPs concept should be used in the following scenario?" |
| 119 | Inheritance vs polymorphism | 1 | 1 | 1 / 1 | G03 Q27 | G03 Q27: "What are the differences between Inheritance and Polymorphism?" |
| 120 | Law of Demeter | 1 | 1 | 1 / 1 | G09 Q47 | G09 Q47: "What is the Law of Demeter in OOP?" |
| 121 | Manipulators | 1 | 1 | 1 / 1 | G03 Q14 | G03 Q14: "What are the manipulators in OOP and how it works?" |
| 122 | Monad | 1 | 1 | 1 / 1 | G06 L17 | G06 L17: "What is a monad?" |
| 123 | Polymorphism vs abstraction | 1 | 1 | 1 / 1 | G06 L19 | G06 L19: "Differentiate between polymorphism and abstraction." |
| 124 | Reflection | 1 | 1 | 1 / 1 | G09 Q41 | G09 Q41: "What is Reflection in Java? When is it used?" |
| 125 | Static constructor (C#) | 1 | 1 | 1 / 1 | G06 L18 | G06 L18: "What is a static constructor?" |
| 126 | Strategy pattern | 1 | 1 | 1 / 1 | G09 Q37 | G09 Q37: "What is the Strategy Pattern?" |
| 127 | What is a method? | 1 | 1 | 1 / 1 | G14 Q7 | G14 Q7: "What is a method?" |
| 128 | Why is the new keyword used? | 1 | 1 | 1 / 1 | G12 Q18 | G12 Q18: "Why new keyword used in Java?" |
| 129 | new vs override (C#) | 1 | 1 | 1 / 1 | G03 Q30 | G03 Q30: "What is the difference between new and override?" |
| 130 | C vs C++ | 0 | 0 | 3 / 3 | - | C01 Q6: "What is the difference between C and C++?" |
| 131 | Can a static method be overridden? | 0 | 0 | 3 / 3 | - | J02 Q79: "Can we override the static method?" |
| 132 | Can an override change / reduce visibility? [copy] | 0 | 0 | 3 / 3 | - | J02 Q84: "Can we change the scope of the overridden method in the subclass?" |
| 133 | Calling a virtual function from a constructor | 0 | 0 | 2 / 2 | - | C01 Q40: "Can we call a virtual function from a constructor?" |
| 134 | Can an overloaded method be overridden? | 0 | 0 | 2 / 2 | - | J02 Q81: "Can we override the overloaded method?" |
| 135 | Can private methods be overridden? | 0 | 0 | 2 / 2 | - | J02 Q83: "Can we override the private methods?" |
| 136 | Can the throws clause change when overriding? [copy] | 0 | 0 | 2 / 2 | - | J02 Q85: "Can we modify the throws clause of the superclass method while overriding it in the subclass?" |
| 137 | Can you have virtual functions in Java? [copy] | 0 | 0 | 2 / 2 | - | J02 Q87: "Can you have virtual functions in Java?" |
| 138 | Exception propagation | 0 | 0 | 2 / 2 | - | J02 Q146: "What is exception propagation?" |
| 139 | Initial value of an object reference instance variable [copy] | 0 | 0 | 2 / 2 | - | J02 Q26: "What will be the initial value of an object reference that is defined as an instance variable?" |
| 140 | Marker interface | 0 | 0 | 2 / 2 | - | J01 Q83: "What is a marker interface?" |
| 141 | Metaclass | 0 | 0 | 2 / 2 | - | P01 Q20: "What is metaclass in Python?" |
| 142 | OO language vs object-based language [copy] | 0 | 0 | 2 / 2 | - | J01 Q63: "What is the difference between an object-oriented programming language and an object-based programming language?" |
| 143 | Object cloning (Java) | 0 | 0 | 2 / 2 | - | J02 Q71: "What is object cloning?" |
| 144 | String immutability (String vs StringBuffer) | 0 | 0 | 2 / 2 | - | J02 Q150: "What is the meaning of immutable regarding String?" |
| 145 | Virtual destructor | 0 | 0 | 2 / 2 | - | C01 Q26: "What is a virtual destructor in C++?" |
| 146 | __slots__ | 0 | 0 | 2 / 2 | - | P01 Q22: "What is the purpose of __slots__ in Python classes?" |
| 147 | Can a constructor be final? | 0 | 0 | 1 / 1 | - | J02 Q32: "Can you make a constructor final?" |
| 148 | Can a constructor be static? | 0 | 0 | 1 / 1 | - | J02 Q48: "Can we make constructors static?" |
| 149 | Class templates / generics | 0 | 0 | 1 / 1 | - | C03 Q10: "What is a class template?" |
| 150 | Context manager (with) | 0 | 0 | 1 / 1 | - | P02 Q21 |
| 151 | Descriptor | 0 | 0 | 1 / 1 | - | P02 Q26 |
| 152 | Does a constructor return a value? | 0 | 0 | 1 / 1 | - | J02 Q30: "Does the constructor return any value?" |
| 153 | Duck typing | 0 | 0 | 1 / 1 | - | P02 Q11 |
| 154 | Enum | 0 | 0 | 1 / 1 | - | P02 Q28 |
| 155 | GIL and OOP | 0 | 0 | 1 / 1 | - | P01 Q23 |
| 156 | Inner / nested / anonymous classes | 0 | 0 | 1 / 1 | - | J02 Q169: "What is a nested class?" |
| 157 | Is a virtual constructor possible? | 0 | 0 | 1 / 1 | - | C02 Q41: "Is a virtual constructor possible in C++?" |
| 158 | Object class (root of hierarchy, toString) | 0 | 0 | 1 / 1 | - | J02 Q59: "Which class is the superclass for all the classes?" |
| 159 | Packages | 0 | 0 | 1 / 1 | - | J02 Q124: "What is the package?" |
| 160 | Private constructor | 0 | 0 | 1 / 1 | - | J01 Q79: "Where and how can you use a private constructor?" |
| 161 | Why is main() static? | 0 | 0 | 1 / 1 | - | J02 Q42: "Why the main() method is static?" |
| 162 | Why overloading by return type alone is not allowed | 0 | 0 | 1 / 1 | - | J02 Q73: "Why is method overloading not possible by changing the return type in Java?" |
| 163 | Wrapper classes | 0 | 0 | 1 / 1 | - | J01 Q21: "What is the Wrapper class in Java?" |
| 164 | __getattr__ vs __getattribute__ | 0 | 0 | 1 / 1 | - | P02 Q27 |
| 165 | __new__ vs __init__ | 0 | 0 | 1 / 1 | - | P02 Q22 |
| 166 | __str__ vs __repr__ | 0 | 0 | 1 / 1 | - | P02 Q10 |
| 167 | dataclasses | 0 | 0 | 1 / 1 | - | P02 Q20 |
| 168 | final vs finally vs finalize | 0 | 0 | 1 / 1 | - | J01 Q167: "What purpose do the keywords final, finally, and finalize fulfill?" |
| 169 | isinstance() vs type() | 0 | 0 | 1 / 1 | - | P02 Q18 |
| 170 | new vs newInstance() | 0 | 0 | 1 / 1 | - | J01 Q64: "How is the 'new' operator different from the 'newInstance()' operator in Java?" |
| 171 | static block | 0 | 0 | 1 / 1 | - | J02 Q44: "What is the static block?" |
| 172 | static with abstract methods / in abstract class | 0 | 0 | 1 / 1 | - | J02 Q49: "Can we make the abstract methods static in Java?" |
| 173 | throw vs throws | 0 | 0 | 1 / 1 | - | J02 Q141: "What is the difference between throw and throws?" |
| 174 | vtable and vptr | 0 | 0 | 1 / 1 | - | C03 Q20: "Explain vTable and vptr." |

Rows: 174 canonical questions. Rows with 0 general pages are asked only in the language lists (see section 4).

## 3. Topic ranking

A page counts once for a topic if any of its questions falls in the topic. Topic membership: each canonical question in section 2 belongs to exactly one topic (listed in the last column).

| # | Topic | General pages (of 16) | General publishers | All lists: pages (of 25) / publishers (of 18) | Java (of 4) | C++ (of 3) | Python (of 2) | Canonical questions in topic |
|---|---|---|---|---|---|---|---|---|
| 1 | Constructors | 16 | 16 | 25 / 18 | 4 | 3 | 2 | What is a constructor?, Types of constructors, Rules for creating a constructor, Constructor vs method, Can a constructor be overloaded? / constructor overloading, Is a constructor inherited?, Constructor chaining, What is a default constructor?, Does a constructor return a value?, Can a constructor be final?, Can a constructor be static?, Private constructor, Static constructor |
| 2 | Class & object | 16 | 16 | 24 / 17 | 3 | 3 | 2 | What is a class?, What is an object?, Class vs object, Does a class occupy memory?, Is it always necessary to create objects from a class?, Lifecycle of an object, Ways to create / initialise an object, Types of variables in OOP, Why is the new keyword used?, Class vs method, What is a method? |
| 3 | Abstraction | 16 | 16 | 21 / 16 | 3 | 2 | 0 | What is abstraction / data abstraction?, How is data abstraction achieved?, Levels of data abstraction, Abstraction vs encapsulation |
| 4 | OOP basics (what, why, pros/cons, languages) | 16 | 16 | 21 / 18 | 3 | 0 | 2 | What is OOP?, Why do we need OOP?, Advantages / benefits of OOP, Limitations / disadvantages of OOP, Why is OOP so popular?, Name some OOP languages, Other programming paradigms besides OOP, What is a pure OO language? Is Java pure OO?, Can a Java application run without OOP concepts?, OO language vs object-based language |
| 5 | Abstract class & interface | 15 | 15 | 24 / 17 | 4 | 3 | 2 | What is an interface?, What is an abstract class / abstract method?, Abstract class vs interface, Can an abstract class be instantiated?, extends vs implements, Marker interface, static with abstract methods / in abstract class |
| 6 | Four pillars (overview question) | 15 | 15 | 23 / 17 | 3 | 3 | 2 | Main features / four pillars of OOP |
| 7 | Inheritance (what, limits, sub/superclass) | 15 | 15 | 23 / 16 | 3 | 3 | 2 | What is inheritance?, Limitations / drawbacks of inheritance, What is a subclass?, What is a superclass?, Base class vs superclass / base, sub and super class, Inheritance vs polymorphism |
| 8 | Overloading vs overriding | 15 | 15 | 23 / 16 | 4 | 3 | 1 | What is method overloading?, What is method overriding?, Overloading vs overriding, Can we overload main() in Java?, Can a static method be overridden?, Can private methods be overridden?, Can an override change / reduce visibility?, Can the throws clause change when overriding?, Can an overloaded method be overridden?, Why overloading by return type alone is not allowed, Method hiding vs overriding, Covariant return type, new vs override |
| 9 | Polymorphism (incl. compile-time vs runtime) | 15 | 15 | 23 / 16 | 3 | 3 | 2 | What is polymorphism?, Compile-time, Polymorphism vs abstraction |
| 10 | Access modifiers | 14 | 14 | 22 / 16 | 3 | 3 | 2 | Access specifiers / modifiers |
| 11 | Types of inheritance | 14 | 14 | 19 / 15 | 2 | 1 | 2 | Types of inheritance, What is multiple inheritance, Multiple vs multilevel inheritance, What is hybrid inheritance?, What is hierarchical inheritance? |
| 12 | Encapsulation | 13 | 13 | 22 / 16 | 4 | 3 | 2 | What is encapsulation?, Getters and setters / properties |
| 13 | Destructor | 12 | 12 | 15 / 12 | 0 | 3 | 0 | What is a destructor?, Can a destructor be overloaded? / multiple destructors, Virtual destructor |
| 14 | Procedural / structured vs OOP | 12 | 12 | 12 / 12 | 0 | 0 | 0 | What is structured programming?, Procedural / structured programming vs OOP |
| 15 | Exception handling | 10 | 10 | 14 / 11 | 2 | 2 | 0 | What is an exception?, What is exception handling / how is it done in OOP?, Error vs exception, try / catch block, finally block, Exception types / hierarchy / checked vs unchecked, Exception propagation, throw vs throws |
| 16 | Class vs structure | 10 | 10 | 13 / 10 | 0 | 3 | 0 | Class vs structure |
| 17 | Garbage collection & finalize | 10 | 10 | 13 / 12 | 2 | 0 | 1 | Garbage collection / memory management, finalize() method |
| 18 | Operator overloading | 9 | 9 | 14 / 11 | 0 | 3 | 2 | What is operator overloading?, Which operators cannot be overloaded? |
| 19 | Virtual functions | 8 | 8 | 13 / 10 | 2 | 3 | 0 | What is a virtual function?, Pure virtual function, vtable and vptr, Calling a virtual function from a constructor, Is a virtual constructor possible?, Can you have virtual functions in Java? |
| 20 | Copy constructor | 8 | 8 | 11 / 9 | 2 | 1 | 0 | What is a copy constructor?, Copy constructor vs assignment operator |
| 21 | static keyword / members | 7 | 7 | 15 / 13 | 3 | 3 | 2 | static vs instance members, Call a base-class method without creating an instance, classmethod vs staticmethod, static block, Why is main() static? |
| 22 | final keyword | 7 | 7 | 11 / 11 | 4 | 0 | 0 | final keyword, How to prevent inheritance, final vs finally vs finalize |
| 23 | this / super | 6 | 6 | 14 / 12 | 4 | 2 | 2 | this keyword / this pointer, super keyword |
| 24 | Association / aggregation / composition | 6 | 6 | 8 / 6 | 2 | 0 | 0 | Association vs aggregation vs composition, What is composition? |
| 25 | Composition vs inheritance | 5 | 5 | 9 / 8 | 2 | 0 | 2 | Composition vs inheritance, IS-A vs HAS-A relationship |
| 26 | Trivia (tokens, ternary, scope resolution, first OO language, manipulators, monad) | 5 | 5 | 8 / 6 | 0 | 3 | 0 | Tokens, Other name for the ternary operator, Scope resolution operator, Manipulators, Monad, First OO language / who created it, Can C demonstrate polymorphism? |
| 27 | Static vs dynamic binding | 5 | 5 | 7 / 7 | 1 | 1 | 0 | Static |
| 28 | Coupling & cohesion | 5 | 5 | 6 / 6 | 1 | 0 | 0 | Coupling and cohesion |
| 29 | SOLID | 5 | 5 | 6 / 5 | 1 | 0 | 0 | SOLID principles |
| 30 | Friend function / class | 4 | 4 | 7 / 6 | 0 | 3 | 0 | Friend function / friend class |
| 31 | Design patterns | 4 | 4 | 6 / 5 | 1 | 0 | 1 | How design patterns relate to OOP, Singleton pattern, Factory pattern, Observer pattern, Builder pattern, Strategy pattern, Adapter pattern |
| 32 | Diamond problem / multiple inheritance in Java | 3 | 3 | 10 / 7 | 4 | 2 | 1 | Diamond problem, Why Java does not support multiple inheritance of classes |
| 33 | Shallow vs deep copy / cloning | 3 | 3 | 9 / 7 | 3 | 3 | 0 | Shallow copy vs deep copy, Object cloning |
| 34 | OOP design problems (LLD-style) | 3 | 3 | 4 / 4 | 0 | 0 | 1 | Design a class hierarchy / system with OOP |
| 35 | Immutability (incl. String) | 2 | 2 | 5 / 5 | 3 | 0 | 0 | Immutable class / object, String immutability |
| 36 | Arguments / parameters | 2 | 2 | 3 / 3 | 1 | 0 | 0 | Types of arguments / parameters |
| 37 | Thread safety | 2 | 2 | 3 / 2 | 1 | 0 | 0 | Thread safety / synchronisation in OOP |
| 38 | Dependency injection | 2 | 2 | 2 / 2 | 0 | 0 | 0 | Dependency injection |
| 39 | Casting / upcasting | 1 | 1 | 4 / 4 | 2 | 1 | 0 | Casting / upcasting / downcasting / instanceof |
| 40 | Predict-the-output code | 1 | 1 | 4 / 4 | 1 | 1 | 1 | Predict-the-output code questions |
| 41 | equals / hashCode / identity | 1 | 1 | 4 / 4 | 2 | 0 | 1 | == vs equals() / equals & hashCode / identity vs equality |
| 42 | Python-only (self, MRO, dunder, metaclass, slots...) | 1 | 1 | 3 / 3 | 0 | 0 | 2 | self in Python, Method resolution order, Magic / dunder methods, Metaclass, __slots__, __str__ vs __repr__, Duck typing, isinstance() vs type(), dataclasses, Context manager, __new__ vs __init__, Descriptor, __getattr__ vs __getattribute__, Enum, GIL and OOP |
| 43 | Mixins / traits | 1 | 1 | 2 / 2 | 0 | 0 | 1 | Mixins / traits |
| 44 | Law of Demeter | 1 | 1 | 1 / 1 | 0 | 0 | 0 | Law of Demeter |
| 45 | Reflection | 1 | 1 | 1 / 1 | 0 | 0 | 0 | Reflection |
| 46 | Scenario: identify the concept | 1 | 1 | 1 / 1 | 0 | 0 | 0 | Identify the OOP concept in a given scenario |
| 47 | C++-only misc | 0 | 0 | 3 / 3 | 0 | 3 | 0 | C vs C++ |
| 48 | Java-only misc | 0 | 0 | 2 / 2 | 2 | 0 | 0 | new vs newInstance(), Initial value of an object reference instance variable |
| 49 | Generics / templates | 0 | 0 | 1 / 1 | 0 | 1 | 0 | Class templates / generics |
| 50 | Inner classes | 0 | 0 | 1 / 1 | 1 | 0 | 0 | Inner / nested / anonymous classes |
| 51 | Object class | 0 | 0 | 1 / 1 | 1 | 0 | 0 | Object class |
| 52 | Packages | 0 | 0 | 1 / 1 | 1 | 0 | 0 | Packages |
| 53 | Wrapper classes | 0 | 0 | 1 / 1 | 1 | 0 | 0 | Wrapper classes |

## 4. Language-specific top 15

### 4.1 Java lists (4 lists: J01, J02, J03, J04)

Ties broken by the general-list count. Many questions tie, because there are only 4 Java lists.

| # | Canonical question | Java lists (of 4) | Page codes with question numbers | General pages (of 16) |
|---|---|---|---|---|
| 1 | What is a constructor? | 4 | J01 Q74; J02 Q27; J03 B3; J04 Q3.4 | 13 |
| 2 | What is an interface? (features, importance) | 4 | J01 Q81,Q82; J02 Q114,Q115,Q116,Q119,Q120; J03 C3; J04 Q5.3 | 13 |
| 3 | What is encapsulation? (example, advantages, data hiding) | 4 | J01 Q85,Q86,Q87; J02 Q121,Q122,Q123; J03 I4,C4,F3; J04 Q1.3 | 13 |
| 4 | Overloading vs overriding | 4 | J01 Q108; J02 Q82; J03 I5; J04 Q1.6 | 12 |
| 5 | What is method overriding? | 4 | J01 Q103; J02 Q78; J03 C1; J04 Q2.9,Q3.3,Q3.5,Q5.2 | 7 |
| 6 | final keyword (variable / method / class) | 4 | J01 Q166; J02 Q90,Q91,Q92,Q93,Q94,Q95,Q98,Q99,Q100; J03 C5; J04 Q2.2,Q2.5,Q2.6,Q2.9 | 5 |
| 7 | this keyword / this pointer | 4 | J01 Q67,Q73,Q168; J02 Q51,Q52,Q53,Q54,Q55,Q56,Q68,Q70; J03 B5; J04 Q2.3 | 4 |
| 8 | Why Java does not support multiple inheritance of classes | 4 | J01 Q92; J02 Q60; J03 I3,C6; J04 Q1.8 | 2 |
| 9 | What is a default constructor? | 4 | J01 Q75,Q77; J02 Q29; J03 B6; J04 Q2.4 | 1 |
| 10 | Main features / four pillars of OOP | 3 | J01 Q62; J03 B1; J04 Q1.1 | 15 |
| 11 | Access specifiers / modifiers (public, private, protected; significance; default) | 3 | J01 Q68; J02 Q17; J04 Q2.7,Q2.8 | 14 |
| 12 | What is abstraction / data abstraction? (real-life example) | 3 | J01 Q113; J02 Q107; J03 A1,C3 | 14 |
| 13 | What is an abstract class / abstract method? | 3 | J01 Q114,Q115; J02 Q109,Q110,Q112; J04 Q2.5,Q2.6,Q3.5 | 14 |
| 14 | Abstract class vs interface (when to use which) | 3 | J01 Q84; J02 Q118; J03 I2 | 12 |
| 15 | Compile-time (static) vs runtime (dynamic) polymorphism | 3 | J01 Q102; J02 Q101,Q102,Q103; J03 I1 | 12 |

Also on 3 Java lists (tied with #15, not shown above): What is method overloading? (J01 Q104; J02 Q72,Q74,Q76; J04 Q1.5,Q5.1); super keyword (J01 Q168; J02 Q65,Q66,Q67,Q68,Q70; J04 Q2.3); static vs instance members (J01 Q25,Q28,Q66; J02 Q18,Q39,Q40,Q41,Q47; J04 Q4.3); Constructor vs method (J01 Q80; J02 Q35; J03 B3); Can we overload main() in Java? (J01 Q107; J02 Q75; J04 Q3.2); Constructor chaining (J01 Q168; J02 Q55,Q66; J04 Q2.3); Can a static method be overridden? (J01 Q105; J02 Q43,Q79,Q80; J03 I6); Can an override change / reduce visibility? (J01 Q110; J02 Q84; J04 Q3.6).

### 4.2 C++ lists (3 lists: C01, C02, C03)

Ties broken by the general-list count. Many questions tie, because there are only 3 C++ lists.

| # | Canonical question | C++ lists (of 3) | Page codes with question numbers | General pages (of 16) |
|---|---|---|---|---|
| 1 | Main features / four pillars of OOP | 3 | C01 Q13; C02 Q8; C03 Q2 | 15 |
| 2 | Access specifiers / modifiers (public, private, protected; significance; default) | 3 | C01 Q45; C02 Q12; C03 Q8 | 14 |
| 3 | What is an abstract class / abstract method? | 3 | C01 Q23; C02 Q27; C03 Q37 | 14 |
| 4 | What is inheritance? (purpose, real-life example, code reuse) | 3 | C01 Q18; C02 Q32; C03 Q7 | 14 |
| 5 | What is polymorphism? (types, real-world example) | 3 | C01 Q20; C02 Q10; C03 Q19 | 14 |
| 6 | What is encapsulation? (example, advantages, data hiding) | 3 | C01 Q19; C02 Q31; C03 Q5 | 13 |
| 7 | Compile-time (static) vs runtime (dynamic) polymorphism | 3 | C01 Q21,Q22; C02 Q13; C03 Q28 | 12 |
| 8 | What is a destructor? | 3 | C01 Q25; C02 Q28; C03 Q23 | 12 |
| 9 | What is a class? | 3 | C01 Q10; C02 Q11; C03 Q3 | 11 |
| 10 | What is an object? | 3 | C01 Q10; C02 Q11; C03 Q4 | 11 |
| 11 | Class vs structure | 3 | C01 Q12; C02 Q4; C03 Q26,Q29 | 10 |
| 12 | What is a virtual function? | 3 | C01 Q16; C02 Q14,Q53; C03 Q28 | 8 |
| 13 | What is operator overloading? | 3 | C01 Q42; C02 Q22; C03 Q18,Q21 | 7 |
| 14 | Friend function / friend class | 3 | C01 Q46; C02 Q24; C03 Q17 | 4 |
| 15 | static vs instance members (static variable / static method) | 3 | C01 Q36; C02 Q26; C03 Q30 | 4 |

Also on 3 C++ lists (tied with #15, not shown above): Shallow copy vs deep copy (C01 Q35; C02 Q30; C03 Q36); Scope resolution operator (C01 Q44; C02 Q37; C03 Q38); C vs C++ (C01 Q6; C02 Q2; C03 Q16).

### 4.3 Python lists (2 lists: P01, P02)

Ties broken by the general-list count. Many questions tie, because there are only 2 Python lists.

| # | Canonical question | Python lists (of 2) | Page codes with question numbers | General pages (of 16) |
|---|---|---|---|---|
| 1 | Main features / four pillars of OOP | 2 | P01 Q2; P02 Q6 | 15 |
| 2 | Access specifiers / modifiers (public, private, protected; significance; default) | 2 | P01 Q21; P02 Q9 | 14 |
| 3 | What is OOP? (define OOP / what does OOPs stand for) | 2 | P01 Q1; P02 Q1 | 14 |
| 4 | What is an abstract class / abstract method? | 2 | P01 Q13; P02 Q13,CQ3 | 14 |
| 5 | What is inheritance? (purpose, real-life example, code reuse) | 2 | P01 Q7; P02 Q7 | 14 |
| 6 | What is polymorphism? (types, real-world example) | 2 | P01 Q10; P02 Q11 | 14 |
| 7 | What is a constructor? | 2 | P01 Q4; P02 Q3 | 13 |
| 8 | What is encapsulation? (example, advantages, data hiding) | 2 | P01 Q11,Q21; P02 Q9,CQ2 | 13 |
| 9 | What is operator overloading? | 2 | P01 Q24; P02 Q16 | 7 |
| 10 | Composition vs inheritance (why prefer composition) | 2 | P01 Q25; P02 Q15 | 5 |
| 11 | What is multiple inheritance (and how languages handle it)? | 2 | P01 Q14; P02 Q14 | 5 |
| 12 | super keyword | 2 | P01 Q12; P02 Q8 | 5 |
| 13 | static vs instance members (static variable / static method) | 2 | P01 Q6; P02 Q4 | 4 |
| 14 | Magic / dunder methods | 2 | P01 Q18,Q24; P02 Q16 | 1 |
| 15 | Method resolution order (MRO) | 2 | P01 Q15,Q27,Q28; P02 Q14 | 1 |

Also on 2 Python lists (tied with #15, not shown above): classmethod vs staticmethod (P01 Q16,Q17; P02 Q5); self in Python (P01 Q5; P02 Q3); Metaclass (P01 Q20; P02 Q25); __slots__ (P01 Q22; P02 Q23).

## 5. Rarely asked (0-2 of the 16 general lists)

Rule used for the last column (mechanical, from the counts): **Keep short** if at least 2 language lists (J/C/P) ask it, because the learner's interview language may be that one; **One line** if it is on 3 or more of all 25 lists; otherwise **Cut (or one line)**.

### 5.1 Rare topics

| Topic | General pages (of 16) | All lists (of 25) | Codes (all lists) | Verdict |
|---|---|---|---|---|
| C++-only misc | 0 | 3 | C01, C02, C03 | Keep short: 3 language lists ask it |
| Generics / templates | 0 | 1 | C03 | Cut (or one line) |
| Inner classes | 0 | 1 | J02 | Cut (or one line) |
| Java-only misc | 0 | 2 | J01, J02 | Keep short: 2 language lists ask it |
| Object class | 0 | 1 | J02 | Cut (or one line) |
| Packages | 0 | 1 | J02 | Cut (or one line) |
| Wrapper classes | 0 | 1 | J01 | Cut (or one line) |
| Casting / upcasting | 1 | 4 | C02, G08, J02, J04 | Keep short: 3 language lists ask it |
| Law of Demeter | 1 | 1 | G09 | Cut (or one line) |
| Mixins / traits | 1 | 2 | G13, P02 | Cut (or one line) |
| Predict-the-output code | 1 | 4 | C03, G02, J02, P02 | Keep short: 3 language lists ask it |
| Python-only (self, MRO, dunder, metaclass, slots...) | 1 | 3 | G14, P01, P02 | Keep short: 2 language lists ask it |
| Reflection | 1 | 1 | G09 | Cut (or one line) |
| Scenario: identify the concept | 1 | 1 | G03 | Cut (or one line) |
| equals / hashCode / identity | 1 | 4 | G14, J03, J04, P02 | Keep short: 3 language lists ask it |
| Arguments / parameters | 2 | 3 | G08, G12, J04 | One line |
| Dependency injection | 2 | 2 | G09, G14 | Cut (or one line) |
| Immutability (incl. String) | 2 | 5 | G09, G14, J01, J02, J03 | Keep short: 3 language lists ask it |
| Thread safety | 2 | 3 | G09, G16, J03 | One line |

### 5.2 Rare questions inside common topics

| Canonical question | Topic | General pages (of 16) | All lists (of 25) | All-list codes | Verdict |
|---|---|---|---|---|---|
| Marker interface | Abstract class & interface | 0 | 2 | J01, J02 | Keep short: 2 language lists ask it |
| static with abstract methods / in abstract class | Abstract class & interface | 0 | 1 | J02 | Cut (or one line) |
| C vs C++ | C++-only misc | 0 | 3 | C01, C02, C03 | Keep short: 3 language lists ask it |
| Can a constructor be final? | Constructors | 0 | 1 | J02 | Cut (or one line) |
| Can a constructor be static? | Constructors | 0 | 1 | J02 | Cut (or one line) |
| Does a constructor return a value? | Constructors | 0 | 1 | J02 | Cut (or one line) |
| Private constructor | Constructors | 0 | 1 | J01 | Cut (or one line) |
| Virtual destructor | Destructor | 0 | 2 | C01, C02 | Keep short: 2 language lists ask it |
| Exception propagation | Exception handling | 0 | 2 | J01, J02 | Keep short: 2 language lists ask it |
| throw vs throws | Exception handling | 0 | 1 | J02 | Cut (or one line) |
| Class templates / generics | Generics / templates | 0 | 1 | C03 | Cut (or one line) |
| String immutability (String vs StringBuffer) | Immutability (incl. String) | 0 | 2 | J01, J02 | Keep short: 2 language lists ask it |
| Inner / nested / anonymous classes | Inner classes | 0 | 1 | J02 | Cut (or one line) |
| Initial value of an object reference instance variable | Java-only misc | 0 | 2 | J01, J02 | Keep short: 2 language lists ask it |
| new vs newInstance() | Java-only misc | 0 | 1 | J01 | Cut (or one line) |
| OO language vs object-based language | OOP basics (what, why, pros/cons, languages) | 0 | 2 | J01, J02 | Keep short: 2 language lists ask it |
| Object class (root of hierarchy, toString) | Object class | 0 | 1 | J02 | Cut (or one line) |
| Can a static method be overridden? | Overloading vs overriding | 0 | 3 | J01, J02, J03 | Keep short: 3 language lists ask it |
| Can an overloaded method be overridden? | Overloading vs overriding | 0 | 2 | J01, J02 | Keep short: 2 language lists ask it |
| Can an override change / reduce visibility? | Overloading vs overriding | 0 | 3 | J01, J02, J04 | Keep short: 3 language lists ask it |
| Can private methods be overridden? | Overloading vs overriding | 0 | 2 | J01, J02 | Keep short: 2 language lists ask it |
| Can the throws clause change when overriding? | Overloading vs overriding | 0 | 2 | J01, J02 | Keep short: 2 language lists ask it |
| Why overloading by return type alone is not allowed | Overloading vs overriding | 0 | 1 | J02 | Cut (or one line) |
| Packages | Packages | 0 | 1 | J02 | Cut (or one line) |
| Context manager (with) | Python-only (self, MRO, dunder, metaclass, slots...) | 0 | 1 | P02 | Cut (or one line) |
| Descriptor | Python-only (self, MRO, dunder, metaclass, slots...) | 0 | 1 | P02 | Cut (or one line) |
| Duck typing | Python-only (self, MRO, dunder, metaclass, slots...) | 0 | 1 | P02 | Cut (or one line) |
| Enum | Python-only (self, MRO, dunder, metaclass, slots...) | 0 | 1 | P02 | Cut (or one line) |
| GIL and OOP | Python-only (self, MRO, dunder, metaclass, slots...) | 0 | 1 | P01 | Cut (or one line) |
| Metaclass | Python-only (self, MRO, dunder, metaclass, slots...) | 0 | 2 | P01, P02 | Keep short: 2 language lists ask it |
| __getattr__ vs __getattribute__ | Python-only (self, MRO, dunder, metaclass, slots...) | 0 | 1 | P02 | Cut (or one line) |
| __new__ vs __init__ | Python-only (self, MRO, dunder, metaclass, slots...) | 0 | 1 | P02 | Cut (or one line) |
| __slots__ | Python-only (self, MRO, dunder, metaclass, slots...) | 0 | 2 | P01, P02 | Keep short: 2 language lists ask it |
| __str__ vs __repr__ | Python-only (self, MRO, dunder, metaclass, slots...) | 0 | 1 | P02 | Cut (or one line) |
| dataclasses | Python-only (self, MRO, dunder, metaclass, slots...) | 0 | 1 | P02 | Cut (or one line) |
| isinstance() vs type() | Python-only (self, MRO, dunder, metaclass, slots...) | 0 | 1 | P02 | Cut (or one line) |
| Object cloning (Java) | Shallow vs deep copy / cloning | 0 | 2 | J01, J02 | Keep short: 2 language lists ask it |
| Calling a virtual function from a constructor | Virtual functions | 0 | 2 | C01, C02 | Keep short: 2 language lists ask it |
| Can you have virtual functions in Java? | Virtual functions | 0 | 2 | J01, J02 | Keep short: 2 language lists ask it |
| Is a virtual constructor possible? | Virtual functions | 0 | 1 | C02 | Cut (or one line) |
| vtable and vptr | Virtual functions | 0 | 1 | C03 | Cut (or one line) |
| Wrapper classes | Wrapper classes | 0 | 1 | J01 | Cut (or one line) |
| final vs finally vs finalize | final keyword | 0 | 1 | J01 | Cut (or one line) |
| Why is main() static? | static keyword / members | 0 | 1 | J02 | Cut (or one line) |
| static block | static keyword / members | 0 | 1 | J02 | Cut (or one line) |
| Casting / upcasting / downcasting / instanceof | Casting / upcasting | 1 | 4 | C02, G08, J02, J04 | Keep short: 3 language lists ask it |
| Class vs method | Class & object | 1 | 1 | G07 | Cut (or one line) |
| Ways to create / initialise an object | Class & object | 1 | 2 | G11, J01 | Cut (or one line) |
| What is a method? | Class & object | 1 | 1 | G14 | Cut (or one line) |
| Why is the new keyword used? | Class & object | 1 | 1 | G12 | Cut (or one line) |
| IS-A vs HAS-A relationship | Composition vs inheritance | 1 | 3 | G14, J01, J04 | Keep short: 2 language lists ask it |
| Constructor chaining (this() / super()) | Constructors | 1 | 4 | G03, J01, J02, J04 | Keep short: 3 language lists ask it |
| Is a constructor inherited? | Constructors | 1 | 3 | G03, J01, J02 | Keep short: 2 language lists ask it |
| Static constructor (C#) | Constructors | 1 | 1 | G06 | Cut (or one line) |
| What is a default constructor? | Constructors | 1 | 6 | C03, G11, J01, J02, J03, J04 | Keep short: 5 language lists ask it |
| Adapter pattern | Design patterns | 1 | 1 | G09 | Cut (or one line) |
| Builder pattern | Design patterns | 1 | 1 | G09 | Cut (or one line) |
| Strategy pattern | Design patterns | 1 | 1 | G09 | Cut (or one line) |
| Can a destructor be overloaded? / multiple destructors | Destructor | 1 | 2 | C01, G01 | Cut (or one line) |
| Exception types / hierarchy / checked vs unchecked | Exception handling | 1 | 3 | G11, J01, J02 | Keep short: 2 language lists ask it |
| Inheritance vs polymorphism | Inheritance (what, limits, sub/superclass) | 1 | 1 | G03 | Cut (or one line) |
| Law of Demeter | Law of Demeter | 1 | 1 | G09 | Cut (or one line) |
| Mixins / traits | Mixins / traits | 1 | 2 | G13, P02 | Cut (or one line) |
| Method hiding vs overriding | Overloading vs overriding | 1 | 2 | G09, J04 | Cut (or one line) |
| new vs override (C#) | Overloading vs overriding | 1 | 1 | G03 | Cut (or one line) |
| Polymorphism vs abstraction | Polymorphism (incl. compile-time vs runtime) | 1 | 1 | G06 | Cut (or one line) |
| Predict-the-output code questions | Predict-the-output code | 1 | 4 | C03, G02, J02, P02 | Keep short: 3 language lists ask it |
| Magic / dunder methods | Python-only (self, MRO, dunder, metaclass, slots...) | 1 | 3 | G14, P01, P02 | Keep short: 2 language lists ask it |
| Method resolution order (MRO) | Python-only (self, MRO, dunder, metaclass, slots...) | 1 | 3 | G14, P01, P02 | Keep short: 2 language lists ask it |
| self in Python | Python-only (self, MRO, dunder, metaclass, slots...) | 1 | 3 | G14, P01, P02 | Keep short: 2 language lists ask it |
| Reflection | Reflection | 1 | 1 | G09 | Cut (or one line) |
| Identify the OOP concept in a given scenario | Scenario: identify the concept | 1 | 1 | G03 | Cut (or one line) |
| Can C demonstrate polymorphism? | Trivia (tokens, ternary, scope resolution, first OO language, manipulators, monad) | 1 | 1 | G06 | Cut (or one line) |
| First OO language / who created it | Trivia (tokens, ternary, scope resolution, first OO language, manipulators, monad) | 1 | 1 | G06 | Cut (or one line) |
| Manipulators | Trivia (tokens, ternary, scope resolution, first OO language, manipulators, monad) | 1 | 1 | G03 | Cut (or one line) |
| Monad | Trivia (tokens, ternary, scope resolution, first OO language, manipulators, monad) | 1 | 1 | G06 | Cut (or one line) |
| Scope resolution operator (::) | Trivia (tokens, ternary, scope resolution, first OO language, manipulators, monad) | 1 | 4 | C01, C02, C03, G05 | Keep short: 3 language lists ask it |
| == vs equals() / equals & hashCode / identity vs equality | equals / hashCode / identity | 1 | 4 | G14, J03, J04, P02 | Keep short: 3 language lists ask it |
| classmethod vs staticmethod (Python) | static keyword / members | 1 | 3 | G14, P01, P02 | Keep short: 2 language lists ask it |
| Can an abstract class be instantiated? | Abstract class & interface | 2 | 3 | G07, G10, J02 | One line |
| Levels of data abstraction | Abstraction | 2 | 2 | G03, G11 | Cut (or one line) |
| Types of arguments / parameters | Arguments / parameters | 2 | 3 | G08, G12, J04 | One line |
| What is composition? | Association / aggregation / composition | 2 | 4 | G03, G11, J01, J02 | Keep short: 2 language lists ask it |
| Lifecycle of an object | Class & object | 2 | 2 | G10, G14 | Cut (or one line) |
| Copy constructor vs assignment operator | Copy constructor | 2 | 2 | G03, G11 | Cut (or one line) |
| Dependency injection | Dependency injection | 2 | 2 | G09, G14 | Cut (or one line) |
| Factory pattern | Design patterns | 2 | 2 | G09, G16 | Cut (or one line) |
| How design patterns relate to OOP (general) | Design patterns | 2 | 2 | G10, G13 | Cut (or one line) |
| Observer pattern | Design patterns | 2 | 2 | G09, G16 | Cut (or one line) |
| Diamond problem (and its resolution / virtual inheritance) | Diamond problem / multiple inheritance in Java | 2 | 5 | C01, C03, G01, G09, P01 | Keep short: 3 language lists ask it |
| Why Java does not support multiple inheritance of classes | Diamond problem / multiple inheritance in Java | 2 | 6 | G08, G09, J01, J02, J03, J04 | Keep short: 4 language lists ask it |
| Getters and setters / properties | Encapsulation | 2 | 3 | G08, G13, P02 | One line |
| finally block | Exception handling | 2 | 4 | G05, G07, J01, J02 | Keep short: 2 language lists ask it |
| Immutable class / object | Immutability (incl. String) | 2 | 4 | G09, G14, J02, J03 | Keep short: 2 language lists ask it |
| Can we overload main() in Java? | Overloading vs overriding | 2 | 5 | G03, G11, J01, J02, J04 | Keep short: 3 language lists ask it |
| Covariant return type (or covariance/contravariance) | Overloading vs overriding | 2 | 4 | G09, G14, J01, J02 | Keep short: 2 language lists ask it |
| Thread safety / synchronisation in OOP | Thread safety | 2 | 3 | G09, G16, J03 | One line |
| Other name for the ternary operator | Trivia (tokens, ternary, scope resolution, first OO language, manipulators, monad) | 2 | 2 | G05, G06 | Cut (or one line) |
| What is hierarchical inheritance? | Types of inheritance | 2 | 2 | G05, G07 | Cut (or one line) |
| How to prevent inheritance (final / sealed class) | final keyword | 2 | 3 | G08, G10, J03 | One line |

## 6. What the counts say (for the lesson plan)

Read from sections 2-5; no new data.

1. **Core, asked on 12-15 of 16 general lists:** four pillars overview (15); what is OOP, access modifiers, abstract class, inheritance, polymorphism, abstraction (14 each); encapsulation, constructor, interface (13); compile-time vs runtime polymorphism, overloading vs overriding, abstract class vs interface, destructor, types of inheritance (12). Every lesson plan must answer all of these.
2. **Second tier, 7-11 of 16:** class, object, class vs object, limits of inheritance (11); constructor types, class vs structure, limits of OOP (10); garbage collection, procedural vs OOP, need for OOP (9); exception handling, virtual function, superclass (8); method overriding, operator overloading, copy constructor, abstraction vs encapsulation, subclass (7).
3. **Language lists raise some topics.** final keyword: 5 general lists, 4 of 4 Java lists. this: 4 general, 4 of 4 Java. Default constructor: 1 general, 4 of 4 Java. "Why Java has no multiple inheritance of classes": 2 general, 4 of 4 Java. static members: 4 general, 3 of 3 C++, 3 of 4 Java. Friend function: 4 general, 3 of 3 C++. Diamond problem: 2 general, plus C01, C03, P01. Virtual destructor: 0 general, 2 of 3 C++. MRO and dunder methods: 2 of 2 Python.
4. **Design level is mid-frequency, mostly in lists dated 2025-2026:** SOLID 5 general lists (G08, G09, G10, G14, G16); coupling and cohesion 5; composition vs inheritance 5; association / aggregation / composition 5; design patterns 4 (G09, G10, G13, G16); shallow vs deep copy 3 general but 7 of 25 overall.
5. **Copy-raised counts.** "How much memory does a class occupy?", "Is it always necessary to create objects from a class?", "Can a Java app run without OOP?", "Why is OOP so popular?", "other paradigms", constructor rules, types of variables, levels of data abstraction, copy constructor vs assignment operator: most of their pages trace back to InterviewBit or Tpoint Tech wording (section 1.3). They are worth one line each, not a lesson.
6. **Rare (section 5):** generics / templates (0 general), inner classes, wrapper classes, packages, Object class (0 general, Java lists only), reflection, Law of Demeter, mixins, trivia (tokens 3, ternary-operator name 2, manipulators 1, monad 1, first OO language 1).

# 🧱 OOPs Visual Guide

**Object-Oriented Programming from zero, in Python, one idea at a time.** Step-by-step animated lessons with Indian-English voice narration, code that was run and checked, and question banks built from real interview lists, company interview reports and past government exam papers.

## ▶️ [Open the course](https://harshvardhanpatil246.github.io/oops-visual-guide/)

Made for freshers preparing for **software-engineer interviews and online tests** (TCS, Infosys, Wipro, Accenture, Cognizant, Capgemini, HCLTech, Tech Mahindra, IBM, Deloitte), with knowledge for **bank and government IT exams** (SEBI Grade A IT, IBPS SO IT Officer, UGC NET CS, ISRO). GATE CS no longer includes OOP, so GATE questions are practice only.

## What you get

- **📘 Tutorials:** 37 lessons in 9 modules ([roadmap](notes/01_ROADMAP.md)): foundations, building classes, special methods, inheritance, polymorphism, abstract classes and interfaces, OOP in real code, 4 projects, and a final revision. Each lesson is a short animation you step through or play like a video.
- **🔊 Voice narration:** every step is read aloud (best in Microsoft Edge: Neerja / Prabhat voices).
- **🐍 Python first:** all teaching code is Python. Where interviews or exams ask the Java or C++ way (access modifiers, overloading, interfaces, virtual functions, destructors), a short note shows that too.
- **✅ Checked code:** every program that shows an output was run (`tools/check-code.mjs`), including the C++ exam questions (g++) and Java notes (javac).
- **🧩 Exercises:** a question bank per lesson. Tags are honest: ✅ seen on an opened interview list (with the source), 📜 past exam paper (exam + year), 🖥️ predict the output, ⌨️ coding task, 📚 core, 📝 MCQ, ✨ new practice. Written answers open only after you try.
- **🔨 Projects** and a **📚 Reference** page that collects every interview answer, every "X vs Y" table, the exam notes and the common mistakes.
- Progress is saved in your browser. Search with <kbd>Ctrl</kbd> + <kbd>K</kbd>. Dark and light themes.

## How it was researched

Before any lesson was written, the questions that are actually asked were collected and ranked: 35 company interview reports, 25 interview lists from 18 publishers, official exam syllabi and checked past papers, and how universities and well-known courses teach OOP. The reports are in [`notes/research/`](notes/research/); the rules are in [`notes/00_RULES.md`](notes/00_RULES.md).

## Repository structure

```
index.html                 the app (Tutorials · Exercises · Projects · Reference)
assets/js/                 stage.js (drawing + voice) · app.js · qbank.js · course.js
assets/css/app.css         styles (dark + light)
lessons/NN-<id>/           lesson.js (steps + animation) · questions.js (question bank)
notes/                     rules, roadmap, research, and a Markdown version of every lesson
tools/                     check-code.mjs · test-lesson.mjs · shot-page.mjs · build-notes.mjs
```

## Credits

- Look and layout (course tree, isometric stage, step card, step bar, warm colours, Inter font) follow the OS Visualized course site; all code, drawings and text here are written for this course.
- Fonts: Inter and JetBrains Mono (Google Fonts, SIL Open Font License).

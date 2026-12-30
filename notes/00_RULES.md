# OOPs Visual Guide: Teaching and Building Rules (read before EVERY lesson)

> Read this whole file before building or changing a lesson. The lesson list and the questions each lesson must answer are in `01_ROADMAP.md`. Lesson 1 (`lessons/01-what-is-oop/`) is the reference: copy its structure, tone and quality.

---

## 1. Who the learner is

- 2026 B.Tech CSE graduate preparing for **fresher software-engineer interviews and online tests** (TCS, Infosys, Wipro, Accenture, Cognizant, Capgemini, HCLTech, Tech Mahindra, IBM, Deloitte), and for backend / data / AI engineering roles. Interviews about Feb–Apr 2027.
- Second goal: **government and bank IT exams** (SEBI Grade A IT, IBPS SO IT Officer, UGC NET CS, ISRO, NIELIT), at knowledge level. **GATE CS has no OOP** (official 2026 syllabus: "Programming in C"), so GATE items are practice only.
- Third goal: **real skill**: write clean classes and small OOP programs, and explain a project's design.
- Treat the learner as an **absolute beginner in OOP**. They know basic Python (variables, if, loops, functions, lists, dicts).

## 2. Golden rules

1. **Don't assume, don't guess, don't invent.** State only what an opened source says, what the research files record, or what you ran and checked. If unsure, say so on the page or leave it out. Never invent a URL, a company link, an exam year or an answer.
2. **Teach only what is relevant.** Put in only what is needed for the concept to become clear and for the questions that are really asked. No history, trivia, rare edge cases or "nice to know" lists. A rarely asked sub-topic gets one line or nothing. Before handing over, cut every step, paragraph and question that does not serve the concept or a real question.
3. **Question-first.** Each lesson must clearly answer the questions listed for it in `01_ROADMAP.md` (ranked from `research/`). Most-asked first.
4. **Simple English.** Short sentences, short paragraphs. Explain a term before using it. Always **WHY → WHAT → HOW**, then a real example, then how to say it in an interview.
5. **One topic per lesson.** Link back to earlier lessons ("you met `self` in Lesson 3"); point forward instead of teaching a later topic.
6. **Every program is run.** Any code that shows an output, and every output/coding question, must pass `node tools/check-code.mjs <id>`. Never type an output by hand without running it.
7. **Honest tags** for questions (section 7). Never put a company or list name on a question unless the research files show that source asks it.

## 3. Language policy: Python first

- **All teaching code is Python 3** (it runs on Python 3.14 here; use only features from Python 3.8+ unless the lesson is about a newer one, and say so).
- Add a short **Java or C++ note** only where an interview or exam question is about something Python does differently (access modifiers, method overloading, interfaces, `final`, virtual functions, destructors, friend functions, constructor overloading, copy constructors, why Java has no multiple inheritance). Use a callout with `tone: 'java'` or `tone: 'cpp'`, or a `tabs` block (Python tab first). Keep it to what the question needs.
- Government exams ask mostly in **C++** style (some Java). Put those MCQs in the question bank's exam section with `code: { lang: 'cpp', ... }` and check them with g++ like any other program.
- Code style: 4-space indent, `snake_case` names, PascalCase classes, f-strings for output. **Output must be plain ASCII** (write `Rs.` not the rupee sign). Keep step-card code lines **≤ 40 characters** (the side panel is narrow); stage code panels can be wider (up to ~60 characters at size 12.5).
- Shared examples, so lessons feel connected: `BankAccount` (holders Priya, Rahul), `Student` (Aarav, Diya, Kabir), `Car`, `Animal` → `Dog` / `Cat`, `Shape` → `Circle` / `Rectangle`, `Employee`. Indian names, realistic Rs. amounts.

## 4. Priority tags

| Tag | Meaning |
|---|---|
| 🔴 `must` | Asked very often in interviews / tests. Learn perfectly. |
| 🟡 `imp` | Understand well; common follow-up. |
| 🟢 `aware` | Know it in 1–2 lines. |
| 🎯 `gate` | Mainly for government / bank exams. |

## 5. Files you write (one folder per lesson)

```
lessons/NN-<id>/lesson.js      OOP.lesson({...})        the animated lesson (steps + drawing)
lessons/NN-<id>/questions.js   OOP.bank('<id>', {...})  the question bank
notes/NN_<Title>/lesson.md     generated: node tools/build-notes.mjs <id>
notes/NN_<Title>/practice.md   generated (questions without answers)
```
Shared files (never edit them; report needs to the lead): `index.html`, `assets/**`, `tools/**`, `assets/js/course.js`, `README.md`, `notes/00_RULES.md`, `notes/01_ROADMAP.md`, `notes/research/**`.

### 5.1 lesson.js

```js
(() => {                                   // wrap everything: lessons share one page, so no top-level const
OOP.lesson({
  id: 'class-and-object',                  // same id as in course.js
  summary: 'One or two lines: what this lesson teaches.',
  minutes: 12,
  askedAs: [{ q: '"What is a class?"', src: 'GeeksforGeeks OOP Interview Questions Q3; on 11 of 16 lists' }],  // real wordings only, 2-4 items
  goals: [{ text: 'What a class is', step: 1 }, ...],   // 4-5 goals; step = 1-based step that covers it
  viewBox: '0 0 800 560',                  // optional, default
  build(s) { /* draw every item once; all items start hidden */ },
  steps: [
    { short: 'Blueprint',                  // 1-2 words for the step bar
      kind: 'concept',                     // concept | why | how | example | code | compare | interview | exam | mistake | drill | recap
      title: 'A class is a blueprint',
      body: ['Paragraph one (**bold**, *italic*, `code`).', 'Paragraph two.'],   // 2 short paragraphs; the voice reads these
      say: 'optional: different text for the voice',
      blocks: [ /* optional, 5.2 */ ],
      run(s, a) { /* show / hide / animate for this step; a = animate (false when replaying) */ } },
  ],
});
})();
```

- **8–10 steps.** Usual order: concept / why → how (1–3 steps) → code → example → compare (if there is an "X vs Y") → mistake (if a classic trap exists) → interview → exam (if govt exams ask it) → recap.
- **Interview step**: a `say` block with the interview **definition**, a `say` block with a **30-second answer**, and a `qa` block with the most asked follow-ups (short answers).
- **Recap step**: a `checklist` block with 4–5 takeaways.
- **Exam step** (when relevant): one `callout` with `tone: 'exam'` naming the exams and what they ask (from `research/R3-govt-exams.md`), and the PYQs in the bank.
- **Bodies are spoken.** Write them as sentences a teacher would say: 45–80 words per step, no tables or code in `body` (put those in blocks). Code names in backticks. Spell numbers the way they should be heard when it matters.
- `run()` must be **deterministic**: the app rebuilds the picture, replays every earlier step with `a = false`, then animates the current step. So each step's `run` must hide or reset what the previous step showed that should not stay. Use `await s.wait(ms, a)` and `await s.move(..., a)` only; never `setTimeout`.

### 5.2 Step blocks (shown in the step card)

`callout {tone: insight|tip|warning|interview|exam|mistake|note|real|java|cpp|python, title?, text}` · `table {head, rows, caption?}` (**max 3 columns**, short cells) · `code {lang (default 'python'), file?, lines, output?, caption?, expect?: 'compile-error', errorHas?}` · `tabs {items: [code blocks with label]}` · `checklist {items}` · `steps {items}` · `compare {left:{title, items}, right:{title, items}}` · `formula {text, note?}` · `say {title?, text}` · `qa {items:[{q, a}]}` · `pre {text}`

A `code` block with `output` is a complete program: `check-code` runs it and the output must match exactly. Code without `output` is a fragment and is not run (keep fragments rare and obviously partial). For code that must raise an error, show the program and the printed message by catching the error (`try/except ... print(type(e).__name__, e)`), so it still has a checked output.

### 5.3 Drawing engine (Stage `s`), viewBox 800 × 560

The look follows the reference course: **isometric cream blocks on a faded iso grid, terracotta for what matters now.** Use blocks for the big picture (things, objects, layers), cards for precise views (a class's members, an object's values), and the code panel for code.

- `s.block(id, x, y, {w, d, h, label, dir: 'rise'|'fall', size, side, rside, tone: 'cream'|'accent'|'dark'|'ghost'|'blueprint', icon})` isometric block; (x, y) = centre of its base. Footprint: (w + d) × 0.866 wide, (w + d)/2 + h tall. Top label fits about `d` ('rise') or `w` ('fall'). Side text needs h ≥ 14. Draw back blocks first.
- `s.cls(id, x, y, {name, fields:['- name: str', ...], methods:['+ speak()', ...], kind: 'class'|'abstract'|'interface', w})` UML class card; rows are parts `id.f0`, `id.m1`.
- `s.obj(id, x, y, {name: 'd1', cls: 'Dog', fields: [['name', '"Tommy"'], ...], w})` object card; `s.setField(id, key, value)` changes a value with a flash; rows are parts `id.<key>`.
- `s.code(id, x, y, {lines, lang, title: 'file.py', size: 12.5, w})` code panel; `s.line(id, n | [n, m] | null, tone '' | 'good' | 'bad')` highlights lines (1-based).
- `s.slot(id, x, y, 'acc1', value, {ref: true})` a variable (name + box); the ref dot is part `id.v`; `s.setSlot(id, v)`.
- `s.arrow(id, from, to, {kind, label, bend, via})` kinds: `extends` (hollow triangle), `implements` (dashed, hollow triangle), `has` (hollow diamond at from), `owns` (filled diamond at from), `assoc`, `uses` (dashed), `ref` (variable → object, accent), `flow`, `line`. Ends stop at box edges.
- `s.tag(id, x, y, text, cls)` cls: '' | good | bad | note | accent | plain | title | big | code. `s.area(id, x, y, w, h, title)`, `s.node(id, x, y, icon, label, {w, h})`, `s.bar(id, x, y, w, h, label, tone)`, `s.grid(id, cx, top, {cols, rows, w: [..], rh})` (stage table, rows `id.<r>`), `s.link(id, a, b, {dashed})`, `s.packet(id, label, tone)` + `s.at` / `await s.move(id, [points], ms, a)`.
- State: `s.show(id)`, `s.hide(id)`, `s.hl(id, on)`, `s.mark(idOrPart, 'hl'|'good'|'bad'|'dim'|'new'|null)`, `s.setText(id, text)` (tags, packets, block labels).
- `s.setRow('<cls id>.m1', '+ new text')` changes a class-card row (with a flash). Object-card rows cannot be added or hidden one by one: swap two prebuilt cards instead. Grid cells can be marked only by whole row (`s.mark('<grid>.<r>', …)`) or column (`s.col`).
- **Known limits (learned in batch 1):** every item id must be unique (a repeat is reported as a JS error by the test). Tag text collapses repeated spaces (use `·`, `→` or `;` to separate). The step card fits about **40 characters** of code per line. Callout and `say` titles are plain text (no backticks). `s.line()` takes one tone per call.

**Layout rules:** a step title tag at `(400, 34)` with cls `title` (as in Lesson 1); keep 20 px from every edge; no two boxes overlap; at most ~8 things visible at once; leave room at the bottom (y > 540 is the edge). Prefer one clear picture per step over many small labels.

### 5.4 questions.js

```js
(() => {
OOP.bank('class-and-object', { intro: '<p>What the research found for this topic (1-3 sentences).</p>', sections: [
  { title: 'A. Most asked in interviews', note: '…', qs: [
    { type: 'w', tag: 'verified', src: 'GeeksforGeeks OOP Interview Questions Q3; Edureka Q6 (11 of 16 lists)', step: 2, q: 'What is a class?', a: 'Model answer.' },
    { type: 'mcq', tag: 'pyq', src: 'UGC NET CS June 2025 Q79 (GATE Overflow)', step: 8, q: '…', code: {lang: 'cpp', lines: [...]}, out: [...], opts: ['…', '…', '…', '…'], ans: 0, a: 'Why.' },
    { type: 'mcq', tag: 'output', step: 5, q: 'What does this print?', code: { lines: [...] }, out: ['exact output'], opts: [...], ans: 1, a: 'Why.' },
    { type: 'w', tag: 'code', step: 5, q: 'Write a class …', answerCode: { lines: [...], output: ['…'] }, a: 'Explanation.' },
    { type: 'tf', tag: 'new', step: 3, q: '…', ans: false, a: 'Why.' } ] } ] });
})();
```

- **35–55 questions** (fewer for small topics). Sections: **A** most asked (verified) · **B** concepts · **C** code: predict the output + coding tasks · **D** differences · **E** exam MCQs (PYQs + MCQ practice) · **F** true/false misconceptions.
- Tags: `verified` (on an opened list or company report; `src` required, use the publisher names and question numbers from `research/R1` and `R2`) · `pyq` (past exam paper from `research/R3`; `src` = exam + year + where; use the answer R3 checked, and say so if the source key was wrong) · `core` · `mcq` · `output` (needs `code` + `out`) · `code` (needs `answerCode` with `output`) · `new`.
- `step` must point to the step that explains the answer.
- At least **4 output questions** and **2 coding tasks** per lesson (fewer only if the topic truly has no code).

## 6. Voice narration

`stage.js` reads each step's body aloud (Indian-English voices when available). It already says OOP, C++, `__init__` ("dunder init"), `@property`, `@classmethod`, MRO, ABC and many more. If your text has a word or symbol that will be read badly, **report it to the lead** with the spelling you want; do not edit `stage.js`.

## 7. Test before handing over

1. `node tools/check-code.mjs <id>` → `0 problems`.
2. `CDP_PORT=<your own port> node tools/test-lesson.mjs <id> <your shot folder>` → auto-play reaches the last step, `layout: clean at every step`, bank checks true, `ERRORS: none`.
3. **Open and look at every** `stepNN.png` (stage) **and** `cardNN.png` (step card). Fix overlaps, cut-off text, labels that don't fit their block, empty-looking steps, wide tables.
4. `node tools/build-notes.mjs <id>`.
5. Delete your screenshot folder when done. The test tools delete their own browser profiles.

## 8. Agents

- Write **only** your own `lessons/NN-<id>/` folders and their generated `notes/NN_*/` folders. Never edit shared files (section 5). **Never run git.**
- Use your own CDP port (given in your brief), never another agent's.
- Report back: what each lesson covers, step titles, question count, check-code / test results, words the voice may say badly, and anything you could not verify.

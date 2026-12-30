# Builder brief (single-lesson phase)

> For a builder agent making one lesson. The lead's prompt gives you the lesson number, id, title, port and anything special. Everything else is here.

## Who and what

"OOPs Visual Guide": an animated, voice-narrated OOP course taught in **Python**, for a fresher preparing for Indian service-company interviews (TCS, Infosys, Wipro, Accenture, Cognizant, Capgemini, HCLTech, Tech Mahindra, IBM, Deloitte) and, second, government / bank IT exams (SEBI Grade A IT, IBPS SO IT Officer, UGC NET CS, ISRO, NIELIT). Repo: `C:/Users/HARSHVARDHAN/OneDrive/Desktop/cs/oops-visual-guide`. Lessons 1–11 are finished: they are your quality reference.

## Research first, then build

1. Read `notes/00_RULES.md` completely. It is binding (formats, Python-first policy, drawing engine, layout, **known limits**, bank rules, testing).
2. Read your lesson's entry in `notes/01_ROADMAP.md` Part C: the questions it **must** answer, ranked by how often they are asked.
3. Grep the research for your topic: `notes/research/R2-general-lists.md` (§2 master ranking, §4 language lists, §1.1 publisher codes for `src`), `R1-companies.md` (company interview asks), `R3-govt-exams.md` (past exam questions and MCQ patterns; always use R3's checked answer), `R4-curriculum-skills.md` (misconceptions, analogies). If a fact you need is not there, open an official source (docs.python.org, Oracle Java docs, cppreference) and say so in your report. Never guess.
4. Read the lesson just before yours and one or two finished lessons that are close in style, so yours connects (link back, don't repeat).

## Build

- 8–10 steps; WHY → WHAT → HOW → code → example → compare / mistake → interview → exam (if exams ask it) → recap. Narration 45–80 spoken words per step. Real-life examples.
- Question bank 35–55: sections A–F, honest tags with real sources, at least 4 output questions and 2 coding tasks, every program checked.
- Only what interviews and exams need. Cut anything else.

## Test (all must pass)

- `node tools/check-code.mjs <id>` → `0 problems`.
- `CDP_PORT=<your port> node tools/test-lesson.mjs <id> "C:/Users/HARSHVARDHAN/AppData/Local/Temp/claude/s/232215865282/scratchpad/s<NN>"` → last step reached, `layout: clean at every step`, bank checks true, `ERRORS: none`.
- Open and look at **every** `stepNN.png` and `cardNN.png`. Fix overlaps, cut-off text (card code ≤ 40 characters), labels that don't fit blocks, empty steps, unreadable symbols. Re-test after fixes.
- `node tools/build-notes.mjs <id>`. Delete your screenshot folder when done.

## Boundaries

- Write only `lessons/NN-<id>/` and the `notes/NN_*` folder build-notes makes. No shared files (assets, tools, course.js, README, rules, roadmap, research, other lessons). No git.
- Never touch `cs/backend-visual-guide` or `cs/DBMS` (other sessions own them). Use only your own CDP port (other sessions use 9611–9651 and 9700–9899). Don't kill browser processes you didn't start.

## Report back (concise)

Step titles; question count by tag; check-code and test results; words the voice may read badly (with the spelling you want); anything you could not verify; engine limitations you hit.

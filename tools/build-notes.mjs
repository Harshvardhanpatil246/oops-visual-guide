/*
 * Build the GitHub-readable notes for a lesson from its data files (single source of truth).
 *   node tools/build-notes.mjs <lessonId>      (or "all")
 * Writes notes/NN_Title/lesson.md (the full lesson as text) and notes/NN_Title/practice.md (questions WITHOUT answers).
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://harshvardhanpatil246.github.io/oops-visual-guide/';
const ctx = { OOP: { lessons: {}, banks: {}, lesson(o) { this.lessons[o.id] = o; }, bank(id, o) { this.banks[id] = o; } } };
vm.createContext(ctx);
vm.runInContext(readFileSync(join(repo, 'assets/js/course.js'), 'utf8') + '\nthis.COURSE = COURSE;', ctx);
const ALL = ctx.COURSE.modules.flatMap(m => m.lessons.map(l => ({ ...l, module: m })));
const pad2 = n => String(n).padStart(2, '0');
const PRIO = { must: '🔴 MUST LEARN', imp: '🟡 IMPORTANT', aware: '🟢 AWARENESS', gate: '🎯 Govt / GATE' };
const KINDS = { concept: 'Concept', why: 'Why it matters', how: 'How it works', example: 'Example', code: 'In code', compare: 'Differences', interview: 'Interview', exam: 'Govt / GATE', mistake: 'Common mistake', drill: 'Practice drill', recap: 'Recap', project: 'Project' };
const TONES = { insight: '💡 Key idea', tip: '✅ Tip', warning: '⚠️ Careful', interview: '🎯 Interview', exam: '📝 Govt / GATE exams', mistake: '❌ Common mistake', note: '📌 Note', real: '🌍 Real world', cpp: '🧩 In C++', python: '🐍 In Python', java: '☕ In Java' };
const LANG = { python: 'python', java: 'java', cpp: 'cpp', text: '' };
const cell = s => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const codeMd = c => '```' + (LANG[c.lang || 'python'] ?? '') + '\n' + c.lines.join('\n') + '\n```\n' + (c.output ? 'Output:\n```\n' + c.output.join('\n') + '\n```\n' : '') + (c.caption ? `_${c.caption}_\n` : '');

function block(b) {
  switch (b.type) {
    case 'callout': return `> **${b.title || TONES[b.tone] || 'Note'}:** ${b.text}\n`;
    case 'table': return (b.head ? `| ${b.head.map(cell).join(' | ')} |\n|${b.head.map(() => '---').join('|')}|\n` : '') + b.rows.map(r => `| ${r.map(cell).join(' | ')} |`).join('\n') + '\n' + (b.caption ? `\n_${b.caption}_\n` : '');
    case 'code': return (b.file ? `\`${b.file}\`\n` : '') + codeMd(b);
    case 'tabs': return b.items.map(it => `**${it.label || it.lang}**\n\n` + codeMd(it)).join('\n');
    case 'checklist': return b.items.map(i => `- ✅ ${i}`).join('\n') + '\n';
    case 'steps': return b.items.map((i, k) => `${k + 1}. ${i}`).join('\n') + '\n';
    case 'compare': return [b.left, b.right].map(s => `**${s.title}**\n${s.items.map(i => `- ${i}`).join('\n')}`).join('\n\n') + '\n';
    case 'formula': return `> **Formula:** \`${b.text.replace(/`/g, '')}\`${b.note ? ` — ${b.note}` : ''}\n`;
    case 'number': return `> **${b.value}** ${b.text}\n`;
    case 'say': return `> 🗣️ **${b.title || 'Say it like this'}:** ${b.text}\n`;
    case 'qa': return b.items.map(it => `- **${it.q}** ${it.a}`).join('\n') + '\n';
    case 'pre': return '```\n' + b.text + '\n```\n';
    default: return '';
  }
}

function build(meta) {
  const dir = join(repo, 'lessons', `${pad2(meta.n)}-${meta.id}`);
  vm.runInContext(readFileSync(join(dir, 'lesson.js'), 'utf8'), ctx);
  const L = ctx.OOP.lessons[meta.id];
  if (!L) throw new Error('lesson.js did not register ' + meta.id);
  const bankFile = join(dir, 'questions.js');
  if (existsSync(bankFile)) vm.runInContext(readFileSync(bankFile, 'utf8'), ctx);
  const B = ctx.OOP.banks[meta.id];
  const url = `${SITE}#/learn/${meta.id}/1`;
  let md = `# Lesson ${meta.n}: ${meta.title}  ${PRIO[meta.priority] || ''}\n\n> ▶️ **[Open the animated lesson (with voice)](${url})** · 🧩 [Question bank](${SITE}#/exercises/${meta.id}) · Module: ${meta.module.title} · ~${L.minutes || 10} min\n\n**In one line:** ${L.summary}\n\n`;
  if (L.askedAs && L.askedAs.length) md += `**📌 Asked as:**\n${L.askedAs.map(a => `- ${a.q}${a.src ? ` _(${a.src})_` : ''}`).join('\n')}\n\n`;
  if (L.goals) md += `**You'll learn:**\n${L.goals.map(g => `- ${g.text}`).join('\n')}\n\n`;
  md += '---\n\n';
  L.steps.forEach((s, k) => {
    md += `## ${k + 1}. ${s.title}  _(${KINDS[s.kind] || s.kind})_\n\n${s.body.join('\n\n')}\n\n${(s.blocks || []).map(block).join('\n')}\n[▶ Watch this step](${SITE}#/learn/${meta.id}/${k + 1})\n\n`;
  });
  const folder = join(repo, 'notes', `${pad2(meta.n)}_${meta.title.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '')}`);
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, 'lesson.md'), md);
  let pr = `# Lesson ${meta.n} Practice: ${meta.title}\n\n> Try every question first. Answers are **not** here: check them in the [question bank](${SITE}#/exercises/${meta.id}), which opens the model answer after you write yours.\n\n`;
  if (B) {
    let n = 0;
    B.sections.forEach(sec => {
      pr += `## ${sec.title}\n\n`;
      sec.qs.forEach(q => {
        n++;
        pr += `${n}. ${q.q}${q.src ? ` _(Source: ${q.src})_` : ''}\n`;
        if (q.code) pr += '\n```' + (LANG[q.code.lang || 'python'] ?? '') + '\n' + q.code.lines.join('\n') + '\n```\n';
        if (q.opts) pr += q.opts.map((o, i) => `   (${'abcde'[i]}) ${o}`).join('\n') + '\n';
        if (q.type === 'tf') pr += '   (True / False)\n';
      });
      pr += '\n';
    });
  }
  writeFileSync(join(folder, 'practice.md'), pr);
  return { folder, steps: L.steps.length, questions: B ? B.sections.reduce((a, s) => a + s.qs.length, 0) : 0 };
}

const arg = process.argv[2];
if (!arg) { console.error('usage: node tools/build-notes.mjs <lessonId>|all'); process.exit(2); }
const list = arg === 'all' ? ALL.filter(l => l.ready) : ALL.filter(l => l.id === arg);
if (!list.length) { console.error('No such lesson in course.js: ' + arg); process.exit(1); }
for (const meta of list) { const r = build(meta); console.log(`notes: ${r.folder} (${r.steps} steps, ${r.questions} questions)`); }

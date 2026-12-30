/*
 * OOPs Visual Guide: the app shell.
 * Routes:  #/                      course home
 *          #/learn/<lessonId>/<n>  lesson, step n (1-based)
 *          #/exercises             all question banks       #/exercises/<lessonId>  one lesson's bank
 *          #/projects              the project walkthroughs (lessons in modules marked projects: true)
 *          #/reference             revision sheet built from every ready lesson (definitions, differences, exam notes)
 * Lessons live in lessons/NN-<id>/lesson.js and call OOP.lesson({...}); banks in questions.js call OOP.bank(id, {...}).
 */
const OOP = {
  lessons: {}, banks: {},
  lesson(o) { this.lessons[o.id] = o; },
  bank(id, o) { this.banks[id] = o; },
};

/* ---------- helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const pad2 = n => String(n).padStart(2, '0');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/* tiny markdown: **bold**, *italic*, `code`, [text](url): input is trusted lesson text.
   Code spans are set aside first, so a * inside code is never read as italics. */
function md(s) {
  const codes = [];
  s = String(s).replace(/`([^`]+)`/g, (m, c) => { codes.push('<code>' + esc(c) + '</code>'); return '\u0000' + (codes.length - 1) + '\u0000'; });
  s = esc(s);                        // lesson text is plain text: show < and > as typed (e.g. <class 'int'>)
  s = s.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<i>$2</i>')
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+|#[^)\s]*)\)/g, (m, t, u) => u.startsWith('#') ? `<a href="${u}">${t}</a>` : `<a href="${u}" target="_blank" rel="noopener">${t}</a>`);
  return s.replace(/\u0000(\d+)\u0000/g, (m, i) => codes[i]);
}
/* text for the voice: inside `code`, dots become "dot", camelCase is split, <T> reads "of T"; formatting marks removed */
const plain = s => String(s)
  .replace(/`([^`]+)`/g, (m, c) => ' ' + c.replace(/<([\w ,?]+)>/g, ' of $1 ').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/([A-Za-z0-9_)\]])\.([A-Za-z_])/g, '$1 dot $2').replace(/([^=!<>+\-*/])=(?!=)/g, '$1 equals ').replace(/\*/g, ' star ') + ' ')
  .replace(/\*\*/g, '').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1$2')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

const ALL = COURSE.modules.flatMap(m => m.lessons.map(l => ({ ...l, module: m })));
const byId = Object.fromEntries(ALL.map(l => [l.id, l]));
const folder = l => `lessons/${pad2(l.n)}-${l.id}/`;

const loaded = {};
function loadScript(src) {
  if (!loaded[src]) loaded[src] = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src));
    document.head.appendChild(s);
  });
  return loaded[src];
}
const loadLesson = l => loadScript(folder(l) + 'lesson.js').then(() => OOP.lessons[l.id]);
const loadBank = l => loadScript(folder(l) + 'questions.js').then(() => OOP.banks[l.id]);

/* ---------- progress (saved in this browser) ---------- */
const Progress = {
  data: JSON.parse(localStorage.getItem('oop-progress') || '{}'),
  save() { localStorage.setItem('oop-progress', JSON.stringify(this.data)); },
  seen(id, i, last) {
    const p = this.data[id] || (this.data[id] = { max: 0, done: false });
    p.max = Math.max(p.max, i);
    if (i >= last) p.done = true;
    this.save();
    localStorage.setItem('oop-last', JSON.stringify({ id, step: i + 1 }));
  },
  state(id) { const p = this.data[id]; return !p ? 'todo' : p.done ? 'done' : 'started'; },
};

/* ---------- theme ---------- */
const root = document.documentElement;
root.dataset.theme = localStorage.getItem('oop-theme') || 'dark';
function syncThemeBtn() { $('[data-theme-toggle]').innerHTML = root.dataset.theme === 'dark' ? ICON.sun : ICON.moon; }

/* ---------- icons (simple line icons drawn for this course) ---------- */
const svgI = (p, s = 18) => `<svg class="icon" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON = {
  book: svgI('<path d="M12 6.5C10.5 5 8 4.5 4 4.5v13c4 0 6.5.5 8 2 1.5-1.5 4-2 8-2v-13c-4 0-6.5.5-8 2z"/><path d="M12 6.5v13"/>'),
  puzzle: svgI('<path d="M9 4h4v2.5a1.5 1.5 0 0 0 3 0V4h4v6h-2.5a1.5 1.5 0 0 0 0 3H20v7h-6v-2.5a1.5 1.5 0 0 0-3 0V20H4v-7h2.5a1.5 1.5 0 0 0 0-3H4V4h5"/>'),
  hammer: svgI('<path d="M14 6l4 4"/><path d="M4 20l9-9"/><path d="M12.5 4.5l7 7-2 2-7-7z"/>'),
  layers: svgI('<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>'),
  search: svgI('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>', 17),
  sun: svgI('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', 17),
  moon: svgI('<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>', 17),
  voice: svgI('<path d="M4 10v4h4l5 4V6L8 10H4z"/><path d="M16.5 9a4 4 0 0 1 0 6"/><path d="M19 6.5a7.5 7.5 0 0 1 0 11"/>', 17),
  mute: svgI('<path d="M4 10v4h4l5 4V6L8 10H4z"/><path d="M17 10l4 4M21 10l-4 4"/>', 17),
  menu: svgI('<path d="M4 6h16M4 12h16M4 18h16"/>'),
  close: svgI('<path d="M6 6l12 12M18 6L6 18"/>'),
  play: svgI('<path d="M7 5l12 7-12 7z"/>', 15),
  pause: svgI('<path d="M8 5v14M16 5v14"/>', 15),
  replay: svgI('<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v5h5"/>', 15),
  prev: svgI('<path d="M15 6l-6 6 6 6"/>', 16),
  next: svgI('<path d="M9 6l6 6-6 6"/>', 16),
  clock: svgI('<circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 1.5M10 3h4"/>', 13),
  target: svgI('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>', 17),
  copy: svgI('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>', 14),
  github: svgI('<path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>', 17),
};
/* module icons: simple line drawings, coloured by CSS like the rest of the UI */
const MODICON = {
  foundations: svgI('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>', 17),
  'building-classes': svgI('<rect x="3" y="13" width="8" height="7" rx="1.5"/><rect x="13" y="13" width="8" height="7" rx="1.5"/><rect x="8" y="4" width="8" height="7" rx="1.5"/>', 17),
  'special-methods': svgI('<path d="M5 19L15 9"/><path d="M15 9l2-2 1.5 1.5-2 2z"/><path d="M18 3v2M21 6h-2M19.5 4.5l-1 1M9 4v2M8 5h2M19 13v2M18 14h2"/>', 17),
  inheritance: svgI('<circle cx="12" cy="5" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="M12 7.2v4.3M12 11.5H6v4.3M12 11.5h6v4.3"/>', 17),
  polymorphism: svgI('<circle cx="7" cy="7" r="3.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><path d="M7 13.5l3.8 6.5H3.2z"/><path d="M17 13.5l3.5 3.5-3.5 3.5-3.5-3.5z"/>', 17),
  'abstract-interfaces': svgI('<path d="M4 20V8l8-5 8 5v12"/><path d="M4 20h16"/><path d="M9 20v-6h6v6" stroke-dasharray="2 2"/>', 17),
  'real-code': svgI('<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>', 17),
  projects: svgI('<path d="M14 6l4 4"/><path d="M4 20l9-9"/><path d="M12.5 4.5l7 7-2 2-7-7z"/>', 17),
  revision: svgI('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>', 17),
};
const modIcon = m => MODICON[m.id] || '📘';
/* the course logo: a class (flat blueprint) with an object (a solid block) built on it */
const LOGO = `<svg class="brand__logo" viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
  <path d="M20 21 35 29.5 20 38 5 29.5Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2.6 2.2" opacity=".75"/>
  <path d="M20 4 31 10.3v11.4L20 28 9 21.7V10.3Z" fill="#F2A57F"/><path d="M9 10.3 20 16.6l11-6.3L20 4Z" fill="#F8D2B4"/>
  <path d="M20 16.6V28l11-6.3V10.3Z" fill="#D9784C"/>
  <path d="M20 4 31 10.3v11.4L20 28 9 21.7V10.3Z M9 10.3 20 16.6l11-6.3 M20 16.6V28" fill="none" stroke="#7A3A1E" stroke-width="1.2" stroke-linejoin="round"/></svg>`;

/* ---------- sidebar ---------- */
const openMods = new Set(JSON.parse(localStorage.getItem('oop-open-mods') || '[]'));
function renderSidebar(activeId) {
  const total = ALL.length, done = ALL.filter(l => Progress.state(l.id) === 'done').length;
  const act = activeId && byId[activeId];
  if (act) openMods.add(act.module.id);
  $('#sidebar').innerHTML = `
    <div class="tree-root">${ICON.book}<span class="tree-root__title">Course</span><span class="tree-root__meta">${total} lessons</span>
      <button class="tool-btn drawer-close" data-menu-close aria-label="Close menu">${ICON.close}</button></div>
    <nav class="toc">${COURSE.modules.map((m, mi) => {
      const mdone = m.lessons.filter(l => Progress.state(l.id) === 'done').length;
      const open = openMods.has(m.id);
      return `<section class="toc-chapter${open ? ' is-open' : ''}${act && act.module.id === m.id ? ' is-active' : ''}" data-mod="${m.id}">
        <button class="toc-chapter__head"><span class="toc-chapter__chev">›</span><span class="toc-chapter__icon">${modIcon(m)}</span>
          <span class="toc-chapter__title">${pad2(mi + 1)}. ${esc(m.title)}</span><span class="toc-chapter__count">${mdone}/${m.lessons.length}</span></button>
        <div class="toc-chapter__body">${m.lessons.map(l => {
          const st = Progress.state(l.id);
          return l.ready
            ? `<a class="toc-lesson is-${st}${l.id === activeId ? ' is-current' : ''}" href="#/learn/${l.id}/1"><span class="toc-mark"></span><span class="toc-lesson__title">${esc(l.title)}</span></a>`
            : `<span class="toc-lesson is-soon" title="Coming soon"><span class="toc-mark"></span><span class="toc-lesson__title">${esc(l.title)}</span><small>soon</small></span>`;
        }).join('')}</div></section>`;
    }).join('')}</nav>
    <div class="course-progress" role="status"><strong>Progress</strong><span class="meter"><i style="width:${total ? done / total * 100 : 0}%"></i></span><span class="course-progress__count">${done} / ${total}</span></div>`;
  $('#sidebar').querySelectorAll('.toc-chapter__head').forEach(b => b.onclick = () => {
    const sec = b.parentElement, id = sec.dataset.mod;
    sec.classList.toggle('is-open');
    sec.classList.contains('is-open') ? openMods.add(id) : openMods.delete(id);
    localStorage.setItem('oop-open-mods', JSON.stringify([...openMods]));
  });
  $('#sidebar').querySelectorAll('[data-menu-close], .toc-lesson').forEach(e => e.addEventListener('click', () => document.body.classList.remove('menu-open')));
}

/* ---------- blocks in the step card ---------- */
const TONES = { insight: ['💡', 'Key idea'], tip: ['✅', 'Tip'], warning: ['⚠️', 'Careful'], interview: ['🎯', 'Interview'], exam: ['📝', 'Govt / GATE exams'], mistake: ['❌', 'Common mistake'], note: ['📌', 'Note'], real: ['🌍', 'Real world'], cpp: ['🧩', 'In C++'], python: ['🐍', 'In Python'], java: ['☕', 'In Java'] };
const LANGS = { java: 'Java', cpp: 'C++', python: 'Python', text: 'Text' };
const CODE = {};          // copy buffer: id → source text
let codeN = 0;
const codeHTML = (lines, lang) => lines.map(l => tokenize(l, lang).map(([c, t]) => c ? `<span class="c-${c}">${esc(t)}</span>` : esc(t)).join('')).join('\n');
function codeFigure(b) {
  const id = 'code' + (++codeN), lang = b.lang || 'python';
  CODE[id] = b.lines.join('\n');
  return `<figure class="blk code">
    <div class="code__bar"><span class="code__file">${esc(b.file || '')}</span><span class="code__lang">${LANGS[lang] || ''}</span><button class="copy-btn" data-copy="${id}" title="Copy the code">${ICON.copy}<span>Copy</span></button></div>
    <pre><code>${codeHTML(b.lines, lang)}</code></pre>
    ${b.output ? `<div class="code__out"><span class="code__out-lab">▶ Output</span><pre>${esc(b.output.join('\n'))}</pre></div>` : ''}
    ${b.caption ? `<figcaption>${md(b.caption)}</figcaption>` : ''}</figure>`;
}
function renderBlock(b) {
  switch (b.type) {
    case 'callout': { const [ic, lab] = TONES[b.tone] || TONES.note; return `<div class="blk callout callout--${b.tone || 'note'}"><span class="callout__ic">${ic}</span><div><b class="callout__lab">${esc(b.title || lab)}</b><div>${md(b.text)}</div></div></div>`; }
    case 'table': return `<div class="blk tbl-wrap"><table class="tbl">${b.head ? `<tr>${b.head.map(h => `<th>${md(h)}</th>`).join('')}</tr>` : ''}${b.rows.map(r => `<tr>${r.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</table>${b.caption ? `<p class="blk__cap">${md(b.caption)}</p>` : ''}</div>`;
    case 'code': return codeFigure(b);
    case 'tabs': {
      const id = 'tabs' + (++codeN);
      return `<div class="blk tabs" id="${id}"><div class="tabs__bar" role="tablist">${b.items.map((it, k) => `<button role="tab" class="tabs__btn${k ? '' : ' is-on'}" data-tab="${k}">${esc(it.label || LANGS[it.lang] || 'Code')}</button>`).join('')}</div>
        ${b.items.map((it, k) => `<div class="tabs__panel"${k ? ' hidden' : ''}>${codeFigure(it)}</div>`).join('')}</div>`;
    }
    case 'checklist': return `<ul class="blk checklist">${b.items.map(i => `<li>${md(i)}</li>`).join('')}</ul>`;
    case 'steps': return `<ol class="blk seq">${b.items.map(i => `<li>${md(i)}</li>`).join('')}</ol>`;
    case 'compare': return `<div class="blk compare">${[b.left, b.right].map(s => `<div class="compare__col"><b>${md(s.title)}</b><ul>${s.items.map(i => `<li>${md(i)}</li>`).join('')}</ul></div>`).join('')}</div>`;
    case 'formula': return `<div class="blk formula"><div class="formula__f">${md(b.text)}</div>${b.note ? `<p>${md(b.note)}</p>` : ''}</div>`;
    case 'number': return `<div class="blk number"><b>${esc(b.value)}</b><span>${md(b.text)}</span></div>`;
    case 'say': return `<blockquote class="blk say"><span class="say__lab">🗣️ ${esc(b.title || 'Say it like this')}</span>${md(b.text)}</blockquote>`;
    case 'qa': return `<div class="blk qa">${b.items.map(it => `<details><summary>${md(it.q)}</summary><div>${md(it.a)}</div></details>`).join('')}</div>`;
    case 'pre': return `<pre class="blk pre">${esc(b.text)}</pre>`;
    default: return '';
  }
}
document.addEventListener('click', e => {
  const c = e.target.closest('[data-copy]');
  if (c) {
    const done = () => { c.classList.add('is-done'); c.querySelector('span').textContent = 'Copied'; setTimeout(() => { c.classList.remove('is-done'); c.querySelector('span').textContent = 'Copy'; }, 1500); };
    (navigator.clipboard ? navigator.clipboard.writeText(CODE[c.dataset.copy]) : Promise.reject()).then(done, () => {
      const ta = document.createElement('textarea'); ta.value = CODE[c.dataset.copy]; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch {} ta.remove();
    });
  }
  const t = e.target.closest('.tabs__btn');
  if (t) {
    const box = t.closest('.tabs');
    box.querySelectorAll('.tabs__btn').forEach((b, k) => b.classList.toggle('is-on', b === t));
    box.querySelectorAll('.tabs__panel').forEach((p, k) => { p.hidden = k !== +t.dataset.tab; });
  }
});
const KINDS = { concept: 'Concept', why: 'Why it matters', how: 'How it works', example: 'Example', code: 'In code', compare: 'Differences', interview: 'Interview', exam: 'Govt / GATE', mistake: 'Common mistake', drill: 'Practice drill', recap: 'Recap', project: 'Project' };

/* ---------- lesson player ---------- */
const P = { l: null, meta: null, i: 0, playing: false, speed: 1, stage: null, timer: null, speech: null, stepDone: false, stepStart: 0 };
const stepText = s => s.say || s.body.map(plain).join(' ');

async function go(i, speak = false) {
  const L = P.l, last = L.steps.length - 1;
  i = Math.max(0, Math.min(last, i));
  P.i = i;
  clearTimeout(P.timer);
  if (Narrator.owner === P) Narrator.stop();
  P.speech = null;
  history.replaceState(null, '', `#/learn/${L.id}/${i + 1}`);
  if (P.stage) P.stage.dead = true;
  const svg = $('#stage-svg');
  const st = new Stage(svg);
  st.speed = P.speed;
  P.stage = st;
  P.stepDone = false;
  svg.classList.add('instant');
  try {
    L.build(st);
    for (let j = 0; j < i; j++) await (L.steps[j].run ? L.steps[j].run(st, false) : null);
  } catch (e) { console.error(e); }
  if (st.dead) return;
  void svg.getBoundingClientRect();
  svg.classList.remove('instant');
  renderStep();
  Progress.seen(L.id, i, last);
  renderSidebar(L.id);
  if ((speak || P.playing) && Narrator.active()) P.speech = Narrator.say(stepText(L.steps[i]), P.speed, P);
  P.stepStart = performance.now();
  await new Promise(r => requestAnimationFrame(r));
  try { await (L.steps[i].run ? L.steps[i].run(st, true) : null); } catch (e) { console.error(e); }
  if (st.dead) return;
  P.stepDone = true;
  if (P.playing) scheduleNext();
}
function scheduleNext() {
  const st = P.stage, L = P.l, last = L.steps.length - 1;
  const advance = () => {
    if (!P.playing || st.dead) return;
    if (P.i < last) go(P.i + 1);
    else { P.playing = false; syncHud(); }
  };
  const readMs = () => (1800 + stepText(L.steps[P.i]).length * 40) / P.speed;
  if (Narrator.active()) {
    if (!P.speech) { P.speech = Narrator.say(stepText(L.steps[P.i]), P.speed, P); P.stepStart = performance.now(); }
    const sp = P.speech;
    sp.then(kind => {
      if (sp !== P.speech || !P.playing || st.dead) return;
      let wait = 800 / P.speed;
      if (kind !== 'end') wait = Math.max(wait, readMs() - (performance.now() - P.stepStart)); // voice failed: give reading time
      P.timer = setTimeout(advance, wait);
    });
  } else P.timer = setTimeout(advance, readMs());
}
function play() { P.playing = true; syncHud(); if (P.i === P.l.steps.length - 1 && P.stepDone) go(0); else if (P.stepDone) scheduleNext(); }
function pause() { P.playing = false; clearTimeout(P.timer); if (Narrator.owner === P) Narrator.stop(); P.speech = null; syncHud(); }
function syncHud() {
  const b = $('[data-a=play]'); if (!b) return;
  const last = P.l.steps.length - 1;
  b.innerHTML = P.playing ? `${ICON.pause}<span>Pause</span>` : P.i === last && P.stepDone ? `${ICON.replay}<span>Play again</span>` : `${ICON.play}<span>Play lesson</span>`;
  $('.stage').classList.toggle('is-playing', P.playing);
  const chip = $('.stage__chip');
  if (chip) chip.innerHTML = P.playing ? `<i class="dot-live"></i>Playing${Narrator.active() ? ' with voice' : ''}` : `Paused <kbd>Space</kbd>`;
}

function renderStep() {
  const L = P.l, s = L.steps[P.i], last = L.steps.length - 1, n = P.i + 1;
  $('#step-card').innerHTML = `
    <header class="step-card__head"><span class="step-card__count">Step ${n} of ${last + 1}</span><span class="kind kind--${s.kind}"><i></i>${KINDS[s.kind] || s.kind}</span></header>
    <div class="step-card__content"><h2 class="step-card__title">${md(s.title)}</h2>
      <div class="step-card__body">${s.body.map(p => `<p>${md(p)}</p>`).join('')}${(s.blocks || []).map(renderBlock).join('')}</div></div>`;
  const goals = L.goals || [];
  const gdone = goals.filter(g => g.step <= n).length;
  $('#learn-card').innerHTML = `<h3 class="learn-card__title">${ICON.target}<span>You'll learn</span><span class="learn-card__count">${gdone}/${goals.length}</span></h3>
    <ol class="goals">${goals.map(g => `<li class="goal${g.step <= n ? ' is-done' : ''}${g.step === n ? ' is-new' : ''}${g.step === n + 1 ? ' is-next' : ''}"><span class="goal__mark"></span><span class="goal__text">${md(g.text)}</span></li>`).join('')}</ol>`;
  document.querySelectorAll('.stepper__step').forEach((a, k) => { a.className = 'stepper__step ' + (k < P.i ? 'is-done' : k === P.i ? 'is-current' : 'is-todo'); });
  const cur = document.querySelector('.stepper__step.is-current');
  if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  $('[data-go=prev]').disabled = P.i === 0;
  const nx = $('[data-go=next] .btn__label');
  const nextL = ALL[ALL.indexOf(P.meta) + 1];
  nx.textContent = P.i < last ? 'Next' : nextL && nextL.ready ? 'Next lesson' : 'Course home';
  $('#step-card').scrollTop = 0;
  $('.rail').scrollTop = 0;
  syncHud();
}

async function renderLesson(id, stepNo) {
  const meta = byId[id];
  if (!meta || !meta.ready) return renderHome();
  setTab(meta.module.projects ? 'projects' : 'learn');
  document.body.dataset.view = 'lesson';
  pause();
  const L = await loadLesson(meta).catch(e => { console.error(e); return null; });
  if (!L) { $('#view').innerHTML = `<section class="main-pane"><p>Could not load this lesson.</p></section>`; return; }
  P.l = L; P.meta = meta;
  const mi = COURSE.modules.indexOf(meta.module);
  const bankCount = meta.q ? `${meta.q} questions` : 'Question bank';
  $('#view').innerHTML = `
    <section class="lesson" id="main">
      <div class="lesson__top">
        <div class="lesson__intro"><h1 class="lesson__title">${esc(meta.title)}</h1><p class="lesson__summary">${md(L.summary)}</p></div>
        <nav class="crumbs" aria-label="Breadcrumb"><a class="crumbs__chip" href="#/">${ICON.book}<span>Tutorials</span></a><span class="crumbs__chip is-current">${modIcon(meta.module)}<span>${esc(meta.module.title)}</span></span><span class="pill pill--${meta.priority}">${PRIO[meta.priority] || ''}</span></nav>
      </div>
      <div class="stage">
        <span class="stage__chip" role="status"></span>
        <svg id="stage-svg" class="stage__svg" viewBox="${L.viewBox || '0 0 800 560'}" role="img" aria-label="${esc(meta.title)}"></svg>
        <div class="stage__hud">
          <button class="hud-btn hud-btn--primary" data-a="play"></button>
          <button class="hud-btn" data-a="replay" title="Replay this step">${ICON.replay}<span>Replay step</span></button>
          <label class="hud-speed">Speed <select data-a="speed"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label>
          <span class="hud-hint"><kbd>Space</kbd> play · <kbd>←</kbd><kbd>→</kbd> steps</span>
        </div>
      </div>
    </section>
    <aside class="rail" aria-label="Step">
      <section class="card step-card" id="step-card"></section>
      <section class="card learn-card" id="learn-card"></section>
      ${L.askedAs && L.askedAs.length ? `<section class="card asked-card"><h3>📌 Asked as</h3><ul>${L.askedAs.map(a => `<li>${md(a.q)}${a.src ? `<small>${md(a.src)}</small>` : ''}</li>`).join('')}</ul></section>` : ''}
      ${L.source ? `<a class="card bank-card" href="${folder(meta)}${L.source}" download>⬇ Download the full program <b>${esc(L.source)}</b></a>` : ''}
      <a class="card bank-card" href="#/exercises/${meta.id}">🧩 Practise this lesson <b>${bankCount}</b> →</a>
    </aside>
    <footer class="lessonbar">
      <div class="lessonbar__meta"><span class="lessonbar__icon">${modIcon(meta.module)}</span>
        <span class="lessonbar__text"><small class="lessonbar__sub">Lesson ${meta.n} of ${ALL.length} · ${ICON.clock} ${L.minutes || 10} min</small><strong class="lessonbar__title">${esc(meta.title)}</strong></span></div>
      <nav class="stepper" aria-label="Steps">${L.steps.map((s, k) => `<a class="stepper__step" href="#/learn/${id}/${k + 1}" data-k="${k}" title="${esc(s.short || s.title)}"><span class="stepper__num">${k + 1}</span><span class="stepper__title">${esc(s.short || s.title)}</span></a>`).join('')}</nav>
      <div class="lessonbar__nav"><button class="btn btn--ghost" data-go="prev">${ICON.prev}<span class="btn__text">Previous</span></button><button class="btn btn--primary" data-go="next"><span class="btn__label">Next</span>${ICON.next}</button></div>
    </footer>`;
  $('[data-a=play]').onclick = () => P.playing ? pause() : play();
  $('[data-a=replay]').onclick = () => { pause(); go(P.i, true); };
  $('[data-a=speed]').onchange = e => { P.speed = +e.target.value; if (P.stage) P.stage.speed = P.speed; };
  document.querySelectorAll('.stepper__step').forEach(a => a.onclick = e => { e.preventDefault(); pause(); go(+a.dataset.k, true); });
  $('[data-go=prev]').onclick = () => { pause(); go(P.i - 1, true); };
  $('[data-go=next]').onclick = () => {
    pause();
    if (P.i < P.l.steps.length - 1) return go(P.i + 1, true);
    const nextL = ALL[ALL.indexOf(P.meta) + 1];
    location.hash = nextL && nextL.ready ? `#/learn/${nextL.id}/1` : '#/';
  };
  renderSidebar(id);
  go(Math.max(0, (stepNo || 1) - 1));
}
const PRIO = { must: '🔴 Must learn', imp: '🟡 Important', aware: '🟢 Awareness', gate: '🎯 Govt / GATE' };

/* ---------- home ---------- */
function heroArt() {
  // a class (blueprint) and the objects built from it, drawn with the lesson engine
  const svg = $('#hero-art');
  if (!svg) return;
  const s = new Stage(svg);
  svg.classList.add('instant');
  s.block('plan', 300, 300, { w: 230, d: 150, h: 0, tone: 'blueprint', label: 'class Car' });
  s.block('o1', 470, 205, { w: 120, d: 80, h: 34, label: 'car1', side: 'Red · 0 km/h' });
  s.block('o2', 590, 270, { w: 120, d: 80, h: 34, label: 'car2', side: 'Blue · 40 km/h', tone: 'accent' });
  s.block('o3', 470, 335, { w: 120, d: 80, h: 34, label: 'car3', side: 'White · 10 km/h' });
  s.arrow('a1', 'plan', 'o1', { kind: 'flow', bend: -18 });
  s.arrow('a2', 'plan', 'o2', { kind: 'flow', bend: -10 });
  s.arrow('a3', 'plan', 'o3', { kind: 'flow', bend: 12 });
  s.tag('t1', 300, 400, 'one class (the blueprint)', 'plain');
  s.tag('t2', 590, 390, 'many objects (built from it)', 'plain');
  Object.keys(s.items).forEach(k => { if (!k.includes('.')) s.show(k); });
}
function renderHome() {
  setTab('learn');
  document.body.dataset.view = 'wide';
  pause();
  const last = JSON.parse(localStorage.getItem('oop-last') || 'null');
  const first = ALL.find(l => l.ready);
  const cont = last && byId[last.id] && byId[last.id].ready ? last : first ? { id: first.id, step: 1 } : null;
  const ready = ALL.filter(l => l.ready).length;
  const qs = ALL.reduce((a, l) => a + (l.q || 0), 0);
  $('#view').innerHTML = `<section class="main-pane home">
    <div class="hero">
      <div class="hero__text"><h1>Object-Oriented Programming, <span class="grad">explained with animations</span></h1>
        <p>${md(COURSE.intro)}</p>
        <div class="hero__cta">${cont ? `<a class="btn btn--primary" href="#/learn/${cont.id}/${cont.step}">${ICON.play}${last ? 'Continue: ' + esc(byId[cont.id].title) : 'Start lesson 1'}</a>` : ''}<a class="btn btn--ghost" href="#/exercises">${ICON.puzzle}Question banks</a><a class="btn btn--ghost" href="#/reference">${ICON.layers}Revision sheet</a></div>
        <div class="hero__stats"><span><b>${ready}</b> of ${ALL.length} lessons ready</span><span><b>${qs}</b> practice questions</span><span>🔊 Voice narration (Indian English)</span><span>🐍 Python · ☕ Java and 🧩 C++ notes for exams</span></div>
        <div class="legend">${Object.entries(PRIO).map(([k, v]) => `<span class="pill pill--${k}">${v}</span>`).join('')}</div>
      </div>
      <svg id="hero-art" class="hero__art" viewBox="160 110 620 330" aria-hidden="true"></svg>
    </div>
    <div class="modgrid">${COURSE.modules.map((m, mi) => `<div class="modcard"><h3><span class="modcard__ic">${modIcon(m)}</span> Module ${mi + 1}: ${esc(m.title)}</h3>${m.blurb ? `<p class="modcard__blurb">${md(m.blurb)}</p>` : ''}<ol>${m.lessons.map(l => l.ready
      ? `<li><a href="#/learn/${l.id}/1">${pad2(l.n)}. ${esc(l.title)}</a> <i class="prio-dot prio-dot--${l.priority}" title="${PRIO[l.priority] || ''}"></i></li>`
      : `<li class="is-soon">${pad2(l.n)}. ${esc(l.title)} <small>soon</small></li>`).join('')}</ol></div>`).join('')}</div>
  </section>`;
  heroArt();
  renderSidebar(null);
}

/* ---------- exercises ---------- */
async function renderExercises(id) {
  setTab('exercises');
  document.body.dataset.view = 'wide';
  pause();
  if (!id) {
    $('#view').innerHTML = `<section class="main-pane"><h1>🧩 Exercises: question banks</h1>
      <p class="sub">Every lesson has a question bank built from real interview lists and past exam papers (PYQs), plus output-prediction and coding questions. Written questions open the model answer only after you try; MCQs and true/false check you at once. Progress is saved in this browser.</p>
      <div class="modgrid">${COURSE.modules.map((m, mi) => `<div class="modcard"><h3><span class="modcard__ic">${modIcon(m)}</span> Module ${mi + 1}: ${esc(m.title)}</h3><ol>${m.lessons.map(l => l.ready
        ? `<li><a href="#/exercises/${l.id}">${pad2(l.n)}. ${esc(l.title)}</a>${l.q ? ` <small>${l.q} Q</small>` : ''}</li>`
        : `<li class="is-soon">${pad2(l.n)}. ${esc(l.title)} <small>soon</small></li>`).join('')}</ol></div>`).join('')}</div></section>`;
    return renderSidebar(null);
  }
  const meta = byId[id];
  if (!meta || !meta.ready) return renderExercises();
  const bank = await loadBank(meta).catch(() => null);
  $('#view').innerHTML = `<section class="main-pane bank-page">
    <a class="back" href="#/exercises">← All question banks</a>
    <h1>Lesson ${meta.n}: ${esc(meta.title)} <small>question bank</small></h1>
    <p class="sub"><a href="#/learn/${meta.id}/1">▶ Open the animated lesson</a></p>
    ${bank && bank.intro ? `<div class="explain">${bank.intro}</div>` : ''}
    ${bank ? '' : '<p>This bank is not ready yet.</p>'}
    <div class="bank-bar"><span id="progress-count"></span>
      <div class="filters">${[['all', 'All'], ['todo', 'Not attempted yet'], ['verified', '✅ Seen in list'], ['pyq', '📜 Past exam'], ['core', '📚 Core'], ['mcq', '📝 MCQ'], ['output', '🖥️ Output'], ['code', '⌨️ Coding'], ['new', '✨ New']].map(([f, t], k) => `<button data-f="${f}"${k ? '' : ' class="active"'}>${t}</button>`).join('')}</div>
      <button id="reset-progress" class="ghost">Reset</button></div>
    <div id="bank"></div></section>`;
  if (bank) renderBank($('#bank'), bank, 'oop-bank-' + meta.id, meta.id);
  renderSidebar(meta.id);
}

/* ---------- projects ---------- */
function renderProjects() {
  setTab('projects');
  document.body.dataset.view = 'wide';
  pause();
  const mods = COURSE.modules.filter(m => m.projects);
  const list = mods.flatMap(m => m.lessons);
  $('#view').innerHTML = `<section class="main-pane"><h1>🔨 Projects: build it, then explain it</h1>
    <p class="sub">Small programs that use every OOP idea together. Each one is an animated walkthrough: the requirements, the classes you pick, the class diagram, the code step by step, the output, and how to explain the design in an interview. Every program was run and its output checked; download it and run it yourself.</p>
    <div class="projgrid">${list.map(l => `<div class="projcard${l.ready ? '' : ' is-soon'}"><h3>${pad2(l.n)}. ${esc(l.title)}</h3><p>${md(l.blurb || '')}</p>${l.uses ? `<p class="projcard__uses">${l.uses.split(',').map(u => `<span class="pill">${esc(u.trim())}</span>`).join(' ')}</p>` : ''}
      ${l.ready ? `<a class="btn btn--primary" href="#/learn/${l.id}/1">${ICON.play}Open the walkthrough</a>` : '<small>coming soon</small>'}</div>`).join('') || '<p>Projects are coming soon.</p>'}</div></section>`;
  renderSidebar(null);
}

/* ---------- reference: a revision sheet collected from every ready lesson ---------- */
async function renderReference() {
  setTab('reference');
  document.body.dataset.view = 'wide';
  pause();
  $('#view').innerHTML = `<section class="main-pane"><h1>📚 Reference: revise everything</h1><p class="sub">Loading the lessons…</p></section>`;
  const ready = ALL.filter(l => l.ready);
  await Promise.all(ready.map(l => loadLesson(l).catch(() => null)));
  const sec = { say: [], diff: [], exam: [], mistake: [] };
  ready.forEach(meta => {
    const L = OOP.lessons[meta.id]; if (!L) return;
    L.steps.forEach((s, k) => (s.blocks || []).forEach(b => {
      const at = `<a class="ref-from" href="#/learn/${meta.id}/${k + 1}">L${meta.n} · step ${k + 1}</a>`;
      if (b.type === 'say') sec.say.push({ meta, html: `<blockquote class="blk say"><span class="say__lab">🗣️ ${esc(b.title || 'Say it like this')}</span>${md(b.text)}</blockquote>${at}` });
      if ((b.type === 'table' || b.type === 'compare') && s.kind === 'compare') sec.diff.push({ meta, html: `<h4>${md(s.title)}</h4>${renderBlock(b)}${at}` });
      if (b.type === 'callout' && b.tone === 'exam') sec.exam.push({ meta, html: renderBlock(b) + at });
      if (b.type === 'callout' && b.tone === 'mistake') sec.mistake.push({ meta, html: renderBlock(b) + at });
    }));
  });
  const group = arr => {
    const out = []; let cur = null;
    arr.forEach(x => { if (x.meta !== cur) { cur = x.meta; out.push(`<h3 class="ref-lesson">${pad2(cur.n)}. ${esc(cur.title)}</h3>`); } out.push(`<div class="ref-item">${x.html}</div>`); });
    return out.join('') || '<p class="sub">Nothing here yet.</p>';
  };
  $('#view').innerHTML = `<section class="main-pane ref-page"><h1>📚 Reference: revise everything</h1>
    <p class="sub">Collected automatically from the ${ready.length} ready lessons: the interview answers to say, every "X vs Y" table, the exam notes and the common mistakes. Click a lesson link to watch the animation again.</p>
    <div class="reftabs">${[['say', '🗣️ Answers to say', sec.say.length], ['diff', '⚖️ Differences', sec.diff.length], ['exam', '📝 Exam notes', sec.exam.length], ['mistake', '❌ Mistakes to avoid', sec.mistake.length]].map(([k, t, n], i) => `<button data-ref="${k}"${i ? '' : ' class="active"'}>${t} <small>${n}</small></button>`).join('')}</div>
    ${Object.entries(sec).map(([k, arr], i) => `<div class="refsec" data-sec="${k}"${i ? ' hidden' : ''}>${group(arr)}</div>`).join('')}</section>`;
  document.querySelectorAll('.reftabs button').forEach(b => b.onclick = () => {
    document.querySelectorAll('.reftabs button').forEach(x => x.classList.toggle('active', x === b));
    document.querySelectorAll('.refsec').forEach(s => { s.hidden = s.dataset.sec !== b.dataset.ref; });
  });
  renderSidebar(null);
}

/* ---------- search (Ctrl K) ---------- */
function openSearch() {
  const box = $('#search');
  box.hidden = false;
  const inp = $('#search input'), list = $('#search ul');
  const draw = () => {
    const q = inp.value.trim().toLowerCase();
    const hits = ALL.filter(l => !q || (l.title + ' ' + l.module.title + ' ' + (l.keys || '')).toLowerCase().includes(q)).slice(0, 12);
    list.innerHTML = hits.map((l, k) => `<li${k ? '' : ' class="is-sel"'}><a href="${l.ready ? `#/learn/${l.id}/1` : '#/'}"><b>${pad2(l.n)}. ${esc(l.title)}</b><small>${esc(l.module.title)}${l.ready ? '' : ' · coming soon'}</small></a></li>`).join('') || '<li class="empty">No lesson matches.</li>';
  };
  inp.value = ''; draw(); inp.focus();
  inp.oninput = draw;
  inp.onkeydown = e => {
    if (e.key === 'Enter') { const a = list.querySelector('a'); if (a) { location.hash = a.getAttribute('href'); closeSearch(); } }
    if (e.key === 'Escape') closeSearch();
  };
  list.onclick = e => { if (e.target.closest('a')) closeSearch(); };
}
function closeSearch() { $('#search').hidden = true; }

/* ---------- voice menu ---------- */
function setupVoice() {
  const btn = $('[data-voice]'), menu = $('#voice-menu');
  const sync = () => {
    btn.innerHTML = Narrator.active() ? ICON.voice : ICON.mute;
    btn.title = Narrator.supported ? (Narrator.on ? 'Voice narration: on' : 'Voice narration: off') : 'Voice not supported in this browser';
    if (!Narrator.supported) { menu.innerHTML = '<p>Voice narration is not supported in this browser. Try Microsoft Edge or Google Chrome.</p>'; return; }
    const cur = Narrator.pick();
    menu.innerHTML = `<button class="vm-toggle">${Narrator.on ? '🔊 Voice narration: ON' : '🔇 Voice narration: OFF'}</button>
      <label>Voice <select class="vm-voice">${Narrator.voices.map(v => `<option value="${esc(v.name)}"${cur && cur.name === v.name ? ' selected' : ''}>${esc(v.name.replace(/^Microsoft /, '').replace(/ Online \(Natural\)/, ' (natural)'))}</option>`).join('') || '<option>Default voice</option>'}</select></label>
      <button class="vm-test">▶ Test voice</button>
      <p class="vm-tip">Tip: open in <b>Microsoft Edge</b> for natural Indian-English voices (Neerja / Prabhat).</p>`;
    menu.querySelector('.vm-toggle').onclick = () => Narrator.setOn(!Narrator.on);
    menu.querySelector('.vm-voice').onchange = e => Narrator.setVoice(e.target.value);
    menu.querySelector('.vm-test').onclick = () => { if (P.l) pause(); if (!Narrator.on) Narrator.setOn(true); Narrator.say('Hello! I will explain each step of this lesson in simple words.', 1); };
    if (P.l) syncHud();
  };
  Narrator.listeners.push(sync);
  sync();
  btn.onclick = e => { e.stopPropagation(); menu.hidden = !menu.hidden; };
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) menu.hidden = true; });
}

/* ---------- router ---------- */
function setTab(t) { document.querySelectorAll('.topnav__item').forEach(a => a.classList.toggle('is-active', a.dataset.tab === t)); }
function route() {
  const [, a, b, c] = (location.hash || '#/').replace(/^#/, '').split('/');
  if (a === 'learn' && b) return renderLesson(b, +c || 1);
  if (a === 'exercises') return renderExercises(b);
  if (a === 'projects') return renderProjects();
  if (a === 'reference') return renderReference();
  return renderHome();
}
window.addEventListener('hashchange', () => {
  // step changes made by go() use replaceState, so this only fires for real navigation
  const m = location.hash.match(/^#\/learn\/([^/]+)\/(\d+)/);
  if (m && P.l && P.l.id === m[1] && document.body.dataset.view === 'lesson') { pause(); return go(+m[2] - 1, true); }
  route();
});

/* ---------- keys & boot ---------- */
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return; }
  if (e.key === 'Escape') { closeSearch(); document.body.classList.remove('menu-open'); }
  if (document.body.dataset.view !== 'lesson' || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || !$('#search').hidden) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); pause(); go(P.i + 1, true); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); pause(); go(P.i - 1, true); }
  if (e.key === ' ') { e.preventDefault(); P.playing ? pause() : play(); }
});
$('.brand').insertAdjacentHTML('afterbegin', LOGO);
document.querySelectorAll('[data-icon]').forEach(e => { e.insertAdjacentHTML('afterbegin', ICON[e.dataset.icon] || ''); });
$('[data-search]').onclick = openSearch;
$('#search').addEventListener('click', e => { if (e.target.id === 'search') closeSearch(); });
$('[data-theme-toggle]').onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('oop-theme', root.dataset.theme); syncThemeBtn(); };
document.querySelectorAll('[data-menu]').forEach(b => b.onclick = () => document.body.classList.add('menu-open'));
document.querySelector('.scrim').onclick = () => document.body.classList.remove('menu-open');
syncThemeBtn();
setupVoice();
// text is measured to size the cards, so draw only after the web fonts are loaded (or after 2.5 s at most)
const fontsReady = document.fonts
  ? Promise.all(['400 14px Inter', '700 14px Inter', '800 14px Inter', '400 13px "JetBrains Mono"', '700 13px "JetBrains Mono"'].map(f => document.fonts.load(f).catch(() => null)))
  : Promise.resolve();
Promise.race([fontsReady, new Promise(r => setTimeout(r, 2500))]).then(route);

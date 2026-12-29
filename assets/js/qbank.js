/* Question bank renderer: written, MCQ and true/false questions, with progress saved in the browser.
 * Bank format: OOP.bank('<lessonId>', { intro?, sections: [{ title, note, qs: [
 *   { type: 'w' | 'mcq' | 'tf', tag, src?, step?, q, code?, a, opts?, ans? } ] }] })
 *   tag: verified (seen on an opened interview list; src required) | pyq (past exam paper; src with exam + year required)
 *        | core (standard question, not tied to a source) | mcq (MCQ practice) | output (predict the output; the code was run)
 *        | code (write a small program; the model answer was compiled and run) | new (written for the lesson)
 *   code: { lang: 'python' (default) | 'java' | 'cpp', lines: [...] } shown under the question.
 *   step: 1-based step of the lesson that explains it (the "Watch" link opens that step).
 *   For MCQs, ans = index of the right option; for true/false, ans = true | false.
 */
const QTAGS = {
  verified: ['must', '✅ Seen in a prep list'],
  pyq: ['gate', '📜 Past exam question'],
  core: ['imp', '📚 Core basic'],
  mcq: ['imp', '📝 MCQ practice'],
  output: ['out', '🖥️ Predict the output'],
  code: ['code', '⌨️ Coding task'],
  new: ['aware', '✨ New practice question'],
};

function renderBank(rootEl, bank, storeKey, lessonId) {
  const saved = JSON.parse(localStorage.getItem(storeKey) || '{}');
  const save = () => localStorage.setItem(storeKey, JSON.stringify(saved));
  let n = 0;
  const ex = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const snippet = c => c ? `<pre class="qcode"><code>${codeHTML(c.lines, c.lang || 'python')}</code></pre>` : '';
  rootEl.innerHTML = bank.sections.map(sec => `
    <section class="qsec">
      <h2>${sec.title}</h2>${sec.note ? `<p class="sub">${sec.note}</p>` : ''}
      ${sec.qs.map(q => {
        const id = 'q' + (++n);
        q.id = id;
        const [cls, label] = QTAGS[q.tag] || QTAGS.core;
        const watch = q.from ? `<a href="${q.from}">▶ ${q.fromLabel || 'Watch the lesson'}</a>`
          : `<a href="#/learn/${lessonId}/${q.step || 1}">▶ Watch step ${q.step || 1}</a>`;
        let body = '';
        if (q.type === 'w') body = `<textarea placeholder="Write your answer here first…"></textarea><button class="check">Show model answer</button>`;
        if (q.type === 'mcq') body = `<div class="opts">${q.opts.map((o, k) => `<button data-k="${k}">(${'abcde'[k]}) ${ex(o)}</button>`).join('')}</div>`;
        if (q.type === 'tf') body = `<div class="opts tf"><button data-k="true">True</button><button data-k="false">False</button></div>`;
        return `<div class="bank-q" id="${id}" data-type="${q.type}">
          <div class="qhead"><b>Q${n}.</b> <span class="pill pill--${cls}">${label}</span> <span class="qwatch">${watch}</span></div>
          <p class="qtext">${md(q.q)}</p>${snippet(q.code)}${q.src ? `<p class="qsrc">Source: ${md(q.src)}</p>` : ''}
          ${body}
          <div class="feedback">${q.type === 'w' ? '<b>Model answer:</b> ' : ''}${q.type === 'mcq' ? `<b>Answer: (${'abcde'[q.ans]}) ${ex(q.opts[q.ans])}.</b> ` : ''}${q.type === 'tf' ? `<b>Answer: ${q.ans ? 'True' : 'False'}.</b> ` : ''}${md(q.a)}${q.answerCode ? snippet(q.answerCode) : ''}</div>
        </div>`;
      }).join('')}
    </section>`).join('');

  const all = bank.sections.flatMap(s => s.qs);
  const counter = document.getElementById('progress-count');
  const update = () => {
    const done = all.filter(q => saved[q.id]).length;
    const right = all.filter(q => saved[q.id] && saved[q.id].ok === true).length;
    const objective = all.filter(q => saved[q.id] && saved[q.id].ok !== undefined).length;
    counter.innerHTML = `Attempted <b>${done}</b> / ${all.length}` + (objective ? ` · MCQ / True-False score: <b>${right}</b> / ${objective}` : '');
  };
  const reveal = (q, div, state) => {
    div.querySelector('.feedback').classList.add('show');
    div.classList.add('done');
    if (q.type === 'w') div.querySelector('textarea').value = state.text || '';
    else div.querySelectorAll('.opts button').forEach(b => {
      b.disabled = true;
      if (b.dataset.k === String(q.ans)) b.classList.add('right');
      if (b.dataset.k === state.pick && state.pick !== String(q.ans)) b.classList.add('wrong');
    });
  };
  all.forEach(q => {
    const div = document.getElementById(q.id);
    if (saved[q.id]) reveal(q, div, saved[q.id]);
    if (q.type === 'w') {
      const ta = div.querySelector('textarea');
      div.querySelector('.check').onclick = () => {
        if (ta.value.trim().length < 10) { ta.placeholder = 'Write your own answer first (at least one sentence), then check.'; ta.focus(); return; }
        saved[q.id] = { text: ta.value }; save(); reveal(q, div, saved[q.id]); update();
      };
    } else {
      div.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
        saved[q.id] = { pick: b.dataset.k, ok: b.dataset.k === String(q.ans) }; save(); reveal(q, div, saved[q.id]); update();
      });
    }
  });
  document.querySelectorAll('.filters button').forEach(btn => btn.onclick = () => {
    document.querySelectorAll('.filters button').forEach(b => b.classList.toggle('active', b === btn));
    const f = btn.dataset.f;
    all.forEach(q => { document.getElementById(q.id).style.display = f === 'all' || (f === 'todo' ? !saved[q.id] : q.tag === f) ? '' : 'none'; });
    document.querySelectorAll('.qsec').forEach(s => { s.style.display = [...s.querySelectorAll('.bank-q')].some(d => d.style.display !== 'none') ? '' : 'none'; });
  });
  document.getElementById('reset-progress').onclick = () => {
    if (!confirm('Clear all your answers on this page?')) return;
    localStorage.removeItem(storeKey);
    location.reload();
  };
  update();
}

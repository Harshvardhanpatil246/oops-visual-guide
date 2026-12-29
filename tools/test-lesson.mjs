/*
 * Test one lesson in headless Microsoft Edge (Chrome DevTools Protocol). No npm packages needed.
 *
 *   CDP_PORT=<your own free port> node tools/test-lesson.mjs <lessonId> [shotDir] [dark|light]
 *
 * Checks: page loads with no JS errors · "Play lesson" auto-plays to the last step · at every step, no stage item
 * sits outside the picture and no two visible items overlap (blocks, areas and arrows are allowed to) · every step
 * has narration text · the question bank renders, MCQ / true-false / written gate work and progress survives a reload.
 * With shotDir, saves one PNG of the stage per step (final frame) and one of the step card for every step.
 * The browser profile is created in the system temp folder and deleted at the end (it can grow to hundreds of MB).
 */
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [id, shotDir, theme = 'dark'] = process.argv.slice(2);
if (!id) { console.error('usage: CDP_PORT=9xxx node tools/test-lesson.mjs <lessonId> [shotDir] [dark|light]'); process.exit(2); }
const port = Number(process.env.CDP_PORT);
if (!port) { console.error('Set CDP_PORT to your own free port (each agent uses a different one).'); process.exit(2); }
const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const base = pathToFileURL(join(repo, 'index.html')).href;
const EDGE = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
const prof = join(tmpdir(), `oop-test-${port}-${Date.now()}`);
mkdirSync(prof, { recursive: true });
const proc = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check',
  '--autoplay-policy=no-user-gesture-required', '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const errors = [];
let ws, id_ = 0; const pending = {};
const send = (method, params = {}) => new Promise(r => { const i = ++id_; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async expr => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); return r.result?.value; };
const waitFor = async (expr, ms = 30000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await ev(expr)) return true; } catch {} await sleep(250); } return false; };
const finish = code => { try { ws && ws.close(); } catch {} proc.kill(); setTimeout(() => { try { rmSync(prof, { recursive: true, force: true }); } catch {} process.exit(code); }, 1500); };
const clip = async sel => { const r = await ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; })()`); return r && r[2] > 0 ? { x: r[0], y: r[1], width: r[2], height: Math.min(r[3], 2000), scale: 1 } : null; };

try {
  let targets;
  for (let i = 0; i < 300 && !targets; i++) {
    for (const h of ['127.0.0.1', '[::1]']) { try { targets = (await (await fetch(`http://${h}:${port}/json`)).json()).filter(t => t.type === 'page'); if (targets.length) break; targets = null; } catch {} }
    if (!targets) await sleep(250);
  }
  if (!targets) throw new Error('Edge did not start on port ' + port);
  ws = new WebSocket(targets[0].webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  ws.onmessage = m => {
    const d = JSON.parse(m.data);
    if (d.id && pending[d.id]) { pending[d.id](d.result || {}); delete pending[d.id]; }
    if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
    if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(d.params.args.map(a => a.value || a.description).join(' '));
  };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: base });
  await sleep(600);
  await ev(`localStorage.setItem('oop-theme', '${theme}'); localStorage.setItem('oop-voice-on', '0'); 1`);

  // 1) load + auto-play (about:blank first, so the page really reloads with the settings above: voice off, theme)
  await send('Page.navigate', { url: 'about:blank' });
  await sleep(300);
  await send('Page.navigate', { url: `${base}#/learn/${id}/1` });
  if (!await waitFor(`typeof P !== 'undefined' && P.l && P.l.id === ${JSON.stringify(id)} && P.stepDone`, 40000)) throw new Error('lesson did not load');
  const nSteps = await ev('P.l.steps.length');
  console.log(`loaded "${await ev('P.meta.title')}" with ${nSteps} steps, ${await ev('(P.l.goals||[]).length')} goals`);
  const words = await ev(`P.l.steps.map(s => stepText(s).split(/\\s+/).filter(Boolean).length)`);
  console.log(`narration words per step: ${words.join(', ')}`);
  if (words.some(w => w < 8)) console.log('  ⚠ a step has almost no narration');
  await ev(`P.speed = 1.5; document.querySelector('[data-a=play]').click(); 1`);
  const t0 = Date.now();
  const ok = await waitFor(`P.i === P.l.steps.length - 1 && P.stepDone && !P.playing`, 8 * 60 * 1000);
  console.log(`auto-play (voice off): ${ok ? 'reached the last step' : 'STOPPED at step ' + (await ev('P.i + 1'))} in ${Math.round((Date.now() - t0) / 1000)}s`);

  // 2) every step: bounds + overlaps (+ screenshots)
  if (shotDir) mkdirSync(shotDir, { recursive: true });
  const problems = [];
  for (let k = 0; k < nSteps; k++) {
    await ev(`pause(); go(${k}); 1`);
    await waitFor(`P.i === ${k} && P.stepDone`, 30000);
    await sleep(900);
    const rep = await ev(`(() => {
      const svg = document.getElementById('stage-svg'), vb = svg.viewBox.baseVal, inv = svg.getScreenCTM().inverse();
      const box = el => { const r = el.getBoundingClientRect(); const p1 = new DOMPoint(r.left, r.top).matrixTransform(inv), p2 = new DOMPoint(r.right, r.bottom).matrixTransform(inv); return { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y }; };
      const vis = el => getComputedStyle(el).opacity !== '0' && el.getBoundingClientRect().width > 0;
      const items = [];
      Object.entries(P.stage.items).forEach(([name, it]) => {
        const g = it.g; if (!g || name.includes('.') || g.tagName === 'line' || g.classList.contains('packet')) return;
        if (g.classList.contains('item') && !g.classList.contains('on')) return;
        if (!vis(g)) return;
        const kind = g.classList.contains('arrow') ? 'arrow' : g.classList.contains('block') ? 'block' : (g.classList.contains('area') || g.classList.contains('ring')) ? 'area' : 'box';
        const b = kind === 'block' ? box(g.querySelector('.blk-top').parentNode) : box(g);
        if (kind === 'block') { const s = g.querySelector('.blk-shadow'); if (s) { /* the blurred shadow may spill over the edge */ } }
        items.push({ name, b, kind });
      });
      const out = [];
      items.forEach(i => { if (i.kind === 'arrow') return; const b = i.b; if (b.x1 < vb.x - 1 || b.y1 < vb.y - 1 || b.x2 > vb.x + vb.width + 1 || b.y2 > vb.y + vb.height + 1) out.push('OUTSIDE ' + i.name + ' [' + [b.x1, b.y1, b.x2, b.y2].map(Math.round) + ']'); });
      for (let a = 0; a < items.length; a++) for (let c = a + 1; c < items.length; c++) {
        const A = items[a], B = items[c];
        if (A.kind !== 'box' || B.kind !== 'box') continue;
        const ix = Math.min(A.b.x2, B.b.x2) - Math.max(A.b.x1, B.b.x1), iy = Math.min(A.b.y2, B.b.y2) - Math.max(A.b.y1, B.b.y1);
        if (ix > 2 && iy > 2 && ix * iy > 40) out.push('OVERLAP ' + A.name + ' x ' + B.name + ' (' + Math.round(ix) + 'x' + Math.round(iy) + ')');
      }
      return out;
    })()`);
    if (rep && rep.length) problems.push(`step ${k + 1}: ${rep.join('; ')}`);
    if (shotDir) {
      const c1 = await clip('.stage');
      const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false, clip: c1 });
      writeFileSync(join(shotDir, `step${pad(k + 1)}.png`), Buffer.from(shot.data, 'base64'));
      // the whole step card, even when it is taller than the screen (rail unclipped, step bar hidden for the shot)
      await ev(`(() => { const r = document.querySelector('.rail'); r.scrollTop = 0; r.style.overflow = 'visible'; document.querySelector('.lessonbar').style.visibility = 'hidden'; return 1; })()`);
      const c2 = await clip('#step-card');
      if (c2) {
        const s2 = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: c2 });
        writeFileSync(join(shotDir, `card${pad(k + 1)}.png`), Buffer.from(s2.data, 'base64'));
      }
      await ev(`(() => { document.querySelector('.rail').style.overflow = ''; document.querySelector('.lessonbar').style.visibility = ''; return 1; })()`);
    }
  }
  console.log(problems.length ? 'layout problems:\n  ' + problems.join('\n  ') : 'layout: clean at every step');

  // 3) question bank
  await send('Page.navigate', { url: `${base}#/exercises/${id}` });
  await waitFor(`document.querySelectorAll('.bank-q').length > 0`, 30000);
  const cards = await ev(`document.querySelectorAll('.bank-q').length`);
  const mcq = await ev(`(() => { const d = document.querySelector('.bank-q[data-type=mcq]'); if (!d) return 'none'; d.querySelector('.opts button').click(); return !!d.querySelector('.right') && d.querySelector('.feedback').classList.contains('show'); })()`);
  const tf = await ev(`(() => { const d = document.querySelector('.bank-q[data-type=tf]'); if (!d) return 'none'; d.querySelector('[data-k=true]').click(); return !!d.querySelector('.right'); })()`);
  const gate = await ev(`(() => { const d = document.querySelector('.bank-q[data-type=w]'); if (!d) return 'none'; d.querySelector('.check').click(); const a = d.querySelector('.feedback').classList.contains('show'); d.querySelector('textarea').value = 'A class is a blueprint for objects.'; d.querySelector('.check').click(); return (a ? 'OPEN-TOO-EARLY' : 'closed') + '->' + d.querySelector('.feedback').classList.contains('show'); })()`);
  const steps = await ev(`[...document.querySelectorAll('.qwatch a')].map(a => a.getAttribute('href')).filter(h => /#\\/learn\\//.test(h)).every(h => { const n = +h.split('/').pop(); return n >= 1 && n <= ${nSteps}; })`);
  const tags = await ev(`[...document.querySelectorAll('.bank-q .pill')].reduce((m, p) => (m[p.textContent] = (m[p.textContent] || 0) + 1, m), {})`);
  await send('Page.reload'); await sleep(500);
  await waitFor(`document.querySelectorAll('.bank-q').length > 0`, 30000);
  const after = await ev(`document.getElementById('progress-count').textContent`);
  console.log(`bank: ${cards} questions · mcq ${mcq} · tf ${tf} · written gate ${gate} · step links valid ${steps} · after reload: ${after}`);
  console.log('bank tags: ' + Object.entries(tags || {}).map(([k, v]) => `${k} ${v}`).join(' · '));
  console.log('ERRORS:', errors.length ? errors : 'none');
  finish(errors.length || !ok ? 1 : 0);
} catch (e) {
  console.error('TEST FAILED:', e.message);
  console.log('ERRORS:', errors.length ? errors : 'none');
  finish(1);
}
function pad(n) { return String(n).padStart(2, '0'); }

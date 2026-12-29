/*
 * Compile and run every program in a lesson and its question bank, and compare with what the page shows.
 *   node tools/check-code.mjs <lessonId>|all
 *
 * What is checked (nothing else is touched):
 *   lesson.js   step blocks { type: 'code', lang, lines, output: [...] }       → must compile, run and print exactly `output`
 *               { type: 'code', ..., expect: 'compile-error', errorHas: 'x' } → must FAIL to compile (and mention `errorHas`)
 *               { type: 'tabs', items: [ same as code ] }                     → each item as above
 *   questions.js { code: {lang, lines}, out: [...] }   (predict-the-output)    → `code` must print exactly `out`
 *               { code: {...}, expect: 'compile-error' }                      → `code` must fail to compile
 *               { answerCode: {lang, lines, output?} }  (coding task)          → must compile (and print `output` if given)
 * Blocks with no `output` and no `expect` are fragments: they are shown but not run.
 * Java: the file is named after the public class (or the class with main). C++: g++ -std=c++17. Python: python -I.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { OOP: { lessons: {}, banks: {}, lesson(o) { this.lessons[o.id] = o; }, bank(id, o) { this.banks[id] = o; } } };
vm.createContext(ctx);
vm.runInContext(readFileSync(join(repo, 'assets/js/course.js'), 'utf8') + '\nthis.COURSE = COURSE;', ctx);
const ALL = ctx.COURSE.modules.flatMap(m => m.lessons.map(l => ({ ...l, module: m })));
const pad2 = n => String(n).padStart(2, '0');
const work = join(tmpdir(), `oop-check-${process.pid}`);

const norm = s => s.replace(/\r\n/g, '\n').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', timeout: 30000, ...opts });
  return { code: r.status, out: (r.stdout || '') + '', err: (r.stderr || '') + (r.error ? String(r.error) : '') };
}
/* returns { compiled: bool, out, err } */
function execute(lang, src, n) {
  const dir = join(work, 'p' + n);
  mkdirSync(dir, { recursive: true });
  if (lang === 'java') {
    const pub = /public\s+(?:final\s+|abstract\s+)*class\s+(\w+)/.exec(src);
    let main = pub ? pub[1] : null;
    if (!main) { // the class that contains main()
      const classes = [...src.matchAll(/\bclass\s+(\w+)/g)];
      const mi = src.search(/static\s+void\s+main\s*\(/);
      for (const c of classes) if (c.index < mi) main = c[1];
    }
    if (!main) return { compiled: false, out: '', err: 'no class with main() found' };
    writeFileSync(join(dir, main + '.java'), src);
    const c = run('javac', ['-encoding', 'UTF-8', '-d', dir, join(dir, main + '.java')]);
    if (c.code !== 0) return { compiled: false, out: '', err: c.err + c.out };
    const r = run('java', ['-Dfile.encoding=UTF-8', '-Dstdout.encoding=UTF-8', '-cp', dir, main]);
    return { compiled: true, out: r.out, err: r.err, exit: r.code };
  }
  if (lang === 'cpp') {
    writeFileSync(join(dir, 'main.cpp'), src);
    const exe = join(dir, 'main.exe');
    const c = run('g++', ['-std=c++17', '-static-libstdc++', '-static-libgcc', '-o', exe, join(dir, 'main.cpp')]);
    if (c.code !== 0) return { compiled: false, out: '', err: c.err + c.out };
    const r = run(exe, []);
    return { compiled: true, out: r.out, err: r.err, exit: r.code };
  }
  if (lang === 'python') {
    writeFileSync(join(dir, 'main.py'), src);
    const c = run('python', ['-I', '-m', 'py_compile', join(dir, 'main.py')]);
    if (c.code !== 0) return { compiled: false, out: '', err: c.err + c.out };
    const r = run('python', ['-X', 'utf8', '-I', join(dir, 'main.py')]);
    return { compiled: true, out: r.out, err: r.err, exit: r.code };
  }
  return { compiled: false, out: '', err: 'unknown language ' + lang };
}

let n = 0, fails = 0, checked = 0;
function check(where, c, expectOut, expect, errorHas) {
  const lang = c.lang || 'python';
  if (lang === 'text') return;
  const src = c.lines.join('\n') + '\n';
  const r = execute(lang, src, ++n);
  checked++;
  if (expect === 'compile-error') {
    if (r.compiled) { fails++; console.log(`  ✖ ${where}: expected a COMPILE ERROR, but it compiled`); return; }
    if (errorHas && !r.err.includes(errorHas)) { fails++; console.log(`  ✖ ${where}: compile error does not mention "${errorHas}":\n${indent(r.err)}`); return; }
    console.log(`  ✔ ${where}: compile error as expected (${firstLine(r.err)})`);
    return;
  }
  if (!r.compiled) { fails++; console.log(`  ✖ ${where}: does not compile:\n${indent(r.err)}`); return; }
  if (r.exit && expect !== 'runtime-error') { fails++; console.log(`  ✖ ${where}: exits with code ${r.exit}:\n${indent(r.err)}`); return; }
  if (expectOut) {
    const want = norm(expectOut.join('\n')), got = norm(r.out);
    if (want !== got) { fails++; console.log(`  ✖ ${where}: output differs\n    page shows:\n${indent(want)}\n    program prints:\n${indent(got)}`); return; }
  }
  console.log(`  ✔ ${where}${expectOut ? ': output matches' : ': compiles and runs'}`);
}
const indent = s => s.split('\n').slice(0, 14).map(l => '      ' + l).join('\n');
const firstLine = s => (s.split('\n').find(l => /error/i.test(l)) || s.split('\n')[0] || '').trim().slice(0, 110);

function lessonOf(meta) {
  const dir = join(repo, 'lessons', `${pad2(meta.n)}-${meta.id}`);
  console.log(`\n${pad2(meta.n)}-${meta.id}`);
  vm.runInContext(readFileSync(join(dir, 'lesson.js'), 'utf8'), ctx);
  const L = ctx.OOP.lessons[meta.id];
  L.steps.forEach((s, k) => (s.blocks || []).forEach((b, j) => {
    const items = b.type === 'code' ? [b] : b.type === 'tabs' ? b.items : [];
    items.forEach((c, t) => { if (c.output || c.expect || c.run) check(`step ${k + 1} block ${j + 1}${b.type === 'tabs' ? ' tab ' + (c.label || c.lang) : ''}`, c, c.output, c.expect, c.errorHas); });
  }));
  const bf = join(dir, 'questions.js');
  if (existsSync(bf)) {
    vm.runInContext(readFileSync(bf, 'utf8'), ctx);
    const B = ctx.OOP.banks[meta.id];
    let q = 0;
    B && B.sections.forEach(sec => sec.qs.forEach(Q => {
      q++;
      if (Q.code && (Q.out || Q.expect)) check(`Q${q} (${Q.tag})`, Q.code, Q.out, Q.expect, Q.errorHas);
      else if (Q.tag === 'output') { fails++; console.log(`  ✖ Q${q}: an "output" question needs code + out (or expect)`); }
      if (Q.answerCode && Q.answerCode.lang !== 'text') check(`Q${q} model answer`, Q.answerCode, Q.answerCode.output, Q.answerCode.expect);
    }));
  }
}

const arg = process.argv[2];
if (!arg) { console.error('usage: node tools/check-code.mjs <lessonId>|all'); process.exit(2); }
const list = arg === 'all' ? ALL.filter(l => l.ready) : ALL.filter(l => l.id === arg);
if (!list.length) { console.error('No such lesson in course.js: ' + arg); process.exit(1); }
mkdirSync(work, { recursive: true });
try { list.forEach(lessonOf); } finally { rmSync(work, { recursive: true, force: true }); }
console.log(`\n${checked} programs checked, ${fails} problem${fails === 1 ? '' : 's'}.`);
process.exit(fails ? 1 : 0);

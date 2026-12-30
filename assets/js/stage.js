/*
 * OOPs Visual Guide: drawing engine (Stage) and voice narration (Narrator).
 * Built on the engine of the CN / OS / DBMS Visual Guides (same author) and extended for OOP:
 *   s.block()  isometric 3D block (the course's look)     s.cls()   UML class card
 *   s.obj()    object card (an instance with its values)  s.code()  code panel with line highlighting
 *   s.slot()   a variable (on the stack)                  s.arrow() UML and reference arrows
 * A lesson = { build(stage), steps: [{ run(stage, animate) }] }. app.js rebuilds the picture, replays the
 * earlier steps instantly (animate = false) and then animates the current step (animate = true).
 * Items start hidden: s.show(id) / s.hide(id). Draw back-to-front: later items are painted on top.
 */
const SVGNS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(SVGNS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function txt(parent, x, y, s, attrs = {}) {
  const t = el('text', { x, y, 'text-anchor': 'middle', ...attrs }, parent);
  t.textContent = s;
  return t;
}

/* ---------- syntax colouring: used by the stage's code panels and by the step card's code blocks ---------- */
const KW = {
  java: 'abstract assert boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long native new package private protected public return short static super switch synchronized this throw throws transient try var void volatile while record sealed permits non-sealed true false null',
  cpp: 'auto bool break case catch char class const constexpr continue default delete do double else enum explicit extern false final float for friend if inline int long mutable namespace new nullptr operator override private protected public return short signed sizeof static struct switch template this throw true try typedef typename union unsigned using virtual void volatile while',
  python: 'and as assert break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return self super True try while with yield',
};
const KWSET = Object.fromEntries(Object.entries(KW).map(([k, v]) => [k, new Set(v.split(' '))]));
/* Split one line of code into [class, text] tokens. class: kw | ty | st | cm | nu | an | '' */
function tokenize(line, lang = 'python') {
  const kw = KWSET[lang] || KWSET.python;
  const re = lang === 'python'
    ? /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(@\w+)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|(\s+|.)/g
    : /(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(@\w+|#\s*\w+)|(\b\d+(?:\.\d+)?[fFdDlL]?\b)|([A-Za-z_]\w*)|(\s+|.)/g;
  const out = [];
  let m;
  const push = (c, t) => { const last = out[out.length - 1]; if (last && last[0] === c && c === '') last[1] += t; else out.push([c, t]); };
  if (lang === 'text') return [['', line]];
  while ((m = re.exec(line))) {
    if (m[1]) push('cm', m[1]);
    else if (m[2]) push('st', m[2]);
    else if (m[3]) push('an', m[3]);
    else if (m[4]) push('nu', m[4]);
    else if (m[5]) push(kw.has(m[5]) ? 'kw' : /^[A-Z]/.test(m[5]) ? 'ty' : '', m[5]);
    else push('', m[6]);
  }
  return out;
}

const COS30 = 0.866, SIN30 = 0.5;

class Stage {
  constructor(svg) {
    this.svg = svg;
    this.dead = false;
    this.speed = 1;
    this.items = {};
    svg.innerHTML = '';
    this._defs();
    // the isometric floor grid, fading out towards the edges (as in the reference course)
    const vb = svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width ? svg.viewBox.baseVal : { x: 0, y: 0, width: 800, height: 560 };
    el('rect', { class: 'stage-grid', x: vb.x - 600, y: vb.y - 600, width: vb.width + 1200, height: vb.height + 1200, fill: 'url(#iso-grid)', mask: 'url(#grid-mask)' }, svg);
    this.L = {};
    ['areas', 'links', 'nodes', 'tags', 'packets'].forEach(n => (this.L[n] = el('g', { class: 'layer-' + n }, svg)));
  }
  /* arrow heads (UML): hollow triangle = inheritance, open V = association / dependency,
     filled head = reference / flow, diamonds = aggregation (hollow) and composition (filled) */
  _defs() {
    const d = el('defs', {}, this.svg);
    const vb = this.svg.viewBox && this.svg.viewBox.baseVal && this.svg.viewBox.baseVal.width ? this.svg.viewBox.baseVal : { x: 0, y: 0, width: 800, height: 560 };
    const gx = vb.x + vb.width / 2, gy = vb.y + vb.height * 0.52, gr = vb.width * 0.62;
    const pat = el('pattern', { id: 'iso-grid', patternUnits: 'userSpaceOnUse', width: 46, height: 26.56 }, d);
    el('path', { d: 'M0 0L46 26.56M46 0L0 26.56', 'stroke-width': 1, fill: 'none' }, pat);
    const rg = el('radialGradient', { id: 'grid-fade', gradientUnits: 'userSpaceOnUse', cx: gx, cy: gy, r: gr, gradientTransform: `translate(${gx} ${gy}) scale(1 0.66) translate(${-gx} ${-gy})` }, d);
    [[0, 1], [0.6, 0.85], [1, 0]].forEach(([o, op]) => el('stop', { offset: o, 'stop-color': '#fff', 'stop-opacity': op }, rg));
    const mask = el('mask', { id: 'grid-mask', maskUnits: 'userSpaceOnUse', x: vb.x - 600, y: vb.y - 600, width: vb.width + 1200, height: vb.height + 1200 }, d);
    el('rect', { x: vb.x - 600, y: vb.y - 600, width: vb.width + 1200, height: vb.height + 1200, fill: 'url(#grid-fade)' }, mask);
    const blur = el('filter', { id: 'iso-blur', x: '-30%', y: '-30%', width: '160%', height: '160%' }, d);
    el('feGaussianBlur', { stdDeviation: 5 }, blur);
    const mk = (id, vb, ref, w, h, shape, cls) => {
      const m = el('marker', { id, viewBox: vb, refX: ref[0], refY: ref[1], markerWidth: w, markerHeight: h, orient: 'auto-start-reverse', markerUnits: 'userSpaceOnUse' }, d);
      el('path', { d: shape, class: cls }, m);
    };
    ['', '-hl'].forEach(s => {
      const a = s ? ' mk-acc' : '';
      mk('mk-tri' + s, '0 0 20 20', [19, 10], 20, 20, 'M1,1 L19,10 L1,19 Z', 'mk-hollow' + a);
      mk('mk-open' + s, '0 0 16 16', [14, 8], 15, 15, 'M2,2 L14,8 L2,14', 'mk-line' + a);
      mk('mk-head' + s, '0 0 14 14', [13, 7], 13, 13, 'M1,1 L13,7 L1,13 Z', 'mk-fill' + a);
      mk('mk-dia' + s, '0 0 26 14', [25, 7], 26, 14, 'M1,7 L13,1 L25,7 L13,13 Z', 'mk-hollow' + a);
      mk('mk-diaf' + s, '0 0 26 14', [25, 7], 26, 14, 'M1,7 L13,1 L25,7 L13,13 Z', 'mk-fill' + a);
      mk('mk-dot' + s, '0 0 12 12', [6, 6], 11, 11, 'M6,1 A5,5 0 1,1 5.99,1 Z', 'mk-fill' + a);
    });
  }
  _reg(id, g, x, y, w = 0, h = 0, ox = 0, oy = 0) {
    if (this.items[id]) console.error('Duplicate stage item id: ' + id);
    g.classList.add('item');
    this.items[id] = { g, x, y, w, h, ox, oy };
    return g;
  }
  /* a part of an item (a row, a code line, a variable's value box): stays where its parent is */
  _sub(id, g, parent, dx, dy, w = 0, h = 0) { this.items[id] = { g, parent, dx, dy, w, h, ox: 0, oy: 0 }; return g; }
  _fit(g, padX = 10, padY = 6) {
    const t = g.querySelector('text');
    const r = g.querySelector('rect');
    if (!t || !r) return [0, 0];
    const b = t.getBBox();
    const w = Math.max(b.width + padX * 2, r.dataset.minw ? +r.dataset.minw : 0);
    const h = b.height + padY * 2;
    r.setAttribute('x', -w / 2);
    r.setAttribute('y', -h / 2);
    r.setAttribute('width', w);
    r.setAttribute('height', h);
    return [w, h];
  }
  p(ref) {
    if (Array.isArray(ref)) return ref;
    const it = this.items[ref];
    if (!it) throw new Error('Unknown item: ' + ref);
    if (it.parent) { const P = this.items[it.parent]; return [P.x + it.dx, P.y + it.dy]; }
    return [it.x, it.y];
  }
  /* centre of an item's visible box (blocks are placed by their base, so their centre is higher) */
  c(ref) { const [x, y] = this.p(ref); const it = typeof ref === 'string' ? this.items[ref] : null; return it ? [x + it.ox, y + it.oy] : [x, y]; }

  /* ---------------- general shapes (as in the earlier guides) ---------------- */
  node(id, x, y, icon, label, o = {}) {
    const w = o.w || 96, h = o.h || 72;
    const g = el('g', { transform: `translate(${x},${y})`, class: 'node' }, this.L.nodes);
    const i = el('g', { class: 'pop' }, g);
    el('rect', { x: -w / 2, y: -h / 2 + 5, width: w, height: h, rx: 14, class: 'card-lip' }, i);
    el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, class: 'node-box' }, i);
    txt(i, 0, 2, icon, { class: 'node-icon', 'font-size': o.iconSize || 30 });
    if (label) label.split('\n').forEach((ln, k) => txt(i, 0, h / 2 + 22 + k * 17, ln, { class: 'node-label' }));
    return this._reg(id, g, x, y, w, h);
  }
  area(id, x, y, w, h, title, icons = '') {
    const g = el('g', { transform: `translate(${x},${y})`, class: 'area' }, this.L.areas);
    el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, class: 'area-box' }, g);
    if (title) txt(g, 0, -h / 2 + 19, title, { class: 'area-title' });
    if (icons) txt(g, 0, 14, icons, { 'font-size': 26, class: 'node-icon' });
    return this._reg(id, g, x, y, w, h);
  }
  bar(id, x, y, w, h, label, tone = 'cream') {
    const g = el('g', { transform: `translate(${x},${y})`, class: 'bar bar--' + tone }, this.L.areas);
    el('rect', { x: -w / 2, y: -h / 2 + 4, width: w, height: h, rx: 9, class: 'card-lip' }, g);
    el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 9, class: 'bar-box' }, g);
    txt(g, 0, 1, label, { class: 'bar-text' });
    return this._reg(id, g, x, y, w, h);
  }
  ring(id, x, y, r, label) {
    const g = el('g', { transform: `translate(${x},${y})`, class: 'ring' }, this.L.areas);
    el('circle', { cx: 0, cy: 0, r, class: 'ring-c' }, g);
    if (label) txt(g, 0, -r + 18, label, { class: 'area-title' });
    return this._reg(id, g, x, y, 2 * r, 2 * r);
  }
  link(id, a, b, o = {}) {
    const A = this.p(a), B = this.p(b);
    const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const ln = el('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], class: 'link' + (o.dashed ? ' dashed' : '') }, this.L.links);
    ln.style.setProperty('--len', len);
    this.items[id] = { g: ln, x: (A[0] + B[0]) / 2, y: (A[1] + B[1]) / 2, w: 0, h: 0, ox: 0, oy: 0 };
    return ln;
  }
  /* a text label in a rounded box. cls: '' | good | bad | note | plain | title | big | code | accent */
  tag(id, x, y, text, cls = '') {
    const g = el('g', { transform: `translate(${x},${y})`, class: 'tag ' + cls }, this.L.tags);
    el('rect', { rx: 9, class: 'tag-bg' }, g);
    txt(g, 0, 1, text, { class: 'tag-text' });
    this._reg(id, g, x, y);
    const [w, h] = this._fit(g);
    Object.assign(this.items[id], { w, h });
    return g;
  }
  packet(id, label, tone = 'accent') {
    const g = el('g', { transform: 'translate(-200,-200)', class: 'packet packet--' + tone }, this.L.packets);
    const r = el('rect', { rx: 8 }, g);
    r.dataset.minw = 40;
    txt(g, 0, 1, label);
    this._reg(id, g, -200, -200);
    const [w, h] = this._fit(g, 9, 6);
    Object.assign(this.items[id], { w, h });
    return g;
  }

  /* ---------------- isometric 3D block ----------------
   * s.block(id, x, y, { w, d, h, label, dir, size, side, sideSize, rside, tone, icon, r, shadow })
   *   (x, y) = centre of the block's base on screen. w runs to the lower right, d to the lower left, h is the height.
   *   Footprint on screen: (w + d) × 0.866 wide, (w + d) / 2 + h tall.
   *   label = text lying on the top face (dir 'rise' (default): fits about d; 'fall': fits about w) · size = its font size
   *   side = text on the front-left face (fits about w; needs h ≥ 14) · rside = text on the front-right face (fits about d)
   *   s.setText(id, text) changes the label.
   *   tone: cream (default) | accent | dark | ghost (dashed outline: "not built yet") | blueprint (flat plan)
   */
  block(id, x, y, o = {}) {
    const w = o.w || 160, d = o.d || 100, h = o.h ?? 26;
    const P = (a, b, z) => [((a - w / 2) - (b - d / 2)) * COS30, ((a - w / 2) + (b - d / 2)) * SIN30 - z];
    const g = el('g', { transform: `translate(${x},${y})`, class: 'block block--' + (o.tone || 'cream') }, this.L.nodes);
    const i = el('g', { class: 'pop' }, g);
    // the top face with rounded corners: round each corner in the block's own plane, then project
    const r = Math.max(0, Math.min(o.r ?? 10, w * 0.18, d * 0.18)), N = 6;
    const C = [[0, 0], [w, 0], [w, d], [0, d]];        // back, right, front, left
    const ring = [];
    C.forEach((c, k) => {
      const p = C[(k + 3) % 4], n = C[(k + 1) % 4];
      const lp = Math.hypot(p[0] - c[0], p[1] - c[1]), ln = Math.hypot(n[0] - c[0], n[1] - c[1]);
      const A = [c[0] + (p[0] - c[0]) * r / lp, c[1] + (p[1] - c[1]) * r / lp], B = [c[0] + (n[0] - c[0]) * r / ln, c[1] + (n[1] - c[1]) * r / ln];
      for (let s = 0; s <= N; s++) { const t = s / N, u = 1 - t; ring.push([u * u * A[0] + 2 * u * t * c[0] + t * t * B[0], u * u * A[1] + 2 * u * t * c[1] + t * t * B[1]]); }
    });
    const mid = k => k * (N + 1) + N / 2;
    const top = ring.map(([a, b]) => P(a, b, h));
    const fmt = pts => pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
    if (h > 0 && o.shadow !== false) el('polygon', { points: fmt(ring.map(([a, b]) => { const q = P(a, b, 0); return [q[0] + 5, q[1] + 7]; })), class: 'blk-shadow', filter: 'url(#iso-blur)' }, i);
    if (h > 0) {
      const seg = (a, b) => { const out = []; for (let k = a; k <= b; k++) out.push(top[k]); return out; };
      const band = pts => [...pts, ...pts.slice().reverse().map(p => [p[0], p[1] + h])];
      el('polygon', { points: fmt(band(seg(mid(2), mid(3)))), class: 'blk-left' }, i);   // front-left face
      el('polygon', { points: fmt(band(seg(mid(1), mid(2)))), class: 'blk-right' }, i);  // front-right face (lit)
      const front = seg(mid(1), mid(3)).map(p => [p[0], p[1] + h]);
      const L = top[mid(3)], R = top[mid(1)];
      el('path', { d: `M${L[0].toFixed(1)},${L[1].toFixed(1)} L${fmt(front.slice().reverse()).replace(/ /g, ' L')} L${R[0].toFixed(1)},${R[1].toFixed(1)}`, class: 'blk-edge' }, i);
    }
    el('polygon', { points: fmt(top), class: 'blk-top' }, i);
    if (o.tone === 'blueprint') {           // a plan drawn on paper: faint inner grid on the top face
      for (let k = 1; k < 4; k++) {
        const a = P(w * k / 4, 0, h), b = P(w * k / 4, d, h), c = P(0, d * k / 4, h), e = P(w, d * k / 4, h);
        el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'blk-grid' }, i);
        el('line', { x1: c[0], y1: c[1], x2: e[0], y2: e[1], class: 'blk-grid' }, i);
      }
    }
    if (o.label) {                          // lying on the top face: 'rise' reads up to the right along d, 'fall' reads down to the right along w
      const [cx, cy] = P(w / 2, d / 2, h);
      const m = o.dir === 'fall' ? `${COS30},${SIN30},${-COS30},${SIN30}` : `${COS30},${-SIN30},${COS30},${SIN30}`;
      const t = txt(i, 0, 0, o.label, { class: 'blk-label', 'font-size': o.size || 17, 'dominant-baseline': 'middle', transform: `matrix(${m},${cx.toFixed(1)},${cy.toFixed(1)})` });
      t.dataset.part = 'label';
    }
    if (o.side && h >= 14) {
      const [cx, cy] = P(w / 2, d, h / 2);
      txt(i, 0, 0, o.side, { class: 'blk-side', 'font-size': o.sideSize || Math.min(13, h * 0.55), 'dominant-baseline': 'middle', transform: `matrix(${COS30},${SIN30},0,1,${cx.toFixed(1)},${cy.toFixed(1)})` });
    }
    if (o.rside && h >= 14) {
      const [cx, cy] = P(w, d / 2, h / 2);
      txt(i, 0, 0, o.rside, { class: 'blk-side', 'font-size': o.sideSize || Math.min(13, h * 0.55), 'dominant-baseline': 'middle', transform: `matrix(${COS30},${-SIN30},0,1,${cx.toFixed(1)},${cy.toFixed(1)})` });
    }
    if (o.icon) { const [cx, cy] = P(w / 2, d / 2, h); txt(i, cx, cy - 4, o.icon, { class: 'blk-icon', 'font-size': o.iconSize || 30, 'dominant-baseline': 'middle' }); }
    const xs = [P(0, d, 0)[0], P(w, 0, 0)[0]], topY = P(0, 0, h)[1], bottom = P(w, d, 0)[1];
    const bw = xs[1] - xs[0], bh = bottom - topY;
    return this._reg(id, g, x, y, bw, bh, (xs[0] + xs[1]) / 2, (topY + bottom) / 2);
  }

  /* ---------------- UML class card ----------------
   * s.cls(id, x, y, { name, fields: [...], methods: [...], kind: 'class' | 'abstract' | 'interface', w, stereo })
   *   rows are strings like '- balance: double' or '+ deposit(amount)'; or { t, abs, st } (abs = italic, st = static/underlined)
   *   rows are parts: '<id>.f0', '<id>.m1' (use s.mark(row, 'hl' | 'good' | 'bad' | 'dim' | 'new' | null))
   */
  cls(id, x, y, o = {}) {
    const kind = o.kind || 'class', rh = 21, padX = 12;
    const fields = (o.fields || []).map(r => typeof r === 'string' ? { t: r } : r);
    const methods = (o.methods || []).map(r => typeof r === 'string' ? { t: r } : r);
    const stereo = o.stereo || (kind === 'interface' ? '«interface»' : kind === 'abstract' ? '«abstract»' : '');
    const g = el('g', { transform: `translate(${x},${y})`, class: 'ccard ccard--' + kind + (o.tone ? ' tone-' + o.tone : '') }, this.L.nodes);
    const i = el('g', { class: 'pop' }, g);
    const lip = el('rect', { rx: 11, class: 'card-lip' }, i);
    const bg = el('rect', { rx: 11, class: 'card-bg' }, i);
    const head = el('path', { class: 'card-head' }, i);
    const tSt = stereo ? txt(i, 0, 0, stereo, { class: 'card-stereo' }) : null;
    const tName = txt(i, 0, 0, o.name, { class: 'card-name' + (kind === 'abstract' || kind === 'interface' ? ' is-italic' : '') });
    const mkRow = (r, key) => {
      const rg = el('g', { class: 'row' + (r.abs ? ' is-abs' : '') + (r.st ? ' is-static' : '') }, i);
      const hl = el('rect', { rx: 5, class: 'row-hl' }, rg);
      const t = el('text', { class: 'card-row', 'text-anchor': 'start', 'dominant-baseline': 'middle' }, rg);
      const mm = /^([+\-#~])\s?(.*)$/.exec(r.t);
      if (mm) { el('tspan', { class: 'vis vis-' + { '+': 'pub', '-': 'pri', '#': 'pro', '~': 'pkg' }[mm[1]] }, t).textContent = mm[1] + ' '; el('tspan', {}, t).textContent = mm[2]; }
      else t.textContent = r.t;
      return { key, rg, hl, t };
    };
    const rows = [...fields.map((r, k) => mkRow(r, 'f' + k)), ...methods.map((r, k) => mkRow(r, 'm' + k))];
    const W = Math.max(o.w || 0, 120, tName.getBBox().width + 28, tSt ? tSt.getBBox().width + 28 : 0, ...rows.map(r => r.t.getBBox().width + padX * 2));
    const headH = stereo ? 46 : 34;
    const fH = fields.length ? fields.length * rh + 10 : 10, mH = methods.length ? methods.length * rh + 10 : 10;
    const showComp = fields.length || methods.length || o.compartments;
    const H = headH + (showComp ? fH + mH : 0);
    const top = -H / 2, left = -W / 2;
    [lip, bg].forEach((r, k) => { r.setAttribute('x', left); r.setAttribute('y', top + (k ? 0 : 5)); r.setAttribute('width', W); r.setAttribute('height', H); });
    head.setAttribute('d', `M${left},${top + headH} V${top + 11} Q${left},${top} ${left + 11},${top} H${-left - 11} Q${-left},${top} ${-left},${top + 11} V${top + headH} Z`);
    if (tSt) { tSt.setAttribute('y', top + 17); }
    tName.setAttribute('y', top + (stereo ? 35 : 22));
    if (showComp) {
      el('line', { x1: left, y1: top + headH, x2: -left, y2: top + headH, class: 'card-div' }, i);
      el('line', { x1: left, y1: top + headH + fH, x2: -left, y2: top + headH + fH, class: 'card-div' }, i);
    }
    rows.forEach((r, k) => {
      const isF = k < fields.length, n = isF ? k : k - fields.length;
      const ry = top + headH + (isF ? 0 : fH) + 5 + n * rh;
      r.hl.setAttribute('x', left + 4); r.hl.setAttribute('y', ry); r.hl.setAttribute('width', W - 8); r.hl.setAttribute('height', rh);
      r.t.setAttribute('x', left + padX); r.t.setAttribute('y', ry + rh / 2 + 1);
      this._sub(id + '.' + r.key, r.rg, id, 0, ry + rh / 2, W - 8, rh);
    });
    return this._reg(id, g, x, y, W, H);
  }

  /* ---------------- object card (an instance) ----------------
   * s.obj(id, x, y, { name, cls, fields: [['color', '"Red"'], ...], w, tone })
   *   the header reads "name : Class" (UML object notation). Rows are parts '<id>.<field>'.
   *   s.setField(id, field, value) changes a value and flashes the row.
   */
  obj(id, x, y, o = {}) {
    const rh = 21, padX = 12;
    const g = el('g', { transform: `translate(${x},${y})`, class: 'ocard' + (o.tone ? ' tone-' + o.tone : '') }, this.L.nodes);
    const i = el('g', { class: 'pop' }, g);
    const lip = el('rect', { rx: 14, class: 'card-lip' }, i);
    const bg = el('rect', { rx: 14, class: 'card-bg' }, i);
    const head = el('path', { class: 'card-head' }, i);
    const tName = txt(i, 0, 0, (o.name ? o.name + ' ' : '') + ': ' + o.cls, { class: 'card-name obj-name' });
    const fields = o.fields || [];
    const rows = fields.map(([k, v]) => {
      const rg = el('g', { class: 'row' }, i);
      const hl = el('rect', { rx: 5, class: 'row-hl' }, rg);
      const t = el('text', { class: 'card-row', 'text-anchor': 'start', 'dominant-baseline': 'middle' }, rg);
      el('tspan', { class: 'fkey' }, t).textContent = k + ' = ';
      const val = el('tspan', { class: 'fval' }, t);
      val.textContent = v;
      return { k, rg, hl, t, val };
    });
    const W = Math.max(o.w || 0, 110, tName.getBBox().width + 28, ...rows.map(r => r.t.getBBox().width + padX * 2));
    const headH = 32, H = headH + (rows.length ? rows.length * rh + 12 : 0);
    const top = -H / 2, left = -W / 2;
    [lip, bg].forEach((r, k) => { r.setAttribute('x', left); r.setAttribute('y', top + (k ? 0 : 5)); r.setAttribute('width', W); r.setAttribute('height', H); });
    head.setAttribute('d', `M${left},${top + headH} V${top + 14} Q${left},${top} ${left + 14},${top} H${-left - 14} Q${-left},${top} ${-left},${top + 14} V${top + headH} Z`);
    tName.setAttribute('y', top + 21);
    if (rows.length) el('line', { x1: left, y1: top + headH, x2: -left, y2: top + headH, class: 'card-div' }, i);
    rows.forEach((r, k) => {
      const ry = top + headH + 6 + k * rh;
      r.hl.setAttribute('x', left + 4); r.hl.setAttribute('y', ry); r.hl.setAttribute('width', W - 8); r.hl.setAttribute('height', rh);
      r.t.setAttribute('x', left + padX); r.t.setAttribute('y', ry + rh / 2 + 1);
      this._sub(id + '.' + r.k, r.rg, id, 0, ry + rh / 2, W - 8, rh);
      this.items[id + '.' + r.k].val = r.val;
    });
    return this._reg(id, g, x, y, W, H);
  }
  /* change the text of a class-card row ('<id>.f0', '<id>.m1') and flash it */
  setRow(part, text) {
    const r = this.items[part];
    if (!r) throw new Error('Unknown row: ' + part);
    const t = r.g.querySelector('text');
    t.textContent = '';
    const mm = /^([+\-#~])\s?(.*)$/.exec(text);
    if (mm) { el('tspan', { class: 'vis vis-' + { '+': 'pub', '-': 'pri', '#': 'pro', '~': 'pkg' }[mm[1]] }, t).textContent = mm[1] + ' '; el('tspan', {}, t).textContent = mm[2]; }
    else t.textContent = text;
    this.flash(part);
  }
  setField(id, key, value) {
    const r = this.items[id + '.' + key];
    if (!r) throw new Error('Unknown field: ' + id + '.' + key);
    r.val.textContent = value;
    this.flash(id + '.' + key);
  }

  /* ---------------- code panel ----------------
   * s.code(id, x, y, { lines: [...], lang: 'python' (default) | 'java' | 'cpp' | 'text', title: 'bank.py', w, size, numbers })
   *   s.line(id, n | [n, m] | null, tone)  highlights line(s) (1-based); tone: '' | 'good' | 'bad'
   */
  code(id, x, y, o = {}) {
    const lines = o.lines || [], lang = o.lang || 'python', fs = o.size || 13, lh = Math.round(fs * 1.62), pad = 10;
    const gut = o.numbers === false ? 0 : 24, titleH = o.title ? 26 : 0;
    const g = el('g', { transform: `translate(${x},${y})`, class: 'codep' }, this.L.nodes);
    const i = el('g', { class: 'pop' }, g);
    const lip = el('rect', { rx: 11, class: 'card-lip' }, i);
    const bg = el('rect', { rx: 11, class: 'code-bg' }, i);
    const hlG = el('g', {}, i), tg = el('g', {}, i);
    const ts = lines.map(ln => {
      const t = el('text', { class: 'code-text', 'text-anchor': 'start', 'font-size': fs }, tg);
      tokenize(ln, lang).forEach(([c, s]) => { const sp = el('tspan', c ? { class: 'c-' + c } : {}, t); sp.textContent = s; });
      return t;
    });
    const maxW = Math.max(0, ...ts.map(t => t.getBBox().width));
    const W = Math.max(o.w || 0, maxW + gut + pad * 2 + 6), H = titleH + pad * 2 + lines.length * lh;
    const top = -H / 2, left = -W / 2;
    [lip, bg].forEach((r, k) => { r.setAttribute('x', left); r.setAttribute('y', top + (k ? 0 : 5)); r.setAttribute('width', W); r.setAttribute('height', H); });
    if (o.title) {
      txt(i, left + pad + 2, top + 17, o.title, { class: 'code-title', 'text-anchor': 'start' });
      el('line', { x1: left, y1: top + titleH, x2: -left, y2: top + titleH, class: 'code-div' }, i);
    }
    const hls = ts.map((t, k) => {
      const ly = top + titleH + pad + k * lh;
      t.setAttribute('x', left + pad + gut);
      t.setAttribute('y', ly + lh * 0.69);
      if (gut) txt(tg, left + pad + gut - 9, ly + lh * 0.69, String(k + 1), { class: 'code-ln', 'text-anchor': 'end', 'font-size': fs - 2 });
      const r = el('rect', { x: left + 4, y: ly, width: W - 8, height: lh, rx: 5, class: 'code-hl' }, hlG);
      this._sub(id + '.L' + (k + 1), r, id, 0, ly + lh / 2, W - 8, lh);
      return r;
    });
    this._reg(id, g, x, y, W, H);
    this.items[id].hls = hls;
    this.items[id].lh = lh;
    return g;
  }
  line(id, n, tone = '') {
    const want = n == null ? [] : Array.isArray(n) ? n : [n];
    this.items[id].hls.forEach((r, k) => {
      const on = want.includes(k + 1);
      r.classList.toggle('on', on);
      r.classList.toggle('is-good', on && tone === 'good');
      r.classList.toggle('is-bad', on && tone === 'bad');
    });
  }

  /* ---------------- a variable (stack slot) ----------------
   * s.slot(id, x, y, 'Car c1', value, { ref: true, w })
   *   ref: true → the value is a reference: drawn as a dot; draw s.arrow(id2, id + '.v', objectId, { kind: 'ref' })
   *   s.setSlot(id, value) changes the value and flashes it.
   */
  slot(id, x, y, name, value = '', o = {}) {
    const g = el('g', { transform: `translate(${x},${y})`, class: 'slot' + (o.ref ? ' is-ref' : '') }, this.L.nodes);
    const i = el('g', { class: 'pop' }, g);
    const tn = el('text', { class: 'slot-name', 'text-anchor': 'start', 'dominant-baseline': 'middle' }, i);
    tn.textContent = name;
    const box = el('rect', { rx: 7, class: 'slot-box' }, i);
    const tv = txt(i, 0, 1, o.ref ? '●' : String(value), { class: 'slot-val', 'dominant-baseline': 'middle' });
    const nw = tn.getBBox().width, bw = Math.max(o.w || 58, tv.getBBox().width + 20), bh = 30;
    const W = nw + 10 + bw, left = -W / 2;
    tn.setAttribute('x', left); tn.setAttribute('y', 1);
    const bx = left + nw + 10;
    box.setAttribute('x', bx); box.setAttribute('y', -bh / 2); box.setAttribute('width', bw); box.setAttribute('height', bh);
    tv.setAttribute('x', bx + bw / 2);
    this._reg(id, g, x, y, W, bh);
    this._sub(id + '.v', box, id, bx + bw / 2, 0, 0, 0);
    this.items[id].tv = tv;
    return g;
  }
  setSlot(id, value) { this.items[id].tv.textContent = String(value); this.flash(id); }

  /* ---------------- arrows ----------------
   * s.arrow(id, from, to, { kind, label, bend, via: [[x, y], ...], labelAt: [x, y] })
   *   kind: extends (hollow triangle)   implements (hollow triangle, dashed)   has (aggregation: hollow diamond at "from")
   *         owns (composition: filled diamond at "from")   assoc (open arrow)   uses (dependency: dashed, open arrow)
   *         ref (a reference from a variable to an object)   flow (plain arrow)   line (no head)
   *   from / to: item ids or [x, y]. Ends stop at the edge of boxes. s.reroute(id) after moving its ends.
   */
  arrow(id, a, b, o = {}) {
    const g = el('g', { class: 'arrow arrow--' + (o.kind || 'flow') }, this.L.links);
    const path = el('path', { class: 'arrow-path' }, g);
    let lab = null;
    if (o.label) { lab = el('g', { class: 'arrow-label' }, g); el('rect', { rx: 7 }, lab); txt(lab, 0, 1, o.label, { 'dominant-baseline': 'middle' }); }
    this.items[id] = { g, a, b, o, path, lab, x: 0, y: 0, w: 0, h: 0, ox: 0, oy: 0 };
    g.classList.add('item');
    this.reroute(id);
    return g;
  }
  _edge(ref, toward) {
    const P = this.c(ref);
    const it = typeof ref === 'string' ? this.items[ref] : null;
    if (!it || !it.w || !it.h) return P;
    const dx = toward[0] - P[0], dy = toward[1] - P[1];
    if (!dx && !dy) return P;
    const hw = it.w / 2 + 3, hh = it.h / 2 + 3;
    const t = Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity);
    return [P[0] + dx * t, P[1] + dy * t];
  }
  reroute(id) {
    const it = this.items[id], o = it.o;
    const via = (o.via || []).map(r => this.p(r));
    const A0 = this.c(it.a), B0 = this.c(it.b);
    const A = this._edge(it.a, via[0] || B0), B = this._edge(it.b, via[via.length - 1] || A0);
    let d;
    if (o.bend && !via.length) {
      const len = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
      const cx = (A[0] + B[0]) / 2 - (B[1] - A[1]) / len * o.bend, cy = (A[1] + B[1]) / 2 + (B[0] - A[0]) / len * o.bend;
      d = `M${A[0].toFixed(1)},${A[1].toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${B[0].toFixed(1)},${B[1].toFixed(1)}`;
    } else d = 'M' + [A, ...via, B].map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L');
    it.path.setAttribute('d', d);
    const len = it.path.getTotalLength();
    it.path.style.setProperty('--len', len.toFixed(1));
    const mid = o.labelAt || (() => { const q = it.path.getPointAtLength(len / 2); return [q.x, q.y]; })();
    it.x = mid[0]; it.y = mid[1];
    if (it.lab) {
      it.lab.setAttribute('transform', `translate(${mid[0].toFixed(1)},${mid[1].toFixed(1)})`);
      const [w, h] = this._fit(it.lab, 7, 3);
      it.w = w; it.h = h;
    }
  }

  /* ---------------- state ---------------- */
  show(id, on = true) { this.items[id].g.classList.toggle('on', on); }
  hide(id) { this.show(id, false); }
  hl(id, on = true) { this.items[id].g.classList.toggle('hl', on); }
  /* state for any item or part: 'hl' | 'good' | 'bad' | 'dim' | 'new' | null */
  mark(ref, state) {
    const g = this.items[ref].g;
    ['hl', 'good', 'bad', 'dim', 'new'].forEach(k => g.classList.toggle('is-' + k, k === state));
  }
  flash(ref) {
    const g = this.items[ref].g;
    if (this.svg.classList.contains('instant')) return;
    g.classList.remove('flash'); void g.getBoundingClientRect(); g.classList.add('flash');
    setTimeout(() => g.classList.remove('flash'), 1100);
  }
  at(id, ref) {
    const [x, y] = this.p(ref);
    const it = this.items[id];
    it.x = x; it.y = y;
    it.g.setAttribute('transform', `translate(${x},${y})`);
  }
  setText(id, s) {
    const it = this.items[id], g = it.g;
    g.querySelector('text').textContent = s;
    if (g.classList.contains('tag') || g.classList.contains('packet')) {
      const [w, h] = this._fit(g, g.classList.contains('packet') ? 9 : 10, 6);
      it.w = w; it.h = h;
    }
  }
  wait(ms, anim) {
    if (!anim || this.dead) return Promise.resolve();
    return new Promise(r => setTimeout(r, ms / this.speed));
  }
  /* Move an item along a path of points or item ids. */
  move(id, path, ms, anim) {
    const pts = path.map(r => this.p(r));
    if (!anim || this.dead) { this.at(id, pts[pts.length - 1]); return Promise.resolve(); }
    const segs = [];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      segs.push(d); total += d;
    }
    const dur = ms / this.speed;
    const start = performance.now();
    return new Promise(res => {
      const frame = now => {
        if (this.dead) return res();
        const t = Math.min(1, (now - start) / dur);
        const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        let d = e * total, i = 0;
        while (i < segs.length - 1 && d > segs[i]) { d -= segs[i]; i++; }
        const f = segs[i] ? d / segs[i] : 1;
        const a = pts[i], b = pts[i + 1] || a;
        this.at(id, [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
        if (t < 1) requestAnimationFrame(frame); else res();
      };
      requestAnimationFrame(frame);
    });
  }
}

/* ---- Table on the stage (comparison grids, vtables, access-modifier matrix) ----
 * s.grid(id, cx, top, { title, cols: [...], rows: [[...], ...], w: [colWidths] | 90, rh: 30, hide: [rowIdx] })
 *   rows are parts '<id>.<rowIndex>' · s.cell(id, r, c, text) (r = -1 for the header) · s.col(id, c, 'hl' | 'dim' | null)
 */
Stage.prototype.grid = function (id, cx, top, o) {
  const cols = o.cols, rows = o.rows || [], rh = o.rh || 30;
  const w = Array.isArray(o.w) ? o.w : cols.map(() => o.w || 90);
  const W = w.reduce((a, b) => a + b, 0);
  const g = el('g', { transform: `translate(${cx - W / 2},${top})`, class: 'grid' }, this.L.nodes);
  if (o.title) txt(g, W / 2, -10, o.title, { class: 'grid-title' });
  const xs = []; let x = 0; w.forEach(v => { xs.push(x); x += v; });
  const cellsOf = [];
  const drawRow = (vals, rowY, cls) => {
    const rg = el('g', { transform: `translate(0,${rowY})`, class: cls }, g);
    cellsOf.push(vals.map((v, c) => {
      const cg = el('g', { class: 'gcell c' + c }, rg);
      el('rect', { x: xs[c], y: 0, width: w[c], height: rh }, cg);
      return txt(cg, xs[c] + w[c] / 2, rh / 2 + 1, String(v ?? ''), { class: 'gtext' });
    }));
    return rg;
  };
  drawRow(cols, 0, 'ghead');
  this._reg(id, g, cx, top + rh * (rows.length + 1) / 2, W, rh * (rows.length + 1));
  rows.forEach((r, i) => {
    const rg = drawRow(r, rh * (i + 1), 'grow');
    this.items[id + '.' + i] = { g: rg, x: cx, y: top + rh * (i + 1) + rh / 2, w: W, h: rh, ox: 0, oy: 0 };
    if ((o.hide || []).includes(i)) rg.classList.add('item');
  });
  (this.cells || (this.cells = {}))[id] = cellsOf;
  return g;
};
Stage.prototype.cell = function (id, r, c, s) { this.cells[id][r + 1][c].textContent = String(s); };
Stage.prototype.col = function (id, c, state) {
  this.items[id].g.querySelectorAll('.gcell.c' + c).forEach(cg => {
    cg.classList.toggle('col-hl', state === 'hl');
    cg.classList.toggle('col-dim', state === 'dim');
  });
};

/* ---------- voice: OOP pronunciation rules, applied before the general ones ---------- */
const OOP_SAY = [
  [/\bOOPS\b/g, 'oops'], [/\bOOPs\b/g, 'oops'], [/\bOOP\b/g, 'O O P'],
  [/\bC\+\+/g, 'C plus plus'], [/\bC#/g, 'C sharp'],
  [/\bIS-A\b/gi, 'is a'], [/\bHAS-A\b/gi, 'has a'], [/\bPART-OF\b/gi, 'part of'],
  [/\bvtables?\b/gi, m => /s$/i.test(m) ? 'V tables' : 'V table'], [/\bvptrs?\b/gi, 'V pointer'],
  [/\bSOLID\b/g, 'solid'], [/\bDRY\b/g, 'dry'], [/\bKISS\b/g, 'kiss'], [/\bYAGNI\b/g, 'yagni'],
  [/\b__mro__\b/g, 'dunder M R O'], [/\b__init__\b/g, 'dunder init'], [/\b__str__\b/g, 'dunder string'], [/\b__repr__\b/g, 'dunder repper'],
  [/\b__(eq|ne|lt|le|gt|ge)__\b/g, (m, x) => 'dunder ' + x.toUpperCase().split('').join(' ')],
  [/\b__(get|set|del)item__\b/g, 'dunder $1 item'], [/\b__([ri])(add|sub|mul|truediv|floordiv|mod|pow|and|or)__\b/g, (m, p, x) => 'dunder ' + p.toUpperCase() + ' ' + x], [/\b__(\w+)__\b/g, 'dunder $1'],
  // underscores: name mangling first, then __private and _protected names, then snake_case joins
  [/(^|[^\w])_([A-Z]\w*?)__([A-Za-z]\w*)/g, '$1underscore $2 double underscore $3'], [/(^|[^\w])__([A-Za-z]\w*)/g, '$1double underscore $2'],
  [/(^|[^\w])_([A-Za-z]\w*)/g, '$1underscore $2'], [/([A-Za-z0-9])_(?=[A-Za-z0-9])/g, '$1 '],
  // joined class names read as words: BankAccount → Bank Account, ValueError → Value Error
  [/([a-z])(?=[A-Z][a-z])/g, '$1 '],
  [/\bprintln\b/g, 'print line'], [/\bprintf\b/g, 'print f'], [/\btoString\b/g, 'to String'], [/\bhashCode\b/g, 'hash code'], [/\bgetClass\b/g, 'get class'],
  [/@Override\b/g, 'at Override'], [/@FunctionalInterface\b/g, 'at Functional Interface'], [/@(\w+)/g, 'at $1'],
  [/::/g, ' scope resolution '], [/->/g, ' arrow '], [/==/g, ' double equals '], [/!=/g, ' not equals '], [/>=/g, ' greater than or equal to '], [/<=/g, ' less than or equal to '],
  [/\+\+/g, ' plus plus '], [/\+=/g, ' plus equals '], [/-=/g, ' minus equals '], [/&&/g, ' and '], [/\|\|/g, ' or '],
  [/~(?=[A-Za-z])/g, 'tilde '], [/\[\]/g, ' array '], [/\bstd\b/g, 'standard'], [/\bcout\b/g, 'C out'], [/\bcin\b/g, 'C in'], [/\bendl\b/g, 'end L'],
  [/\bUGC NET\b/g, 'U G C net'], [/\bIBPS SO\b/g, 'I B P S S O'], [/\bSBI SO\b/g, 'S B I S O'], [/\bNQT\b/g, 'N Q T'], [/\bGenC\b/g, 'Gen C'],
  [/\bPAN\b/g, 'pan'], [/\bDr\.\s/g, 'Doctor '], [/\bMs\.\s/g, 'Miss '], [/\bMr\.\s/g, 'Mister '], [/\boperator=/g, 'operator equals '], [/\boperator\+/g, 'operator plus '], [/\b(int|char|double|float)\*/g, '$1 pointer '], [/\bCloneable\b/g, 'Clone-able'], [/\bgetrefcount\b/g, 'get ref count'], [/\bdeque\b/g, 'deck'], [/\bmaxlen\b/g, 'max len'], [/\bgc\b/g, 'G C'], [/\bCPython\b/g, 'C Python'], [/\bJavaScript\b/g, 'Java Script'], [/\bjavac\b/g, 'java C'], [/\bg\+\+/g, 'G plus plus'], [/\.java\b/g, ' dot java'], [/\.cpp\b/g, ' dot C P P'], [/\.py\b/g, ' dot P Y'],
  [/@classmethod\b/g, 'at class method'], [/@staticmethod\b/g, 'at static method'], [/@abstractmethod\b/g, 'at abstract method'], [/@property\b/g, 'at property'], [/@dataclass\b/g, 'at data class'],
  [/\bclassmethod\b/g, 'class method'], [/\bstaticmethod\b/g, 'static method'], [/\babstractmethod\b/g, 'abstract method'], [/\bdataclass(es)?\b/g, 'data class$1'],
  [/\bisinstance\b/g, 'is instance'], [/\bissubclass\b/g, 'is subclass'], [/\bdeepcopy\b/g, 'deep copy'], [/\bgetattr\b/g, 'get attr'], [/\bsetattr\b/g, 'set attr'], [/\bhasattr\b/g, 'has attr'],
  [/\bkwargs\b/g, 'keyword args'], [/\*args\b/g, 'star args'], [/\bid\(/g, 'I D('], [/\bdef\b/g, 'def'], [/\bcls\b/g, 'C L S'], [/\bstr\(/g, 'string('], [/\brepr\b/g, 'repper'],
];

/*
 * Voice narration using the browser's built-in speech (Web Speech API).
 * Prefers natural Indian-English voices (Edge: "Neerja" / "Prabhat"; Windows: "Heera" / "Ravi").
 */
const Narrator = {
  supported: typeof window !== 'undefined' && 'speechSynthesis' in window,
  on: localStorage.getItem('oop-voice-on') !== '0',
  voiceName: localStorage.getItem('oop-voice-name') || '',
  voices: [],
  owner: null,
  seq: 0,
  log: [],
  listeners: [],
  active() { return this.on && this.supported; },
  score(v) {
    let s = 0;
    if (v.lang === 'en-IN') s += 100;
    if (/natural|online/i.test(v.name)) s += 50;
    if (/neerja/i.test(v.name)) s += 10;
    if (/prabhat/i.test(v.name)) s += 8;
    if (/heera/i.test(v.name)) s += 4;
    if (/^en-GB/i.test(v.lang)) s += 20;
    return s;
  },
  load() {
    if (!this.supported) return;
    this.voices = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => this.score(b) - this.score(a));
    this.listeners.forEach(f => f());
  },
  pick() { return this.voices.find(v => v.name === this.voiceName) || this.voices[0] || null; },
  setOn(v) {
    this.on = v;
    localStorage.setItem('oop-voice-on', v ? '1' : '0');
    if (!v) this.stop();
    this.listeners.forEach(f => f());
  },
  setVoice(name) { this.voiceName = name; localStorage.setItem('oop-voice-name', name); },
  /* Turn caption text into text that sounds right when spoken */
  speakable(html) {
    let t = html.replace(/<\/?(b|i|em|strong|br|code|span|p|a|small|sub|sup)\b[^>]*>/gi, '').replace(/&amp;/g, ' and ').replace(/&lt;/g, ' less than ').replace(/&gt;/g, ' greater than ');
    const rep = [
      ...OOP_SAY,
      [/\be\.g\./gi, 'for example'], [/\bi\.e\./gi, 'that is'], [/\bvs\.?(?=\s)/gi, 'versus'], [/\betc\./gi, 'etcetera'],
      [/→/g, ' to '], [/←/g, ' from '], [/↔/g, ' and '], [/✔|✓/g, ''], [/✖|✗/g, ''], [/×/g, ' times '], [/−/g, ' minus '], [/#(\d)/g, 'number $1'],
      [/\bPCs\b/g, "P C's"], [/\bATMs\b/g, "A T M's"], [/\bAPIs\b/g, "A P I's"], [/\bIDEs\b/g, "I D E's"], [/\bIDs\b/g, "I D's"], [/\bMySQL\b/g, 'My S Q L'], [/\bJSON\b/g, 'jason'],
      [/\bJDK\b/g, 'J D K'], [/\bJRE\b/g, 'J R E'], [/\bJVM\b/g, 'J V M'], [/\bJIT\b/g, 'J I T'],
      [/ = /g, ' is '], [/ \+ /g, ' plus '], [/ \/ /g, ' or '], [/(\w)\(\)/g, '$1'],
      [/</g, ' less than '], [/>/g, ' greater than '],
    ];
    rep.forEach(([a, b]) => { t = t.replace(a, b); });
    ['API', 'IDE', 'UML', 'MRO', 'ABC', 'ABCs', 'EAFP', 'LBYL', 'PEP', 'LLD', 'HLD', 'GC', 'IO', 'CPU', 'RAM', 'ID', 'SQL', 'HTTP', 'URL', 'UI', 'PDF', 'ATM', 'UPI', 'PIN', 'OTP', 'EMI', 'DB', 'DTO', 'MVC', 'ORM', 'JDBC', 'CRUD', 'TCS', 'HCL', 'IBM', 'GFG', 'MCQ', 'MCQs', 'PYQ', 'PYQs', 'SBI', 'RBI', 'SEBI', 'IT', 'CS', 'CSE', 'OS', 'CN', 'DBMS', 'DSA', 'LTI', 'HR', 'PC', 'USB', 'SDK', 'GUI', 'CLI', 'REST', 'AI', 'ML']
      .forEach(a => { t = t.replace(new RegExp('\\b' + a + '\\b', 'g'), a.split('').join(' ')); });
    t = t.replace(/\b[A-Z]{4,}\b/g, w => w.toLowerCase());                 // "NABARD" → "nabard"
    t = t.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, ''); // drop emoji
    return t.replace(/[{};]/g, ' ').replace(/\s+/g, ' ').trim();
  },
  /* Speak; resolves when finished (or stopped / failed) */
  say(html, rate = 1, owner = null) {
    if (!this.active()) return Promise.resolve('off');
    this.owner = owner;
    const my = ++this.seq;
    const text = this.speakable(html);
    speechSynthesis.cancel();
    return new Promise(res => {
      let done = false;
      // resolves with 'end' (finished), 'cancel' (stopped by us) or 'fail' (browser could not speak)
      const fin = kind => { if (!done) { done = true; clearTimeout(safety); this.log.push(kind); if (this.log.length > 20) this.log.shift(); res(kind); } };
      const safety = setTimeout(() => fin('end'), (5000 + text.length * 110) / rate); // in case "end" never fires
      setTimeout(() => {               // small gap after cancel(): Chrome can drop an utterance spoken immediately
        if (done) return;
        if (my !== this.seq) return fin('cancel');   // a newer say() or stop() came first
        const speakWith = (v, retry) => {
          const u = new SpeechSynthesisUtterance(text);
          if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-IN';
          u.rate = Math.max(0.5, Math.min(2, rate * 0.95));
          u.onend = () => fin('end');
          u.onerror = e => {
            if (e.error === 'interrupted' || e.error === 'canceled') return fin('cancel');
            // Online (natural) voice failed, e.g. network hiccup → retry once with the best offline voice
            const local = this.voices.find(x => x.localService);
            if (retry && v && !v.localService && local && my === this.seq) { this.log.push('retry-local'); return speakWith(local, false); }
            fin('fail:' + e.error);
          };
          speechSynthesis.speak(u);
        };
        speakWith(this.pick(), true);
      }, 60);
    });
  },
  stop() { this.seq++; if (this.supported) speechSynthesis.cancel(); this.owner = null; },
};
if (Narrator.supported) {
  Narrator.load();
  speechSynthesis.addEventListener('voiceschanged', () => Narrator.load());
  window.addEventListener('pagehide', () => speechSynthesis.cancel());
}

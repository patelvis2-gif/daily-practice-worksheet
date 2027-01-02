/* =====================================================================
   V10.8 — the rest of 5th-grade math, as a second 5th-grade stage "5th grade: expressions, data and shapes":
   G5-p dividing decimals by decimals (5.NBT.7) · G5-q expressions with brackets (5.OA.1–2) ·
   G5-r two number patterns (5.OA.3) · G5-s line plots with fractions (5.MD.2) · G5-t composite volume (5.MD.5c) ·
   G5-u maps on the coordinate plane (5.G.2) · G5-v families of shapes (5.G.3–4)
   ===================================================================== */
(function(){
'use strict';
const FH = window.V107H || {};
const fq = FH.fq, show = FH.show, frac = FH.frac, gcd = FH.gcd;
const ch = (q, opts, right, key, say, extra) => { const o = opts.map(String), a = o.indexOf(String(right));
  return Object.assign({kind:'choice', v99:1, q, opts:o, a, key, say: say || '', spkLabel:'Hear it', audioRate:0.92}, extra || {}); };
const uniq3 = (right, cands) => { const o = [right]; cands.forEach(c => { if(o.length < 3 && !o.includes(c)) o.push(c); }); return shuffle(o); };
const big = s => '<div class="ln-big">' + s + '</div>';
const fmt = n => n.toLocaleString('en-US');
const dec = (x, p) => { const s = x.toFixed(p); return s.includes('.') ? s.replace(/\.?0+$/, '') : s; };
const NAMES = ['Mia','Leo','Ana','Sam','Priya','Omar','Zoe','Kai','Nora','Dev','Ella','Ben'];

/* ---------- G5-p dividing by a decimal, and hundredths × tenths ---------- */
function decDiv(){
  const k = rnd(3);
  if(k === 0){ const b = (2 + rnd(8)) / 10, q = 2 + rnd(9), n = b * q, right = String(q);
    return ch(big(dec(n, 2) + ' ÷ ' + dec(b, 1) + ' = ?'), uniq3(right, [dec(q / 10, 1), String(q * 10), String(q + 1)]), right, 'dd1:' + dec(n, 2) + ':' + dec(b, 1),
      dec(n, 2) + ' divided by ' + dec(b, 1) + '.', {why:'Multiply both numbers by 10 so you divide by a whole number: ' + dec(n * 10, 1) + ' ÷ ' + Math.round(b * 10) + ' = ' + q + '. Check: ' + q + ' × ' + dec(b, 1) + ' = ' + dec(n, 2) + '.'}); }
  if(k === 1){ const b = (2 + rnd(8)) / 10, q = (11 + rnd(89)) / 10, n = Math.round(b * q * 100) / 100, right = dec(q, 1);
    return ch(big(dec(n, 2) + ' ÷ ' + dec(b, 1) + ' = ?'), uniq3(right, [dec(q / 10, 2), dec(q * 10, 0), dec(q + 1, 1)]), right, 'dd2:' + dec(n, 2) + ':' + dec(b, 1),
      dec(n, 2) + ' divided by ' + dec(b, 1) + '.', {why:'Multiply both by 10: ' + dec(n * 10, 1) + ' ÷ ' + Math.round(b * 10) + '. Dividing by a number less than 1 makes the answer bigger.'}); }
  const a = (11 + rnd(89)) / 100, b = (2 + rnd(8)) / 10, right = dec(a * b, 3);
  return ch(big(dec(a, 2) + ' × ' + dec(b, 1) + ' = ?'), uniq3(right, [dec(a * b * 10, 2), dec(a * b / 10, 4), dec(a * b * 100, 1)]), right, 'dd3:' + dec(a, 2) + 'x' + dec(b, 1),
    dec(a, 2) + ' times ' + dec(b, 1) + '.', {why:'Hundredths × tenths = thousandths: ' + Math.round(a * 100) + ' × ' + Math.round(b * 10) + ' = ' + Math.round(a * 100) * Math.round(b * 10) + ' thousandths.'});
}
/* ---------- G5-q expressions with brackets ---------- */
function brackets(){
  const a = 2 + rnd(8), b = 2 + rnd(12), c = 2 + rnd(12), k = rnd(4);
  if(k === 0){ const v = a * (b + c);
    return ch(big(a + ' × (' + b + ' + ' + c + ') = ?'), uniq3(String(v), [String(a * b + c), String(a + b + c), String(v + a), String(v - a)]), String(v), 'bx1:' + a + 'x(' + b + '+' + c + ')',
      a + ' times, in brackets, ' + b + ' plus ' + c + '.', {why:'Brackets first: ' + b + ' + ' + c + ' = ' + (b + c) + '. Then ' + a + ' × ' + (b + c) + ' = ' + v + '.'}); }
  if(k === 1){ const d = 1 + rnd(Math.min(9, b + c * a - 1)), v = (b + c) * a - d;
    return ch(big('[(' + b + ' + ' + c + ') × ' + a + '] − ' + d + ' = ?'), uniq3(String(v), [String(b + c * a - d), String(b + c * a + d), String(v + 2 * d), String(v + 1)]), String(v), 'bx2:' + b + ',' + c + ',' + a + ',' + d,
      'Brackets first. ' + b + ' plus ' + c + ', times ' + a + ', then take away ' + d + '.', {why:'Inside out: (' + b + ' + ' + c + ') = ' + (b + c) + ', × ' + a + ' = ' + (b + c) * a + ', − ' + d + ' = ' + v + '.'}); }
  if(k === 2){ const r = a + ' × (' + b + ' + ' + c + ')', ev = e => Function('return ' + e.replace(/×/g, '*'))();
    /* wrong options all have different values from the answer and from each other */
    const seenV = new Set([ev(r)]), W = [];
    shuffle([a + ' × ' + b + ' + ' + c, a + ' + (' + b + ' × ' + c + ')', a + ' × (' + b + ' × ' + c + ')', '(' + a + ' + ' + b + ') + ' + c, '(' + a + ' × ' + b + ') + ' + c]).forEach(e => { const v = ev(e); if(W.length < 2 && !seenV.has(v)){ seenV.add(v); W.push(e); } });
    if(W.length < 2) return brackets();
    return ch('Which expression means: <b>add ' + b + ' and ' + c + ', then multiply by ' + a + '</b>?', shuffle([r].concat(W)), r, 'bx3:' + a + ',' + b + ',' + c,
      'Which expression means: add ' + b + ' and ' + c + ', then multiply by ' + a + '?', {why:'The adding happens first, so it goes in brackets: ' + r + '.'}); }
  const x = 1000 + rnd(9000), y = 10 + rnd(900), r = a + ' times as large';
  return ch(big(a + ' × (' + fmt(x) + ' + ' + y + ')') + 'Without working it out: how does this compare with ' + fmt(x) + ' + ' + y + '?', uniq3(r, [a + ' more than it', 'exactly the same', a + ' less than it']), r, 'bx4:' + a,
    'Without working it out, how does ' + a + ' times the sum compare with the sum?', {why:'Multiplying the whole bracket by ' + a + ' makes it ' + a + ' times as large.'});
}
/* ---------- G5-r two number patterns ---------- */
function patterns(){
  const p = 2 + rnd(5), m = 2 + rnd(3), q = p * m, n = 5, A = [...Array(n)].map((_, i) => i * p), B = A.map(v => v * m), k = rnd(3);
  const table = (hole) => '<table class="v108t"><tr><th>Rule A: start at 0, add ' + p + '</th>' + A.map(v => '<td>' + v + '</td>').join('') + '</tr><tr><th>Rule B: start at 0, add ' + q + '</th>' + B.map((v, i) => '<td>' + (i === hole ? '▢' : v) + '</td>').join('') + '</tr></table>';
  if(k === 0){ const h = 2 + rnd(3), right = String(B[h]);
    return ch(table(h) + 'What number goes in the box?', uniq3(right, [String(B[h] + q), String(B[h] - q), String(A[h] + q)]), right, 'pt1:' + p + ',' + q + ',' + h, 'Rule A adds ' + p + '. Rule B adds ' + q + '. What number goes in the box?', {why:'Rule B adds ' + q + ' each time: ' + B.slice(0, h).join(', ') + ', ' + B[h] + '.'}); }
  if(k === 1){ const r = 'Each B term is ' + m + ' times the A term.';
    return ch(table(-1) + 'How are the two patterns related?', uniq3(r, ['Each B term is ' + m + ' more than the A term.', 'Each B term is ' + q + ' more than the A term.', 'Each B term is ' + (m + 1) + ' times the A term.']), r, 'pt2:' + p + ',' + q,
      'How are the two patterns related?', {why:'Look down each column: ' + A[2] + ' and ' + B[2] + ', ' + A[3] + ' and ' + B[3] + '. B is always ' + m + ' times A.'}); }
  const i = 2 + rnd(3), r = '(' + A[i] + ', ' + B[i] + ')';
  return ch(table(-1) + 'Pairs (A, B) from the table are graphed. Which point is on the graph?', uniq3(r, ['(' + B[i] + ', ' + A[i] + ')', '(' + A[i] + ', ' + (B[i] + q) + ')', '(' + (A[i] + p) + ', ' + B[i] + ')']), r, 'pt3:' + p + ',' + q + ',' + i,
    'Which ordered pair, A then B, is on the graph?', {why:'Take one column: the A term first, then the B term below it: ' + r + '.'});
}
/* ---------- G5-s line plots with fractions ---------- */
function linePlot(vals, counts, den, unit){
  const W = 300, x0 = 20, st = (W - 40) / (vals.length - 1); let s = '<svg class="v108lp" viewBox="0 0 ' + W + ' ' + (Math.max(...counts) * 18 + 60) + '" width="320">';
  const base = Math.max(...counts) * 18 + 20;
  s += '<line x1="10" y1="' + base + '" x2="' + (W - 10) + '" y2="' + base + '" class="ax"/>';
  vals.forEach((v, i) => { const X = x0 + i * st; s += '<line x1="' + X + '" y1="' + (base - 5) + '" x2="' + X + '" y2="' + (base + 5) + '" class="ax"/>';
    const [n, d] = [v, den], g = gcd(n, d); s += '<text x="' + X + '" y="' + (base + 20) + '" text-anchor="middle">' + (n % d === 0 ? n / d : (n > d ? Math.floor(n / d) + ' ' : '') + (n % d) / g + '/' + d / g) + '</text>';
    for(let c = 0; c < counts[i]; c++) s += '<text x="' + X + '" y="' + (base - 8 - c * 18) + '" text-anchor="middle" class="x">✕</text>'; });
  return s + '<text x="' + (W / 2) + '" y="' + (base + 38) + '" text-anchor="middle" class="u">' + unit + '</text></svg>';
}
/* units after fraction answers: "3/4 inch", "1 1/2 inches" */
const SING = {inches:'inch', liters:'liter', pounds:'pound'};
function unitize(it, u){ it.opts = it.opts.map(o => { const mixed = /v99mx/.test(o), whole = /^\d+$/.test(o) ? +o : null; const many = mixed || (whole !== null && whole > 1); return o + ' ' + (many ? u : (SING[u] || u)); }); return it; }
function plotQ(){
  const den = pick([4, 8]), start = den === 4 ? 1 : 2, vals = [...Array(den === 4 ? 4 : 5)].map((_, i) => start + i * (den === 4 ? 1 : 1)).map(v => den === 8 ? v + 1 : v);
  const counts = vals.map(() => 1 + rnd(4)), k = rnd(3), ctx = pick([['Lengths of ribbons', 'inches', 'ribbons'], ['Water in each beaker', 'liters', 'beakers'], ['Weights of apples', 'pounds', 'apples']]);
  const pic = '<div class="v99clkw"><div class="cap"><b>' + ctx[0] + '</b></div>' + linePlot(vals, counts, den, ctx[1]) + '</div>';
  const tot = counts.reduce((a, b) => a + b, 0);
  if(k === 0){ const i = 1 + rnd(vals.length - 1), right = String(counts.slice(i).reduce((a, b) => a + b, 0));
    const v = vals[i], lab = show(v, den);
    return ch(pic + 'How many ' + ctx[2] + ' are <b>' + lab + ' ' + ctx[1] + ' or more</b>?', uniq3(right, [String(counts[i]), String(tot), String(+right + 1), String(Math.max(0, right - 1))]), right, 'lp1:' + counts.join('') + ':' + i,
      'How many ' + ctx[2] + ' are at least this much?', {why:'Count the X marks at that number and to its right.'}); }
  if(k === 1){ const i = rnd(vals.length), n = counts[i] * vals[i];
    return unitize(fq(pic + 'What is the total of all the ' + ctx[2] + ' marked at ' + show(vals[i], den) + ' ' + ctx[1] + '?', [n, den], [[vals[i] + counts[i], den], [vals[i], den], [n, den * counts[i]]], 'lp2:' + counts.join('') + ':' + i + ':' + vals[i] + '/' + den,
      'What is the total of the ' + ctx[2] + ' at this mark?', counts[i] + ' X marks × ' + vals[i] + '/' + den + ' = ' + n + '/' + den + '.'), ctx[1]);
  }
  /* equal share (the 5.MD.2 classic): pour everything together and share it equally */
  const sum = vals.reduce((a, v, i) => a + v * counts[i], 0);
  return unitize(fq(pic + 'If all of it were put together and shared equally among the ' + tot + ' ' + ctx[2] + ', how much would each get?', [sum, den * tot], [[sum, den], [sum, den * tot * 2], [tot, den]], 'lp3:' + counts.join('') + ':' + sum + '/' + den * tot,
    'If it were all shared equally, how much would each get?', 'Add all the amounts: ' + sum + '/' + den + '. Divide by ' + tot + ': ' + sum + '/' + den * tot + '.'), ctx[1]);
}
/* ---------- G5-t composite volume ---------- */
function prism(l, w, h, ox){
  const u = 26, dx = 13, dy = 10; let s = '';
  for(let z = 0; z < h; z++) for(let y = w - 1; y >= 0; y--) for(let x = 0; x < l; x++){
    const X = ox + x * u + y * dx, Y = (6 - 1 - z) * u - y * dy;
    if(y === 0) s += '<rect x="' + X + '" y="' + Y + '" width="' + u + '" height="' + u + '" class="f"/>';
    if(z === h - 1) s += '<path d="M' + X + ' ' + Y + ' l' + dx + ' ' + (-dy) + ' h' + u + ' l' + (-dx) + ' ' + dy + 'z" class="t"/>';
    if(x === l - 1) s += '<path d="M' + (X + u) + ' ' + Y + ' l' + dx + ' ' + (-dy) + ' v' + u + ' l' + (-dx) + ' ' + dy + 'z" class="s"/>';
  }
  return s;
}
function composite(){
  const w = 2 + rnd(2), l1 = 2 + rnd(3), h1 = 2 + rnd(3), l2 = 2 + rnd(3), h2 = 1 + rnd(h1 - 1), V1 = l1 * w * h1, V2 = l2 * w * h2, V = V1 + V2;
  if(Math.random() < .5){
    const W = (l1 + l2) * 26 + w * 13 + 14, svg = '<svg class="v99vol" viewBox="-4 -' + (w * 10 + 4) + ' ' + W + ' ' + (6 * 26 + w * 10 + 8) + '" width="' + Math.min(340, W) + '" style="max-width:85vw">' + prism(l1, w, h1, 0) + prism(l2, w, h2, l1 * 26) + '</svg>';
    return ch('<div class="v99clkw">' + svg + '</div>This shape is made of two boxes pushed together. What is its total volume?', uniq3(V + ' cubic units', [V1 + ' cubic units', (l1 + l2) * w * h1 + ' cubic units', (V + w) + ' cubic units', (V - w) + ' cubic units']), V + ' cubic units', 'cv1:' + [l1, w, h1, l2, h2].join(','),
      'Two boxes are pushed together. What is the total volume?', {why:'Find each box, then add: ' + l1 + '×' + w + '×' + h1 + ' = ' + V1 + ', and ' + l2 + '×' + w + '×' + h2 + ' = ' + V2 + '. Total ' + V + '.'}); }
  const a = [4 + rnd(6), 3 + rnd(4), 2 + rnd(4)], b = [2 + rnd(5), 3 + rnd(4), 1 + rnd(3)], u = pick(['m', 'ft']), Va = a[0] * a[1] * a[2], Vb = b[0] * b[1] * b[2], r = (Va + Vb) + ' cubic ' + u;
  return ch(big('🏠') + 'A building is made of two box shapes. One is ' + a.join(' ' + u + ' × ') + ' ' + u + '. The other is ' + b.join(' ' + u + ' × ') + ' ' + u + '. What is the total volume?', uniq3(r, [Va + ' cubic ' + u, (a[0] + b[0]) * a[1] * a[2] + ' cubic ' + u, (Va + Vb + a[0] * b[0]) + ' cubic ' + u, (Va * 2) + ' cubic ' + u]), r, 'cv2:' + a.join('x') + '+' + b.join('x'),
    'A building is made of two boxes. What is the total volume?', {why:'Volumes add: ' + Va + ' + ' + Vb + ' = ' + (Va + Vb) + ' cubic ' + u + '.'});
}
/* ---------- G5-u maps on the coordinate plane ---------- */
function mapGrid(pts){
  const u = 24, N = 10; let s = '<svg class="v99cp" viewBox="-22 -8 ' + (N * u + 34) + ' ' + (N * u + 34) + '" width="100%">';
  for(let i = 0; i <= N; i++){ s += '<line x1="' + i * u + '" y1="0" x2="' + i * u + '" y2="' + N * u + '" class="gl"/><line x1="0" y1="' + i * u + '" x2="' + N * u + '" y2="' + i * u + '" class="gl"/>';
    s += '<text x="' + i * u + '" y="' + (N * u + 16) + '" text-anchor="middle">' + i + '</text>' + (i ? '<text x="-8" y="' + (N * u - i * u + 4) + '" text-anchor="end">' + i + '</text>' : ''); }
  s += '<line x1="0" y1="' + N * u + '" x2="' + N * u + '" y2="' + N * u + '" class="ax"/><line x1="0" y1="0" x2="0" y2="' + N * u + '" class="ax"/>';
  /* each label goes in the first corner (NE, NW, SE, SW) that misses every dot, every placed label and the edges */
  const boxes = [], dots = pts.map(p => ({x:p[0] * u - 7, y:N * u - p[1] * u - 7, w:14, h:14}));
  const hit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  pts.forEach((p, i) => {
    const cx = p[0] * u, cy = N * u - p[1] * u, w = p[2].length * 9 + 4, h = 17;
    const opts = [[1, -1], [-1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => ({sx, sy, b:{x:sx > 0 ? cx + 8 : cx - 8 - w, y:sy < 0 ? cy - 8 - h : cy + 6, w, h}}));
    const ok = o => o.b.x >= -20 && o.b.x + o.b.w <= N * u + 10 && o.b.y >= -8 && o.b.y + o.b.h <= N * u - 2 && !dots.some((d, j) => j !== i && hit(o.b, d)) && !boxes.some(b => hit(o.b, b));
    const o = opts.find(ok) || (mapGrid.bad = true, opts[0]); boxes.push(o.b);
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="6" class="pt"/><text x="' + (o.sx > 0 ? o.b.x + 2 : o.b.x + o.b.w - 2) + '" y="' + (o.b.y + 13) + '" class="lb" text-anchor="' + (o.sx > 0 ? 'start' : 'end') + '">' + p[2] + '</text>';
  });
  return s + '</svg>';
}
const PLACES = ['School', 'Park', 'Library', 'Pool', 'Store', 'Zoo'];
function mapQ(){
  const names = shuffle(PLACES.slice()).slice(0, 3), used = new Set(), pts = [];
  const y0 = 1 + rnd(8), xa = 1 + rnd(3), xb = xa + 3 + rnd(3);
  pts.push([xa, y0, names[0]], [xb, y0, names[1]]); used.add(xa + ',' + y0); used.add(xb + ',' + y0);
  let c; do{ c = [1 + rnd(9), 1 + rnd(9)]; } while(c[1] === y0 || c[0] === c[1] || used.has(c.join(',')) || pts.some(p => p[0] === c[1] && p[1] === c[0]) || pts.some(p => Math.max(Math.abs(p[0] - c[0]), Math.abs(p[1] - c[1])) < 3)); pts.push([c[0], c[1], names[2]]);
  mapGrid.bad = false; const g0 = mapGrid(pts); if(mapGrid.bad) return mapQ();
  const k = rnd(3), g = g0, legend = '<div class="cap">Each square is 1 block.</div>';
  if(k === 0){ const r = names[2];
    return ch(g + 'Which place is at (' + c[0] + ', ' + c[1] + ')?', uniq3(r, [names[0], names[1]]), r, 'mp1:' + c.join(','), 'Which place is at ' + c[0] + ', ' + c[1] + '?', {why:'Go ' + c[0] + ' across, then ' + c[1] + ' up.'}); }
  if(k === 1){ const d = xb - xa, r = d + ' blocks';
    return ch(g + legend + 'How many blocks is it from the ' + names[0] + ' to the ' + names[1] + '?', uniq3(r, [(xb) + ' blocks', (d + 1) + ' blocks', (d - 1) + ' blocks']), r, 'mp2:' + xa + ',' + xb, 'How far is it from the ' + names[0] + ' to the ' + names[1] + '?', {why:'They are on the same row (y = ' + y0 + '), so subtract the x numbers: ' + xb + ' − ' + xa + ' = ' + d + '.'}); }
  const r = '(' + c[0] + ', ' + c[1] + ')';
  return ch(g + 'What are the coordinates of the ' + names[2] + '?', uniq3(r, ['(' + c[1] + ', ' + c[0] + ')', '(' + c[0] + ', ' + (c[1] + 1) + ')', '(' + (c[0] + 1) + ', ' + c[1] + ')']), r, 'mp3:' + c.join(','), 'What are the coordinates of the ' + names[2] + '?', {why:'Across first, then up: ' + r + '.'});
}
/* ---------- G5-v families of shapes ---------- */
const SH = [
  ['Which statement is true?', 'All squares are rectangles.', 'All rectangles are squares.', 'No square is a rhombus.'],
  ['Which statement is true?', 'All rhombuses are parallelograms.', 'All parallelograms are rhombuses.', 'A rhombus has no parallel sides.'],
  ['Which statement is true?', 'Every square is also a rhombus.', 'Every rhombus is also a square.', 'Every rectangle is also a rhombus.'],
  ['Which shape is <b>always</b> both a rectangle and a rhombus?', 'square', 'parallelogram', 'trapezoid'],
  ['A shape has four equal sides and no right angles. What is it?', 'rhombus', 'square', 'rectangle'],
  ['A shape has four right angles, but its sides are not all equal. What is it?', 'rectangle', 'square', 'rhombus'],
  ['What do <b>all</b> parallelograms have?', 'two pairs of parallel sides', 'four right angles in the corners', 'four sides that are all equal'],
  ['What does every rectangle have that not every parallelogram has?', 'four right angles', 'opposite sides parallel', 'exactly four sides'],
  ['Is every square a parallelogram?', 'Yes, it has two pairs of parallel sides.', 'No, because its angles are right angles.', 'No, only rhombuses are parallelograms.'],
  ['A triangle has one right angle and two equal sides. What kind is it?', 'right and isosceles', 'right and equilateral', 'obtuse and isosceles'],
  ['Can a triangle be both right and equilateral?', 'No, its angles would all be 60°.', 'Yes, if its sides are long enough.', 'Yes, if it is turned on its side.'],
  ['A triangle has three sides of different lengths. What is it called?', 'scalene', 'isosceles', 'equilateral'],
  ['A triangle has all three sides equal. What is it called?', 'equilateral', 'scalene', 'obtuse'],
  ['True or false: every rectangle is a parallelogram.', 'True: it has two pairs of parallel sides.', 'False: parallelograms have no right angles.', 'False: only squares are parallelograms.'],
  ['True or false: every rhombus is a square.', 'False: its angles do not have to be right angles.', 'True: all four of its sides are always equal.', 'True: it has two pairs of parallel sides.'],
  ['True or false: a square is a special kind of rectangle.', 'True: it has four right angles.', 'False: its sides are all the same length.', 'False: rectangles must be long and thin.'],
  ['Which shape is <b>not</b> always a parallelogram?', 'trapezoid', 'rhombus', 'rectangle'],
  ['A parallelogram has one right angle. What must its other angles be?', 'all right angles', 'all smaller than right angles', 'all larger than right angles'],
  ['What do a rectangle and a rhombus <b>always</b> have in common?', 'opposite sides that are parallel', 'four right angles in the corners', 'four sides all of equal length'],
  ['A triangle has one angle bigger than a right angle. What kind is it?', 'obtuse', 'acute', 'right'],
  ['Which group is listed from the biggest family to the smallest?', 'parallelograms, rectangles, squares', 'squares, rectangles, parallelograms', 'rectangles, parallelograms, squares']
];
function shapes(){
  const i = rnd(SH.length), s = SH[i];
  return ch(s[0], shuffle(s.slice(1)), s[1], 'sh:' + i, s[0].replace(/<[^>]+>/g, ''), {why:'Shapes form families: a square is a special rectangle and a special rhombus; every rectangle and rhombus is a parallelogram.'});
}

const L = (id, skill, gen, sct, lesson) => ({id, skill, n:SHEET_N, sct, v99:1, gen, lesson});
const les = (title, sub, demo, steps, tip) => ({title, sub, demo:'<div class="say">' + demo + '</div>', steps, tip});
const NEW = [
  L('G5-p', 'Dividing by a decimal', decDiv, 390, les('Dividing by decimals', 'Make the divisor a whole number', '2.4 ÷ 0.3 = 24 ÷ 3 = 8', ['Multiply both numbers by 10 (or 100) until the divisor is whole.','Divide as usual.','Check: multiply the answer by the divisor.'], 'Dividing by a number less than 1 gives a bigger answer: how many 0.3s fit in 2.4?')),
  L('G5-q', 'Expressions with brackets', brackets, 360, les('Brackets', 'Inside first', '3 × (4 + 5) = 3 × 9 = 27', ['Work inside ( ) first, then [ ].','Then multiply and divide, then add and subtract.','To write an expression, put the step that happens first in brackets.'], '“Add 4 and 5, then times 3” is 3 × (4 + 5). Without brackets, 3 × 4 + 5 means something else.')),
  L('G5-r', 'Two number patterns', patterns, 360, les('Two patterns', 'Compare the rules', 'Add 2: 0, 2, 4, 6 · Add 6: 0, 6, 12, 18', ['Make each pattern from its rule.','Line the terms up in pairs.','Look for how each pair is related, then graph the pairs.'], 'If B adds 3 times as much as A, every B term is 3 times its A term.')),
  L('G5-s', 'Line plots with fractions', plotQ, 390, les('Line plots with fractions', 'One ✕ for each measurement', '✕ ✕ above 3⁄4 means two things measured 3⁄4', ['Count the ✕ marks above each number.','To find a total, multiply the count by the fraction.','To share equally, add everything, then divide by how many.'], 'Measure real things to the nearest 1/4 or 1/8 inch and make your own plot.')),
  L('G5-t', 'Volume of combined shapes', composite, 390, les('Combined shapes', 'Split into boxes, then add', '3×2×4 + 2×2×2 = 24 + 8 = 32', ['Split the shape into boxes that do not overlap.','Find the volume of each box.','Add the volumes.'], 'Build an L-shape from blocks and count: it matches the sum of the two boxes.')),
  L('G5-u', 'Maps on the coordinate plane', mapQ, 330, les('Coordinate maps', 'Places as points', 'Park (2, 5) → School (6, 5): 4 blocks', ['Read each place: across, then up.','Places on the same row: subtract the x numbers.','Places in the same column: subtract the y numbers.'], 'Draw your street as a grid and give your house and school coordinates.')),
  L('G5-v', 'Families of shapes', shapes, 300, les('Shape families', 'Special shapes belong to bigger families', 'square → rectangle and rhombus → parallelogram', ['A parallelogram has two pairs of parallel sides.','A rectangle is a parallelogram with four right angles; a rhombus has four equal sides.','A square is both: so every square is a rectangle and a rhombus.'], 'Sort paper shapes into nested circles: parallelograms outside, rectangles and rhombuses inside, squares where they overlap.'))
];
function install(){
  if(MATH.some(l => l.id === 'G5-p')) return;
  const i = MATH.findIndex(l => l.id === 'G5-o'); if(i >= 0) MATH.splice(i + 1, 0, ...NEW);
}
install();
const IDS = NEW.map(l => l.id);
const is108 = initStages;
window.initStages = initStages = function(){
  is108();
  try{
    MATH_STAGES.forEach(st => { st.ids = st.ids.filter(id => !IDS.includes(id)); });
    for(let k = MATH_STAGES.length - 1; k >= 0; k--) if(!MATH_STAGES[k].ids.length) MATH_STAGES.splice(k, 1);
    const k = MATH_STAGES.findIndex(st => st.ids.includes('G5-o'));
    if(!MATH_STAGES.some(st => st.name === 'More 5th grade: expressions, data and shapes'))
      MATH_STAGES.splice(k >= 0 ? k + 1 : MATH_STAGES.length, 0, {name:'More 5th grade: expressions, data and shapes', ids:IDS.slice()});
  }catch(e){}
};
try{ initStages(); }catch(e){}
window.V108_MATH = NEW;
})();

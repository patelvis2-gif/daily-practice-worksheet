/* =====================================================================
   V11.3 — 8th-grade math (CCSS grade 8), rebuilding the thin J band into two stages:
   "8th grade: exponents, roots and linear equations"
     J8-a exponent rules · J8-b roots and irrational numbers · J8-c scientific notation · J8-d multi-step equations ·
     J-1 slope and proportional graphs · J-2 slope and y = mx + b · J-3 writing linear functions
   "More 8th grade: functions, systems, geometry and data"
     J8-e functions · J8-f systems of equations · J8-g transformations · J8-h angles in triangles and parallel lines ·
     J8-i the Pythagorean theorem · J8-j volume of cylinders, cones and spheres · J8-k scatter plots and two-way tables
   ===================================================================== */
(function(){
'use strict';
const FH = window.V107H || {};
const fq = FH.fq, show = FH.show, frac = FH.frac, gcd = FH.gcd;
const ch = (q, opts, right, key, say, extra) => { const o = opts.map(String), a = o.indexOf(String(right));
  return Object.assign({kind:'choice', v99:1, q, opts:o, a, key, say: say || '', spkLabel:'Hear it', audioRate:0.92}, extra || {}); };
const uniq3 = (right, cands) => { const o = [String(right)]; cands.forEach(c => { c = String(c); if(o.length < 3 && !o.includes(c)) o.push(c); }); return shuffle(o); };
const big = s => '<div class="ln-big">' + s + '</div>';
const dec = (x, p) => { const v = Math.round(x * 1e6) / 1e6, s = Math.abs(v).toFixed(p), t = s.includes('.') ? s.replace(/\.?0+$/, '') : s; return (v < 0 && +t !== 0 ? '−' : '') + t; };
const neg = n => n < 0 ? '−' + Math.abs(n) : String(n);
const par = n => n < 0 ? '(' + neg(n) + ')' : String(n);
const ri = (a, b) => a + rnd(b - a + 1);
const nz = (a, b) => { let x; do{ x = ri(a, b); } while(!x); return x; };
const sp = (b, e) => b + '<sup>' + neg(e) + '</sup>';
const pt = (x, y) => '(' + neg(x) + ', ' + neg(y) + ')';
/* a fraction that may be negative, written in lowest terms: −3/4, 2, 5/2 */
const fr = (n, d) => { if(d < 0){ n = -n; d = -d; } const g = gcd(Math.abs(n), d) || 1; n /= g; d /= g; return d === 1 ? neg(n) : (n < 0 ? '−' : '') + Math.abs(n) + '/' + d; };
const lin = (m, b, v, y) => { v = v || 'x'; let s = m === 0 ? '' : m === 1 ? v : m === -1 ? '−' + v : (typeof m === 'string' ? m : neg(m)) + v; if(b) s += s ? (b < 0 ? ' − ' + Math.abs(b) : ' + ' + b) : neg(b); return (y || 'y') + ' = ' + (s || '0'); };
const NAMES = ['Mia','Leo','Ana','Sam','Priya','Omar','Zoe','Kai','Nora','Dev','Ella','Ben'];

/* ---------- J8-a exponent rules (8.EE.1) ---------- */
function expRules(){
  const k = rnd(5), b = ri(2, 9);
  if(k === 0){ const m = ri(2, 7), n = ri(2, 6), r = sp(b, m + n); return ch(big(sp(b, m) + ' × ' + sp(b, n) + ' = ?'), uniq3(r, [sp(b, m * n), sp(b * b, m + n), sp(b, m + n + 1)]), r, 'xa1:' + b + ',' + m + ',' + n,
    b + ' to the ' + m + ' times ' + b + ' to the ' + n + '.', {why:'Same base, multiplying: add the exponents. ' + m + ' + ' + n + ' = ' + (m + n) + '.'}); }
  if(k === 1){ const m = ri(6, 12), n = ri(2, m - 2), r = sp(b, m - n); return ch(big(sp(b, m) + ' ÷ ' + sp(b, n) + ' = ?'), uniq3(r, [sp(b, m / n === Math.floor(m / n) ? m / n : m + n), sp(b * b, m - n), sp(b, m + n)]), r, 'xa2:' + b + ',' + m + ',' + n,
    b + ' to the ' + m + ' divided by ' + b + ' to the ' + n + '.', {why:'Same base, dividing: subtract the exponents. ' + m + ' − ' + n + ' = ' + (m - n) + '.'}); }
  if(k === 2){ const m = ri(2, 5), n = ri(2, 5), r = sp(b, m * n); return ch(big('(' + sp(b, m) + ')<sup>' + n + '</sup> = ?'), uniq3(r, [sp(b, m + n), sp(b * n, m), sp(b, m * n + 1)]), r, 'xa3:' + b + ',' + m + ',' + n,
    b + ' to the ' + m + ', all to the ' + n + '.', {why:'A power of a power: multiply the exponents. ' + m + ' × ' + n + ' = ' + m * n + '.'}); }
  if(k === 3){ const bb = ri(2, 5), e = ri(1, 3); if(bb ** e > 125) return expRules();
    return fq(big(sp(bb, -e) + ' = ?'), [1, bb ** e], [[bb ** e, 1], [1, bb * e], [1, bb ** e * 2], [bb, e]], 'xa4:' + bb + ',' + (-e),
      bb + ' to the negative ' + e + '.', 'A negative exponent means “one over”: ' + sp(bb, -e) + ' = 1/' + sp(bb, e) + ' = 1/' + bb ** e + '.'); }
  const bb = ri(2, 15); return ch(big(sp(bb, 0) + ' = ?'), shuffle(['1', '0', String(bb)]), '1', 'xa5:' + bb, bb + ' to the zero power.', {why:'Any nonzero number to the power 0 is 1. (' + sp(bb, 3) + ' ÷ ' + sp(bb, 3) + ' = ' + sp(bb, 0) + ' = 1.)'});
}
/* ---------- J8-b roots and irrational numbers (8.NS.1–2, 8.EE.2) ---------- */
function roots(){
  const k = rnd(5);
  if(k === 0){ const n = ri(4, 15), r = String(n); return ch(big('√' + n * n + ' = ?'), uniq3(r, [String(n * n / 2), String(n + 1), String(2 * n)].filter(x => x !== r)), r, 'rb1:' + n * n, 'The square root of ' + n * n + '.', {why:n + ' × ' + n + ' = ' + n * n + '.'}); }
  if(k === 1){ const n = ri(2, 6), r = String(n); return ch(big('∛' + n ** 3 + ' = ?'), uniq3(r, [String(n ** 3 / 3 === Math.floor(n ** 3 / 3) ? n ** 3 / 3 : n * 3), String(n + 1), String(n * n)]), r, 'rb2:' + n ** 3, 'The cube root of ' + n ** 3 + '.', {why:n + ' × ' + n + ' × ' + n + ' = ' + n ** 3 + '.'}); }
  if(k === 2){ let n; do{ n = ri(5, 150); } while(Number.isInteger(Math.sqrt(n))); const lo = Math.floor(Math.sqrt(n)), r = 'between ' + lo + ' and ' + (lo + 1);
    return ch(big('√' + n) + 'Between which two whole numbers is it?', uniq3(r, ['between ' + (lo + 1) + ' and ' + (lo + 2), 'between ' + (lo - 1) + ' and ' + lo, 'between ' + Math.floor(n / 2) + ' and ' + (Math.floor(n / 2) + 1)]), r, 'rb3:' + n,
      'The square root of ' + n + ' is between which two whole numbers?', {why:lo + '² = ' + lo * lo + ' and ' + (lo + 1) + '² = ' + (lo + 1) ** 2 + ', and ' + n + ' is in between.'}); }
  if(k === 3){ let n; do{ n = ri(2, 50); } while(Number.isInteger(Math.sqrt(n))); const sq = ri(2, 9) ** 2, r = '√' + n;
    return ch('Which number is <b>irrational</b>?', shuffle([r, '√' + sq, pick(['0.25', '−3', '0.333…', '7/8'])]), r, 'rb4:' + n + ',' + sq, 'Which number is irrational?', {why:'√' + n + ' is not a perfect square, so its decimal never ends or repeats. √' + sq + ' = ' + Math.sqrt(sq) + ', and repeating decimals like 0.333… are fractions.'}); }
  const n = ri(2, 12), cube = Math.random() < .3;
  if(cube){ const c = ri(2, 5), r = 'x = ' + c; return ch(big('x³ = ' + c ** 3) + 'Solve.', uniq3(r, ['x = ' + c + ' or x = −' + c, 'x = ' + c ** 3 / c, 'x = ' + (c ** 3 / 3 === Math.floor(c ** 3 / 3) ? c ** 3 / 3 : c + 1)]), r, 'rb6:' + c ** 3, 'Solve x cubed equals ' + c ** 3 + '.', {why:'Only ' + c + ' × ' + c + ' × ' + c + ' = ' + c ** 3 + '; a negative cubed stays negative.'}); }
  const r = 'x = ' + n + ' or x = −' + n;
  return ch(big('x² = ' + n * n) + 'Solve.', uniq3(r, ['x = ' + n, 'x = ' + n * n / 2 + ' or x = −' + n * n / 2, 'x = −' + n]), r, 'rb5:' + n * n, 'Solve x squared equals ' + n * n + '.', {why:'Both ' + n + ' × ' + n + ' and (−' + n + ') × (−' + n + ') equal ' + n * n + '.'});
}
/* ---------- J8-c scientific notation (8.EE.3–4) ---------- */
const sci = (m, e) => dec(m, 2) + ' × ' + sp(10, e);
function scientific(){
  const k = rnd(4);
  if(k === 0){ const m = ri(11, 99) / 10, e = ri(4, 9), n = Math.round(m * 10 ** e), r = sci(m, e);
    return ch(big(n.toLocaleString('en-US')) + 'Write it in scientific notation.', uniq3(r, [sci(m * 10, e - 1), sci(m, e - 1), sci(m, e + 1)]), r, 'sc1:' + m + ',' + e, 'Write ' + n.toLocaleString('en-US') + ' in scientific notation.',
      {why:'Move the decimal point to get a number from 1 to 10 (' + dec(m, 1) + '), and count the places: ' + e + '.'}); }
  if(k === 1){ const m = ri(11, 99) / 10, e = -ri(3, 7), n = (m * 10 ** e).toFixed(-e + 1).replace(/0+$/, ''), r = sci(m, e);
    return ch(big(n) + 'Write it in scientific notation.', uniq3(r, [sci(m, -e), sci(m, e + 1), sci(m * 10, e - 1)]), r, 'sc2:' + m + ',' + e, 'Write ' + n + ' in scientific notation.',
      {why:'For small numbers the exponent is negative: move the decimal ' + (-e) + ' places right to get ' + dec(m, 1) + '.'}); }
  if(k === 2){ const a = ri(2, 4), b = ri(2, 4), e1 = ri(2, 8), e2 = ri(2, 8), r = sci(a * b, e1 + e2);
    if(a * b >= 10) return scientific();
    return ch(big('(' + sci(a, e1) + ') × (' + sci(b, e2) + ')'), uniq3(r, [sci(a * b, e1 * e2), sci(a + b, e1 + e2), sci(a * b, e1 + e2 + 1), sci(a * b, e1 + e2 - 1)]), r, 'sc3:' + a + ',' + e1 + ',' + b + ',' + e2, 'Multiply.',
      {why:'Multiply the numbers (' + a + ' × ' + b + ' = ' + a * b + ') and add the exponents (' + e1 + ' + ' + e2 + ' = ' + (e1 + e2) + ').'}); }
  const a = pick([2, 3, 4, 6, 8, 9]), b = pick([2, 3]), e1 = ri(6, 9), e2 = ri(2, e1 - 2); if(a % b) return scientific();
  const r = (a / b * 10 ** (e1 - e2)).toLocaleString('en-US');
  return ch(big(sci(a, e1) + ' is how many times as large as ' + sci(b, e2) + '?'), uniq3(r, [(a / b * 10 ** (e1 - e2 - 1)).toLocaleString('en-US'), (a / b * 10 ** (e1 - e2 + 1)).toLocaleString('en-US'), String(e1 - e2)]), r, 'sc4:' + a + ',' + e1 + ',' + b + ',' + e2,
    'How many times as large?', {why:'Divide: ' + a + ' ÷ ' + b + ' = ' + a / b + ' and ' + sp(10, e1) + ' ÷ ' + sp(10, e2) + ' = ' + sp(10, e1 - e2) + '.'});
}
/* ---------- J8-d multi-step equations and number of solutions (8.EE.7) ---------- */
function multiStep(){
  const k = rnd(3), v = pick(['x', 'n']);
  const side = (a, b) => lin(a, b, v, '').slice(3);
  if(k === 0){ let a, c, x, b, d; do{ a = nz(-8, 9); c = nz(-8, 9); x = nz(-9, 9); b = nz(-15, 15); d = (a - c) * x + b; } while(a === c || Math.abs(d) > 40);
    const q = side(a, b) + ' = ' + side(c, d);
    return ch(big(q) + 'What is ' + v + '?', uniq3(neg(x), [neg(-x), (d - b) % (a + c) === 0 && a + c ? neg((d - b) / (a + c)) : neg(x + 2), neg(x - 1), neg(x + 3)]), neg(x), 'md1:' + a + ',' + b + ',' + c + ',' + d,
      'Solve for ' + v + '.', {why:'Get the ' + v + ' terms on one side (' + (a - c > 0 ? '' : '') + side(a - c, 0) + ') and the numbers on the other (' + neg(d - b) + '), then divide.'}); }
  if(k === 1){ let p, q, c, x, d; do{ p = nz(-5, 6); q = nz(-6, 6); c = nz(-6, 6); x = nz(-8, 8); d = p * (x + q) - c * x; } while(p === c || Math.abs(p) === 1 || Math.abs(d) > 50);
    const Q = neg(p) + '(' + side(1, q) + ') = ' + side(c, d);
    return ch(big(Q) + 'What is ' + v + '?', uniq3(neg(x), [neg(-x), neg(x + 1), neg(x - 2), (d - q) % (p - c) === 0 ? neg((d - q) / (p - c)) : neg(x + 4)]), neg(x), 'md2:' + p + ',' + q + ',' + c + ',' + d,
      'Solve for ' + v + '.', {why:'Distribute first: ' + side(p, p * q) + ' = ' + side(c, d) + '. Then collect the ' + v + ' terms and solve.'}); }
  const t = rnd(3), a = ri(2, 6), b = nz(-9, 9), br = Math.random() < .5, kk = nz(-5, 5); let L, R, ans;
  /* every case comes in both forms (with and without brackets), so the look of the equation gives nothing away */
  if(t === 0){ if(br){ L = neg(a) + '(' + side(1, b) + ')'; R = side(a, a * b); } else { const c = ri(1, 4); L = side(a, b) + ' + ' + side(c, 0); R = side(a + c, b); } ans = 'infinitely many solutions'; }
  else if(t === 1){ if(br){ L = neg(a) + '(' + side(1, b) + ')'; R = side(a, a * b + kk); } else { L = side(a, b); R = side(a, b + kk); } ans = 'no solution'; }
  else { const c = a + ri(1, 3) * (Math.random() < .5 ? 1 : -1) || a + 4; if(br){ L = neg(a) + '(' + side(1, b) + ')'; R = side(c, nz(-9, 9)); } else { L = side(a, b); R = side(c, b + nz(-6, 6)); } ans = 'exactly one solution'; }
  return ch(big(L + ' = ' + R) + 'How many solutions does this equation have?', shuffle(['exactly one solution', 'no solution', 'infinitely many solutions']), ans, 'md3:' + t + ':' + (br ? 'b' : 'f') + ':' + L + '=' + R,
    'How many solutions?', {why:{0:'Both sides are the same expression, so every number works.', 1:'The ' + v + ' terms cancel and leave a false statement like 5 = 2, so nothing works.', 2:'The ' + v + ' terms have different coefficients, so exactly one value works.'}[t]});
}
/* ---------- graphs of lines ---------- */
function lineGraph(m, b, marks){
  const u = 22, N = 5, W = 2 * N * u, X = x => (x + N) * u, Y = y => (N - y) * u; let s = '<svg class="v99cp" viewBox="-16 -16 ' + (W + 32) + ' ' + (W + 32) + '" width="100%" style="max-width:300px;overflow:hidden">';
  for(let i = -N; i <= N; i++){ s += '<line x1="' + X(i) + '" y1="0" x2="' + X(i) + '" y2="' + W + '" class="gl"/><line x1="0" y1="' + X(i) + '" x2="' + W + '" y2="' + X(i) + '" class="gl"/>';
    if(i){ s += '<text x="' + X(i) + '" y="' + (N * u + 14) + '" text-anchor="middle" font-size="10">' + neg(i) + '</text>'; if(!(marks || []).some(p => p[0] === 0 && p[1] === i)) s += '<text x="' + (N * u - 4) + '" y="' + (Y(i) + 4) + '" text-anchor="end" font-size="10">' + neg(i) + '</text>'; } }
  s += '<line x1="0" y1="' + N * u + '" x2="' + W + '" y2="' + N * u + '" class="ax"/><line x1="' + N * u + '" y1="0" x2="' + N * u + '" y2="' + W + '" class="ax"/>';
  /* clip the line to the grid square */
  let xa = -N, xb = N; if(m){ const p1 = (N - b) / m, p2 = (-N - b) / m; xa = Math.max(xa, Math.min(p1, p2)); xb = Math.min(xb, Math.max(p1, p2)); }
  s += '<line x1="' + X(xa) + '" y1="' + Y(m * xa + b) + '" x2="' + X(xb) + '" y2="' + Y(m * xb + b) + '" style="stroke:#1c7ed6;stroke-width:3"/>';
  (marks || []).forEach(p => { s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5" class="pt"/>'; });
  return s + '</svg>';
}
/* ---------- J-1 slope and proportional graphs (8.EE.5–6) ---------- */
function slopeProp(){
  const k = rnd(3), who = pick(NAMES);
  if(k === 0){ const a = pick([2, 3, 4, 5, 2.5, 1.5]), b = pick([2, 3, 4, 5, 2.5, 1.5, 6]); if(a === b) return slopeProp();
    const r = a > b ? 'Runner A' : 'Runner B';
    return ch(big('🏃') + 'Runner A’s distance is <b>d = ' + dec(a, 1) + 't</b> (meters per second). Runner B goes ' + dec(b * 10, 0) + ' meters every 10 seconds. Who is faster?', ['Runner A', 'Runner B', 'They are the same speed'], r, 'sp1:' + a + ',' + b,
      'Who is faster?', {why:'Compare unit rates: A runs ' + dec(a, 1) + ' m/s; B runs ' + dec(b * 10, 0) + ' ÷ 10 = ' + dec(b, 1) + ' m/s.'}); }
  if(k === 1){ const m = pick([1, 2, 3, 4]), x0 = ri(1, Math.floor(5 / m)), r = String(m);
    return ch('<div class="v99clkw">' + lineGraph(m, 0, [[x0, m * x0]]) + '</div>This line shows a proportional relationship. What is its slope (the unit rate)?', uniq3(r, [String(m * x0), fr(1, m), String(m + 1), String(m + 2)]), r, 'sp2:' + m + ',' + x0,
      'What is the slope of the line?', {why:'Slope = rise ÷ run = ' + m * x0 + ' ÷ ' + x0 + ' = ' + m + '. For a proportional line it is also the unit rate.'}); }
  const x = pick([2, 4, 5, 8, 10]), y = pick([3, 5, 6, 15, 12, 20]), r = fr(y, x);
  if(y === x) return slopeProp();
  return ch(big('A line goes through (0, 0) and (' + x + ', ' + y + ').') + 'What is its slope?', uniq3(r, [fr(x, y), String(Math.abs(y - x)), fr(y, x + 1), String(x * y)]), r, 'sp3:' + x + ',' + y,
    'What is the slope of the line through the origin and this point?', {why:'Slope = rise ÷ run = ' + y + ' ÷ ' + x + ' = ' + r + '.'});
}
/* ---------- J-2 slope and y = mx + b (8.EE.6, 8.F.3) ---------- */
function slopeInt(){
  const k = rnd(3);
  if(k === 0){ let x1, y1, x2, y2; do{ x1 = ri(-6, 6); y1 = ri(-6, 6); x2 = ri(-6, 6); y2 = ri(-6, 6); } while(x1 === x2 || y1 === y2);
    const r = fr(y2 - y1, x2 - x1);
    return ch('What is the slope of the line through <b>' + pt(x1, y1) + '</b> and <b>' + pt(x2, y2) + '</b>?', uniq3(r, [fr(x2 - x1, y2 - y1), fr(y1 - y2 === y2 - y1 ? 1 : -(y2 - y1), x2 - x1), fr(y2 + y1 || 1, x2 + x1 || 1), fr(y2 - y1 + 1, x2 - x1)]), r, 'si1:' + [x1, y1, x2, y2].join(','),
      'What is the slope of the line through these two points?', {why:'Slope = change in y ÷ change in x = (' + neg(y2) + ' − ' + par(y1) + ') ÷ (' + neg(x2) + ' − ' + par(x1) + ') = ' + r + '.'}); }
  if(k === 1){ const m = nz(-6, 6), b = nz(-9, 9), ask = Math.random() < .5 ? 'slope' : 'y-intercept', r = neg(ask === 'slope' ? m : b);
    return ch(big(lin(m, b)) + 'What is the <b>' + ask + '</b>?', uniq3(r, [neg(ask === 'slope' ? b : m), neg(ask === 'slope' ? -m : -b), neg((ask === 'slope' ? m : b) + 1)]), r, 'si2:' + m + ',' + b + ',' + ask,
      'What is the ' + ask + '?', {why:'In y = mx + b, m is the slope and b is the y-intercept (where the line crosses the y-axis).'}); }
  let m, b; do{ m = pick([1, 2, 3, -1, -2, -3, 0.5, -0.5]); b = ri(-3, 3); } while(Math.abs(m * 2 + b) > 5);
  const mm = m === 0.5 ? '½' : m === -0.5 ? '−½' : m, r = lin(mm, b);
  return ch('<div class="v99clkw">' + lineGraph(m, b, [[0, b], [2, m * 2 + b]]) + '</div>Which equation matches the line?', uniq3(r, [lin(mm, -b || 1), lin(typeof mm === 'string' ? (m > 0 ? 2 : -2) : -m, b), lin(b || 1, typeof mm === 'string' ? 1 : m), lin(typeof mm === 'string' ? (m > 0 ? '−½' : '½') : m + 1, b)]), r, 'si3:' + m + ',' + b,
    'Which equation matches the line?', {why:'It crosses the y-axis at ' + neg(b) + ' (b = ' + neg(b) + '). From (0, ' + neg(b) + ') to (2, ' + neg(m * 2 + b) + ') it rises ' + neg(m * 2) + ' over 2, so m = ' + mm + '.'});
}
/* ---------- J-3 writing linear functions (8.F.4) ---------- */
function writeLinear(){
  const k = rnd(3);
  if(k === 0){ const m = nz(-5, 5), b = nz(-8, 8), x1 = ri(-3, 0), x2 = x1 + ri(1, 4), r = lin(m, b);
    return ch('A line passes through <b>' + pt(x1, m * x1 + b) + '</b> and <b>' + pt(x2, m * x2 + b) + '</b>. Which is its equation?', uniq3(r, [lin(m, -b), lin(-m, b), lin(b, m), lin(m, b + m)]), r, 'wl1:' + m + ',' + b,
      'Which equation goes through both points?', {why:'Slope = ' + neg(m * (x2 - x1)) + ' ÷ ' + (x2 - x1) + ' = ' + neg(m) + '. Then use a point to find b = ' + neg(b) + '. Check both points.'}); }
  if(k === 1){ const rate = pick([15, 20, 25, 30, 35, 40, 45]), fee = pick([10, 20, 25, 30, 40, 50, 60]), job = pick([['A plumber charges', 'per hour', 'a trip fee of'], ['A gym charges', 'per month', 'a sign-up fee of'], ['A bike rental costs', 'per day', 'a deposit of']]);
    const r = lin(rate, fee, 'x', 'C'), ask = Math.random() < .5;
    if(ask) return ch(big('🧾') + job[0] + ' $' + rate + ' ' + job[1] + ' plus ' + job[2] + ' $' + fee + '. Which equation gives the total cost C for x ' + job[1].replace('per ', '') + 's?', uniq3(r, [lin(fee, rate, 'x', 'C'), 'C = ' + (rate + fee) + 'x', lin(rate, -fee, 'x', 'C')]), r, 'wl2:' + rate + ',' + fee,
      'Which equation gives the total cost?', {why:'The rate (' + rate + ' ' + job[1] + ') multiplies x; the one-time fee (' + fee + ') is the starting value.'});
    const R = 'the one-time starting fee';
    return ch(big('🧾') + 'The cost is <b>' + r + '</b>, where x is the number of ' + job[1].replace('per ', '') + 's. What does ' + fee + ' represent?', shuffle([R, 'the cost for each ' + job[1].replace('per ', ''), 'the total after one ' + job[1].replace('per ', '')]), R, 'wl3:' + rate + ',' + fee,
      'What does ' + fee + ' represent?', {why:'When x = 0, C = ' + fee + ': that is what you pay before any ' + job[1].replace('per ', '') + 's. It is the initial value (the y-intercept).'}); }
  const m = nz(-4, 5), b = nz(-6, 9), xs = [0, 1, 2, 3].map(x => x + ri(0, 0)), r = lin(m, b);
  const T = '<table class="v108t"><tr><th>x</th>' + xs.map(x => '<td>' + x + '</td>').join('') + '</tr><tr><th>y</th>' + xs.map(x => '<td>' + neg(m * x + b) + '</td>').join('') + '</tr></table>';
  return ch(T + 'Which linear function matches the table?', uniq3(r, [lin(b, m), lin(m, b + m), lin(-m, b), lin(m + 1, b)]), r, 'wl4:' + m + ',' + b,
    'Which function matches the table?', {why:'When x = 0, y = ' + neg(b) + ', so b = ' + neg(b) + '. Each time x goes up 1, y changes by ' + neg(m) + ', so m = ' + neg(m) + '.'});
}
/* ---------- J8-e functions (8.F.1–3) ---------- */
function functions(){
  const k = rnd(4);
  if(k === 0){ const isF = Math.random() < .5, xs = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 4), ys = xs.map(() => ri(1, 9));
    if(isF) ys[1] = ys[0];
    const pairs = xs.map((x, i) => [x, ys[i]]); if(!isF){ pairs.push([xs[0], ys[0] === 9 ? 1 : ys[0] + 1]); }
    const S = shuffle(pairs).map(p => pt(p[0], p[1])).join(', '), Y = 'Yes, each input has exactly one output', N1 = 'No, one input has two different outputs', N2 = 'No, two inputs have the same output';
    return ch(big('{' + S + '}') + 'Is this relation a function?', shuffle([Y, N1, N2]), isF ? Y : N1, 'fn1:' + pairs.map(p => p.join(':')).join(';'),
      'Is this relation a function?', {why:isF ? 'Every x appears once. Two inputs sharing an output is allowed.' : 'The input ' + xs[0] + ' goes to two different outputs, so it is not a function.'}); }
  if(k === 1){ const S = [['y = x²', 'y = 3x + 1', 'y = −x ÷ 2'], ['y = 2ˣ', 'y = 5 − x', 'y = 4x'], ['y = 1 ÷ x', 'y = x − 7', 'y = 0.5x + 2'], ['y = x³', 'y = −2x', 'y = x + 10']], s = pick(S);
    return ch('Which equation is <b>not</b> linear?', shuffle(s.slice()), s[0], 'fn2:' + s[0], 'Which equation is not linear?', {why:'A linear equation can be written y = mx + b; ' + s[0] + ' has x as an exponent, a power or a divisor, so its graph curves.'}); }
  if(k === 2){ const mA = ri(2, 7), bA = ri(0, 9), mB = ri(2, 7) + pick([0, .5]); if(Math.abs(mA - mB) < .5) return functions();
    const T = '<table class="v108t"><tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>y</th>' + [0, 1, 2, 3].map(x => '<td>' + (mA * x + bA) + '</td>').join('') + '</tr></table>';
    const r = mA > mB ? 'Function A' : 'Function B';
    return ch('<b>Function A:</b>' + T + '<b>Function B:</b> y = ' + dec(mB, 1) + 'x − 4<br>Which has the greater rate of change?', ['Function A', 'Function B', 'They are the same'], r, 'fn3:' + mA + ',' + mB,
      'Which function has the greater rate of change?', {why:'A changes by ' + mA + ' each time x goes up 1. B’s rate is its slope, ' + dec(mB, 1) + '.'}); }
  const m = nz(-6, 6), b = nz(-9, 9), x = nz(-5, 6), r = neg(m * x + b), f = lin(m, b, 'x', 'f(x)');
  return ch(big(f) + 'What is f(' + neg(x) + ')?', uniq3(r, [neg(m + x + b), neg(-(m * x) + b), neg(m * x - b), neg(m * x + b + m)]), r, 'fn4:' + m + ',' + b + ',' + x,
    'What is f of ' + neg(x) + '?', {why:'Replace x with ' + neg(x) + ': ' + neg(m) + ' × ' + par(x) + (b < 0 ? ' − ' + Math.abs(b) : ' + ' + b) + ' = ' + r + '.'});
}
/* ---------- J8-f systems of equations (8.EE.8) ---------- */
function systems(){
  const k = rnd(3);
  if(k === 0){ let m1, m2, b1, x, y; do{ m1 = nz(-4, 4); m2 = nz(-4, 4); x = nz(-5, 5); b1 = nz(-6, 6); y = m1 * x + b1; } while(m1 === m2 || Math.abs(y) > 12);
    const b2 = y - m2 * x, r = pt(x, y);
    return ch(big(lin(m1, b1) + '<br>' + lin(m2, b2)) + 'What is the solution of the system?', uniq3(r, [pt(y, x), pt(-x, y), pt(x, m1 * x + b2), pt(x + 1, y)]), r, 'sy1:' + m1 + ',' + b1 + ',' + m2 + ',' + b2,
      'What is the solution of the system?', {why:'Set them equal: ' + lin(m1, b1).slice(4) + ' = ' + lin(m2, b2).slice(4) + ' gives x = ' + neg(x) + '. Then y = ' + neg(y) + '. Check it in both equations.'}); }
  if(k === 1){ const pa = pick([6, 7, 8, 9, 10, 12]), pc = pick([3, 4, 5]), n = ri(6, 14), a = ri(1, n - 1), tot = pa * a + pc * (n - a);
    return ch(big('🎟️') + 'Adult tickets cost $' + pa + ' and child tickets cost $' + pc + '. A family bought ' + n + ' tickets for $' + tot + '. How many adult tickets did they buy?', uniq3(String(a), [String(n - a), String(a + 1), String(Math.round(tot / pa)) === String(a) ? String(a + 2) : String(Math.round(tot / pa)), String(a > 1 ? a - 1 : a + 3), String(a + 2)]), String(a), 'sy2:' + pa + ',' + pc + ',' + n + ',' + tot,
      'How many adult tickets?', {why:'a + c = ' + n + ' and ' + pa + 'a + ' + pc + 'c = ' + tot + '. Substitute c = ' + n + ' − a and solve: a = ' + a + '.'}); }
  const m = nz(-4, 4), b1 = nz(-6, 6), t = rnd(3), b2 = t === 0 ? b1 + nz(-4, 4) : b1, m2 = t === 2 ? m + nz(-2, 2) || m + 3 : m;
  const ans = t === 0 ? 'no solution' : t === 1 ? 'infinitely many solutions' : 'exactly one solution';
  const sc = ri(1, 2), cx = c => c === 1 ? 'x' : c === -1 ? '−x' : neg(c) + 'x', std = (mm, bb) => cx(sc * mm) + ' − ' + (sc === 1 ? '' : sc) + 'y = ' + neg(-sc * bb);
  const eq2 = std(t === 2 ? m2 : m, t === 1 ? b1 : b2);
  return ch(big(lin(m, b1) + '<br>' + eq2) + 'How many solutions does the system have?', shuffle(['exactly one solution', 'no solution', 'infinitely many solutions']), ans, 'sy3:' + t + ':' + m + ',' + b1 + ':' + eq2,
    'How many solutions?', {why:'Rewrite the second equation as y = mx + b first. ' + {0:'Same slope, different y-intercepts: parallel lines never meet.', 1:'It is the first equation rearranged, so they are the same line.', 2:'Different slopes: the lines cross exactly once.'}[t]});
}
/* ---------- J8-g transformations (8.G.1–4) ---------- */
function transforms(){
  let x, y; do{ x = nz(-6, 6); y = nz(-6, 6); } while(Math.abs(x) === Math.abs(y));
  const k = rnd(5);
  if(k === 0){ const a = nz(-5, 5), b = nz(-5, 5), r = pt(x + a, y + b);
    return ch('Point ' + pt(x, y) + ' is translated ' + Math.abs(a) + ' units ' + (a > 0 ? 'right' : 'left') + ' and ' + Math.abs(b) + ' units ' + (b > 0 ? 'up' : 'down') + '. Where does it land?', uniq3(r, [pt(x + b, y + a), pt(x - a, y - b), pt(x + a, y - b)]), r, 'tf1:' + x + ',' + y + ',' + a + ',' + b,
      'Where does the point land?', {why:'Right/left changes x; up/down changes y.'}); }
  if(k === 1){ const ax = Math.random() < .5 ? 'x' : 'y', r = ax === 'x' ? pt(x, -y) : pt(-x, y);
    return ch('Point ' + pt(x, y) + ' is reflected across the <b>' + ax + '-axis</b>. Where does it land?', uniq3(r, [ax === 'x' ? pt(-x, y) : pt(x, -y), pt(-x, -y), pt(y, x)]), r, 'tf2:' + x + ',' + y + ',' + ax,
      'Where does the point land?', {why:'Across the x-axis: (x, y) → (x, −y). Across the y-axis: (x, y) → (−x, y).'}); }
  if(k === 2){ const deg = pick([90, 180, 270]), r = deg === 180 ? pt(-x, -y) : deg === 90 ? pt(-y, x) : pt(y, -x);
    return ch('Point ' + pt(x, y) + ' is rotated <b>' + deg + '° counterclockwise</b> about the origin. Where does it land?', uniq3(r, [deg === 90 ? pt(y, -x) : deg === 270 ? pt(-y, x) : pt(y, x), pt(-x, -y) === r ? pt(x, -y) : pt(-x, -y), pt(-x, y)]), r, 'tf3:' + x + ',' + y + ',' + deg,
      'Where does the point land?', {why:'Rotations about the origin: 90° (x, y) → (−y, x); 180° (x, y) → (−x, −y); 270° (x, y) → (y, −x).'}); }
  if(k === 3){ const f = pick([2, 3, 0.5]), xx = f === 0.5 ? x * 2 : x, yy = f === 0.5 ? y * 2 : y, r = pt(xx * f, yy * f);
    return ch('Point ' + pt(xx, yy) + ' is dilated by a scale factor of <b>' + (f === 0.5 ? '½' : f) + '</b> from the origin. Where does it land?', uniq3(r, [pt(xx + f, yy + f), pt(xx * f, yy), pt(f === 0.5 ? xx * 2 : xx / f, f === 0.5 ? yy * 2 : yy / f)].map(s => /\./.test(s) ? pt(xx - 1, yy - 1) : s)), r, 'tf4:' + xx + ',' + yy + ',' + f,
      'Where does the point land?', {why:'A dilation from the origin multiplies both coordinates by the scale factor.'}); }
  const S = [['Which transformation can change the size of a shape?', 'dilation', 'rotation', 'reflection'], ['A shape is rotated, then translated. The new shape is…', 'congruent to the original', 'always larger than the original', 'similar but smaller'],
    ['Which transformation flips a shape over a line?', 'reflection', 'translation', 'dilation'], ['A triangle is dilated by a factor of 2. Its angles…', 'stay the same size', 'double in size', 'are cut in half']];
  const s = pick(S); return ch(s[0], shuffle(s.slice(1)), s[1], 'tf5:' + S.indexOf(s), s[0], {why:'Translations, reflections and rotations keep size and shape (congruent). Dilations change size but keep angles (similar).'});
}
/* ---------- J8-h angles in triangles and parallel lines (8.G.5) ---------- */
function angles8(){
  const k = rnd(3);
  if(k === 0){ const a = ri(25, 85), b = ri(25, 150 - a), r = 180 - a - b;
    return ch(big('🔺') + 'Two angles of a triangle are ' + a + '° and ' + b + '°. What is the third angle?', uniq3(r + '°', [(360 - a - b) + '°', (a + b) + '°', (90 - a > 0 ? 90 - a : r + 10) + '°']), r + '°', 'an1:' + a + ',' + b,
      'What is the third angle?', {why:'The angles of a triangle add up to 180°: 180 − ' + a + ' − ' + b + ' = ' + r + '.'}); }
  if(k === 1){ const a = ri(25, 80), b = ri(25, 80), r = a + b;
    return ch(big('🔺') + 'A triangle has interior angles of ' + a + '° and ' + b + '°. What is the exterior angle at the third corner?', uniq3(r + '°', [(180 - a - b) + '°', (360 - a - b) + '°', (180 - a) + '°']), r + '°', 'an2:' + a + ',' + b,
      'What is the exterior angle?', {why:'An exterior angle equals the sum of the two interior angles not next to it: ' + a + ' + ' + b + ' = ' + r + '.'}); }
  const a = ri(35, 145), rel = pick([['alternate interior', true], ['corresponding', true], ['alternate exterior', true], ['same-side interior', false]]), r = rel[1] ? a : 180 - a;
  if(Math.abs(a - 90) < 10) return angles8();
  return ch(big('∥') + 'Two parallel lines are cut by a transversal. One angle measures ' + a + '°. What is the measure of its <b>' + rel[0] + '</b> angle?', uniq3(r + '°', [(rel[1] ? 180 - a : a) + '°', (360 - a) + '°', (90 - a > 0 ? 90 - a : Math.abs(a - 90)) + '°']), r + '°', 'an3:' + a + ',' + rel[0],
    'What is the measure of the ' + rel[0] + ' angle?', {why:rel[1] ? 'With parallel lines, ' + rel[0] + ' angles are equal.' : 'Same-side interior angles add to 180°.'});
}
/* ---------- J8-i the Pythagorean theorem (8.G.6–8) ---------- */
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [12, 16, 20], [20, 21, 29]];
function rightTri(a, b, la, lb, lc){
  const s = 150 / Math.max(a, b), W = a * s, Hh = b * s; return '<svg class="v110sh" viewBox="0 0 ' + (W + 70) + ' ' + (Hh + 40) + '" width="' + Math.min(260, W + 70) + '"><path d="M30 ' + (Hh + 10) + ' h' + W + ' L30 10 Z" class="f"/><path d="M30 ' + (Hh - 4) + ' h14 v14" style="fill:none;stroke:#1f3a68;stroke-width:2"/>' +
    '<text x="' + (30 + W / 2) + '" y="' + (Hh + 28) + '" text-anchor="middle">' + la + '</text><text x="24" y="' + (10 + Hh / 2) + '" text-anchor="end">' + lb + '</text><text x="' + (36 + W / 2) + '" y="' + (6 + Hh / 2) + '">' + lc + '</text></svg>';
}
function pythag(){
  const k = rnd(4), t = pick(TRIPLES), [a, b, c] = Math.random() < .5 ? t : [t[1], t[0], t[2]];
  if(k === 0) return ch('<div class="v99clkw">' + rightTri(a, b, a, b, '?') + '</div>What is the length of the hypotenuse?', uniq3(String(c), [String(a + b), String(c + 1), String(Math.round(Math.sqrt(a * a + b * b + a * b))), String(c - 1)]), String(c), 'py1:' + a + ',' + b,
    'What is the length of the hypotenuse?', {why:'a² + b² = c²: ' + a * a + ' + ' + b * b + ' = ' + c * c + ', and √' + c * c + ' = ' + c + '.'});
  if(k === 1) return ch('<div class="v99clkw">' + rightTri(a, b, a, '?', c) + '</div>What is the missing leg?', uniq3(String(b), [String(c - a), String(Math.round(Math.sqrt(c * c + a * a))), String(b + 1), String(b - 1)]), String(b), 'py2:' + a + ',' + c,
    'What is the missing leg?', {why:'b² = c² − a² = ' + c * c + ' − ' + a * a + ' = ' + b * b + ', so b = ' + b + '.'});
  if(k === 2){ const right = Math.random() < .5, s3 = right ? [a, b, c] : [a, b, c + pick([1, 2, -1])], isR = s3[0] ** 2 + s3[1] ** 2 === s3[2] ** 2, R = isR ? 'Yes, because ' + s3[0] + '² + ' + s3[1] + '² = ' + s3[2] + '²' : 'No, because ' + s3[0] + '² + ' + s3[1] + '² ≠ ' + s3[2] + '²';
    return ch('A triangle has sides ' + s3.join(', ') + '. Is it a right triangle?', shuffle([R, isR ? 'No, because ' + s3[0] + '² + ' + s3[1] + '² ≠ ' + s3[2] + '²' : 'Yes, because ' + s3[0] + '² + ' + s3[1] + '² = ' + s3[2] + '²', isR ? 'No, because ' + s3[0] + ' + ' + s3[1] + ' ≠ ' + s3[2] : 'Yes, because ' + s3[0] + ' + ' + s3[1] + ' > ' + s3[2]]), R, 'py3:' + s3.join(','),
      'Is it a right triangle?', {why:'Check whether the two shorter sides squared add to the longest side squared: ' + s3[0] ** 2 + ' + ' + s3[1] ** 2 + ' = ' + (s3[0] ** 2 + s3[1] ** 2) + ' vs ' + s3[2] ** 2 + '.'}); }
  const [p, q, h] = pick(TRIPLES.slice(0, 5)), x1 = ri(-4, 1), y1 = ri(-4, 1), sx = Math.random() < .5 ? 1 : -1;
  const x2 = x1 + sx * p, y2 = y1 + q;
  return ch('What is the distance between <b>' + pt(x1, y1) + '</b> and <b>' + pt(x2, y2) + '</b>?', uniq3(h + ' units', [(p + q) + ' units', (h + 1) + ' units', Math.abs(x2 - x1 + y2 - y1) + ' units', (h - 1) + ' units']), h + ' units', 'py4:' + [x1, y1, x2, y2].join(','),
    'What is the distance between the points?', {why:'Across ' + p + ', up ' + q + '. Use the Pythagorean theorem: √(' + p * p + ' + ' + q * q + ') = ' + h + '.'});
}
/* ---------- J8-j volume of cylinders, cones and spheres (8.G.9) ---------- */
function volumes(){
  const k = rnd(3);
  if(k === 0){ const r = ri(2, 6), h = ri(2, 10), V = r * r * h;
    return ch(big('🥫') + 'A cylinder has radius ' + r + ' cm and height ' + h + ' cm. What is its volume? (Leave π in the answer.)', uniq3(V + 'π cubic cm', [2 * r * h + 'π cubic cm', (2 * r) ** 2 * h + 'π cubic cm', r * h + 'π cubic cm', V * 3 + 'π cubic cm']), V + 'π cubic cm', 'vo1:' + r + ',' + h,
      'What is the volume of the cylinder?', {why:'V = πr²h = π × ' + r * r + ' × ' + h + ' = ' + V + 'π.'}); }
  if(k === 1){ const r = ri(2, 6), h = 3 * ri(1, 4), V = r * r * h / 3;
    return ch(big('🍦') + 'A cone has radius ' + r + ' cm and height ' + h + ' cm. What is its volume? (Leave π in the answer.)', uniq3(V + 'π cubic cm', [r * r * h + 'π cubic cm', r * h / 3 === Math.floor(r * h / 3) ? r * h / 3 + 'π cubic cm' : 2 * V + 'π cubic cm', (V + r) + 'π cubic cm']), V + 'π cubic cm', 'vo2:' + r + ',' + h,
      'What is the volume of the cone?', {why:'A cone is one third of the cylinder with the same base and height: V = ⅓πr²h = ⅓ × ' + r * r + ' × ' + h + ' = ' + V + 'π.'}); }
  const r = pick([3, 6]), V = 4 * r ** 3 / 3;
  return ch(big('⚽') + 'A ball has radius ' + r + ' inches. What is its volume? (Leave π in the answer.)', uniq3(V + 'π cubic in', [r ** 3 + 'π cubic in', 4 * r * r + 'π cubic in', 4 * r ** 3 + 'π cubic in']), V + 'π cubic in', 'vo3:' + r,
    'What is the volume of the sphere?', {why:'V = ⁴⁄₃πr³ = ⁴⁄₃ × ' + r ** 3 + ' = ' + V + 'π.'});
}
/* ---------- J8-k scatter plots and two-way tables (8.SP.1–4) ---------- */
const corr = P => { const n = P.length, mx = P.reduce((a, p) => a + p[0], 0) / n, my = P.reduce((a, p) => a + p[1], 0) / n; let sxy = 0, sx = 0, sy = 0; P.forEach(p => { sxy += (p[0] - mx) * (p[1] - my); sx += (p[0] - mx) ** 2; sy += (p[1] - my) ** 2; }); return sxy / Math.sqrt(sx * sy); };
const SCAT = {pos:[['hours studied', 'test score'], ['height', 'shoe size'], ['outdoor temperature', 'ice creams sold']], neg:[['hours of TV', 'test score'], ['car’s age', 'car’s value'], ['outdoor temperature', 'hot drinks sold']], none:[['shoe size', 'test score'], ['birthday month', 'height'], ['number of pets', 'math grade']]};
function scatterSVG(kind, lab){
  const W = 240, u = 22; let P;
  do{ P = []; for(let i = 0; i < 14; i++){ const x = 1 + Math.random() * 9, base = kind === 'pos' ? x : kind === 'neg' ? 10 - x : 5, y = kind === 'none' ? 1 + Math.random() * 8.5 : Math.max(.5, Math.min(9.5, base + (Math.random() - .5) * 2.2)); P.push([x, y]); } }
  while(kind === 'none' ? Math.abs(corr(P)) > .3 : Math.abs(corr(P)) < .7);
  let s = '<svg class="v108lp" viewBox="0 0 ' + (W + 30) + ' ' + (W + 40) + '" width="270"><line x1="30" y1="' + W + '" x2="' + (W + 20) + '" y2="' + W + '" class="ax"/><line x1="30" y1="10" x2="30" y2="' + W + '" class="ax"/>';
  P.forEach(p => { s += '<circle cx="' + (30 + p[0] * u) + '" cy="' + (W - p[1] * u) + '" r="5" fill="#f08c00"/>'; });
  return s + '<text x="' + (30 + W / 2) + '" y="' + (W + 24) + '" text-anchor="middle" class="u">' + lab[0] + ' →</text><text x="14" y="' + (W / 2) + '" text-anchor="middle" class="u" transform="rotate(-90 14 ' + (W / 2) + ')">' + lab[1] + ' →</text></svg>';
}
function scatter(){
  const k = rnd(3);
  if(k === 0){ const kind = pick(['pos', 'neg', 'none']), r = {pos:'positive association', neg:'negative association', none:'no association'}[kind];
    const lab = pick(SCAT[kind]);
    return ch('<div class="v99clkw">' + scatterSVG(kind, lab) + '</div>What kind of association is there between ' + lab[0] + ' and ' + lab[1] + '?', shuffle(['positive association', 'negative association', 'no association']), r, 'sp4:' + kind + ':' + rnd(1e6),
      'What kind of association does it show?', {why:'Positive: as x increases, y tends to increase. Negative: y tends to decrease. None: no clear pattern.'}); }
  if(k === 1){ const m = pick([1.5, 2, 2.5, 3, 4]), b = pick([5, 8, 10, 12, 20]), ask = Math.random() < .5, thing = pick([['plant height in cm', 'weeks', 'the plant grows about ' + dec(m, 1) + ' cm each week', 'the plant was about ' + b + ' cm tall at the start'], ['savings in dollars', 'months', 'savings grow by about $' + dec(m, 1) + ' each month', 'there was about $' + b + ' saved at the start']]);
    const r = ask ? thing[2] : thing[3];
    return ch(big('📈') + 'The line of best fit for ' + thing[0] + ' after x ' + thing[1] + ' is <b>y = ' + dec(m, 1) + 'x + ' + b + '</b>. What does the ' + (ask ? 'slope ' + dec(m, 1) : 'y-intercept ' + b) + ' mean?', shuffle([thing[2], thing[3], 'after ' + b + ' ' + thing[1] + ' it will stop changing']), r, 'sp5:' + m + ',' + b + ',' + (ask ? 's' : 'i') + ':' + thing[1],
      'What does it mean?', {why:'The slope is the change in y for each 1 unit of x. The y-intercept is the value of y when x = 0.'}); }
  const a = ri(8, 30), b = ri(5, 25), c = ri(5, 25), d = ri(8, 30), row = a + b, r = dec(a / row * 100, 0) + '%';
  if((a * 100) % row) return scatter();
  const T = '<table class="v108t"><tr><th></th><th>Plays sport</th><th>No sport</th></tr><tr><th>7th grade</th><td>' + a + '</td><td>' + b + '</td></tr><tr><th>8th grade</th><td>' + c + '</td><td>' + d + '</td></tr></table>';
  return ch(T + 'What percent of <b>7th graders</b> play a sport?', uniq3(r, [dec(a / (a + c) * 100, 0) + '%', dec(a / (a + b + c + d) * 100, 0) + '%', a + '%', dec(b / row * 100, 0) + '%', dec(a / row * 100 + 10, 0) + '%']), r, 'sp6:' + [a, b, c, d].join(','),
    'What percent of 7th graders play a sport?', {why:'Use the 7th-grade row only: ' + a + ' ÷ ' + row + ' = ' + r + '.'});
}

const L = (id, skill, gen, sct, lesson) => ({id, skill, n:SHEET_N, sct, v99:1, gen, lesson});
const les = (title, sub, demo, steps, tip) => ({title, sub, demo:'<div class="say">' + demo + '</div>', steps, tip});
const A = {
  'J8-a':L('J8-a', 'Exponent rules', expRules, 330, les('Exponent rules', 'Shortcuts for powers', 'x³ · x⁴ = x⁷ · (x²)³ = x⁶ · 2⁻³ = 1⁄8', ['Multiplying, same base: add exponents.','Dividing, same base: subtract exponents.','Power of a power: multiply. Negative exponent: one over. Zero exponent: 1.'], 'Write out 2³ × 2² as 2·2·2 × 2·2 once — the rule explains itself.')),
  'J8-b':L('J8-b', 'Roots and irrational numbers', roots, 330, les('Roots', 'Square roots, cube roots, and numbers that never end', '√49 = 7 · ∛27 = 3 · √2 is irrational', ['√n asks: what number times itself makes n?','If n is not a perfect square, √n is irrational (never ends or repeats).','x² = 25 has two solutions, 5 and −5.'], 'Know the perfect squares to 225 and the cubes to 125 by heart.')),
  'J8-c':L('J8-c', 'Scientific notation', scientific, 360, les('Scientific notation', 'Very big and very small numbers', '45,000,000 = 4.5 × 10⁷ · 0.0003 = 3 × 10⁻⁴', ['Write one nonzero digit before the decimal point.','Count how many places the decimal moved: that is the exponent.','Big numbers: positive exponent; small numbers: negative.'], 'To multiply, multiply the front numbers and add the exponents.')),
  'J8-d':L('J8-d', 'Multi-step equations', multiStep, 390, les('Multi-step equations', 'Variables on both sides', '5x − 3 = 2x + 9 → 3x = 12 → x = 4', ['Distribute and combine like terms on each side.','Move the variable terms to one side.','Solve; if the variable disappears, check for no solution or infinitely many.'], 'If you get 0 = 0, every number works; if you get 0 = 5, none do.'))
};
const B = {
  'J8-e':L('J8-e', 'Functions', functions, 360, les('Functions', 'One input, exactly one output', 'f(x) = 2x + 1 → f(3) = 7', ['A function gives each input exactly one output.','Linear functions have a constant rate of change; their graphs are straight.','Evaluate f(a) by putting a in for x.'], 'Two inputs can share an output; one input cannot have two.')),
  'J8-f':L('J8-f', 'Systems of equations', systems, 390, les('Systems of equations', 'Where two lines meet', 'y = 2x + 1 and y = −x + 7 meet at (2, 5)', ['The solution is the point that works in both equations.','Substitute one equation into the other, or set them equal.','Parallel lines: no solution. Same line: infinitely many.'], 'Always check your point in BOTH equations.')),
  'J8-g':L('J8-g', 'Transformations', transforms, 360, les('Transformations', 'Slide, flip, turn, resize', 'translate · reflect · rotate · dilate', ['Translations slide; reflections flip; rotations turn.','These three keep size and shape: congruent.','Dilations multiply coordinates by a scale factor: similar.'], 'Trace the shape on paper and actually turn it to check a rotation.')),
  'J8-h':L('J8-h', 'Angles in triangles and parallel lines', angles8, 330, les('Angle facts', 'Triangles and parallel lines', 'triangle: 180° · exterior = sum of the two far angles', ['The angles in a triangle add to 180°.','An exterior angle equals the two interior angles not next to it.','Parallel lines: alternate and corresponding angles are equal; same-side interior add to 180°.'], 'Tear the corners off a paper triangle and line them up: a straight line.')),
  'J8-i':L('J8-i', 'The Pythagorean theorem', pythag, 390, les('The Pythagorean theorem', 'a² + b² = c²', '3² + 4² = 5²', ['It works only in right triangles; c is the hypotenuse (opposite the right angle).','To find a leg: c² − a².','Distance on a grid: make a right triangle from the across and up distances.'], 'Know the triples: 3-4-5, 5-12-13, 8-15-17 and their multiples.')),
  'J8-j':L('J8-j', 'Volume of cylinders, cones and spheres', volumes, 360, les('Curved solids', 'Cylinder, cone, sphere', 'cylinder πr²h · cone ⅓πr²h · sphere ⁴⁄₃πr³', ['Cylinder: area of the circle base × height.','Cone: one third of the matching cylinder.','Sphere: four thirds × π × r³.'], 'Leaving π in the answer keeps it exact.')),
  'J8-k':L('J8-k', 'Scatter plots and two-way tables', scatter, 360, les('Data relationships', 'Patterns between two variables', 'positive · negative · no association', ['A scatter plot shows pairs of data as points.','A line of best fit shows the trend; its slope is the rate of change.','In a two-way table, a percent uses the right row or column total.'], 'Association is not proof that one thing causes the other.'))
};
function install(){
  if(MATH.some(l => l.id === 'J8-a')) return;
  const set = (id, skill, gen, lesson) => { const L0 = MATH.find(l => l.id === id); if(!L0) return; L0.skill = skill; delete L0.build; L0.gen = gen; L0.v99 = 1; L0.lesson = lesson; };
  set('J-1', 'Slope and proportional graphs', slopeProp, les('Slope as a unit rate', 'Proportional graphs', 'd = 3t → 3 meters each second', ['The slope of a proportional graph is its unit rate.','Slope = rise ÷ run.','Compare relationships by comparing their unit rates.'], 'A steeper line means a faster rate.'));
  set('J-2', 'Slope and y = mx + b', slopeInt, les('Slope-intercept form', 'y = mx + b', 'y = 2x − 3: slope 2, crosses at −3', ['Slope from two points: change in y ÷ change in x.','b is where the line crosses the y-axis.','Read m and b from a graph: start at b, then rise over run.'], 'Negative slope goes down from left to right.'));
  set('J-3', 'Writing linear functions', writeLinear, les('Writing linear functions', 'Rate and starting value', 'A $25 fee plus $40 an hour → C = 40x + 25', ['The rate of change is m.','The starting value (when x = 0) is b.','From two points: find the slope, then use a point to find b.'], 'Check your equation with a second point from the table or story.'));
  const i3 = MATH.findIndex(l => l.id === 'J-1'); if(i3 >= 0) MATH.splice(i3, 0, ...Object.values(A));
  const j3 = MATH.findIndex(l => l.id === 'J-3'); if(j3 >= 0) MATH.splice(j3 + 1, 0, ...Object.values(B));
  MATH_BAND.J8 = 8;
  /* the old K-1 and K-2 banks repeated grade-8 topics with thin questions: they become mixed grade-8 reviews */
  set('K-1', 'Grade 8 review: exponents, roots and equations', () => pick([expRules, roots, scientific, multiStep, slopeInt, writeLinear])(), les('Grade 8 review, part 1', 'Mixed practice', 'exponents · roots · scientific notation · equations · slope', ['Read each problem and decide which skill it needs.','Use the same steps you learned in each lesson.','Check every answer.'], 'Mixed review is what makes skills last.'));
  set('K-2', 'Grade 8 review: functions, geometry and data', () => pick([functions, systems, transforms, angles8, pythag, volumes, scatter])(), les('Grade 8 review, part 2', 'Mixed practice', 'functions · systems · transformations · angles · Pythagoras · volume · data', ['Read each problem and decide which skill it needs.','Use the same steps you learned in each lesson.','Check every answer.'], 'Mixed review is what makes skills last.'));
}
install();
const S1 = Object.keys(A).concat(['J-1','J-2','J-3']), S2 = Object.keys(B);
const N1 = '8th grade: exponents, roots and linear equations', N2 = 'More 8th grade: functions, systems, geometry and data';
const is113 = initStages;
window.initStages = initStages = function(){
  is113();
  try{
    const all = S1.concat(S2);
    MATH_STAGES.forEach(st => { st.ids = st.ids.filter(id => !all.includes(id)); });
    for(let k = MATH_STAGES.length - 1; k >= 0; k--) if(!MATH_STAGES[k].ids.length) MATH_STAGES.splice(k, 1);
    const k = MATH_STAGES.findIndex(st => st.ids.includes('I7-m'));
    if(!MATH_STAGES.some(st => st.name === N1)) MATH_STAGES.splice(k >= 0 ? k + 1 : MATH_STAGES.length, 0, {name:N1, ids:S1.slice()}, {name:N2, ids:S2.slice()});
  }catch(e){}
};
try{ initStages(); }catch(e){}
window.V113_MATH = Object.values(A).concat(Object.values(B));
})();

/* =====================================================================
   V11.2 — 7th-grade math (CCSS grade 7), rebuilding the thin I band into two stages:
   "7th grade: integers, rational numbers, proportions and percents"
     I-1 adding and subtracting integers · I7-a multiplying and dividing integers · I7-b rational numbers ·
     I7-c unit rates with fractions · I7-d proportional relationships · I7-e percent change, markup, tax · I7-f simple interest, percent error
   "More 7th grade: equations, geometry and probability"
     I-2 expressions · I-3 two-step equations · I-4 equations in context · I7-g two-step inequalities · I7-h angles ·
     I7-i circles · I7-j scale drawings and triangles · I7-k prisms and cross-sections · I7-l probability · I7-m sampling
   ===================================================================== */
(function(){
'use strict';
const FH = window.V107H || {};
const fq = FH.fq, show = FH.show, frac = FH.frac, gcd = FH.gcd, num = FH.num;
const ch = (q, opts, right, key, say, extra) => { const o = opts.map(String), a = o.indexOf(String(right));
  return Object.assign({kind:'choice', v99:1, q, opts:o, a, key, say: say || '', spkLabel:'Hear it', audioRate:0.92}, extra || {}); };
const uniq3 = (right, cands) => { const o = [String(right)]; cands.forEach(c => { c = String(c); if(o.length < 3 && !o.includes(c)) o.push(c); }); return shuffle(o); };
const big = s => '<div class="ln-big">' + s + '</div>';
const dec = (x, p) => { const v = Math.round(x * 1e6) / 1e6, s = Math.abs(v).toFixed(p), t = s.includes('.') ? s.replace(/\.?0+$/, '') : s; return (v < 0 && +t !== 0 ? '−' : '') + t; };
const money = x => (x < 0 ? '−' : '') + '$' + Math.abs(x).toFixed(2);
const neg = n => n < 0 ? '−' + Math.abs(n) : String(n);
const par = n => n < 0 ? '(' + neg(n) + ')' : String(n);
const ri = (a, b) => a + rnd(b - a + 1);
const nz = (a, b) => { let x; do{ x = ri(a, b); } while(!x); return x; };
/* options for a signed answer: one with the sign flipped, one with the same sign and a nearby size, then a real mistake */
const signed = (r, mistakes) => { const near = r === 0 ? 2 : r + Math.sign(r) * ri(1, 3) * (Math.random() < .5 ? 1 : -1); const n2 = r !== 0 && Math.sign(near) !== Math.sign(r) ? r + Math.sign(r) * 2 : near; return uniq3(neg(r), [r ? neg(-r) : neg(-3), neg(n2)].concat(mistakes.map(neg), [neg(r + 5 * (Math.sign(r) || 1))])); };
const NAMES = ['Mia','Leo','Ana','Sam','Priya','Omar','Zoe','Kai','Nora','Dev','Ella','Ben'];
/* a linear expression ax + b written the usual way: 2x − 4, −x + 3, x */
const lin = (a, b, v) => { let s = a === 0 ? '' : a === 1 ? v : a === -1 ? '−' + v : neg(a) + v; if(b) s += s ? (b < 0 ? ' − ' + Math.abs(b) : ' + ' + b) : neg(b); return s || '0'; };

/* ---------- I-1 adding and subtracting integers (7.NS.1) ---------- */
function addSub(){
  const a = nz(-15, 15), b = nz(-15, 15), plus = Math.random() < .5, r = plus ? a + b : a - b;
  const q = neg(a) + (plus ? ' + ' : ' − ') + par(b) + ' = ?';
  return ch(big(q), signed(r, [plus ? a - b : a + b]), neg(r), 'is1:' + a + (plus ? 'p' : 'm') + b,
    q.replace(' = ?', '').replace(/−/g, ' minus ').replace(/\(/g, '').replace(/\)/g, ''), {why:plus ? 'Adding a negative moves left on the number line; adding a positive moves right.' : 'Subtracting is adding the opposite: ' + neg(a) + ' − ' + par(b) + ' = ' + neg(a) + ' + ' + par(-b) + ' = ' + neg(r) + '.'});
}
/* ---------- I7-a multiplying and dividing integers (7.NS.2) ---------- */
function mulDiv(){
  const a = nz(-12, 12), b = nz(-12, 12), k = rnd(3);
  if(k === 0){ const r = a * b; return ch(big(neg(a) + ' × ' + par(b) + ' = ?'), signed(r, [a + b]), neg(r), 'im1:' + a + 'x' + b,
    neg(a) + ' times ' + neg(b) + '.', {why:'Same signs give a positive; different signs give a negative.'}); }
  if(k === 1){ const n = a * b, r = a; return ch(big(neg(n) + ' ÷ ' + par(b) + ' = ?'), signed(r, [n - b]), neg(r), 'im2:' + n + 'd' + b,
    neg(n) + ' divided by ' + neg(b) + '.', {why:'Division follows the same sign rule as multiplication.'}); }
  const c = nz(-5, 5), r = a * b * c;
  return ch(big(neg(a) + ' × ' + par(b) + ' × ' + par(c) + ' = ?'), signed(r, [a * b + c]), neg(r), 'im3:' + a + 'x' + b + 'x' + c,
    neg(a) + ' times ' + neg(b) + ' times ' + neg(c) + '.', {why:'Count the negative signs: an even number gives a positive answer, an odd number a negative one.'});
}
/* ---------- I7-b rational numbers (7.NS.1–3, 7.NS.2d) ---------- */
const RD = [[1,3,'0.333…'],[2,3,'0.666…'],[1,6,'0.1666…'],[5,6,'0.8333…'],[1,9,'0.111…'],[4,9,'0.444…'],[2,11,'0.1818…'],[5,11,'0.4545…'],[3,8,'0.375'],[5,8,'0.625'],[7,8,'0.875'],[3,4,'0.75'],[7,20,'0.35'],[9,25,'0.36'],[1,12,'0.08333…'],[7,12,'0.58333…']];
function rational(){
  const k = rnd(3);
  if(k === 0){ const [n, d, r] = pick(RD), rep = /…/.test(r);
    const w1 = rep ? '0.' + String(n).repeat(3) + '…' : r.replace(/(\d)$/, '$1…'), w2 = rep ? dec(n / d, 1) : '0.' + n + d, w3 = '0.' + n + d + (rep ? '…' : '');
    return ch('<div class="ln-big">' + frac(n, d) + ' = ?</div>Write it as a decimal.', uniq3(r, [w1, w2, w3, dec(d / n, 2)]), r, 'ir1:' + n + '/' + d,
      n + ' over ' + d + ' as a decimal.', {why:'Divide ' + n + ' by ' + d + '. ' + (rep ? 'The digits repeat forever, so it is a repeating decimal.' : 'It stops, so it is a terminating decimal.')}); }
  if(k === 1){ const a = nz(-90, 90) / 10 * (Math.random() < .5 ? 1 : 1), b = nz(-90, 90) / 10, plus = Math.random() < .5, r = dec(plus ? a + b : a - b, 1);
    return ch(big(dec(a, 1) + (plus ? ' + ' : ' − ') + (b < 0 ? '(' + dec(b, 1) + ')' : dec(b, 1)) + ' = ?'), uniq3(r, [dec(-(plus ? a + b : a - b), 1), dec(plus ? a - b : a + b, 1), dec(Math.abs(a) + Math.abs(b), 1), dec((plus ? a + b : a - b) + 1, 1)]), r, 'ir2:' + a + (plus ? 'p' : 'm') + b,
      'Work it out.', {why:'Use the same rules as integers, then line up the decimal points.'}); }
  const a = nz(-9, 9) + pick([0, .5]), b = pick([2, 4, -2, -4, .5, -.5]), r = dec(a * b, 2);
  if(!a) return rational();
  return ch(big(dec(a, 1) + ' × ' + (b < 0 ? '(' + dec(b, 1) + ')' : dec(b, 1)) + ' = ?'), uniq3(r, [dec(-a * b, 2), dec(a + b, 2), dec(a * b * 10, 1), dec(a * b + 1, 2)]), r, 'ir3:' + a + 'x' + b,
    'Work it out.', {why:'Multiply the sizes, then use the sign rule: different signs give a negative.'});
}
/* ---------- I7-c unit rates with fractions (7.RP.1) ---------- */
function fracRates(){
  const who = pick(NAMES), k = rnd(2), b = pick([2, 3, 4, 5, 6]), d = pick([2, 3, 4, 6, 8]), a = num(b), c = num(d);
  if(k === 0) return fq(big('🚶') + who + ' walks ' + frac(a, b) + ' mile in ' + frac(c, d) + ' hour. What is the speed in miles per hour?', [a * d, b * c], [[a * c, b * d], [b * c, a * d], [a + c, b + d]], 'fr1:' + a + '/' + b + '÷' + c + '/' + d,
    who + ' walks ' + a + ' over ' + b + ' mile in ' + c + ' over ' + d + ' hour. What is the speed?', 'Miles ÷ hours = ' + a + '/' + b + ' ÷ ' + c + '/' + d + ' = ' + a + '/' + b + ' × ' + d + '/' + c + '.');
  return fq(big('🎨') + who + ' paints ' + frac(a, b) + ' of a wall in ' + frac(c, d) + ' hour. How many walls can ' + who + ' paint in one hour?', [a * d, b * c], [[a * c, b * d], [b * c, a * d], [a, b]], 'fr2:' + a + '/' + b + '÷' + c + '/' + d,
    who + ' paints ' + a + ' over ' + b + ' of a wall in ' + c + ' over ' + d + ' hour. How many walls in an hour?', 'Walls per hour = ' + a + '/' + b + ' ÷ ' + c + '/' + d + '.');
}
/* ---------- I7-d proportional relationships (7.RP.2) ---------- */
function gridLine(k, pts){
  const u = 20, N = 10, W = N * u; let s = '<svg class="v99cp" viewBox="-26 -8 ' + (W + 40) + ' ' + (W + 40) + '" width="100%" style="max-width:300px">';
  for(let i = 0; i <= N; i++){ s += '<line x1="' + i * u + '" y1="0" x2="' + i * u + '" y2="' + W + '" class="gl"/><line x1="0" y1="' + i * u + '" x2="' + W + '" y2="' + i * u + '" class="gl"/>';
    if(i % 2 === 0) s += '<text x="' + i * u + '" y="' + (W + 15) + '" text-anchor="middle" font-size="10">' + i + '</text>' + (i ? '<text x="-5" y="' + (W - i * u + 4) + '" text-anchor="end" font-size="10">' + i * 2 + '</text>' : ''); }
  s += '<line x1="0" y1="' + W + '" x2="' + W + '" y2="' + W + '" class="ax"/><line x1="0" y1="0" x2="0" y2="' + W + '" class="ax"/>';
  const xe = Math.min(N, 2 * N / k); s += '<line x1="0" y1="' + W + '" x2="' + xe * u + '" y2="' + (W - k * xe / 2 * u) + '" style="stroke:#1c7ed6;stroke-width:3"/>';
  pts.forEach(p => { s += '<circle cx="' + p[0] * u + '" cy="' + (W - p[1] / 2 * u) + '" r="5" class="pt"/>'; });
  return s + '</svg>';
}
function proportional(){
  const k = rnd(3);
  if(k === 0){ const K = ri(2, 7), prop = Math.random() < .5, c = prop ? 0 : ri(1, 4), xs = [1, 2, 3, 5].map(x => x + rnd(2) * 0), ys = xs.map(x => K * x + c);
    const T = '<table class="v108t"><tr><th>x</th>' + xs.map(x => '<td>' + x + '</td>').join('') + '</tr><tr><th>y</th>' + ys.map(y => '<td>' + y + '</td>').join('') + '</tr></table>';
    const yes = 'Yes, y = ' + K + 'x', no = 'No, y ÷ x is not constant', r = prop ? yes : no;
    return ch(T + 'Is y proportional to x?', shuffle([yes, no, 'Yes, y = ' + (prop ? K + 1 : K + c) + 'x']), r, 'ip1:' + xs.join(',') + ':' + ys.join(','),
      'Is y proportional to x?', {why:prop ? 'Every y ÷ x = ' + K + ', so y = ' + K + 'x.' : 'y ÷ x changes (' + ys.map((y, i) => dec(y / xs[i], 2)).slice(0, 2).join(', ') + '…), so it is not proportional.'}); }
  if(k === 1){ const K = pick([1.5, 2.5, 3, 4, 0.75, 1.25, 6]), n = pick([2, 4, 6, 8]), tot = K * n, r = money(K);
    return ch(big('🛒') + n + ' pounds of apples cost ' + money(tot) + '. Cost is proportional to weight. What is the constant of proportionality (dollars per pound)?', uniq3(r, [money(n / tot), money(tot - n > 0 ? tot - n : tot + n), money(tot * n)]), r, 'ip2:' + tot + ':' + n,
      n + ' pounds cost ' + tot + ' dollars. What is the constant of proportionality?', {why:'k = y ÷ x = ' + money(tot) + ' ÷ ' + n + ' = ' + r + ' per pound.'}); }
  const K = pick([1, 2, 3, 4]) , xp = ri(1, Math.floor(10 / K)), r = 'y = ' + (K === 1 ? '' : K) + 'x';
  return ch('<div class="v99clkw">' + gridLine(K, [[xp, K * xp]]) + '</div>The line goes through (0, 0) and the point (' + xp + ', ' + K * xp + '). Which equation does it show?', uniq3(r, ['y = x + ' + (K * xp - xp || 1), 'y = ' + (K + 1) + 'x', 'y = ' + xp + 'x', 'x = ' + (K === 1 ? 2 : K) + 'y']), r, 'ip3:' + K + ',' + xp,
    'Which equation does the line show?', {why:'A line through the origin is y = kx. k = y ÷ x = ' + K * xp + ' ÷ ' + xp + ' = ' + K + '.'});
}
/* ---------- I7-e percent change, markup, markdown, tax (7.RP.3) ---------- */
function pctChange(){
  const k = rnd(3);
  if(k === 0){ const a = pick([20, 25, 40, 50, 80, 120, 200]), p = pick([10, 20, 25, 50, 75]), up = Math.random() < .5, b = a * (up ? 100 + p : 100 - p) / 100;
    if(b !== Math.round(b)) return pctChange();
    const r = p + '% ' + (up ? 'increase' : 'decrease');
    return ch(big('📈') + 'A price changed from ' + money(a) + ' to ' + money(b) + '. What is the percent change?', uniq3(r, [p + '% ' + (up ? 'decrease' : 'increase'), Math.abs(b - a) === p ? dec(Math.abs(b - a) / b * 100, 1) + '% ' + (up ? 'increase' : 'decrease') : Math.abs(b - a) + '% ' + (up ? 'increase' : 'decrease'), dec(Math.abs(b - a) / b * 100, 1) + '% ' + (up ? 'increase' : 'decrease')]), r, 'ic1:' + a + ',' + b,
      'The price went from ' + a + ' to ' + b + ' dollars. What is the percent change?', {why:'Change ÷ original: ' + Math.abs(b - a) + ' ÷ ' + a + ' = ' + p + '%. Always divide by the ORIGINAL amount.'}); }
  if(k === 1){ const c = pick([20, 40, 50, 60, 80]), p = pick([10, 20, 25, 30, 40, 50]), kind = pick(['markup', 'tax', 'markdown']), v = kind === 'markdown' ? c * (100 - p) / 100 : c * (100 + p) / 100, r = money(v);
    const Q = kind === 'markup' ? 'A store buys a game for ' + money(c) + ' and marks it up ' + p + '%. What is the selling price?' : kind === 'tax' ? 'Shoes cost ' + money(c) + '. Sales tax is ' + p + '%. What is the total cost?' : 'A coat costs ' + money(c) + '. It is marked down ' + p + '%. What is the new price?';
    return ch(big('🏷️') + Q, uniq3(r, [money(c * p / 100), money(kind === 'markdown' ? c * (100 + p) / 100 : c * (100 - p) / 100), money(c + p), money(v + 1)]), r, 'ic2:' + kind + ',' + c + ',' + p,
      Q, {why:(kind === 'markdown' ? 'Subtract ' : 'Add ') + p + '% of ' + money(c) + ' (' + money(c * p / 100) + '): ' + r + '.'}); }
  const orig = pick([40, 50, 60, 80, 100, 120]), p = pick([20, 25, 50]), sale = orig * (100 - p) / 100, r = money(orig);
  return ch(big('🛍️') + 'After a ' + p + '% discount, a bike costs ' + money(sale) + '. What was the original price?', uniq3(r, [money(sale * (100 + p) / 100), money(sale + p), money(sale * p / 100 + sale / 2)]), r, 'ic3:' + sale + ',' + p,
    'After ' + p + ' percent off, a bike costs ' + sale + ' dollars. What was the original price?', {why:'The sale price is ' + (100 - p) + '% of the original, so original = ' + money(sale) + ' ÷ ' + dec((100 - p) / 100, 2) + ' = ' + r + '. Adding ' + p + '% back does not work.'});
}
/* ---------- I7-f simple interest, percent error (7.RP.3) ---------- */
function interest(){
  const k = rnd(3);
  if(k < 2){ const P = pick([200, 300, 500, 800, 1000, 1200, 1500, 2000]), rt = ri(2, 8), t = ri(2, 5), I = P * rt * t / 100, tot = k === 1;
    const r = money(tot ? P + I : I);
    return ch(big('🏦') + money(P) + ' is saved at ' + rt + '% simple interest per year for ' + t + ' years. ' + (tot ? 'What is the total in the account at the end?' : 'How much interest is earned?'), uniq3(r, [money(tot ? I : P + I), money(P * rt / 100), money(P * (rt + t) / 100), money((tot ? P + I : I) + P * rt / 100)]), r, 'ii:' + P + ',' + rt + ',' + t + ',' + (tot ? 'T' : 'I'),
      P + ' dollars at ' + rt + ' percent simple interest for ' + t + ' years. ' + (tot ? 'What is the total?' : 'How much interest?'), {why:'Interest = principal × rate × time = ' + money(P) + ' × ' + dec(rt / 100, 2) + ' × ' + t + ' = ' + money(I) + '.' + (tot ? ' Add it to ' + money(P) + '.' : '')}); }
  const act = pick([20, 25, 40, 50, 80, 200]), p = pick([5, 10, 20, 25]), est = act * (100 + (Math.random() < .5 ? p : -p)) / 100, r = p + '%';
  if(est !== Math.round(est)) return interest();
  return ch(big('📏') + 'Kai estimated ' + est + ' cm. The actual length was ' + act + ' cm. What is the percent error?', uniq3(r, [Math.abs(est - act) + '%', dec(Math.abs(est - act) / est * 100, 1) + '%', (100 - p) + '%']), r, 'ie:' + est + ',' + act,
    'Estimate ' + est + ', actual ' + act + '. What is the percent error?', {why:'Percent error = |estimate − actual| ÷ actual = ' + Math.abs(est - act) + ' ÷ ' + act + ' = ' + r + '.'});
}
/* ---------- I-2 expressions (7.EE.1–2) ---------- */
function expr7(){
  const k = rnd(3), v = pick(['x', 'n', 'y']);
  if(k === 0){ const a = nz(-6, 6), b = nz(-5, 5), c = nz(-9, 9); if(Math.abs(a) === 1) return expr7();
    const q = neg(a) + '(' + lin(b, c, v) + ')', r = lin(a * b, a * c, v);
    return ch('Expand: <b>' + q + '</b>', uniq3(r, [lin(a * b, c, v), lin(a * b, -a * c, v), lin(-a * b, a * c, v), lin(a + b, a * c, v)]), r, 'ie2:' + a + ',' + b + ',' + c,
      'Expand.', {why:'Multiply ' + neg(a) + ' by BOTH terms, keeping track of signs.'}); }
  if(k === 1){ const a = nz(-8, 8), b = nz(-9, 9), c = nz(-8, 8), d = nz(-9, 9); if(a + c === 0) return expr7();
    const q = lin(a, b, v) + (c < 0 ? ' − ' + lin(-c, 0, v) : ' + ' + lin(c, 0, v)) + (d < 0 ? ' − ' + Math.abs(d) : ' + ' + d), r = lin(a + c, b + d, v);
    return ch('Simplify: <b>' + q + '</b>', uniq3(r, [lin(a - c, b + d, v), lin(a + c, b - d, v), lin(a + c + b + d, 0, v), lin(a + c, -(b + d) || 1, v)]), r, 'ie3:' + a + ',' + b + ',' + c + ',' + d,
      'Simplify.', {why:'Combine the ' + v + ' terms (' + neg(a) + ' and ' + neg(c) + ') and the numbers (' + neg(b) + ' and ' + neg(d) + ') separately.'}); }
  let g, a, b; do{ g = ri(2, 6); a = ri(1, 6); b = nz(-7, 7); } while(gcd(a, Math.abs(b)) > 1);
  const r = g + '(' + lin(a, b, v) + ')';
  return ch('Factor: <b>' + lin(g * a, g * b, v) + '</b>', uniq3(r, [g + '(' + lin(a, g * b, v) + ')', g + '(' + lin(a, -b, v) + ')', (g * a) + '(' + lin(1, b, v) + ')']), r, 'ie4:' + g + ',' + a + ',' + b,
    'Factor.', {why:'The GCF is ' + g + '. Divide each term by ' + g + ': ' + lin(a, b, v) + '.'});
}
/* ---------- I-3 two-step equations px + q = r (7.EE.4a) ---------- */
function twoStep(){
  const p = nz(-9, 9), x = nz(-10, 12), q = nz(-15, 15), r = p * x + q, v = pick(['x', 'n', 'y']); if(Math.abs(p) === 1) return twoStep();
  const eq = lin(p, q, v) + ' = ' + neg(r);
  return ch(big(eq) + 'What is ' + v + '?', uniq3(neg(x), [neg(-x), (r + q) % p === 0 ? neg((r + q) / p) : neg(x + 2), neg(r - q), neg(x + 1)]), neg(x), 'it3:' + p + ',' + q + ',' + r,
    'Solve for ' + v + '.', {why:'Undo the ' + (q < 0 ? 'subtraction: add ' + Math.abs(q) : 'addition: subtract ' + q) + ' from both sides (' + lin(p, 0, v) + ' = ' + neg(r - q) + '), then divide by ' + neg(p) + '.'});
}
/* ---------- I-4 equations in context (7.EE.4a) ---------- */
function eqContext(){
  const k = rnd(3), who = pick(NAMES);
  if(k === 0){ const p = nz(-6, 6), q = nz(-8, 8), x = nz(-8, 10), r = p * (x + q), v = pick(['x', 'n']); if(Math.abs(p) === 1) return eqContext();
    const eq = neg(p) + '(' + lin(1, q, v) + ') = ' + neg(r);
    return ch(big(eq) + 'What is ' + v + '?', uniq3(neg(x), [neg(r / p + q), neg(-x), neg(r - q), neg(x + 2), neg(x - 3)]), neg(x), 'it4:' + p + ',' + q + ',' + r,
      'Solve for ' + v + '.', {why:'Divide both sides by ' + neg(p) + ' (' + lin(1, q, v) + ' = ' + neg(r / p) + '), then undo the ' + neg(q) + '.'}); }
  if(k === 1){ const L = ri(8, 25), W = ri(3, L - 1), P = 2 * (L + W);
    return ch(big('📐') + 'A rectangle has a perimeter of ' + P + ' cm. Its length is ' + L + ' cm. What is its width?', uniq3(W + ' cm', [(P - L) + ' cm', (P / 2) + ' cm', (P - 2 * L) + ' cm', (W + 1) + ' cm']), W + ' cm', 'ic4:' + P + ',' + L,
      'The perimeter is ' + P + ' centimeters and the length is ' + L + '. What is the width?', {why:'2L + 2w = ' + P + ' → 2w = ' + P + ' − ' + 2 * L + ' = ' + (P - 2 * L) + ' → w = ' + W + '.'}); }
  const start = ri(40, 120), per = ri(3, 12), wk = ri(2, 9), left = start - per * wk;
  if(left <= 0) return eqContext();
  return ch(big('💰') + who + ' has ' + money(start) + ' and spends ' + money(per) + ' each week. After how many weeks will ' + who + ' have ' + money(left) + ' left?', uniq3(wk + ' weeks', [Math.round(left / per) + ' weeks', (wk + 1) + ' weeks', Math.round(start / per) + ' weeks', (wk + 2) + ' weeks']), wk + ' weeks', 'ic5:' + start + ',' + per + ',' + left,
    who + ' has ' + start + ' dollars and spends ' + per + ' each week. When will there be ' + left + ' left?', {why:start + ' − ' + per + 'w = ' + left + ' → ' + per + 'w = ' + (start - left) + ' → w = ' + wk + '.'});
}
/* ---------- I7-g two-step inequalities (7.EE.4b) ---------- */
function ineq7(){
  const p = nz(-6, 6), x = nz(-8, 10), q = nz(-12, 12), r = p * x + q, rel = pick(['>', '<', '≥', '≤']), v = pick(['x', 'n']); if(Math.abs(p) === 1) return ineq7();
  const flip = {'>':'<','<':'>','≥':'≤','≤':'≥'}, res = p < 0 ? flip[rel] : rel, R = v + ' ' + res + ' ' + neg(x);
  return ch(big(lin(p, q, v) + ' ' + rel + ' ' + neg(r)) + 'Solve the inequality.', uniq3(R, [v + ' ' + (p < 0 ? rel : flip[rel]) + ' ' + neg(x), v + ' ' + res + ' ' + neg(-x), v + ' ' + res + ' ' + neg(x + 2)]), R, 'ig:' + p + ',' + q + ',' + rel + ',' + r,
    'Solve the inequality.', {why:'Solve like an equation. ' + (p < 0 ? 'Dividing by a negative number (' + neg(p) + ') flips the inequality sign.' : 'Dividing by a positive number keeps the sign.')});
}
/* ---------- I7-h angle relationships (7.G.5) ---------- */
function angleSVG(kind, a){
  const R = 90, cx = 130, cy = 90, rad = d => d * Math.PI / 180, pt = (d, r) => [cx + r * Math.cos(rad(d)), cy - r * Math.sin(rad(d))];
  let s = '<svg class="v110sh" viewBox="0 0 260 180" width="260">';
  /* a label sits in the middle of its wedge, far enough out that it clears both rays; a small arc marks the wedge */
  const lab = (mid, wedge, txt) => { const w = txt.length * 8 + 4, r = Math.min(88, Math.max(34, (w / 2 + 8) / Math.sin(rad(wedge / 2)))), [x, y] = pt(mid, r), a0 = mid - wedge / 2, a1 = mid + wedge / 2, [ax, ay] = pt(a0, 20), [bx, by] = pt(a1, 20);
    return '<path d="M' + ax + ' ' + ay + ' A20 20 0 0 0 ' + bx + ' ' + by + '" style="fill:none;stroke:#f08c00;stroke-width:2"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle">' + txt + '</text>'; };
  const ray = d => { const [x, y] = pt(d, R); return '<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '" style="stroke:#1f3a68;stroke-width:3"/>'; };
  if(kind === 'vert'){ const t = 20; s += ray(t) + ray(t + 180) + ray(t + a) + ray(t + a + 180) + lab(t + a / 2, a, a + '°') + lab(t + 180 + a / 2, a, 'x'); }
  if(kind === 'supp'){ s += ray(0) + ray(180) + ray(180 - a) + lab(180 - a / 2, a, a + '°') + lab((180 - a) / 2, 180 - a, 'x'); }
  if(kind === 'comp'){ s += ray(0) + ray(90) + ray(90 - a) + lab(90 - a / 2, a, a + '°') + lab((90 - a) / 2, 90 - a, 'x') + '<path d="M' + (cx + 10) + ' ' + cy + ' v-10 h-10" style="fill:none;stroke:#1f3a68;stroke-width:2"/>'; }
  return s + '</svg>';
}
function angles(){
  const kind = pick(['vert', 'supp', 'comp']), a = kind === 'comp' ? ri(30, 60) : ri(35, 145), r = (kind === 'vert' ? a : kind === 'supp' ? 180 - a : 90 - a);
  if(kind !== 'comp' && Math.abs(180 - 2 * a) < 20) return angles();
  if(kind === 'comp' && Math.abs(90 - 2 * a) < 10) return angles();
  const name = {vert:'The two lines cross.', supp:'The angles sit on a straight line.', comp:'The angles make a right angle.'}[kind];
  return ch('<div class="v99clkw">' + angleSVG(kind, a) + '</div>' + name + ' What is x?', uniq3(r + '°', [a + '°', (180 - a) + '°', (90 - a > 0 ? 90 - a : 360 - a) + '°', (360 - a) + '°'].filter(o => o !== r + '°')), r + '°', 'ia:' + kind + ',' + a,
    name + ' What is x?', {why:{vert:'Vertical angles (opposite each other) are equal.', supp:'Angles on a straight line add to 180°: 180 − ' + a + ' = ' + r + '.', comp:'Angles in a right angle add to 90°: 90 − ' + a + ' = ' + r + '.'}[kind]});
}
/* ---------- I7-i circles (7.G.4) ---------- */
function circles(){
  const giveD = Math.random() < .5, r0 = ri(2, 12), d0 = 2 * r0, ask = Math.random() < .5 ? 'C' : 'A';
  const C = 2 * 3.14 * r0, A = 3.14 * r0 * r0, R = dec(ask === 'C' ? C : A, 2) + (ask === 'A' ? ' sq cm' : ' cm');
  const W = [dec(ask === 'C' ? A : C, 2) + (ask === 'A' ? ' sq cm' : ' cm'), dec(ask === 'C' ? 3.14 * r0 : 3.14 * d0 * d0, 2) + (ask === 'A' ? ' sq cm' : ' cm'), dec(ask === 'C' ? 4 * 3.14 * r0 : 2 * 3.14 * r0 * r0, 2) + (ask === 'A' ? ' sq cm' : ' cm')];
  const svg = '<svg class="v110sh" viewBox="0 0 160 150" width="160"><circle cx="80" cy="72" r="60" class="f"/><circle cx="80" cy="72" r="3" fill="#1f3a68"/>' + (giveD ? '<line x1="20" y1="72" x2="140" y2="72" class="dh"/><text x="80" y="62" text-anchor="middle">' + d0 + ' cm</text>' : '<line x1="80" y1="72" x2="140" y2="72" class="dh"/><text x="110" y="66" text-anchor="middle">' + r0 + ' cm</text>') + '</svg>';
  return ch('<div class="v99clkw">' + svg + '</div>The ' + (giveD ? 'diameter' : 'radius') + ' is ' + (giveD ? d0 : r0) + ' cm. Use π ≈ 3.14. What is the <b>' + (ask === 'C' ? 'circumference' : 'area') + '</b>?', uniq3(R, W), R, 'ic6:' + r0 + ',' + ask + ',' + (giveD ? 'd' : 'r'),
    'Use pi about 3.14. What is the ' + (ask === 'C' ? 'circumference' : 'area') + '?', {why:(ask === 'C' ? 'C = 2πr = 2 × 3.14 × ' + r0 : 'A = πr² = 3.14 × ' + r0 + ' × ' + r0) + (giveD ? ' (the radius is half of ' + d0 + ')' : '') + '.'});
}
/* ---------- I7-j scale drawings and triangles (7.G.1–2) ---------- */
function scaleTri(){
  const k = rnd(3);
  if(k === 0){ const s = pick([2, 5, 10, 20, 25, 50]), d = ri(2, 12) + pick([0, .5]), r = dec(d * s, 1) + ' km';
    return ch(big('🗺️') + 'On a map, 1 cm = ' + s + ' km. Two towns are ' + dec(d, 1) + ' cm apart on the map. How far apart are they really?', uniq3(r, [dec(d / s, 2) + ' km', dec(d + s, 1) + ' km', dec(d * s * 10, 1) + ' km']), r, 'is5:' + s + ',' + d,
      '1 centimeter is ' + s + ' kilometers. The towns are ' + dec(d, 1) + ' centimeters apart on the map. How far really?', {why:'Each centimeter is ' + s + ' km: ' + dec(d, 1) + ' × ' + s + ' = ' + dec(d * s, 1) + ' km.'}); }
  if(k === 1){ const f = pick([2, 3, 4, 1.5, 0.5]), w = ri(2, 8) * 2, h = ri(2, 6) * 2, r = dec(w * f, 1) + ' by ' + dec(h * f, 1);
    return ch(big('🖼️') + 'A ' + w + ' by ' + h + ' inch photo is scaled by a factor of ' + dec(f, 1) + '. What are the new dimensions?', uniq3(r + ' in', [dec(w + f, 1) + ' by ' + dec(h + f, 1) + ' in', dec(w * f, 1) + ' by ' + h + ' in', dec(w / f, 1) + ' by ' + dec(h / f, 1) + ' in']), r + ' in', 'is6:' + w + ',' + h + ',' + f,
      'Scale the photo by ' + dec(f, 1) + '. What are the new dimensions?', {why:'Multiply BOTH dimensions by ' + dec(f, 1) + '.'}); }
  const sets = []; let good; do{ good = [ri(3, 9), ri(3, 9), 0]; good[2] = ri(Math.abs(good[0] - good[1]) + 1, good[0] + good[1] - 1); } while(new Set(good).size < 2);
  let b1, b2; do{ b1 = [ri(2, 5), ri(2, 5), 0]; b1[2] = b1[0] + b1[1] + ri(1, 4); } while(false);
  do{ b2 = [ri(2, 6), ri(3, 7), 0]; b2[2] = b2[0] + b2[1]; } while(false);
  const F = t => t.slice().sort((a, b) => a - b).join(', ') + ' cm', r = F(good);
  return ch('Which three side lengths can form a triangle?', uniq3(r, [F(b1), F(b2)]), r, 'is7:' + good.join(','),
    'Which three side lengths can form a triangle?', {why:'The two shorter sides must add up to MORE than the longest side. If they only equal it, the triangle flattens into a line.'});
}
/* ---------- I7-k prisms and cross-sections (7.G.3, 7.G.6) ---------- */
const XS = [['A cube is sliced parallel to one face. What shape is the cross-section?', 'square', 'triangle', 'circle'],
  ['A cylinder is sliced parallel to its base. What shape is the cross-section?', 'circle', 'rectangle', 'triangle'],
  ['A cylinder is sliced straight down through its center, perpendicular to the base. What shape is the cross-section?', 'rectangle', 'circle', 'oval'],
  ['A cone is sliced parallel to its base. What shape is the cross-section?', 'circle', 'triangle', 'square'],
  ['A cone is sliced straight down through its tip and the center of the base. What shape is the cross-section?', 'triangle', 'circle', 'rectangle'],
  ['A square pyramid is sliced parallel to its base. What shape is the cross-section?', 'square', 'triangle', 'circle'],
  ['A rectangular prism is sliced parallel to its base. What shape is the cross-section?', 'rectangle', 'triangle', 'circle']];
function prisms(){
  const k = rnd(3);
  if(k === 0){ let b, h; do{ b = ri(3, 10); h = ri(3, 10); } while((b * h) % 2); const L = ri(4, 12), V = b * h / 2 * L;
    return ch(big('⛺') + 'A tent is a triangular prism. The triangle has base ' + b + ' ft and height ' + h + ' ft, and the tent is ' + L + ' ft long. What is its volume?', uniq3(V + ' cubic ft', [b * h * L + ' cubic ft', (b * h / 2 + L) + ' cubic ft', (b + h) * L + ' cubic ft']), V + ' cubic ft', 'ik1:' + b + ',' + h + ',' + L,
      'What is the volume of the tent?', {why:'Volume = area of the triangle × length = ½ × ' + b + ' × ' + h + ' × ' + L + ' = ' + V + '.'}); }
  if(k === 1){ const l = ri(2, 9), w = ri(2, 8), h = ri(2, 8), S = 2 * (l * w + l * h + w * h);
    return ch(big('🎁') + 'How much wrapping paper covers a box ' + l + ' by ' + w + ' by ' + h + ' inches exactly (its surface area)?', uniq3(S + ' sq in', [l * w * h + ' sq in', (l * w + l * h + w * h) + ' sq in', (S + 2 * w * h) + ' sq in', (S + 2) + ' sq in']), S + ' sq in', 'ik2:' + l + ',' + w + ',' + h,
      'What is the surface area of the box?', {why:'Add the six faces: 2 × (' + l * w + ' + ' + l * h + ' + ' + w * h + ') = ' + S + '.'}); }
  const i = rnd(XS.length), s = XS[i];
  return ch(s[0], shuffle(s.slice(1)), s[1], 'ik3:' + i, s[0], {why:'Picture the knife cutting through the solid, then look straight at the cut face.'});
}
/* ---------- I7-l probability (7.SP.5–8) ---------- */
function probability(){
  const k = rnd(4);
  if(k === 0){ const r0 = ri(1, 8), b0 = ri(1, 8), g0 = ri(1, 6), T = r0 + b0 + g0, col = pick(['red', 'blue', 'green']), n = {red:r0, blue:b0, green:g0}[col], not = Math.random() < .4;
    return fq(big('🎲') + 'A bag has ' + r0 + ' red, ' + b0 + ' blue and ' + g0 + ' green marbles. One is picked without looking. What is the probability it is ' + (not ? '<b>not</b> ' : '') + col + '?', [not ? T - n : n, T], [[not ? n : T - n, T], [n, T - n], [1, T]], 'pb1:' + r0 + ',' + b0 + ',' + g0 + ',' + col + ',' + (not ? 'n' : 'y'),
      'What is the probability it is ' + (not ? 'not ' : '') + col + '?', (not ? 'Not ' + col + ': ' + (T - n) : col + ': ' + n) + ' out of ' + T + ' marbles.'); }
  if(k === 1){ const S = [['flipping two coins and getting two heads', 1, 4], ['rolling a number cube and getting an even number', 1, 2], ['rolling two number cubes and getting a sum of 7', 1, 6], ['rolling two number cubes and getting double sixes', 1, 36], ['flipping a coin and rolling a 5 on a number cube', 1, 12], ['flipping three coins and getting all tails', 1, 8]];
    const i = rnd(S.length), s = S[i];
    return fq('What is the probability of <b>' + s[0] + '</b>?', [s[1], s[2]], [[1, s[2] / 2 > 1 ? s[2] / 2 : 3], [2, s[2]], [1, s[2] * 2]], 'pb2:' + i, 'What is the probability of ' + s[0] + '?', 'List the equally likely outcomes, then count the ones that match.'); }
  if(k === 2){ const n = pick([30, 40, 50, 60, 80, 100]), f = pick([[1, 5], [1, 4], [3, 10], [2, 5]]), hits = n * f[0] / f[1];
    return fq(big('🎯') + 'A spinner was spun ' + n + ' times and landed on blue ' + hits + ' times. What is the experimental probability of blue?', [hits, n], [[hits, n - hits], [n - hits, n], [1, hits]], 'pb3:' + hits + '/' + n,
      'It landed on blue ' + hits + ' times out of ' + n + '. What is the experimental probability?', 'Experimental probability = times it happened ÷ total tries = ' + hits + '/' + n + '.'); }
  const p = pick([[1, 6], [1, 4], [1, 2], [1, 5], [1, 3]]), n = p[1] * ri(4, 20), r = String(n * p[0] / p[1]);
  return ch(big('🔮') + 'The probability of an event is ' + p[0] + '/' + p[1] + '. About how many times would you expect it in ' + n + ' tries?', uniq3(r, [String(p[1]), String(n - n * p[0] / p[1]), String(n * p[0] / p[1] + p[1])]), r, 'pb4:' + p.join('/') + ',' + n,
    'About how many times in ' + n + ' tries?', {why:p[0] + '/' + p[1] + ' of ' + n + ' = ' + r + '.'});
}
/* ---------- I7-m sampling and comparing populations (7.SP.1–4) ---------- */
const SMP = [['To learn what all students at a school like to eat for lunch, which sample is best?', 'random students from every grade', 'all the students on the soccer team', 'the students in one 6th-grade class'],
  ['A town wants to know if residents want a new park. Which sample is most likely to be biased?', 'people already at a playground', 'randomly chosen addresses across town', 'every tenth name on the voter list'],
  ['Which question is fair to ask in a survey?', 'What is your favorite season?', 'Don’t you agree summer is the best season?', 'Why is winter the worst season?'],
  ['A reporter asks the first 20 people leaving a gym how often they exercise. What is wrong with this sample?', 'gym-goers likely exercise more', 'twenty is always too few people', 'nothing; it is a random sample'],
  ['To estimate how many fish in a lake are trout, which method is best?', 'catch fish at many random spots', 'catch fish at only one spot', 'count the fish in a photo of the lake']];
function sampling(){
  const k = rnd(3);
  if(k === 0){ const i = rnd(SMP.length), s = SMP[i]; return ch(s[0], shuffle(s.slice(1)), s[1], 'sm1:' + i, s[0], {why:'A good sample is random and represents the whole group, so every member has the same chance of being chosen.'}); }
  if(k === 1){ const n = pick([40, 50, 60, 80, 100]), yes = ri(Math.ceil(n * .15), Math.floor(n * .7)), pop = pick([500, 600, 800, 1000, 1200]), est = yes * pop / n;
    if(est !== Math.round(est)) return sampling();
    return ch(big('📋') + 'In a random sample of ' + n + ' students, ' + yes + ' said they walk to school. There are ' + pop + ' students in the school. About how many walk?', uniq3(String(est), [String(yes), String(pop - est), String(Math.round(est / 10) * 10 === est ? est + 20 : Math.round(est / 10) * 10)]), String(est), 'sm2:' + yes + ',' + n + ',' + pop,
      'About how many students in the school walk?', {why:yes + ' out of ' + n + ' is ' + dec(yes / n * 100, 1) + '%. ' + dec(yes / n * 100, 1) + '% of ' + pop + ' = ' + est + '.'}); }
  const m1 = ri(50, 70), gap = pick([4, 6, 8, 10, 12]), mad = pick([2, 4]), m2 = m1 + gap, r = String(gap / mad);
  return ch(big('🏀') + 'Team A’s players average ' + m1 + ' inches tall and Team B’s average ' + m2 + ' inches. Both teams have a mean absolute deviation of ' + mad + ' inches. The difference in means is how many MADs?', uniq3(r, [String(gap), String(gap * mad), String(mad)]), r, 'sm3:' + gap + ',' + mad,
    'The difference in means is how many mean absolute deviations?', {why:'Difference ÷ MAD = ' + gap + ' ÷ ' + mad + ' = ' + r + '. The bigger this number, the more clearly the two groups differ.'});
}

const L = (id, skill, gen, sct, lesson) => ({id, skill, n:SHEET_N, sct, v99:1, gen, lesson});
const les = (title, sub, demo, steps, tip) => ({title, sub, demo:'<div class="say">' + demo + '</div>', steps, tip});
const NEWA = {
  'I7-a':L('I7-a', 'Multiplying and dividing integers', mulDiv, 330, les('Multiplying and dividing integers', 'The sign rule', '−4 × −3 = 12 · −12 ÷ 3 = −4', ['Multiply or divide the sizes.','Same signs → positive; different signs → negative.','With three or more, count the negatives: even → positive.'], 'Think of “owing”: removing 3 debts of $4 makes you $12 richer.')),
  'I7-b':L('I7-b', 'Rational numbers', rational, 360, les('Rational numbers', 'Fractions, decimals and negatives together', '1⁄3 = 0.333… · −2.5 + 4 = 1.5', ['Divide the top by the bottom to get a decimal.','If the digits repeat forever, it is a repeating decimal.','Use the integer sign rules for negative decimals and fractions.'], 'Every fraction becomes a decimal that either stops or repeats.')),
  'I7-c':L('I7-c', 'Unit rates with fractions', fracRates, 360, les('Unit rates with fractions', 'How much in ONE whole unit?', '½ mile in ¼ hour → 2 miles per hour', ['Write the rate as a fraction ÷ a fraction.','Multiply by the reciprocal.','Check: does the answer make sense?'], '½ mile every quarter hour is 4 quarters × ½ = 2 miles an hour.')),
  'I7-d':L('I7-d', 'Proportional relationships', proportional, 390, les('Proportional relationships', 'y = kx', 'y ÷ x is always 3 → y = 3x', ['Proportional means y ÷ x is the same every time.','That constant is k, the unit rate.','Its graph is a straight line through (0, 0).'], 'If the graph does not pass through the origin, it is not proportional.')),
  'I7-e':L('I7-e', 'Percent change, markup and tax', pctChange, 390, les('Percent change', 'Always compare to the original', '$40 → $50 is a 25% increase', ['Change ÷ original × 100.','Markup and tax: add the percent. Markdown: subtract it.','To find the original, divide by the percent that is left.'], 'After 20% off, the price is 80% of the original.')),
  'I7-f':L('I7-f', 'Simple interest and percent error', interest, 360, les('Interest and error', 'I = P × r × t', '$500 at 4% for 3 years earns $60', ['Interest = principal × rate × time.','Total = principal + interest.','Percent error = how far off ÷ actual.'], 'Rate must be a decimal: 4% = 0.04.'))
};
const NEWB = {
  'I7-g':L('I7-g', 'Two-step inequalities', ineq7, 390, les('Two-step inequalities', 'Solve like an equation — but watch negatives', '−2x + 3 > 11 → −2x > 8 → x < −4', ['Undo the adding or subtracting.','Divide by the number in front of the letter.','If you divide by a negative, flip the sign.'], 'Test a number from your answer in the original inequality.')),
  'I7-h':L('I7-h', 'Angle relationships', angles, 330, les('Angle relationships', 'Vertical, supplementary, complementary', 'straight line = 180° · right angle = 90° · vertical angles are equal', ['Opposite angles where lines cross are equal.','Angles on a straight line add to 180°.','Angles that make a right angle add to 90°.'], 'Look for the straight line or the little square first.')),
  'I7-i':L('I7-i', 'Circles', circles, 360, les('Circles', 'Circumference and area', 'C = 2πr · A = πr² · π ≈ 3.14', ['The radius is half the diameter.','Circumference is the distance around: 2πr (or πd).','Area covers the inside: πr².'], 'Area has square units; circumference does not.')),
  'I7-j':L('I7-j', 'Scale drawings and triangles', scaleTri, 360, les('Scale and triangles', 'Maps, models and which sides fit', '1 cm = 5 km · 3, 4, 8 cannot make a triangle', ['Use the scale to change drawing length into real length.','When scaling, multiply every length by the same factor.','A triangle works only if the two shorter sides add to more than the longest.'], 'Try it with straws: if the short sides cannot meet, it is not a triangle.')),
  'I7-k':L('I7-k', 'Prisms and cross-sections', prisms, 390, les('Prisms and cross-sections', 'Volume, surface area and slices', 'triangular prism: V = ½bh × length', ['Volume of a prism: area of the base × length.','Surface area: add the areas of every face.','A cross-section is the shape of a slice.'], 'Slice a block of cheese or clay to see cross-sections for real.')),
  'I7-l':L('I7-l', 'Probability', probability, 360, les('Probability', 'How likely, from 0 to 1', 'P(red) = red ÷ total', ['Count the outcomes that match, divide by all outcomes.','P(not A) = 1 − P(A).','Experimental probability comes from actual tries.'], 'With two coins, list them: HH, HT, TH, TT.')),
  'I7-m':L('I7-m', 'Sampling and comparing groups', sampling, 360, les('Samples', 'Small groups that speak for big ones', '12 of 40 sampled → 30% → about 180 of 600', ['A random sample gives everyone the same chance.','Use the sample’s fraction to predict for the whole group.','Compare groups by how many MADs apart their means are.'], 'A biased sample gives a confident-sounding wrong answer.'))
};
function install(){
  if(MATH.some(l => l.id === 'I7-a')) return;
  const I1 = MATH.find(l => l.id === 'I-1'), I2 = MATH.find(l => l.id === 'I-2'), I3 = MATH.find(l => l.id === 'I-3'), I4 = MATH.find(l => l.id === 'I-4');
  const set = (L0, skill, gen, lesson) => { if(!L0) return; L0.skill = skill; delete L0.build; L0.gen = gen; L0.v99 = 1; L0.lesson = lesson; };
  set(I1, 'Adding and subtracting integers', addSub, les('Adding and subtracting integers', 'Moves on a number line', '−5 + 8 = 3 · 4 − (−6) = 10', ['Adding a positive moves right; adding a negative moves left.','Subtracting is adding the opposite.','Check with a number line.'], '“Minus a negative” turns into plus: 4 − (−6) = 4 + 6.'));
  set(I2, 'Expanding, combining and factoring', expr7, les('Linear expressions', 'Expand, combine, factor', '−3(2x − 4) = −6x + 12', ['Distribute to every term inside the brackets, signs included.','Combine like terms: letters with letters, numbers with numbers.','Factor by pulling out the GCF.'], 'A negative outside the brackets changes every sign inside.'));
  set(I3, 'Two-step equations', twoStep, les('Two-step equations', 'Undo in reverse order', '3x − 5 = 16 → 3x = 21 → x = 7', ['Undo adding or subtracting first.','Then undo multiplying by dividing.','Check by putting the answer back in.'], 'Reverse order, like taking off shoes before socks.'));
  set(I4, 'Equations in real life', eqContext, les('Equations in context', 'Write it, then solve it', 'perimeter 30, length 9 → 2(9) + 2w = 30', ['Let a letter stand for the unknown.','Write an equation from the story.','Solve and check that the answer makes sense.'], 'Label your letter: “w = width in cm”.'));
  const i1 = MATH.findIndex(l => l.id === 'I-1'); if(i1 >= 0) MATH.splice(i1 + 1, 0, ...Object.values(NEWA));
  const i4 = MATH.findIndex(l => l.id === 'I-4'); if(i4 >= 0) MATH.splice(i4 + 1, 0, ...Object.values(NEWB));
  MATH_BAND.I7 = 7;
}
install();
const S1 = ['I-1'].concat(Object.keys(NEWA)), S2 = ['I-2','I-3','I-4'].concat(Object.keys(NEWB));
const N1 = '7th grade: integers, rational numbers, proportions and percents', N2 = 'More 7th grade: equations, geometry and probability';
const is112 = initStages;
window.initStages = initStages = function(){
  is112();
  try{
    const all = S1.concat(S2);
    MATH_STAGES.forEach(st => { st.ids = st.ids.filter(id => !all.includes(id)); });
    for(let k = MATH_STAGES.length - 1; k >= 0; k--) if(!MATH_STAGES[k].ids.length) MATH_STAGES.splice(k, 1);
    const k = MATH_STAGES.findIndex(st => st.ids.includes('H6-v'));
    if(!MATH_STAGES.some(st => st.name === N1)) MATH_STAGES.splice(k >= 0 ? k + 1 : MATH_STAGES.length, 0, {name:N1, ids:S1.slice()}, {name:N2, ids:S2.slice()});
  }catch(e){}
};
try{ initStages(); }catch(e){}
window.V112_MATH = Object.values(NEWA).concat(Object.values(NEWB));
})();

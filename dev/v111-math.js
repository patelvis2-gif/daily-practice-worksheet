/* =====================================================================
   V11.1 — the rest of 6th grade (depth the reviewer asked for), added to the two 6th-grade stages:
   H6-o dividing fractions in word problems (6.NS.1) · H6-p tape diagrams and ratio graphs (6.RP.3a) ·
   H6-q percents over 100% and discounts (6.RP.3c) · H6-r negatives in context, vertical distance, reflections (6.NS.6–8) ·
   H6-s factoring and equations with fractions and decimals (6.EE.3, 6.EE.7) · H6-t inequalities on a number line (6.EE.8) ·
   H6-u composite area and polygons on the grid (6.G.1, 6.G.3) · H6-v histograms, outliers, mean or median (6.SP.2, 6.SP.4–5)
   ===================================================================== */
(function(){
'use strict';
const FH = window.V107H || {};
const fq = FH.fq, show = FH.show, frac = FH.frac, gcd = FH.gcd, num = FH.num;
const ch = (q, opts, right, key, say, extra) => { const o = opts.map(String), a = o.indexOf(String(right));
  return Object.assign({kind:'choice', v99:1, q, opts:o, a, key, say: say || '', spkLabel:'Hear it', audioRate:0.92}, extra || {}); };
const uniq3 = (right, cands) => { const o = [String(right)]; cands.forEach(c => { c = String(c); if(o.length < 3 && !o.includes(c)) o.push(c); }); return shuffle(o); };
const big = s => '<div class="ln-big">' + s + '</div>';
const dec = (x, p) => { const s = (Math.round(x * 1e6) / 1e6).toFixed(p); return s.includes('.') ? s.replace(/\.?0+$/, '') : s; };
const money = x => '$' + x.toFixed(2);
const neg = n => n < 0 ? '−' + Math.abs(n) : String(n);
const ri = (a, b) => a + rnd(b - a + 1);
const NAMES = ['Mia','Leo','Ana','Sam','Priya','Omar','Zoe','Kai','Nora','Dev','Ella','Ben'];

/* ---------- H6-o dividing fractions in word problems ---------- */
function fracWords(){
  const k = rnd(3), who = pick(NAMES);
  if(k === 0){ const d = pick([2, 3, 4]), n = 1 + rnd(d - 1), w = ri(2, 6); if(gcd(n, d) > 1) return fracWords();
    const top = w * d, bot = n;   /* w ÷ n/d */
    return fq(big('🍚') + who + ' has ' + w + ' cups of rice. Each serving is ' + frac(n, d) + ' cup. How many servings is that?', [top, bot], [[w * n, d], [w + n, d], [bot, top]], 'fw1:' + w + '÷' + n + '/' + d,
      who + ' has ' + w + ' cups of rice. Each serving is ' + n + ' over ' + d + ' cup. How many servings is that?', 'How many ' + n + '/' + d + '-cups fit in ' + w + ' cups? ' + w + ' ÷ ' + n + '/' + d + ' = ' + w + ' × ' + d + '/' + n + '.'); }
  const U = (it, u1, u2) => (it.opts = it.opts.map(o => o + ' ' + (/v99mx/.test(o) || (/^\d+$/.test(o) && +o > 1) ? u2 : u1)), it);
  if(k === 1){ const b = pick([2, 3, 4, 5]), d = pick([2, 3, 4, 6, 8]), a = num(b), c = num(d);
    /* area a/b, width c/d → length = (a/b) ÷ (c/d) */
    return U(fq(big('🌱') + 'A garden has an area of ' + frac(a, b) + ' square meter. It is ' + frac(c, d) + ' meter wide. How long is it?', [a * d, b * c], [[a * c, b * d], [b * c, a * d], [a + c, b + d]], 'fw2:' + a + '/' + b + '÷' + c + '/' + d,
      'The area is ' + a + ' over ' + b + ' square meter and the width is ' + c + ' over ' + d + ' meter. How long is it?', 'Length = area ÷ width = ' + a + '/' + b + ' ÷ ' + c + '/' + d + ' = ' + a + '/' + b + ' × ' + d + '/' + c + '.'), 'meter', 'meters'); }
  const d = pick([3, 4, 5, 6, 8]), n = num(d), p = ri(2, 5);
  /* n/d of a mile shared equally among p runners */
  return U(fq(big('🏃') + 'A relay race is ' + frac(n, d) + ' of a mile. ' + p + ' runners each run the same distance. How far does each one run?', [n, d * p], [[n * p, d], [n, d + p], [d * p, n]], 'fw3:' + n + '/' + d + '÷' + p,
    'The race is ' + n + ' over ' + d + ' of a mile, shared by ' + p + ' runners. How far does each run?', n + '/' + d + ' ÷ ' + p + ' = ' + n + '/' + d * p + ' of a mile.'), 'mile', 'miles');
}
/* ---------- H6-p tape diagrams and ratio graphs ---------- */
function tape(a, b, la, lb){
  const u = 24; let s = '<svg class="v111tp" viewBox="0 0 ' + (Math.max(a, b) * u + 90) + ' 70" width="' + Math.min(320, Math.max(a, b) * u + 90) + '">';
  [[a, la, 8], [b, lb, 40]].forEach(([n, lab, y]) => { s += '<text x="0" y="' + (y + 17) + '">' + lab + '</text>'; for(let i = 0; i < n; i++) s += '<rect x="' + (80 + i * u) + '" y="' + y + '" width="' + u + '" height="24" class="' + (y < 20 ? 'a' : 'b') + '"/>'; });
  return s + '</svg>';
}
function ratioGraph(a, b){
  const u = 20, N = 10, W = N * u; let s = '<svg class="v99cp" viewBox="-26 -8 ' + (W + 40) + ' ' + (W + 40) + '" width="100%" style="max-width:300px">';
  for(let i = 0; i <= N; i++){ s += '<line x1="' + i * u + '" y1="0" x2="' + i * u + '" y2="' + W + '" class="gl"/><line x1="0" y1="' + i * u + '" x2="' + W + '" y2="' + i * u + '" class="gl"/>';
    if(i % 2 === 0){ s += '<text x="' + i * u + '" y="' + (W + 15) + '" text-anchor="middle" font-size="10">' + i * 2 + '</text>' + (i ? '<text x="-5" y="' + (W - i * u + 4) + '" text-anchor="end" font-size="10">' + i * 2 + '</text>' : ''); } }
  s += '<line x1="0" y1="' + W + '" x2="' + W + '" y2="' + W + '" class="ax"/><line x1="0" y1="0" x2="0" y2="' + W + '" class="ax"/>';
  for(let m = 1; a * m <= 20 && b * m <= 20; m++) s += '<circle cx="' + a * m / 2 * u + '" cy="' + (W - b * m / 2 * u) + '" r="5" class="pt"/>';
  return s + '</svg>';
}
function tapeGraph(){
  const k = rnd(3);
  let a, b; do{ a = ri(1, 5); b = ri(1, 5); } while(a === b || gcd(a, b) > 1);
  if(k === 0){ const m = ri(2, 6), tot = (a + b) * m, r = a * m;
    return ch('<div class="v99clkw">' + tape(a, b, 'Juice', 'Water') + '</div>The tape diagram shows the ratio of juice to water. There are ' + tot + ' cups in all. How many cups are juice?', uniq3(r, [b * m, tot / 2 === Math.floor(tot / 2) ? tot / 2 : r + 1, m, a * (m + 1), r + m]), r, 'tp1:' + a + ',' + b + ',' + tot,
      'The ratio of juice to water is ' + a + ' to ' + b + '. There are ' + tot + ' cups in all. How many are juice?', {why:'There are ' + (a + b) + ' equal parts, so each part is ' + tot + ' ÷ ' + (a + b) + ' = ' + m + '. Juice is ' + a + ' parts: ' + r + '.'}); }
  if(k === 1){ const m = ri(2, 6), diff = Math.abs(a - b) * m, r = b * m;
    return ch('<div class="v99clkw">' + tape(a, b, 'Red', 'Blue') + '</div>The ratio of red to blue beads is ' + a + ' : ' + b + '. There are ' + diff + ' more ' + (b > a ? 'blue' : 'red') + ' beads than ' + (b > a ? 'red' : 'blue') + '. How many blue beads are there?', uniq3(r, [a * m, diff * b, r + diff, (a + b) * m]), r, 'tp2:' + a + ',' + b + ',' + diff,
      'Red to blue is ' + a + ' to ' + b + '. How many blue beads?', {why:'The difference is ' + Math.abs(a - b) + ' part' + (Math.abs(a - b) > 1 ? 's' : '') + ' = ' + diff + ', so one part is ' + m + '. Blue is ' + b + ' parts: ' + r + '.'}); }
  const m = ri(2, 6);
  const r = '(' + a * m + ', ' + b * m + ')';
  return ch('<div class="v99clkw">' + ratioGraph(a, b) + '</div>The points show equivalent ratios of x to y. If the pattern continues, which point is also on this graph?', uniq3(r, ['(' + b * m + ', ' + a * m + ')', '(' + (a * m + 1) + ', ' + (b * m + 1) + ')', '(' + a * m + ', ' + (b * m + b) + ')']), r, 'tp3:' + a + ',' + b + ',' + m,
    'Which point is also on the ratio graph?', {why:'Every point is ' + a + ' : ' + b + ' times a number. ' + a + ' × ' + m + ' = ' + a * m + ' and ' + b + ' × ' + m + ' = ' + b * m + '. Adding 1 to both does not keep the ratio.'});
}
/* ---------- H6-q percents over 100% and discounts ---------- */
function percents2(){
  const k = rnd(3);
  if(k === 0){ const p = pick([110, 120, 125, 150, 175, 200, 250, 300]), step = 100 / gcd(p, 100), n = step * ri(1, Math.floor(120 / step)), r = n * p / 100;
    if(n < 8) return percents2();
    return ch(big(p + '% of ' + n + ' = ?'), uniq3(r, [n * (p - 100) / 100, r * 10 === n * p / 10 ? r + n : r / 10 === Math.floor(r / 10) ? r / 10 : r + 1, n + p, r - n / 2]), r, 'pq1:' + p + ',' + n, p + ' percent of ' + n + '.',
      {why:'100% of ' + n + ' is ' + n + ', and ' + (p - 100) + '% more is ' + n * (p - 100) / 100 + ': total ' + r + '. More than 100% means more than the whole.'}); }
  if(k === 1){ const price = pick([20, 25, 40, 50, 60, 80, 120]), off = pick([10, 20, 25, 30, 50]), sale = price * (100 - off) / 100;
    if(sale !== Math.round(sale * 100) / 100) return percents2();
    const r = money(sale);
    return ch(big('🏷️') + 'A jacket costs ' + money(price) + '. It is on sale for ' + off + '% off. What is the sale price?', uniq3(r, [money(price * off / 100), money(price + price * off / 100)].concat(price - off > price * off / 100 && price - off !== sale ? [money(price - off)] : [money(sale + off / 10)])), r, 'pq2:' + price + ',' + off,
      'A jacket costs ' + price + ' dollars, ' + off + ' percent off. What is the sale price?', {why:off + '% of ' + money(price) + ' is ' + money(price * off / 100) + '. Take that off: ' + r + '.'}); }
  const bill = pick([20, 30, 40, 50, 60, 80]), tip = pick([10, 15, 20]), tot = bill * (100 + tip) / 100, r = money(tot);
  return ch(big('🍽️') + 'Dinner costs ' + money(bill) + '. The family leaves a ' + tip + '% tip. What is the total?', uniq3(r, [money(bill * tip / 100), money(bill + tip), money(bill * (100 - tip) / 100)]), r, 'pq3:' + bill + ',' + tip,
    'Dinner costs ' + bill + ' dollars plus a ' + tip + ' percent tip. What is the total?', {why:'The total is ' + (100 + tip) + '% of the bill: ' + money(bill) + ' + ' + money(bill * tip / 100) + ' = ' + r + '.'});
}
/* ---------- H6-r negatives in context, vertical distance, reflections ---------- */
function grid(pts, N){
  N = N || 5; const u = 22, W = 2 * N * u; let s = '<svg class="v99cp" viewBox="-16 -16 ' + (W + 32) + ' ' + (W + 32) + '" width="100%">';
  for(let i = -N; i <= N; i++){ const p = (i + N) * u; s += '<line x1="' + p + '" y1="0" x2="' + p + '" y2="' + W + '" class="gl"/><line x1="0" y1="' + p + '" x2="' + W + '" y2="' + p + '" class="gl"/>';
    if(i){ s += '<text x="' + p + '" y="' + (N * u + 14) + '" text-anchor="middle" font-size="10">' + neg(i) + '</text><text x="' + (N * u - 4) + '" y="' + ((N - i) * u + 4) + '" text-anchor="end" font-size="10">' + neg(i) + '</text>'; } }
  s += '<line x1="0" y1="' + N * u + '" x2="' + W + '" y2="' + N * u + '" class="ax"/><line x1="' + N * u + '" y1="0" x2="' + N * u + '" y2="' + W + '" class="ax"/>';
  pts.forEach(p => { const right = p[0] === N ? false : p[0] === -N ? true : p[0] > 0, up = p[1] === -N ? true : p[1] === N ? false : p[1] > 0;
    s += '<circle cx="' + (p[0] + N) * u + '" cy="' + (N - p[1]) * u + '" r="6" class="pt"/><text x="' + ((p[0] + N) * u + (right ? 9 : -9)) + '" y="' + ((N - p[1]) * u + (up ? -8 : 18)) + '" class="lb" text-anchor="' + (right ? 'start' : 'end') + '">' + p[2] + '</text>'; });
  return s + '</svg>';
}
const pc = (x, y) => '(' + neg(x) + ', ' + neg(y) + ')';
function negContext(){
  const k = rnd(4);
  if(k === 0){ const sea = -ri(10, 80), hill = ri(20, 150), r = hill - sea;
    return ch(big('🤿') + 'A diver is at ' + neg(sea) + ' feet (below sea level). A bird flies at ' + hill + ' feet. How far apart are they, up and down?', uniq3(r + ' feet', [Math.abs(hill + sea) + ' feet', hill + ' feet', (r + 10) + ' feet']), r + ' feet', 'nc1:' + sea + ',' + hill,
      'A diver is ' + (-sea) + ' feet below sea level and a bird is ' + hill + ' feet up. How far apart are they?', {why:'Below 0 to 0 is ' + (-sea) + ' feet, then up ' + hill + ': ' + r + ' feet.'}); }
  if(k === 1){ const owe = ri(5, 40), r = neg(-owe);
    return ch(big('💵') + 'Maya owes her brother ' + money(owe) + '. Which number shows her balance with him?', uniq3(r, [String(owe), '0', neg(-owe * 2)]), r, 'nc2:' + owe,
      'Maya owes her brother ' + owe + ' dollars. Which number shows her balance?', {why:'Money owed is a debt, so it is negative: ' + r + '.'}); }
  let x, y, y2; do{ x = ri(-5, 5); y = ri(-5, 5); y2 = ri(-5, 5); } while(!x || !y || !y2 || Math.sign(y) === Math.sign(y2));
  if(k === 2){ const d = Math.abs(y - y2), U = n => n + (n === 1 ? ' unit' : ' units');
    return ch(grid([[x, y, 'A'], [x, y2, 'B']]) + 'How far is it from A ' + pc(x, y) + ' to B ' + pc(x, y2) + '?', uniq3(U(d), [U(Math.abs(Math.abs(y) - Math.abs(y2))), U(d + 1), U(d + 2)].filter(o => !/^0 /.test(o))), U(d), 'nc3:' + y + ',' + y2,
      'How far is it from A to B?', {why:'Same x, so count up and down. They are on opposite sides of the x-axis: ' + Math.abs(y) + ' + ' + Math.abs(y2) + ' = ' + d + '.'}); }
  const axis = Math.random() < .5 ? 'x' : 'y', r = axis === 'x' ? pc(x, -y) : pc(-x, y);
  return ch(grid([[x, y, 'P']]) + 'Point P ' + pc(x, y) + ' is reflected across the <b>' + axis + '-axis</b>. Where does it land?', uniq3(r, [axis === 'x' ? pc(-x, y) : pc(x, -y), pc(-x, -y), pc(y, x)]), r, 'nc4:' + x + ',' + y + ',' + axis,
    'Point P is reflected across the ' + axis + '-axis. Where does it land?', {why:'Reflecting across the ' + axis + '-axis flips the sign of the ' + (axis === 'x' ? 'y' : 'x') + ' coordinate only.'});
}
/* ---------- H6-s factoring and equations with fractions or decimals ---------- */
function eqDepth(){
  const k = rnd(3), v = pick(['x', 'n', 'y']);
  if(k === 0){ let g, a, b; do{ g = ri(2, 6); a = ri(1, 5); b = ri(2, 7); } while(gcd(a, b) > 1);
    const r = g + '(' + a + ' + ' + b + v + ')';
    return ch('Factor using the GCF: <b>' + g * a + ' + ' + g * b + v + '</b>', uniq3(r, [g + '(' + a + ' + ' + b + ')' + v, (g * a) + '(1 + ' + b + v + ')', g + '(' + (g * a) + ' + ' + b + v + ')']), r, 'es1:' + g + ',' + a + ',' + b,
      'Factor ' + g * a + ' plus ' + g * b + v + ' using the greatest common factor.', {why:'The GCF of ' + g * a + ' and ' + g * b + ' is ' + g + ': ' + g * a + ' = ' + g + ' × ' + a + ' and ' + g * b + v + ' = ' + g + ' × ' + b + v + '.'}); }
  if(k === 1){ const p = pick([.5, .25, .2, 1.5, 2.5, .4]), x = ri(2, 20) * (p < 1 ? 1 : 2), q = dec(p * x, 2), r = String(x);
    return ch(big(dec(p, 2) + v + ' = ' + q) + 'What is ' + v + '?', uniq3(r, [dec(p * x * p, 3), dec(x / 10, 1), String(x + 1), dec(+q + p, 2)]), r, 'es2:' + dec(p, 2) + ',' + q,
      dec(p, 2) + ' ' + v + ' equals ' + q + '. What is ' + v + '?', {why:'Divide both sides by ' + dec(p, 2) + ': ' + q + ' ÷ ' + dec(p, 2) + ' = ' + x + '.'}); }
  const d = pick([2, 3, 4, 5]), n = num(d), x = n * ri(1, 6) * 0 + ri(2, 12) * d, q = x * n / d;
  return fq('<div class="ln-big">' + frac(n, d) + v + ' = ' + q + '</div>What is ' + v + '?', [x, 1], [[q * n, d], [q * d, 1], [q, 1]].filter(w => w[0] * 1 !== x * w[1]), 'es3:' + n + '/' + d + ',' + q,
    n + ' over ' + d + ' ' + v + ' equals ' + q + '. What is ' + v + '?', 'Multiply both sides by ' + d + '/' + n + ': ' + q + ' × ' + d + '/' + n + ' = ' + x + '.');
}
/* ---------- H6-t inequalities on a number line ---------- */
function ineqLine(c, rel){
  const u = 22, lo = c - 5, W = 10 * u; let s = '<svg class="v108lp" viewBox="0 0 ' + (W + 40) + ' 60" width="300"><line x1="8" y1="28" x2="' + (W + 32) + '" y2="28" class="ax"/>';
  for(let i = 0; i <= 10; i++){ const X = 20 + i * u; s += '<line x1="' + X + '" y1="22" x2="' + X + '" y2="34" class="ax"/><text x="' + X + '" y="52" text-anchor="middle">' + neg(lo + i) + '</text>'; }
  const X = 20 + 5 * u, right = rel === '>' || rel === '≥', closed = rel === '≥' || rel === '≤';
  s += '<line x1="' + X + '" y1="28" x2="' + (right ? W + 24 : 16) + '" y2="28" style="stroke:#1c7ed6;stroke-width:6"/><path d="' + (right ? 'M' + (W + 36) + ' 28 l-14 -9 v18 z' : 'M4 28 l14 -9 v18 z') + '" fill="#1c7ed6"/><circle cx="' + X + '" cy="28" r="7" style="stroke:#1c7ed6;stroke-width:3;fill:' + (closed ? '#1c7ed6' : '#fff') + '"/>';
  return s + '</svg>';
}
function inequalities(){
  const c = ri(-4, 9), rels = ['>', '<', '≥', '≤'], rel = pick(rels), v = pick(['x', 'n']), k = rnd(2);
  if(k === 0){ const r = v + ' ' + rel + ' ' + neg(c), flip = {'>':'<','<':'>','≥':'≤','≤':'≥'}, inc = {'>':'≥','<':'≤','≥':'>','≤':'<'};
    return ch('<div class="v99clkw">' + ineqLine(c, rel) + '</div>Which inequality does the number line show?', uniq3(r, [v + ' ' + flip[rel] + ' ' + neg(c), v + ' ' + inc[rel] + ' ' + neg(c), v + ' ' + rel + ' ' + neg(c + 1)]), r, 'il1:' + rel + ',' + c,
      'Which inequality does the number line show?', {why:'An open circle means the number is not included (> or <); a filled circle means it is (≥ or ≤). The arrow points to the values that work.'}); }
  const okf = x => rel === '>' ? x > c : rel === '<' ? x < c : rel === '≥' ? x >= c : x <= c, cand = [c, c + 1, c - 1, c + 3, c - 3], good = cand.filter(okf), bad = cand.filter(x => !okf(x));
  const r = neg(pick(good));
  return ch(big(v + ' ' + rel + ' ' + neg(c)) + 'Which value is a solution?', uniq3(r, shuffle(bad).map(neg)), r, 'il2:' + rel + ',' + c,
    'Which value is a solution?', {why:'Test each value in the inequality. ' + (rel === '≥' || rel === '≤' ? neg(c) + ' itself counts.' : neg(c) + ' itself does not count.')});
}
/* ---------- H6-u composite area and polygons on the grid ---------- */
function Lshape(W1, H1, W2, H2){
  const k = 14, x0 = 44, y0 = 16; const p = 'M' + x0 + ' ' + y0 + ' h' + W1 * k + ' v' + (H1 - H2) * k + ' h' + (W2 - W1) * k + ' v' + H2 * k + ' h' + (-W2 * k) + ' Z';
  return '<svg class="v110sh" viewBox="0 0 ' + (W2 * k + 100) + ' ' + (H1 * k + 44) + '" width="' + Math.min(300, W2 * k + 100) + '"><path d="' + p + '" class="f"/>' +
    '<text x="' + (x0 + W1 * k / 2) + '" y="' + (y0 - 3) + '" text-anchor="middle">' + W1 + ' m</text><text x="' + (x0 - 4) + '" y="' + (y0 + H1 * k / 2) + '" text-anchor="end">' + H1 + ' m</text>' +
    '<text x="' + (x0 + W2 * k / 2) + '" y="' + (y0 + H1 * k + 16) + '" text-anchor="middle">' + W2 + ' m</text><text x="' + (x0 + W2 * k + 4) + '" y="' + (y0 + (H1 - H2 / 2) * k + 4) + '">' + H2 + ' m</text></svg>';
}
function compArea(){
  const k = rnd(2);
  if(k === 0){ let W1, H1, W2, H2; do{ W1 = ri(2, 6); W2 = W1 + ri(2, 6); H1 = ri(4, 10); H2 = ri(1, H1 - 2); } while(W2 * 14 > 220);
    const A = W1 * (H1 - H2) + W2 * H2, r = A + ' sq m';
    return ch('<div class="v99clkw">' + Lshape(W1, H1, W2, H2) + '</div>What is the area of this shape?', uniq3(r, [W2 * H1 + ' sq m', (W1 * H1 + W2 * H2) + ' sq m', (2 * (W2 + H1)) + ' sq m', (A + W1) + ' sq m']), r, 'ca1:' + [W1, H1, W2, H2].join(','),
      'What is the area of this shape?', {why:'Split it into two rectangles: ' + W1 + ' × ' + (H1 - H2) + ' = ' + W1 * (H1 - H2) + ' and ' + W2 + ' × ' + H2 + ' = ' + W2 * H2 + '. Add: ' + A + '. (Don’t count the overlap twice.)'}); }
  let x1, x2, y1, y2; do{ x1 = ri(-5, -1); x2 = ri(1, 5); y1 = ri(-5, -1); y2 = ri(1, 5); } while(x2 - x1 < 2 || y2 - y1 < 2);
  const w = x2 - x1, h = y2 - y1, ask = Math.random() < .5 ? 'area' : 'perimeter', r = ask === 'area' ? w * h + ' sq units' : 2 * (w + h) + ' units';
  const G = grid([[x1, y1, 'A'], [x2, y1, 'B'], [x2, y2, 'C'], [x1, y2, 'D']]).replace('<circle', '<rect x="' + (x1 + 5) * 22 + '" y="' + (5 - y2) * 22 + '" width="' + w * 22 + '" height="' + h * 22 + '" style="fill:#d0ebff;fill-opacity:.6;stroke:#1c7ed6;stroke-width:3"/><circle');
  return ch(G + 'Rectangle ABCD has corners ' + pc(x1, y1) + ', ' + pc(x2, y1) + ', ' + pc(x2, y2) + ' and ' + pc(x1, y2) + '. What is its <b>' + ask + '</b>?',
    uniq3(r, ask === 'area' ? [(w * h + w) + ' sq units', 2 * (w + h) + ' sq units', (Math.abs(Math.abs(x2) - Math.abs(x1)) || 1) * h + ' sq units', (w + 1) * (h + 1) + ' sq units'] : [w * h + ' units', (w + h) + ' units', 2 * (w + h + 1) + ' units']), r, 'ca2:' + [x1, y1, x2, y2].join(',') + ':' + ask,
    'What is the ' + ask + ' of the rectangle?', {why:'Width: from ' + neg(x1) + ' to ' + neg(x2) + ' is ' + w + '. Height: from ' + neg(y1) + ' to ' + neg(y2) + ' is ' + h + '.'});
}
/* ---------- H6-v histograms, outliers, mean or median ---------- */
function histo(bins, counts, lab){
  const mx = Math.max(...counts), W = 280, H = mx * 22 + 50, bw = (W - 50) / counts.length; let s = '<svg class="v108lp" viewBox="0 0 ' + W + ' ' + H + '" width="320">';
  for(let c = 0; c <= mx; c++){ const y = H - 30 - c * 22; s += '<line x1="40" y1="' + y + '" x2="' + (W - 6) + '" y2="' + y + '" style="stroke:#dde3ee"/><text x="34" y="' + (y + 4) + '" text-anchor="end">' + c + '</text>'; }
  counts.forEach((c, i) => { s += '<rect x="' + (40 + i * bw) + '" y="' + (H - 30 - c * 22) + '" width="' + bw + '" height="' + c * 22 + '" fill="#a5d8ff" stroke="#1f3a68" stroke-width="2"/><text x="' + (40 + i * bw + bw / 2) + '" y="' + (H - 14) + '" text-anchor="middle" font-size="11">' + bins[i] + '</text>'; });
  return s + '<text x="' + (W / 2 + 20) + '" y="' + (H - 1) + '" text-anchor="middle" class="u">' + lab + '</text></svg>';
}
function stats2(){
  const k = rnd(3);
  if(k === 0){ const bins = ['0–9', '10–19', '20–29', '30–39', '40–49'], counts = bins.map(() => ri(1, 6)), i = rnd(bins.length), ask = Math.random() < .5 ? 'in' : 'atleast';
    const r = ask === 'in' ? counts[i] : counts.slice(i).reduce((a, b) => a + b, 0), lo = bins[i].split('–')[0];
    if(ask === 'atleast' && i === 0) return stats2();
    return ch('<div class="v99clkw">' + histo(bins, counts, 'minutes of reading') + '</div>' + (ask === 'in' ? 'How many students read for <b>' + bins[i] + '</b> minutes?' : 'How many students read for <b>' + lo + ' minutes or more</b>?'),
      uniq3(r, [counts.reduce((a, b) => a + b, 0), counts[i] + 1, ask === 'in' ? counts[(i + 1) % counts.length] : counts[i], r + counts[0], r - 1 > 0 ? r - 1 : r + 2]), r, 'hg:' + counts.join('') + ':' + i + ':' + ask,
      'Read the histogram.', {why:'Each bar’s height is how many values fall in that range.' + (ask === 'atleast' ? ' Add the bars from ' + bins[i] + ' to the right.' : '')}); }
  if(k === 1){ const kind = rnd(3); let D, s, mean, med, out;
    do{ const d = Array.from({length:5}, () => ri(20, 35)); out = kind === 0 ? ri(70, 95) : kind === 1 ? ri(1, 6) : ri(22, 33); D = d.concat([out]); s = D.slice().sort((a, b) => a - b); mean = D.reduce((a, b) => a + b, 0) / 6; med = (s[2] + s[3]) / 2; }
    while(mean * 2 !== Math.round(mean * 2) || (kind === 2 && Math.abs(mean - med) > 1) || (kind !== 2 && Math.abs(mean - med) < 4));
    const a1 = 'the median, because one value is far from the rest', a2 = 'the mean, because the values are evenly spread', a3 = 'the mean, because it is always more accurate';
    const r = kind === 2 ? a2 : a1;
    return ch(big('📊') + 'Data: <b>' + shuffle(D.slice()).join(', ') + '</b><br>Mean = ' + dec(mean, 2) + ', median = ' + dec(med, 1) + '.<br>Which better describes a typical value?', shuffle([a1, a2, a3]), r, 'mo:' + D.join(',') + ':' + kind,
      'Which better describes a typical value, the mean or the median?', {why:kind === 2 ? 'There is no outlier and the mean and median are close, so the mean works well.' : 'The value ' + out + ' is far from the rest and pulls the mean ' + (kind === 0 ? 'up' : 'down') + '. The median is not affected as much.'}); }
  const S = [['Most values are bunched on the left, with a long tail to the right.', 'skewed right'], ['The values form a hill with a peak in the middle.', 'roughly symmetric'], ['Most values are bunched on the right, with a long tail to the left.', 'skewed left']];
  const i = rnd(3), base = i === 0 ? [7, 5, 3, 2, 1] : i === 1 ? [1, 3, 6, 3, 1] : [1, 2, 3, 5, 7], j = ri(0, 1);
  const counts = base.map((c, t) => c + (i === 1 ? (t === 2 ? j : 0) : (t === (i === 0 ? 0 : 4) ? j : 0)) + (t === 1 && i === 0 ? rnd(2) : 0) + (t === 3 && i === 2 ? rnd(2) : 0));
  return ch('<div class="v99clkw">' + histo(['1', '2', '3', '4', '5'], counts, pick(['goals scored per game', 'pets per family', 'siblings per student', 'books read this month'])) + '</div>How would you describe the shape of this data?', shuffle(S.map(x => x[1])), S[i][1], 'sh2:' + i + ':' + counts.join(''),
    'How would you describe the shape of the data?', {why:S[i][0]});
}

const L = (id, skill, gen, sct, lesson) => ({id, skill, n:SHEET_N, sct, v99:1, gen, lesson});
const les = (title, sub, demo, steps, tip) => ({title, sub, demo:'<div class="say">' + demo + '</div>', steps, tip});
const NEW = {
  'H6-o':L('H6-o', 'Dividing fractions in word problems', fracWords, 390, les('Fraction ÷ in stories', 'How many fit? How long? How much each?', '3 cups ÷ ¾ cup = 4 servings', ['Ask what is being split and into what size.','Write it as a division.','Multiply by the reciprocal and simplify.'], 'A drawing of cups or strips makes the answer believable before you compute it.')),
  'H6-p':L('H6-p', 'Tape diagrams and ratio graphs', tapeGraph, 390, les('Picturing ratios', 'Equal parts on a tape, points on a line', 'juice : water = 2 : 3 → 5 parts', ['Draw one box for each part of the ratio.','Find what one part is worth.','On a graph, equivalent ratios line up in a straight line through 0.'], 'Singapore Math uses tape (bar) models for almost every ratio problem.')),
  'H6-q':L('H6-q', 'Percents over 100% and discounts', percents2, 360, les('Percents in real life', 'Sales, tips and more than 100%', '20% off $40 = $32 · 150% of 40 = 60', ['Find the percent of the amount.','Discount: subtract it. Tip or tax: add it.','More than 100% means more than the whole.'], 'At a store, 10% is easy in your head: move the decimal point one place left.')),
  'H6-r':L('H6-r', 'Negative numbers in the real world', negContext, 360, les('Negatives in context', 'Sea level, debts, and the grid', 'A diver at −20 ft and a bird at 30 ft are 50 ft apart', ['Zero is a reference point: sea level, no money, freezing.','Distance across zero: add the two distances from zero.','Reflect across the x-axis: flip y. Across the y-axis: flip x.'], 'Elevators with basements are a good model: B2 to floor 3 is 5 floors.')),
  'H6-s':L('H6-s', 'Factoring and equations with fractions', eqDepth, 390, les('More with expressions', 'Factor out the GCF; solve px = q', '12 + 18x = 6(2 + 3x) · 0.5x = 4 → x = 8', ['Factor: find the GCF of the numbers and write it outside brackets.','To solve px = q, divide by p (or multiply by its reciprocal).','Check by putting the answer back in.'], 'Dividing by 0.5 is the same as doubling.')),
  'H6-t':L('H6-t', 'Inequalities on a number line', inequalities, 330, les('Inequalities on a number line', 'Open or closed circle?', 'x > 3: open circle, arrow right · x ≤ 3: filled circle, arrow left', ['Open circle: the number itself does not count (> or <).','Filled circle: it counts (≥ or ≤).','The arrow points toward all the values that work.'], 'Test a number on the arrow: it should make the inequality true.')),
  'H6-u':L('H6-u', 'Composite area and shapes on a grid', compArea, 390, les('Composite shapes', 'Split into rectangles', 'L-shape = rectangle + rectangle', ['Split the shape into rectangles that do not overlap.','Find any missing side by subtracting.','On a grid, subtract coordinates to find side lengths.'], 'Draw a line to split the shape before calculating.')),
  'H6-v':L('H6-v', 'Histograms and choosing mean or median', stats2, 390, les('Histograms and outliers', 'Groups of values, and what is typical', 'One big outlier pulls the mean, not the median', ['A histogram groups values into ranges; bar height is how many.','Shape: symmetric, skewed left, or skewed right.','With an outlier, the median usually describes the typical value better.'], 'Skewed right means the long tail is on the right.'))
};
const AFTER = {'H6-o':'H-2', 'H6-p':'H-4', 'H6-q':'H-3', 'H6-r':'H6-f', 'H6-s':'H6-i', 'H6-t':'H6-s', 'H6-u':'H6-k', 'H6-v':'H6-n'};
function install(){
  if(MATH.some(l => l.id === 'H6-o')) return;
  Object.keys(AFTER).forEach(id => { const i = MATH.findIndex(l => l.id === AFTER[id]); if(i >= 0) MATH.splice(i + 1, 0, NEW[id]); });
}
install();
const is111 = initStages;
window.initStages = initStages = function(){
  is111();
  try{
    Object.keys(AFTER).forEach(id => {
      MATH_STAGES.forEach(st => { st.ids = st.ids.filter(x => x !== id); });
      const st = MATH_STAGES.find(s => s.ids.includes(AFTER[id])); if(st){ st.ids.splice(st.ids.indexOf(AFTER[id]) + 1, 0, id); }
    });
  }catch(e){}
};
try{ initStages(); }catch(e){}
window.V111_MATH = Object.values(NEW);
})();

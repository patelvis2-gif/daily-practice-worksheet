/* =====================================================================
   V11.0 — 6th-grade math (CCSS grade 6), in two stages:
   "6th grade: ratios, rates, percents and negative numbers"
     H-1 fraction review · H-2 fraction ÷ fraction · H6-a GCF and LCM · H6-b decimal fluency ·
     H-4 ratios (rebuilt) · H6-c unit rates · H-3 percents (rebuilt) · H6-d converting units ·
     H6-e negative numbers · H6-f four-quadrant coordinates
   "More 6th grade: expressions, equations, area and statistics"
     H6-g exponents · H6-h writing expressions · H6-i equations and inequalities · H6-j two variables ·
     H6-k area · H6-l surface area and volume · H6-m mean, median, mode, range · H6-n dot plots and box plots
   ===================================================================== */
(function(){
'use strict';
const FH = window.V107H || {};
const fq = FH.fq, show = FH.show, frac = FH.frac, gcd = FH.gcd;
const lcm = (a, b) => a / gcd(a, b) * b;
const ch = (q, opts, right, key, say, extra) => { const o = opts.map(String), a = o.indexOf(String(right));
  return Object.assign({kind:'choice', v99:1, q, opts:o, a, key, say: say || '', spkLabel:'Hear it', audioRate:0.92}, extra || {}); };
const uniq3 = (right, cands) => { const o = [String(right)]; cands.forEach(c => { c = String(c); if(o.length < 3 && !o.includes(c)) o.push(c); }); return shuffle(o); };
const big = s => '<div class="ln-big">' + s + '</div>';
const dec = (x, p) => { const s = (Math.round(x * 1e6) / 1e6).toFixed(p); return s.includes('.') ? s.replace(/\.?0+$/, '') : s; };
const money = x => '$' + x.toFixed(2);
const neg = n => n < 0 ? '−' + Math.abs(n) : String(n);
const NAMES = ['Mia','Leo','Ana','Sam','Priya','Omar','Zoe','Kai','Nora','Dev','Ella','Ben'];
const ri = (a, b) => a + rnd(b - a + 1);

/* ---------- H6-a GCF and LCM (6.NS.4) ---------- */
function gcfLcm(){
  const k = rnd(4);
  if(k === 1){ let a, b; do{ a = ri(2, 12); b = ri(2, 12); } while(a === b || lcm(a, b) === a * b && Math.random() < .5); const L = lcm(a, b);
    return ch(big('LCM of ' + a + ' and ' + b), uniq3(L, [a * b !== L ? a * b : L * 2, gcd(a, b) > 1 ? gcd(a, b) : a + b, L * 2, L + a]), L, 'lc:' + a + ',' + b,
      'What is the least common multiple of ' + a + ' and ' + b + '?', {why:'List multiples of ' + Math.max(a, b) + ' until one is also a multiple of ' + Math.min(a, b) + ': ' + L + '.'}); }
  let g, m, n; do{ g = ri(2, 12); m = ri(1, 9); n = ri(2, 9); } while(m === n || gcd(m, n) !== 1 || g * Math.max(m, n) > 100);
  const a = g * m, b = g * n;
  if(k === 0) return ch(big('GCF of ' + a + ' and ' + b), uniq3(g, [lcm(a, b), g * 2, smallCF(a, b, g), g + 1, a + b]), g, 'gc:' + a + ',' + b,
    'What is the greatest common factor of ' + a + ' and ' + b + '?', {why:g + ' is the biggest number that divides both: ' + a + ' = ' + g + ' × ' + m + ' and ' + b + ' = ' + g + ' × ' + n + '.'});
  if(k === 2){ const r = g + ' × (' + m + ' + ' + n + ')', d = smallCF(a, b, g);
    return ch('Write <b>' + a + ' + ' + b + '</b> as the GCF times a sum.', uniq3(r, shuffle([d ? d + ' × (' + a / d + ' + ' + b / d + ')' : '1 × (' + a + ' + ' + b + ')', g + ' × (' + m + ' × ' + n + ')', g + ' × (' + (m + 1) + ' + ' + n + ')'])), r, 'gd:' + a + ',' + b,
      'Write ' + a + ' plus ' + b + ' as the greatest common factor times a sum.', {why:'The GCF is ' + g + '. ' + a + ' ÷ ' + g + ' = ' + m + ' and ' + b + ' ÷ ' + g + ' = ' + n + ', so ' + a + ' + ' + b + ' = ' + r + '.'}); }
  const it = pick([['apples','oranges'],['pencils','erasers'],['red beads','blue beads']]);
  return ch(big('🎁') + 'There are ' + a + ' ' + it[0] + ' and ' + b + ' ' + it[1] + '. They are packed into identical bags with nothing left over. What is the greatest number of bags?', uniq3(g, [lcm(a, b), g * 2, smallCF(a, b, g), a + b]), g, 'gw:' + a + ',' + b,
    'What is the greatest number of identical bags, with nothing left over?', {why:'Each bag gets the same number of each item, so the number of bags must divide both: GCF = ' + g + '.'});
}
function smallCF(a, b, g){ for(let d = g - 1; d > 1; d--) if(a % d === 0 && b % d === 0) return d; return 0; }
/* ---------- H6-b decimal fluency (6.NS.2–3) ---------- */
function decFluency(){
  const k = rnd(3);
  if(k === 0){ const d = ri(12, 25), q = ri(11, 99) / 10, n = Math.round(q * d * 10) / 10, r = dec(q, 1);
    return ch(big(dec(n, 1) + ' ÷ ' + d + ' = ?'), uniq3(r, [dec(q * 10, 0), dec(q / 10, 2), dec(q + 1, 1)]), r, 'df1:' + dec(n, 1) + ':' + d, dec(n, 1) + ' divided by ' + d + '.',
      {why:'Divide as with whole numbers and put the decimal point straight up in the answer. Check: ' + r + ' × ' + d + ' = ' + dec(n, 1) + '.'}); }
  if(k === 1){ const a = ri(11, 99) / 10, b = ri(11, 49) / 10, r = dec(a * b, 2);
    return ch(big(dec(a, 1) + ' × ' + dec(b, 1) + ' = ?'), uniq3(r, [dec(a * b * 10, 1), dec(a * b / 10, 3), dec(a + b, 1)]), r, 'df2:' + dec(a, 1) + 'x' + dec(b, 1), dec(a, 1) + ' times ' + dec(b, 1) + '.',
      {why:'Multiply ' + Math.round(a * 10) + ' × ' + Math.round(b * 10) + ' = ' + Math.round(a * 10) * Math.round(b * 10) + ', then count 2 decimal places.'}); }
  const a = ri(101, 999) / 10, b = ri(101, 999) / 100, r = dec(a + b, 2);
  return ch(big(dec(a, 1) + ' + ' + dec(b, 2) + ' = ?'), uniq3(r, [dec(a + b * 10, 2), dec(a / 10 + b, 2), dec(a + b + 1, 2)]), r, 'df3:' + dec(a, 1) + '+' + dec(b, 2), dec(a, 1) + ' plus ' + dec(b, 2) + '.',
    {why:'Line up the decimal points: tenths under tenths, hundredths under hundredths.'});
}
/* ---------- H-4 ratios (6.RP.1, 6.RP.3a) ---------- */
const PAIRS = [['cats','dogs','🐱'],['red marbles','blue marbles','🔴'],['boys','girls','🧒'],['apples','bananas','🍎'],['cups of flour','cups of sugar','🥣']];
function ratios(){
  const k = rnd(3), P = pick(PAIRS);
  if(k === 0){ let a, b; do{ a = ri(2, 9); b = ri(2, 9); } while(a === b);
    const r = b + ' : ' + a;
    return ch(big(P[2]) + 'There are ' + a + ' ' + P[0] + ' and ' + b + ' ' + P[1] + '. What is the ratio of ' + P[1] + ' to ' + P[0] + '?', uniq3(r, [a + ' : ' + b, b + ' : ' + (a + b), (a + b) + ' : ' + b]), r, 'ra1:' + a + ',' + b,
      'What is the ratio of ' + P[1] + ' to ' + P[0] + '?', {why:'Say it in the order asked: ' + P[1] + ' first (' + b + '), then ' + P[0] + ' (' + a + ').'}); }
  let a, b, m; do{ a = ri(2, 9); b = ri(2, 9); m = ri(2, 6); } while(a === b || gcd(a, b) !== 1);
  if(k === 1){ const r = a * m;
    const T = '<table class="v108t"><tr><th>' + P[0] + '</th><td>' + a + '</td><td>' + a * 2 + '</td><td>▢</td></tr><tr><th>' + P[1] + '</th><td>' + b + '</td><td>' + b * 2 + '</td><td>' + b * m + '</td></tr></table>';
    if(m === 2) return ratios();
    return ch(T + 'The ratios in the table are equivalent. What number goes in the box?', uniq3(r, [a + (b * m - b), a * m + 1, a * (m + 1), b * m - 1]), r, 'ra2:' + a + ',' + b + ',' + m,
      'The ratios are equivalent. What goes in the box?', {why:b + ' × ' + m + ' = ' + b * m + ', so multiply ' + a + ' by ' + m + ' too: ' + r + '. Adding the same amount does not keep a ratio equal.'}); }
  const r = b * m;
  return ch(big('🥣') + 'A recipe uses ' + a + ' cups of flour for every ' + b + ' cups of sugar. How much sugar goes with ' + a * m + ' cups of flour?', uniq3(r, [b + (a * m - a), a * m * b, a * m + b, r + b]), r, 'ra3:' + a + ',' + b + ',' + m,
    a + ' cups of flour for every ' + b + ' cups of sugar. How much sugar for ' + a * m + ' cups of flour?', {why:a * m + ' is ' + m + ' times ' + a + ', so the sugar is ' + m + ' × ' + b + ' = ' + r + ' cups.'});
}
/* ---------- H6-c unit rates (6.RP.2, 6.RP.3b) ---------- */
function unitRates(){
  const k = rnd(4), who = pick(NAMES);
  if(k === 0){ const n = ri(2, 8), u = ri(125, 399) / 100, t = Math.round(u * n * 100) / 100, r = money(t / n);
    return ch(big('🛒') + money(t) + ' for ' + n + ' pounds of grapes. What is the price per pound?', uniq3(r, [money(t / n * 10), money(t * n), money(n / t), money(t / n + 1)]), r, 'ur1:' + t + ':' + n,
      money(t) + ' for ' + n + ' pounds. What is the price per pound?', {why:'Divide the cost by the pounds: ' + money(t) + ' ÷ ' + n + ' = ' + r + '.'}); }
  if(k === 1){ const h = ri(2, 6), s = ri(35, 70), d = h * s;
    return ch(big('🚗') + who + '’s family drove ' + d + ' miles in ' + h + ' hours at a steady speed. How many miles per hour is that?', uniq3(s + ' miles per hour', [d * h + ' miles per hour', (d - h) + ' miles per hour', (s + h) + ' miles per hour']), s + ' miles per hour', 'ur2:' + d + ':' + h,
      'They drove ' + d + ' miles in ' + h + ' hours. How many miles per hour?', {why:d + ' ÷ ' + h + ' = ' + s + ' miles in each hour.'}); }
  if(k === 2 && Math.random() < .25){ const u = pick([.5, .75, 1.25, 1.5]), a = ri(3, 6), b = a + ri(2, 4), pa = u * a, pb = u * b;
    return ch(big('🧃') + 'Pack A: ' + a + ' juice boxes for ' + money(pa) + '<br>Pack B: ' + b + ' juice boxes for ' + money(pb) + '<br>Which is the better buy (less per box)?', ['Pack A', 'Pack B', 'They cost the same per box'], 'They cost the same per box', 'ur3:' + a + ',' + pa + ',' + b + ',' + pb,
      'Which pack costs less per juice box?', {why:'Both cost ' + money(u) + ' per box.'}); }
  if(k === 2){ let a, pa, b, pb; do{ a = ri(3, 8); b = ri(3, 8); pa = ri(2, 9) + pick([0, .5]); pb = ri(2, 9) + pick([0, .5]); } while(a === b || Math.abs(pa / a - pb / b) / Math.min(pa / a, pb / b) < .08);
    const r = pa / a < pb / b ? 'Pack A' : 'Pack B';
    return ch(big('🧃') + 'Pack A: ' + a + ' juice boxes for ' + money(pa) + '<br>Pack B: ' + b + ' juice boxes for ' + money(pb) + '<br>Which is the better buy (less per box)?', ['Pack A', 'Pack B', 'They cost the same per box'], r, 'ur3:' + a + ',' + pa + ',' + b + ',' + pb,
      'Which pack costs less per juice box?', {why:'Pack A: ' + money(pa / a) + ' per box. Pack B: ' + money(pb / b) + ' per box.'}); }
  const w = ri(25, 60), m = ri(3, 9), r = w * m;
  return ch(big('⌨️') + who + ' types ' + w + ' words per minute. At that rate, how many words in ' + m + ' minutes?', uniq3(r, [w + m, dec(w / m, 1), r - w, r + w]), r, 'ur4:' + w + ',' + m,
    w + ' words per minute. How many words in ' + m + ' minutes?', {why:w + ' × ' + m + ' = ' + r + '.'});
}
/* ---------- H-3 percents (6.RP.3c) ---------- */
function percents(){
  const k = rnd(4);
  if(k === 0){ const p = pick([10, 20, 25, 30, 40, 50, 60, 75, 5, 15]), step = 100 / gcd(p, 100), n = step * ri(1, Math.max(1, Math.floor(200 / step))), r = n * p / 100;
    if(n < 20) return percents();
    return ch(big(p + '% of ' + n + ' = ?'), uniq3(r, [n - r, r * 10, p, r + p, r * 2]), r, 'pc1:' + p + ',' + n, p + ' percent of ' + n + '.',
      {why:p + '% means ' + p + ' out of 100: ' + n + ' × ' + p + ' ÷ 100 = ' + r + '.'}); }
  if(k === 1){ const p = pick([10, 20, 25, 40, 50]), w = (100 / gcd(p, 100)) * ri(2, 12), part = w * p / 100;
    return ch(big(part + ' is ' + p + '% of what number?'), uniq3(w, [dec(part * p / 100, 2), part + p, w * 2, w / 2]), w, 'pc2:' + part + ',' + p, part + ' is ' + p + ' percent of what number?',
      {why:'If ' + p + '% is ' + part + ', then 1% is ' + dec(part / p, 2) + ' and 100% is ' + w + '.'}); }
  if(k === 2){ const d = pick([4, 5, 10, 20, 25, 50]), n = ri(1, d - 1), m = ri(1, 4), r = (n * 100 / d) + '%';
    return ch(big('🏀') + 'A player made ' + n * m + ' out of ' + d * m + ' shots. What percent did she make?', uniq3(r, [(n * m) + '%', (d * m - n * m) + '%', ((d - n) * 100 / d) + '%', (n * 100 / d + 10) + '%', (n * 100 / d + 25) + '%']), r, 'pc3:' + n * m + ',' + d * m,
      'She made ' + n * m + ' out of ' + d * m + ' shots. What percent?', {why:n * m + ' ÷ ' + d * m + ' = ' + dec(n / d, 2) + ' = ' + r + '.'}); }
  const d = pick([2, 4, 5, 10, 20, 25]), n = ri(1, d - 1), r = (n * 100 / d) + '%';
  return ch('<div class="ln-big">' + frac(n, d) + ' = ?</div>Write it as a percent.', uniq3(r, [(n * 10 + d) + '%', dec(n / d, 2) + '%', (d * 100 / n > 999 ? n + d : dec(d * 100 / n, 0)) + '%', n + '%']), r, 'pc4:' + n + '/' + d,
    n + ' over ' + d + ' as a percent.', {why:n + '/' + d + ' = ' + (n * 100 / d) + '/100 = ' + r + '.'});
}
/* ---------- H6-d converting units with ratios (6.RP.3d) ---------- */
const ONE = {feet:'foot', yards:'yard', pounds:'pound', hours:'hour', meters:'meter', kilometers:'kilometer', gallons:'gallon', minutes:'minute'};
const CONV = [['feet','inches',12],['yards','feet',3],['pounds','ounces',16],['hours','minutes',60],['meters','centimeters',100],['kilometers','meters',1000],['gallons','quarts',4],['minutes','seconds',60]];
function convert(){
  const c = pick(CONV), n = ri(2, 9), big1 = Math.random() < .5;
  if(big1){ const r = n * c[2];
    return ch(big('📏') + '1 ' + ONE[c[0]] + ' = ' + c[2] + ' ' + c[1] + '. How many ' + c[1] + ' are in ' + n + ' ' + c[0] + '?', uniq3(r, [dec(n / c[2], 2), n + c[2], r * 10, r + c[2]]), r, 'cv:' + n + 'x' + c[2],
      'How many ' + c[1] + ' are in ' + n + ' ' + c[0] + '?', {why:'Each one is ' + c[2] + ' ' + c[1] + ', so multiply: ' + n + ' × ' + c[2] + ' = ' + r + '.'}); }
  const h = Math.random() < .3 && c[2] % 2 === 0, tot = h ? (n + .5) * c[2] : n * c[2], r = h ? dec(n + .5, 1) : String(n);
  return ch(big('📏') + '1 ' + ONE[c[0]] + ' = ' + c[2] + ' ' + c[1] + '. ' + tot + ' ' + c[1] + ' is how many ' + c[0] + '?', uniq3(r, [tot * c[2], tot - c[2], dec(+r * 10, 1), dec(+r + 1, 1)]), r, 'cd:' + tot + '/' + c[2],
    tot + ' ' + c[1] + ' is how many ' + c[0] + '?', {why:'Bigger units means fewer of them, so divide: ' + tot + ' ÷ ' + c[2] + ' = ' + r + '.'});
}
/* ---------- H6-e negative numbers (6.NS.5–7) ---------- */
function negatives(){
  const k = rnd(5);
  if(k === 0){ let a, b; do{ a = -ri(1, 12); b = Math.random() < .6 ? -ri(1, 12) : ri(0, 9); } while(a === b);
    const r = neg(Math.max(a, b));
    return ch('Which is greater: <b>' + neg(a) + '</b> or <b>' + neg(b) + '</b>?', shuffle([neg(a), neg(b), String(Math.abs(Math.min(a, b)) === Math.max(a, b) ? Math.abs(Math.min(a, b)) + 1 : Math.abs(Math.min(a, b)))]), r, 'ng1:' + a + ',' + b, 'Which is greater?',
      {why:'On a number line, the number farther to the right is greater. ' + r + ' is to the right.'}); }
  if(k === 1){ const n = -ri(2, 25), r = String(-n);
    return ch(big('|' + neg(n) + '| = ?'), uniq3(r, [neg(n), '0', String(-2 * n)]), r, 'ng2:' + n, 'The absolute value of ' + neg(n) + '.',
      {why:'Absolute value is the distance from 0, so it is never negative: ' + r + '.'}); }
  if(k === 2){ const lo = -ri(2, 15), hi = ri(2, 20), r = hi - lo;
    return ch(big('🌡️') + 'At night it was ' + neg(lo) + '°F. At noon it was ' + hi + '°F. How many degrees warmer was it at noon?', uniq3(r + '°', [neg(hi + lo) + '°', neg(-r) + '°', hi + '°', (r + 1) + '°']), r + '°', 'ng3:' + lo + ',' + hi,
      'It was ' + neg(lo) + ' degrees at night and ' + hi + ' at noon. How many degrees warmer?', {why:'From ' + neg(lo) + ' up to 0 is ' + (-lo) + ' degrees, then ' + hi + ' more: ' + r + '.'}); }
  if(k === 3){ let s; do{ s = [-ri(1, 9), -ri(1, 9), ri(1, 9)]; } while(new Set(s.map(Math.abs)).size < 3);
    const asc = s.slice().sort((a, b) => a - b), byAbs = s.slice().sort((a, b) => Math.abs(a) - Math.abs(b)), r = asc.map(neg).join(', ');
    return ch('Put in order from <b>least to greatest</b>: ' + shuffle(s.slice()).map(neg).join(', '), uniq3(r, [byAbs.map(neg).join(', '), asc.slice().reverse().map(neg).join(', '), [asc[1], asc[0], asc[2]].map(neg).join(', ')]), r, 'ng4:' + asc.join(','),
      'Put these in order from least to greatest.', {why:'The negative number farthest from 0 is the least: ' + r + '.'}); }
  const n = ri(1, 30) * (Math.random() < .5 ? -1 : 1), r = neg(-n);
  return ch('What is the <b>opposite</b> of ' + neg(n) + '?', uniq3(r, [neg(n), '0', neg(n * 2)]), r, 'ng5:' + n, 'What is the opposite of ' + neg(n) + '?',
    {why:'Opposites are the same distance from 0 on different sides: ' + neg(n) + ' and ' + r + '.'});
}
/* ---------- H6-f four-quadrant coordinates (6.NS.6c, 6.NS.8) ---------- */
function grid4(pts){
  const u = 22, N = 5, W = 2 * N * u; let s = '<svg class="v99cp" viewBox="-16 -16 ' + (W + 32) + ' ' + (W + 32) + '" width="100%">';
  for(let i = -N; i <= N; i++){ const p = (i + N) * u; s += '<line x1="' + p + '" y1="0" x2="' + p + '" y2="' + W + '" class="gl"/><line x1="0" y1="' + p + '" x2="' + W + '" y2="' + p + '" class="gl"/>';
    if(i && i % 1 === 0){ s += '<text x="' + p + '" y="' + (N * u + 14) + '" text-anchor="middle" font-size="10">' + neg(i) + '</text><text x="' + (N * u - 4) + '" y="' + ((N - i) * u + 4) + '" text-anchor="end" font-size="10">' + neg(i) + '</text>'; } }
  s += '<line x1="0" y1="' + N * u + '" x2="' + W + '" y2="' + N * u + '" class="ax"/><line x1="' + N * u + '" y1="0" x2="' + N * u + '" y2="' + W + '" class="ax"/>';
  /* labels go away from both axes (so they never sit on the axis numbers), turning inward at the edges */
  pts.forEach(p => { const right = p[0] === 5 ? false : p[0] === -5 ? true : p[0] > 0, up = p[1] === -5 ? true : p[1] === 5 ? false : p[1] > 0;
    s += '<circle cx="' + (p[0] + N) * u + '" cy="' + (N - p[1]) * u + '" r="6" class="pt"/><text x="' + ((p[0] + N) * u + (right ? 9 : -9)) + '" y="' + ((N - p[1]) * u + (up ? -8 : 18)) + '" class="lb" text-anchor="' + (right ? 'start' : 'end') + '">' + p[2] + '</text>'; });
  return s + '</svg>';
}
const pc = (x, y) => '(' + neg(x) + ', ' + neg(y) + ')';
function quad4(){
  const k = rnd(3); let x, y; do{ x = ri(-5, 5); y = ri(-5, 5); } while(!x || !y || Math.abs(x) === Math.abs(y));
  if(k === 0){ const r = pc(x, y);
    return ch(grid4([[x, y, 'A']]) + 'What are the coordinates of point A?', uniq3(r, [pc(y, x), pc(-x, y), pc(x, -y)]), r, 'q41:' + x + ',' + y, 'What are the coordinates of point A?', {why:'Across first (x = ' + neg(x) + '), then up or down (y = ' + neg(y) + ').'}); }
  if(k === 1){ const Q = x > 0 ? (y > 0 ? 'I' : 'IV') : (y > 0 ? 'II' : 'III');
    return ch('In which quadrant is the point <b>' + pc(x, y) + '</b>?', ['I', 'II', 'III', 'IV'], Q, 'q42:' + x + ',' + y, 'In which quadrant is this point?', {why:'Quadrant I is (+, +), II is (−, +), III is (−, −), IV is (+, −).'}); }
  let x2; do{ x2 = ri(-5, 5); } while(x2 === x || Math.sign(x2) === Math.sign(x) || !x2);
  const d = Math.abs(x2 - x), U = n => n + (n === 1 ? ' unit' : ' units'), r = U(d);
  return ch(grid4([[x, y, 'P'], [x2, y, 'Q']]) + 'How far is it from P ' + pc(x, y) + ' to Q ' + pc(x2, y) + '?', uniq3(r, [U(Math.abs(Math.abs(x2) - Math.abs(x))), U(d + 1), U(d - 1)].filter(o => !/^0 /.test(o)).concat([U(d + 2)])), r, 'q43:' + x + ',' + x2,
    'How far is it from P to Q?', {why:'They are on opposite sides of the y-axis, so add the distances from it: ' + Math.abs(x) + ' + ' + Math.abs(x2) + ' = ' + d + '.'});
}
/* ---------- H6-g exponents and evaluating (6.EE.1, 6.EE.2c) ---------- */
const SUP = {2:'²', 3:'³', 4:'⁴', 5:'⁵'};
function exponents(){
  const k = rnd(3);
  if(k === 0){ let b, e; do{ b = ri(2, 6); e = ri(2, 4); } while(b ** e > 1300 || (b === 2 && e === 2));
    const r = b ** e;
    return ch(big(b + SUP[e] + ' = ?'), uniq3(r, [b * e, b + e, b ** (e + 1), r + b]), r, 'ex1:' + b + '^' + e, b + ' to the power ' + e + '.', {why:b + SUP[e] + ' means ' + Array(e).fill(b).join(' × ') + ' = ' + r + '.'}); }
  if(k === 1){ const a = ri(2, 9), b = ri(2, 4), c = ri(2, 5), r = a + b ** 2 * c;
    return ch(big(a + ' + ' + b + '² × ' + c + ' = ?'), uniq3(r, [(a + b ** 2) * c, a + b * 2 * c, (a + b * c) ** 2 > 999 ? r + c : (a + b * c) ** 2, r + 1]), r, 'ex2:' + a + ',' + b + ',' + c,
      a + ' plus ' + b + ' squared times ' + c + '.', {why:'Exponents first (' + b + '² = ' + b * b + '), then multiply (' + b * b * c + '), then add: ' + r + '.'}); }
  const x = ri(2, 6), a = ri(2, 5), r = a * x * x;
  return ch(big('If x = ' + x + ', what is ' + a + 'x²?'), uniq3(r, [(a * x) ** 2, a * x * 2, a + x * x, r + a]), r, 'ex3:' + x + ',' + a, 'If x is ' + x + ', what is ' + a + ' x squared?',
    {why:'Square x first: ' + x + '² = ' + x * x + '. Then times ' + a + ': ' + r + '.'});
}
/* ---------- H6-h writing and equivalent expressions (6.EE.2–4) ---------- */
function expressions(){
  const k = rnd(3), v = pick(['n', 'x', 'y']), a = ri(2, 9), b = ri(2, 9);
  if(k === 0){ const S = [
      [a + ' less than a number ' + v, v + ' − ' + a, a + ' − ' + v, a + v],
      ['the product of ' + a + ' and a number ' + v, a + v, a + ' + ' + v, v + ' − ' + a],
      ['a number ' + v + ' divided by ' + a, v + ' ÷ ' + a, a + ' ÷ ' + v, a + v],
      [a + ' times the sum of ' + v + ' and ' + b, a + '(' + v + ' + ' + b + ')', a + v + ' + ' + b, v + ' + ' + a * b],
      [a + ' more than twice a number ' + v, '2' + v + ' + ' + a, '2(' + v + ' + ' + a + ')', v + ' + ' + (2 * a)]];
    const i = rnd(S.length), s = S[i];
    return ch('Which expression means <b>' + s[0] + '</b>?', shuffle(s.slice(1)), s[1], 'eh1:' + i + ':' + a + v + b, 'Which expression means ' + s[0] + '?', {why:'Read the words in order and decide which step happens first.'}); }
  if(k === 1){ const r = a + v + ' + ' + a * b;
    return ch('Which expression is equivalent to <b>' + a + '(' + v + ' + ' + b + ')</b>?', uniq3(r, [a + v + ' + ' + b, v + ' + ' + a * b, a * b + v]), r, 'eh2:' + a + ',' + b + v,
      'Which is equivalent to ' + a + ' times, in brackets, ' + v + ' plus ' + b + '?', {why:'Multiply ' + a + ' by both parts: ' + a + ' × ' + v + ' and ' + a + ' × ' + b + '.'}); }
  const c = ri(2, 9), r = (a + c) + v + ' + ' + b;
  return ch('Simplify: <b>' + a + v + ' + ' + b + ' + ' + c + v + '</b>', uniq3(r, [(a + b + c) + v, (a + c) + v + ' + ' + b + v, a * c + v + ' + ' + b]), r, 'eh3:' + a + ',' + b + ',' + c,
    'Simplify ' + a + v + ' plus ' + b + ' plus ' + c + v + '.', {why:'Combine like terms: ' + a + v + ' + ' + c + v + ' = ' + (a + c) + v + '. The ' + b + ' has no ' + v + ', so it stays separate.'});
}
/* ---------- H6-i equations and inequalities (6.EE.5–8) ---------- */
function equations(){
  const k = rnd(3), v = pick(['x', 'n', 'y']);
  if(k === 0){ const t = rnd(4); let q, r, W;
    if(t === 0){ const a = ri(3, 30), x = ri(2, 40); q = v + ' + ' + a + ' = ' + (x + a); r = x; W = [x + 2 * a, a, x + 1]; }
    else if(t === 1){ const a = ri(3, 30), x = ri(a + 1, 60); q = v + ' − ' + a + ' = ' + (x - a); r = x; W = [x - 2 * a > 0 ? x - 2 * a : x + a, a, x - 1]; }
    else if(t === 2){ const a = ri(2, 12), x = ri(2, 12); q = a + v + ' = ' + a * x; r = x; W = [a * x * a, a * x - a, x + 1]; }
    else { const a = ri(2, 9), x = a * ri(2, 9); q = v + ' ÷ ' + a + ' = ' + x / a; r = x; W = [x / a / a === Math.floor(x / a / a) && x / a / a > 0 ? x / a / a : x + a, x / a + a, x - a]; }
    return ch(big(q) + 'What is ' + v + '?', uniq3(r, W), r, 'eq1:' + q, q.replace('−', 'minus') + '. What is ' + v + '?', {why:'Undo the operation on both sides to get ' + v + ' by itself. Check by putting ' + r + ' back in.'}); }
  if(k === 1){ const a = ri(3, 20), b = a + ri(3, 20), gt = Math.random() < .5, r = gt ? b - a + ri(1, 4) : b - a - ri(1, 3);
    const W = gt ? [b - a, b - a - ri(1, 3)] : [b - a, b - a + ri(1, 4)];
    if(r < 0 || W.some(w => w < 0)) return equations();
    return ch(big(v + ' + ' + a + (gt ? ' > ' : ' < ') + b) + 'Which value of ' + v + ' makes this true?', uniq3(r, W.concat([gt ? b - a - 2 : b - a + 5])), r, 'eq2:' + a + (gt ? '>' : '<') + b,
      'Which value makes ' + v + ' plus ' + a + (gt ? ' greater than ' : ' less than ') + b + '?', {why:v + ' + ' + a + ' = ' + b + ' when ' + v + ' = ' + (b - a) + '. The inequality needs ' + v + (gt ? ' bigger than ' : ' smaller than ') + (b - a) + '.'}); }
  const S = [['You must be <b>at least</b> 48 inches tall to ride.', 'h ≥ 48', 'h ≤ 48', 'h > 48'], ['A bag can hold <b>no more than</b> 20 pounds.', 'w ≤ 20', 'w ≥ 20', 'w < 20'], ['Tickets cost <b>more than</b> $15.', 'c > 15', 'c ≥ 15', 'c < 15'],
    ['The temperature stayed <b>below</b> 32°F all day.', 't < 32', 't ≤ 32', 't > 32'], ['You need <b>at least</b> 70 points to pass.', 'p ≥ 70', 'p > 70', 'p ≤ 70'], ['There are <b>fewer than</b> 30 students in the class.', 's < 30', 's ≤ 30', 's > 30']];
  const i = rnd(S.length), s = S[i];
  return ch(s[0] + '<br>Which inequality matches?', shuffle(s.slice(1)), s[1], 'eq3:' + i, s[0].replace(/<[^>]+>/g, '') + ' Which inequality matches?', {why:'“At least” includes the number (≥); “more than” does not (>); “no more than” is ≤.'});
}
/* ---------- H6-j two variables (6.EE.9) ---------- */
function twoVars(){
  const k = rnd(2);
  if(k === 0){ const mult = Math.random() < .5, m = ri(2, 6), c = ri(2, 9), xs = [1, 2, 3, 4], ys = xs.map(x => mult ? m * x : x + c);
    const T = '<table class="v108t"><tr><th>x</th>' + xs.map(x => '<td>' + x + '</td>').join('') + '</tr><tr><th>y</th>' + ys.map(y => '<td>' + y + '</td>').join('') + '</tr></table>';
    const r = mult ? 'y = ' + m + 'x' : 'y = x + ' + c, W = mult ? ['y = x + ' + (m - 1), 'y = x + ' + m, 'y = ' + (m + 1) + 'x'] : ['y = ' + (c + 1) + 'x', 'y = x + ' + (c + 1), 'y = ' + c + 'x'];
    const fits = e => { const mm = e.match(/^y = (\d+)x$/), aa = e.match(/^y = x \+ (\d+)$/); return xs.every((x, i) => mm ? +mm[1] * x === ys[i] : x + +aa[1] === ys[i]); };
    return ch(T + 'Which equation matches the table?', uniq3(r, W.filter(w => !fits(w))), r, 'tv1:' + ys.join(','), 'Which equation matches the table?', {why:'Check every column: ' + xs.map((x, i) => x + ' → ' + ys[i]).join(', ') + '.'}); }
  const S = [['hours worked', 'money earned'], ['number of tickets bought', 'total cost'], ['minutes spent running', 'calories burned'], ['number of pizzas ordered', 'total price'], ['days a plant grows', 'height of the plant'],
    ['gallons of gas used', 'miles driven'], ['number of guests', 'slices of cake needed'], ['hours of rain', 'depth of the puddle'], ['pages read', 'minutes spent reading'], ['number of songs bought', 'amount spent']];
  const s = pick(S), askInd = Math.random() < .5, r = askInd ? s[0] : s[1], order = Math.random() < .5 ? [s[0], s[1]] : [s[1], s[0]];
  return ch('A table shows <b>' + order[0] + '</b> and <b>' + order[1] + '</b>. Which is the <b>' + (askInd ? 'independent' : 'dependent') + '</b> variable?', shuffle([s[0], s[1], 'neither one']), r, 'tv2:' + s[0] + (askInd ? ':i' : ':d'),
    'Which is the ' + (askInd ? 'independent' : 'dependent') + ' variable?', {why:'The dependent variable depends on the other one: ' + s[1] + ' depends on ' + s[0] + '.'});
}
/* ---------- H6-k area of triangles, parallelograms, trapezoids (6.G.1) ---------- */
function shapeSVG(kind, b, h, t, s){
  const k = 14, W = Math.max(b, t || 0) * k + 60 + (s ? Math.round(Math.sqrt(s * s - h * h) * k) : 0), H = h * k + 40; let pth, lab = '';
  const x0 = 20, y0 = h * k + 14;
  if(kind === 'tri'){ const off = Math.round(b * k * .3); pth = 'M' + x0 + ' ' + y0 + ' h' + b * k + ' L' + (x0 + off) + ' ' + (y0 - h * k) + ' Z'; lab = '<line x1="' + (x0 + off) + '" y1="' + (y0 - h * k) + '" x2="' + (x0 + off) + '" y2="' + y0 + '" class="dh"/>'; }
  if(kind === 'par'){ const off = Math.round(Math.sqrt(s * s - h * h) * k); pth = 'M' + x0 + ' ' + y0 + ' h' + b * k + ' l' + off + ' ' + (-h * k) + ' h' + (-b * k) + ' Z'; lab = '<line x1="' + (x0 + off) + '" y1="' + (y0 - h * k) + '" x2="' + (x0 + off) + '" y2="' + y0 + '" class="dh"/>'; }
  if(kind === 'trap'){ const off = Math.round((b - t) * k / 2); pth = 'M' + x0 + ' ' + y0 + ' h' + b * k + ' l' + (-off) + ' ' + (-h * k) + ' h' + (-t * k) + ' Z'; lab = '<line x1="' + (x0 + off) + '" y1="' + (y0 - h * k) + '" x2="' + (x0 + off) + '" y2="' + y0 + '" class="dh"/><text x="' + (x0 + off + t * k / 2) + '" y="' + (y0 - h * k - 5) + '" text-anchor="middle">' + t + ' cm</text>'; }
  const hx = kind === 'trap' ? x0 + Math.round((b - t) * k / 2) : kind === 'tri' ? x0 + Math.round(b * k * .3) : x0 + Math.round(Math.sqrt(s * s - h * h) * k);
  return '<svg class="v110sh" viewBox="0 0 ' + (W + 30) + ' ' + (H + 10) + '" width="' + Math.min(300, W + 30) + '"><path d="' + pth + '" class="f"/>' + lab +
    '<text x="' + (x0 + b * k / 2) + '" y="' + (y0 + 17) + '" text-anchor="middle">' + b + ' cm</text><text x="' + (hx + 5) + '" y="' + (y0 - h * k / 2 + 4) + '">' + h + ' cm</text>' + (s ? '<text x="' + (x0 + b * k + Math.round(Math.sqrt(s * s - h * h) * k / 2) + 6) + '" y="' + (y0 - h * k / 2) + '">' + s + ' cm</text>' : '') + '</svg>';
}
function area6(){
  const k = rnd(3);
  if(k === 0){ let b, h; do{ b = ri(4, 14); h = ri(3, 10); } while((b * h) % 2);
    const r = b * h / 2 + ' sq cm';
    return ch('<div class="v99clkw">' + shapeSVG('tri', b, h) + '</div>What is the area of the triangle?', uniq3(r, [b * h + ' sq cm', (b + h) + ' sq cm', (b * h / 2 + b) + ' sq cm']), r, 'ar1:' + b + ',' + h,
      'What is the area of the triangle?', {why:'A triangle is half of a rectangle: ½ × base × height = ½ × ' + b + ' × ' + h + ' = ' + b * h / 2 + '.'}); }
  if(k === 1){ const b = ri(4, 12), h = ri(3, 8), s = h + ri(1, 2), r = b * h + ' sq cm';
    return ch('<div class="v99clkw">' + shapeSVG('par', b, h, 0, s) + '</div>What is the area of the parallelogram?', uniq3(r, [b * s + ' sq cm', b * h / 2 + ' sq cm', 2 * (b + s) + ' sq cm']), r, 'ar2:' + b + ',' + h,
      'What is the area of the parallelogram?', {why:'Base × height (the dashed line, straight up): ' + b + ' × ' + h + ' = ' + b * h + '. The slanted side is not the height.'}); }
  let b, t, h; do{ b = ri(8, 14); t = ri(3, b - 2); h = ri(3, 8); } while(((b + t) * h) % 2 || (b - t) % 2);
  const r = (b + t) * h / 2 + ' sq cm';
  return ch('<div class="v99clkw">' + shapeSVG('trap', b, h, t) + '</div>What is the area of the trapezoid?', uniq3(r, [(b + t) * h + ' sq cm', b * h + ' sq cm', b * t * h / 2 + ' sq cm']), r, 'ar3:' + b + ',' + t + ',' + h,
    'What is the area of the trapezoid?', {why:'Average the two parallel sides and multiply by the height: (' + b + ' + ' + t + ') ÷ 2 × ' + h + ' = ' + (b + t) * h / 2 + '.'});
}
/* ---------- H6-l surface area and volume (6.G.2, 6.G.4) ---------- */
function surfVol(){
  const k = rnd(3);
  if(k === 0){ const l = ri(2, 8), w = ri(2, 6), h = ri(2, 6), S = 2 * (l * w + l * h + w * h), r = S + ' sq units';
    return ch(big('📦') + 'A box is ' + l + ' by ' + w + ' by ' + h + ' units. What is its surface area (the area of all 6 faces)?', uniq3(r, [l * w * h + ' sq units', (l * w + l * h + w * h) + ' sq units', 6 * l * w + ' sq units', (S + 2 * l * w) + ' sq units', (S + 2) + ' sq units']), r, 'sv1:' + l + ',' + w + ',' + h,
      'What is the surface area of a box ' + l + ' by ' + w + ' by ' + h + '?', {why:'Opposite faces match: 2 × (' + l * w + ' + ' + l * h + ' + ' + w * h + ') = ' + S + '.'}); }
  if(k === 1){ const s = ri(2, 9), r = 6 * s * s + ' sq cm';
    return ch(big('🎲') + 'A cube has edges ' + s + ' cm long. If you unfold it into a net, what is the total area?', uniq3(r, [s ** 3 + ' sq cm', 4 * s * s + ' sq cm', 6 * s + ' sq cm']), r, 'sv2:' + s,
      'A cube has edges ' + s + ' centimeters. What is the area of its net?', {why:'A cube’s net is 6 squares, each ' + s + ' × ' + s + ' = ' + s * s + ': total ' + 6 * s * s + '.'}); }
  const a = ri(1, 4), w = 2 * ri(1, 4), h = ri(2, 5), V = (a + .5) * w * h, r = V + ' cubic ft';
  return ch(big('🧱') + 'A box is <b>' + a + ' ½</b> ft long, ' + w + ' ft wide and ' + h + ' ft tall. What is its volume?', uniq3(r, [a * w * h + ' cubic ft', (a + 1) * w * h + ' cubic ft', (a + .5 + w + h) + ' cubic ft']), r, 'sv3:' + (a + .5) + ',' + w + ',' + h,
    'A box is ' + a + ' and a half feet long, ' + w + ' feet wide and ' + h + ' feet tall. What is its volume?', {why:'Volume = length × width × height = ' + (a + .5) + ' × ' + w + ' × ' + h + ' = ' + V + '.'});
}
/* ---------- H6-m mean, median, mode, range (6.SP.1–3, 6.SP.5) ---------- */
function dataSet(){ let d, n; do{ n = pick([5, 7]); d = Array.from({length:n}, () => ri(2, 20)); const dup = d[0]; d[1] = dup; } while(d.reduce((a, b) => a + b, 0) % n || new Set(d).size < n - 2); return d; }
function statsOf(d){ const s = d.slice().sort((a, b) => a - b), n = s.length, mean = s.reduce((a, b) => a + b, 0) / n, med = s[(n - 1) / 2], cnt = {}; s.forEach(x => cnt[x] = (cnt[x] || 0) + 1);
  const mx = Math.max(...Object.values(cnt)), modes = Object.keys(cnt).filter(x => cnt[x] === mx).map(Number); return {s, mean, median:med, mode:modes.length === 1 ? modes[0] : null, range:s[n - 1] - s[0]}; }
function stats6(){
  const k = rnd(5);
  if(k === 4){ const S = [['How many hours do students in my class sleep each night?', 'How many hours did I sleep last night?', 'What time does our school start?'],
      ['How tall are the players on our soccer team?', 'How tall is our coach?', 'What color is our team’s uniform?'],
      ['How many books did each student read this summer?', 'How many pages are in this book?', 'Who wrote this book?'],
      ['How long does it take each classmate to get to school?', 'How long did my bus ride take today?', 'Where is the nearest bus stop?'],
      ['How many pets do families on our street have?', 'How many pets does my family have?', 'Is a hamster a kind of pet?'],
      ['What are the favorite fruits of students in 6th grade?', 'What is my favorite fruit?', 'How much does one apple cost?'],
      ['How many minutes do students spend on homework each night?', 'How many minutes did I spend on homework?', 'When is our homework due?'],
      ['How far can each student in the class throw a ball?', 'How far did Ana throw the ball?', 'What is the world record for throwing?']];
    const s = pick(S);
    return ch('Which is a <b>statistical question</b>?', shuffle(s.slice()), s[0], 'st5:' + S.indexOf(s), 'Which is a statistical question?', {why:'A statistical question expects many different answers, so you collect data to answer it.'}); }
  const d = dataSet(), st = statsOf(d), show1 = shuffle(d.slice()).join(', ');
  const ask = k === 0 ? 'mean' : k === 1 ? 'median' : k === 2 ? 'range' : 'mode';
  if(ask === 'mode' && st.mode === null) return stats6();
  const r = st[ask], others = ['mean', 'median', 'range', 'mode'].filter(x => x !== ask).map(x => st[x]).filter(x => x !== null && x !== r);
  return ch(big('📊') + 'Data: <b>' + show1 + '</b><br>What is the <b>' + ask + '</b>?', uniq3(r, others.concat([r + 1, r + 2, r - 1])), r, 'st:' + ask + ':' + d.join(','),
    'What is the ' + ask + ' of these numbers?', {why:{mean:'Add them (' + st.s.reduce((a, b) => a + b, 0) + ') and divide by ' + d.length + '.', median:'Put them in order (' + st.s.join(', ') + ') and take the middle one.', range:'Biggest minus smallest: ' + st.s[st.s.length - 1] + ' − ' + st.s[0] + '.', mode:'The number that appears most often.'}[ask]});
}
/* ---------- H6-n dot plots, box plots, IQR and MAD (6.SP.4–5) ---------- */
function boxSVG(v){
  const [mn, q1, md, q3, mx] = v, lo = Math.floor(mn / 5) * 5, hi = Math.ceil(mx / 5) * 5, W = 280, X = x => 10 + (x - lo) / (hi - lo) * (W - 20);
  let s = '<svg class="v108lp" viewBox="0 0 ' + W + ' 90" width="320"><line x1="' + X(mn) + '" y1="30" x2="' + X(q1) + '" y2="30" class="ax"/><line x1="' + X(q3) + '" y1="30" x2="' + X(mx) + '" y2="30" class="ax"/>' +
    '<rect x="' + X(q1) + '" y="14" width="' + (X(q3) - X(q1)) + '" height="32" fill="#d0ebff" stroke="#1f3a68" stroke-width="2.5"/><line x1="' + X(md) + '" y1="14" x2="' + X(md) + '" y2="46" class="ax"/>' +
    [mn, mx].map(x => '<line x1="' + X(x) + '" y1="22" x2="' + X(x) + '" y2="38" class="ax"/>').join('') + '<line x1="10" y1="62" x2="' + (W - 10) + '" y2="62" class="ax"/>';
  for(let t = lo; t <= hi; t += 5) s += '<line x1="' + X(t) + '" y1="58" x2="' + X(t) + '" y2="66" class="ax"/><text x="' + X(t) + '" y="82" text-anchor="middle">' + t + '</text>';
  for(let t = lo; t <= hi; t++) if(t % 5) s += '<line x1="' + X(t) + '" y1="60" x2="' + X(t) + '" y2="64" class="ax" style="stroke-width:1"/>';
  return s + '</svg>';
}
function plots6(){
  const k = rnd(3);
  if(k === 0){ let v; do{ const mn = ri(10, 30); v = [mn, mn + ri(2, 8), 0, 0, 0]; v[2] = v[1] + ri(2, 8); v[3] = v[2] + ri(2, 8); v[4] = v[3] + ri(2, 8); } while(v[4] - v[0] > 30);
    const ask = pick(['median', 'IQR', 'range']), r = ask === 'median' ? v[2] : ask === 'IQR' ? v[3] - v[1] : v[4] - v[0];
    return ch(big('⏱️') + '<div class="cap"><b>Minutes spent on homework</b></div>' + boxSVG(v) + 'What is the <b>' + (ask === 'IQR' ? 'interquartile range (IQR)' : ask) + '</b>?', uniq3(r, [v[2], v[3] - v[1], v[4] - v[0], v[3], r + 1].filter(x => x !== r)), r, 'bp:' + ask + ':' + v.join(','),
      'Read the box plot. What is the ' + (ask === 'IQR' ? 'interquartile range' : ask) + '?', {why:'The box runs from Q1 (' + v[1] + ') to Q3 (' + v[3] + '); the line inside is the median (' + v[2] + '); the whiskers reach the min (' + v[0] + ') and max (' + v[4] + '). IQR = Q3 − Q1.'}); }
  if(k === 1){ const vals = [1, 2, 3, 4, 5, 6]; let cnt; do{ cnt = vals.map(() => ri(0, 4)); } while(cnt.reduce((a, b) => a + b, 0) < 7 || cnt.reduce((a, b) => a + b, 0) % 2 === 0 || cnt.filter(c => c === Math.max(...cnt)).length > 1);
    const all = []; vals.forEach((v, i) => { for(let c = 0; c < cnt[i]; c++) all.push(v); }); const med = all[(all.length - 1) / 2], mx = Math.max(...cnt);
    const mode = vals[cnt.indexOf(mx)], ask = Math.random() < .5 ? 'median' : 'mode', r = ask === 'median' ? med : mode;
    const W = 280, st = 44; let svg = '<svg class="v108lp" viewBox="0 0 ' + W + ' ' + (mx * 18 + 60) + '" width="320">'; const base = mx * 18 + 20;
    svg += '<line x1="10" y1="' + base + '" x2="' + (W - 10) + '" y2="' + base + '" class="ax"/>';
    vals.forEach((v, i) => { const X = 30 + i * st; svg += '<line x1="' + X + '" y1="' + (base - 5) + '" x2="' + X + '" y2="' + (base + 5) + '" class="ax"/><text x="' + X + '" y="' + (base + 20) + '" text-anchor="middle">' + v + '</text>'; for(let c = 0; c < cnt[i]; c++) svg += '<circle cx="' + X + '" cy="' + (base - 12 - c * 18) + '" r="6" fill="#f08c00"/>'; });
    svg += '<text x="' + W / 2 + '" y="' + (base + 38) + '" text-anchor="middle" class="u">pets per family</text></svg>';
    return ch('<div class="v99clkw">' + svg + '</div>What is the <b>' + ask + '</b> number of pets?', uniq3(r, [ask === 'median' ? mode : med, all.length, mx, r + 1, r - 1 > 0 ? r - 1 : r + 2].filter(x => x !== r)), r, 'dp:' + ask + ':' + cnt.join(''),
      'Read the dot plot. What is the ' + ask + '?', {why:ask === 'median' ? 'There are ' + all.length + ' dots; the middle one (number ' + (all.length + 1) / 2 + ') is at ' + med + '.' : 'The tallest stack is at ' + mode + '.'}); }
  let d; do{ d = Array.from({length:5}, () => ri(2, 18)); } while(d.reduce((a, b) => a + b, 0) % 5 || d.reduce((a, m) => a + Math.abs(m - d.reduce((x, y) => x + y, 0) / 5), 0) % 5);
  const mean = d.reduce((a, b) => a + b, 0) / 5, mad = d.reduce((a, m) => a + Math.abs(m - mean), 0) / 5;
  if(!mad) return plots6();
  return ch(big('📏') + 'Data: <b>' + d.join(', ') + '</b> (mean = ' + mean + ')<br>What is the <b>mean absolute deviation</b>?', uniq3(mad, [mad * 5, Math.max(...d) - Math.min(...d), mean, mad + 1]), mad, 'mad:' + d.join(','),
    'What is the mean absolute deviation?', {why:'Find how far each number is from ' + mean + ' (' + d.map(x => Math.abs(x - mean)).join(', ') + '), then average those distances: ' + mad + '.'});
}

const L = (id, skill, gen, sct, lesson) => ({id, skill, n:SHEET_N, sct, v99:1, gen, lesson});
const les = (title, sub, demo, steps, tip) => ({title, sub, demo:'<div class="say">' + demo + '</div>', steps, tip});
const A = [
  L('H6-a', 'GCF and LCM', gcfLcm, 360, les('Factors and multiples', 'Greatest common factor, least common multiple', 'GCF(12, 18) = 6 · LCM(4, 6) = 12 · 12 + 18 = 6 × (2 + 3)', ['GCF: the biggest number that divides both.','LCM: the smallest number both divide into.','Use the GCF to write a sum as a product: 12 + 18 = 6 × (2 + 3).'], 'Sharing into equal groups with nothing left over is a GCF problem; “when will they line up again?” is an LCM problem.')),
  L('H6-b', 'Decimal fluency', decFluency, 390, les('Decimals, fast and exact', 'Add, multiply and divide', '45.6 ÷ 12 = 3.8', ['Add: line up the decimal points.','Multiply: ignore the points, then count decimal places.','Divide by a whole number: the point goes straight up.'], 'Estimate first: 45.6 ÷ 12 is a bit less than 4.'))];
const B = [
  L('H6-c', 'Unit rates', unitRates, 390, les('Unit rates', 'How much for one?', '$6.00 for 4 lb → $1.50 per pound', ['A unit rate tells how much for 1 of something.','Divide: the total by the number of units.','Compare unit rates to find the better buy.'], 'Unit price labels on grocery shelves are unit rates — look for them next time you shop.'))];
const C = [
  L('H6-d', 'Converting units', convert, 330, les('Converting units', 'Multiply to smaller units, divide to bigger ones', '3 ft = 36 in · 90 min = 1.5 h', ['Find how many small units are in one big unit.','Big → small: multiply (more of them).','Small → big: divide (fewer of them).'], 'A ratio table helps: 1 ft : 12 in, 2 ft : 24 in, 3 ft : 36 in.')),
  L('H6-e', 'Negative numbers', negatives, 360, les('Negative numbers', 'Numbers below zero', '−7 < −3 · |−8| = 8', ['Negative numbers are to the left of 0.','Farther left is less, even if the digit looks bigger.','Absolute value is the distance from 0.'], 'Think of a thermometer: −10° is colder than −2°.')),
  L('H6-f', 'Coordinates in four quadrants', quad4, 330, les('Four quadrants', 'Negative coordinates', '(−3, 2) is 3 left and 2 up', ['x tells left (−) or right (+).','y tells down (−) or up (+).','On the same line across, the distance is the difference of the x values.'], 'The quadrants are numbered I to IV counterclockwise, starting top right.'))];
const D = [
  L('H6-g', 'Exponents', exponents, 360, les('Exponents', 'Repeated multiplication', '2⁴ = 2 × 2 × 2 × 2 = 16', ['The small number says how many times to multiply the base.','Order: brackets, exponents, × and ÷, then + and −.','To evaluate, put the value in for the letter.'], '2⁴ is not 2 × 4. Write out the multiplication until it sticks.')),
  L('H6-h', 'Writing expressions', expressions, 390, les('Expressions', 'Words into math', '“3 less than n” → n − 3 · 2(x + 4) = 2x + 8', ['Letters stand for numbers.','“Less than” flips the order: 3 less than n is n − 3.','Equivalent expressions: distribute, and combine like terms.'], 'Test two expressions by putting in the same number: equivalent ones always match.')),
  L('H6-i', 'Equations and inequalities', equations, 390, les('Equations and inequalities', 'Find the value that works', 'x + 7 = 12 → x = 5 · x + 7 > 12 → x > 5', ['Undo the operation: do the opposite to both sides.','Check by putting your answer back in.','An inequality has many answers; ≥ and ≤ include the number.'], 'Think of a balance: whatever you do to one side, do to the other.')),
  L('H6-j', 'Two variables', twoVars, 330, les('Two variables', 'One thing depends on another', 'hours → pay: y = 12x', ['The independent variable is the one you choose or change.','The dependent variable changes because of it.','Find the rule that works for every column in the table.'], 'Say it as a sentence: pay depends on hours, so pay is dependent.')),
  L('H6-k', 'Area of triangles and quadrilaterals', area6, 390, les('Area', 'Cut and rearrange into rectangles', 'triangle = ½ × b × h · parallelogram = b × h', ['Use the height that is straight up (the dashed line), not a slanted side.','A triangle is half a parallelogram.','A trapezoid: average the two parallel sides, times the height.'], 'Cut a paper parallelogram and slide the triangle across: it makes a rectangle.')),
  L('H6-l', 'Surface area and volume', surfVol, 390, les('Surface area and volume', 'Covering vs filling', 'Box 2 × 3 × 4: surface 52 sq units, volume 24 cubic units', ['Surface area covers the outside: add the areas of all the faces.','A net unfolds the shape so you can see every face.','Volume fills the inside: length × width × height, even with fractions.'], 'Wrapping paper is surface area; sand inside the box is volume.')),
  L('H6-m', 'Mean, median, mode and range', stats6, 390, les('Describing data', 'Centre and spread', '2, 4, 4, 7, 8: mean 5, median 4, mode 4, range 6', ['Mean: add and divide by how many.','Median: the middle value in order; mode: the most common.','Range: biggest minus smallest.'], 'A statistical question has many different answers, like “How tall are the kids in my class?”')),
  L('H6-n', 'Dot plots and box plots', plots6, 420, les('Reading data displays', 'Dot plots, box plots, IQR and MAD', 'Box from Q1 to Q3 · IQR = Q3 − Q1', ['On a dot plot, each dot is one data value.','A box plot shows min, Q1, median, Q3, max.','MAD: the average distance of the values from the mean.'], 'A small IQR or MAD means the data are bunched together.'))];
function install(){
  if(MATH.some(l => l.id === 'H6-a')) return;
  const H3 = MATH.find(l => l.id === 'H-3'), H4 = MATH.find(l => l.id === 'H-4');
  if(H3){ H3.skill = 'Percents'; delete H3.build; H3.gen = percents; H3.v99 = 1;
    H3.lesson = les('Percents', 'Out of 100', '25% of 80 = 20 · 15 is 30% of 50', ['Percent means “out of 100”.','Part of a number: multiply by the percent, divide by 100.','Find the whole: find 1% first, then 100%.'], 'Use 10% as a stepping stone: 10% of 80 is 8, so 30% is 24.'); }
  if(H4){ H4.skill = 'Ratios'; delete H4.build; H4.gen = ratios; H4.v99 = 1;
    H4.lesson = les('Ratios', 'Comparing two amounts', '3 cats : 2 dogs = 6 : 4 = 9 : 6', ['Say a ratio in the order the question asks.','Equivalent ratios: multiply both parts by the same number.','A ratio table keeps the pattern going.'], 'Adding the same number to both parts does NOT keep the ratio the same.'); }
  const i2 = MATH.findIndex(l => l.id === 'H-2'); MATH.splice(i2 + 1, 0, ...A);
  const i3 = MATH.findIndex(l => l.id === 'H-3'), i4 = MATH.findIndex(l => l.id === 'H-4');
  const h4 = MATH.splice(i4, 1)[0]; MATH.splice(MATH.findIndex(l => l.id === 'H6-b') + 1, 0, h4, ...B);
  const h3 = MATH.splice(MATH.findIndex(l => l.id === 'H-3'), 1)[0]; MATH.splice(MATH.findIndex(l => l.id === 'H6-c') + 1, 0, h3, ...C, ...D);
  MATH_BAND.H6 = 6;
}
install();
const S1 = ['H-1','H-2','H6-a','H6-b','H-4','H6-c','H-3','H6-d','H6-e','H6-f'], S2 = D.map(l => l.id);
const N1 = '6th grade: ratios, rates, percents and negative numbers', N2 = 'More 6th grade: expressions, equations, area and statistics';
const is110 = initStages;
window.initStages = initStages = function(){
  is110();
  try{
    const all = S1.concat(S2);
    MATH_STAGES.forEach(st => { st.ids = st.ids.filter(id => !all.includes(id)); });
    for(let k = MATH_STAGES.length - 1; k >= 0; k--) if(!MATH_STAGES[k].ids.length) MATH_STAGES.splice(k, 1);
    const k = MATH_STAGES.findIndex(st => st.ids.includes('G5-v'));
    if(!MATH_STAGES.some(st => st.name === N1)) MATH_STAGES.splice(k >= 0 ? k + 1 : MATH_STAGES.length, 0, {name:N1, ids:S1.slice()}, {name:N2, ids:S2.slice()});
  }catch(e){}
};
try{ initStages(); }catch(e){}
window.V110_MATH = A.concat(B, C, D);
})();

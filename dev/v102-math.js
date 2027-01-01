/* =====================================================================
   V10.2 — 4th-grade math filled in (CCSS 4), Kumon practice + Singapore pictures:
   F-2a place value to 1,000,000 and rounding · F-2b factors, multiples, prime and composite ·
   F-6a long division 3-digit ÷ 1-digit · F-6b remainders in word problems ·
   G-1a compare fractions with different denominators · G-2a mixed numbers · G-2c fraction × whole number ·
   G-3a decimals and fractions · G-4a angles · G-4b lines, shapes and symmetry · G-4c measurement conversions ·
   G-4d area and perimeter formulas
   ===================================================================== */
(function(){
'use strict';
const ch = (q, opts, right, key, say, extra) => { const o = opts.map(String), a = o.indexOf(String(right));
  return Object.assign({kind:'choice', v99:1, q, opts:o, a, key, say: say || '', spkLabel:'Hear it', audioRate:0.9}, extra || {}); };
const pick3 = (a, cands) => { const s = [a]; cands.forEach(v => { if(s.length < 3 && v >= 0 && !s.includes(v)) s.push(v); });
  let k = 1; while(s.length < 3){ const v = a + (k % 2 ? k : -k); if(v >= 0 && !s.includes(v)) s.push(v); k++; } return shuffle(s); };
const big = s => '<div class="ln-big">' + s + '</div>';
const frac = (n, d) => '<span class="v99f"><i>' + n + '</i><i>' + d + '</i></span>';
const mixed = (w, n, d) => '<span class="v99mx">' + (w ? '<b>' + w + '</b>' : '') + (n ? frac(n, d) : '') + '</span>';
const fmt = n => n.toLocaleString('en-US');
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const NAMES = ['Mia','Leo','Ana','Sam','Priya','Omar','Zoe','Kai','Nora','Dev','Ella','Ben'];

/* ---------- F-2a place value and rounding to 1,000,000 ---------- */
function placeValue(){
  const n = 10000 + rnd(990000), s = String(n), k = rnd(3);
  if(k === 0){
    const names = ['ones','tens','hundreds','thousands','ten thousands','hundred thousands'], pos = 1 + rnd(s.length - 1), d = +s[s.length - 1 - pos];
    if(d === 0) return placeValue();
    const val = d * Math.pow(10, pos);
    return ch(big(fmt(n)) + 'What is the value of the digit <b>' + d + '</b> in the ' + names[pos] + ' place?', pick3(val, [d, val * 10, val / 10]).map(fmt), fmt(val), 'pv:' + n + ':' + pos, 'What is the value of the digit ' + d + ' in the ' + names[pos] + ' place?');
  }
  if(k === 1){
    const to = pick([1000, 10000, 100000].filter(t => t < n)), r = Math.round(n / to) * to, lo = Math.floor(n / to) * to, other = r === lo ? lo + to : lo;
    if(n % to === 0) return placeValue();
    const word = {1000:'thousand', 10000:'ten thousand', 100000:'hundred thousand'}[to];
    return ch(big(fmt(n)) + 'Round to the nearest ' + word + '.', pick3(r, [other, r === lo ? r + 2 * to : r - 2 * to]).map(fmt), fmt(r), 'rn:' + n + ':' + to, 'Round ' + fmt(n) + ' to the nearest ' + word + '.');
  }
  let m = n + (rnd(2) ? 1 : -1) * Math.pow(10, rnd(4)) * (1 + rnd(9)); if(m === n || m < 1000) m = n + 1000;
  const sym = n > m ? '>' : '<';
  return ch(big(fmt(n) + ' &nbsp;▢&nbsp; ' + fmt(m)) + 'Which sign goes in the box?', ['&gt;', '&lt;', '='], sym === '>' ? '&gt;' : '&lt;', 'cmp:' + n + ':' + m, 'Compare ' + fmt(n) + ' and ' + fmt(m) + '. Which sign goes in the box?');
}
/* ---------- F-2b factors, multiples, prime and composite ---------- */
const factors = n => { const f = []; for(let k = 1; k <= n; k++) if(n % k === 0) f.push(k); return f; };
function factorsQ(){
  const k = rnd(4);
  if(k === 0){ const n = pick([12, 16, 18, 20, 24, 28, 30, 36, 40, 42, 48]), f = factors(n), yes = pick(f.filter(x => x > 1 && x < n)), no = f.length;
    const nots = []; for(let x = 2; x < n; x++) if(n % x) nots.push(x);
    const o = shuffle([yes].concat(sample(nots, 2)));
    return ch(big(n) + 'Which number is a factor of ' + n + '?', o, yes, 'fa:' + n + ':' + yes, 'Which number is a factor of ' + n + '?'); }
  if(k === 1){ const m = 3 + rnd(7), yes = m * (3 + rnd(8)); const o = shuffle([yes, yes + 1 + rnd(m - 1), yes - 1 - rnd(m - 1)]);
    return ch(big(m) + 'Which number is a multiple of ' + m + '?', o, yes, 'mu:' + m + ':' + yes, 'Which number is a multiple of ' + m + '?'); }
  if(k === 2){ const P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47], C = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 21, 22, 25, 27, 33, 35, 39, 49, 51];
    const isP = Math.random() < .5, n = pick(isP ? P : C);
    return ch(big(n) + 'Is ' + n + ' prime or composite?', ['prime', 'composite'], isP ? 'prime' : 'composite', 'pc:' + n, 'Is ' + n + ' prime or composite?',
      {why:isP ? n + ' has exactly two factors: 1 and ' + n + '.' : n + ' has more than two factors, for example ' + factors(n).slice(1, -1).join(', ') + '.'}); }
  const n = pick([12, 16, 18, 20, 24, 30, 36]), f = factors(n).length;
  return ch(big(n) + 'How many factors does ' + n + ' have? (Count 1 and ' + n + ' too.)', pick3(f, [f - 2, f + 1, f - 1]), f, 'nf:' + n, 'How many factors does ' + n + ' have?');
}
/* ---------- F-6a long division 3-digit ÷ 1-digit ---------- */
function longDiv(){ const b = 2 + rnd(8), lo = Math.max(12, Math.ceil(100 / b)), q = lo + rnd(Math.floor(999 / b) - lo + 1); const it = mkNum(b * q, b, '÷'); it.v99 = 1; return it; }
/* ---------- F-6b remainders in word problems ---------- */
function remainders(){
  const k = rnd(4), who = pick(NAMES);
  if(k === 0){ const b = 3 + rnd(6), q = 3 + rnd(8), r = 1 + rnd(b - 1), n = b * q + r;
    return ch(big(n + ' ÷ ' + b + ' = ?'), [q + ' R' + r, q + ' R' + (r + 1 < b ? r + 1 : r - 1), (q + 1) + ' R' + r], q + ' R' + r, 'rm:' + n + ':' + b, 'What is ' + n + ' divided by ' + b + '?'); }
  const per = 4 + rnd(5), q = 3 + rnd(6), r = 1 + rnd(per - 1), n = per * q + r;
  if(k === 1) return ch(big(n + ' ÷ ' + per) + n + ' students go on a trip. Each van holds ' + per + ' students. How many vans are needed?', pick3(q + 1, [q, r, q + r]), q + 1, 'rv:' + n + ':' + per, n + ' students go on a trip. Each van holds ' + per + '. How many vans are needed?', {why:'The leftover students still need a van, so round up.'});
  if(k === 2) return ch(big(n + ' ÷ ' + per) + who + ' has ' + n + ' beads and makes bracelets with ' + per + ' beads each. How many whole bracelets can be made?', pick3(q, [q + 1, r, n - per]), q, 'rb:' + n + ':' + per, who + ' has ' + n + ' beads. Each bracelet uses ' + per + '. How many whole bracelets?', {why:'A bracelet needs all ' + per + ' beads, so the leftover beads do not make one.'});
  return ch(big(n + ' ÷ ' + per) + who + ' shares ' + n + ' stickers equally among ' + per + ' friends. How many stickers are left over?', pick3(r, [q, per - r, r + 1]), r, 'rl:' + n + ':' + per, who + ' shares ' + n + ' stickers equally among ' + per + ' friends. How many are left over?');
}
/* ---------- G-1a compare fractions with different denominators ---------- */
function compareUnlike(){
  let a, b, c, d; do{ b = pick([3, 4, 5, 6, 8, 10, 12]); d = pick([2, 3, 4, 5, 6, 8, 10, 12].filter(x => x !== b)); a = 1 + rnd(b - 1); c = 1 + rnd(d - 1); } while(gcd(a, b) !== 1 || gcd(c, d) !== 1);
  const v = a * d - c * b, sym = v > 0 ? '&gt; greater than' : v < 0 ? '&lt; less than' : '= equal';
  return ch('<div class="ln-big">' + frac(a, b) + ' &nbsp;▢&nbsp; ' + frac(c, d) + '</div>Which sign goes in the box?', ['&gt; greater than', '&lt; less than', '= equal'], sym, 'cu:' + a + '/' + b + ':' + c + '/' + d,
    a + ' over ' + b + ' compared with ' + c + ' over ' + d + '. Which sign goes in the box?', {why:'Make the bottoms the same: ' + a + '/' + b + ' = ' + (a * d) + '/' + (b * d) + ' and ' + c + '/' + d + ' = ' + (c * b) + '/' + (b * d) + '. Or compare each with ½.'});
}
/* ---------- G-2a mixed numbers and improper fractions ---------- */
function mixedQ(){
  const d = pick([2, 3, 4, 5, 6, 8]), w = 1 + rnd(4), n = 1 + rnd(d - 1), imp = w * d + n;
  if(Math.random() < .5){
    const o = shuffle([[w, n], [w + 1, n], [w, Math.max(1, (n + 1) % d || 1)]].filter((x, i, arr) => arr.findIndex(y => y[0] === x[0] && y[1] === x[1]) === i));
    while(o.length < 3) o.push([w - 1 > 0 ? w - 1 : w + 2, n]);
    const key = 'mx1:' + imp + '/' + d, right = w + ' ' + n + '/' + d;
    return {kind:'choice', v99:1, q:'<div class="ln-big">' + frac(imp, d) + ' = ?</div>Write it as a mixed number.', opts:o.map(x => mixed(x[0], x[1], d)), a:o.findIndex(x => x[0] === w && x[1] === n), key, say:imp + ' over ' + d + '. Write it as a mixed number.', spkLabel:'Hear it', audioRate:0.9};
  }
  const cands = [imp, w + n, w * n + d, imp + d].filter((x, i, arr) => arr.indexOf(x) === i).slice(0, 3);
  const o = shuffle(cands);
  return {kind:'choice', v99:1, q:'<div class="ln-big">' + mixed(w, n, d) + ' = ?</div>Write it as a fraction.', opts:o.map(x => frac(x, d)), a:o.indexOf(imp), key:'mx2:' + w + ' ' + n + '/' + d, say:w + ' and ' + n + ' over ' + d + '. Write it as a fraction.', spkLabel:'Hear it', audioRate:0.9};
}
/* ---------- G-2c fraction × whole number ---------- */
function fracTimes(){
  const d = pick([3, 4, 5, 6, 8, 10]), n = 1 + rnd(d - 1), w = 2 + rnd(5), top = n * w;
  const cands = [[top, d], [top, d * w], [n + w, d]].filter((x, i, arr) => arr.findIndex(y => y[0] === x[0] && y[1] === x[1]) === i);
  while(cands.length < 3) cands.push([top + 1, d]);
  const o = shuffle(cands);
  return {kind:'choice', v99:1, q:'<div class="ln-big">' + w + ' × ' + frac(n, d) + ' = ?</div>' + '<div class="v99fbs">' + Array.from({length:Math.min(w, 4)}, () => '<span class="v99fb">' + Array.from({length:d}, (_, k) => '<i' + (k < n ? ' class="on"' : '') + '></i>').join('') + '</span>').join('') + (w > 4 ? '<div class="cap">… ' + w + ' groups in all</div>' : '') + '</div>',
    opts:o.map(x => frac(x[0], x[1])), a:o.findIndex(x => x[0] === top && x[1] === d), key:'fw:' + w + 'x' + n + '/' + d, say:w + ' times ' + n + ' over ' + d + '.', spkLabel:'Hear it', audioRate:0.9,
    why:w + ' groups of ' + n + '/' + d + ' is ' + top + ' pieces of size 1/' + d + '. The bottom number stays ' + d + '.'};
}
/* ---------- G-3a decimals and fractions ---------- */
function decFrac(){
  const k = rnd(3);
  if(k === 0){ const t = 1 + rnd(9), right = '0.' + t; const o = shuffle([right, '0.0' + t, t + '.0']);
    return {kind:'choice', v99:1, q:'<div class="ln-big">' + frac(t, 10) + ' = ?</div>Write it as a decimal.', opts:o, a:o.indexOf(right), key:'df1:' + t, say:t + ' tenths as a decimal.', spkLabel:'Hear it', audioRate:0.9}; }
  if(k === 1){ const h = 11 + rnd(88); if(h % 10 === 0) return decFrac(); const right = (h / 100).toFixed(2); const o = shuffle([right, (h / 10).toFixed(1), '0.0' + (h % 10)]);
    return {kind:'choice', v99:1, q:'<div class="ln-big">' + frac(h, 100) + ' = ?</div>Write it as a decimal.', opts:o, a:o.indexOf(right), key:'df2:' + h, say:h + ' hundredths as a decimal.', spkLabel:'Hear it', audioRate:0.9}; }
  const t = 1 + rnd(9); const o = shuffle([[t * 10, 100], [t, 100], [t * 10, 10]]);
  return {kind:'choice', v99:1, q:'<div class="ln-big">' + frac(t, 10) + ' = ?</div>Which fraction is equal? (tenths as hundredths)', opts:o.map(x => frac(x[0], x[1])), a:o.findIndex(x => x[0] === t * 10 && x[1] === 100), key:'df3:' + t, say:t + ' tenths equals how many hundredths?', spkLabel:'Hear it', audioRate:0.9};
}
/* ---------- G-4a angles ---------- */
function angleSvg(deg, withProt){
  const c = [110, 110], R = 90, rad = x => x * Math.PI / 180, end = a => [c[0] + R * Math.cos(rad(-a)), c[1] + R * Math.sin(rad(-a))];
  let s = '<svg class="v99ang" viewBox="-8 -8 236 144" width="320" style="max-width:92vw">';
  if(withProt){ s += '<path d="M20 110 A90 90 0 0 1 200 110" class="pr"/>';
    for(let k = 0; k <= 180; k += 10){ const [x1, y1] = [c[0] + 90 * Math.cos(rad(-k)), c[1] + 90 * Math.sin(rad(-k))], [x2, y2] = [c[0] + (k % 30 ? 82 : 76) * Math.cos(rad(-k)), c[1] + (k % 30 ? 82 : 76) * Math.sin(rad(-k))];
      s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="tk"/>' + (k % 30 ? '' : '<text x="' + (c[0] + 103 * Math.cos(rad(-k))) + '" y="' + (c[1] + 103 * Math.sin(rad(-k)) + 4) + '" text-anchor="middle">' + k + '</text>'); } }
  const [x, y] = end(deg);
  s += '<line x1="' + c[0] + '" y1="' + c[1] + '" x2="200" y2="110" class="ray"/><line x1="' + c[0] + '" y1="' + c[1] + '" x2="' + x + '" y2="' + y + '" class="ray"/><circle cx="110" cy="110" r="4"/></svg>';
  return s;
}
function angles(){
  if(Math.random() < .5){
    const deg = pick([20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160]);
    return ch('<div class="v99clkw">' + angleSvg(deg, true) + '</div>What is the measure of the angle?', pick3(deg, [180 - deg, deg + 10, deg - 10]).map(v => v + '°'), deg + '°', 'an1:' + deg, 'What is the measure of the angle?',
      {why:'Start at 0 on the side where the bottom ray lies, then read where the other ray crosses.'});
  }
  const deg = pick([25, 40, 60, 75, 90, 90, 110, 135, 150, 170]), type = deg < 90 ? 'acute' : deg === 90 ? 'right' : 'obtuse';
  return ch('<div class="v99clkw">' + angleSvg(deg, false) + '</div>What kind of angle is this?', ['acute', 'right', 'obtuse'], type, 'an2:' + deg, 'What kind of angle is this?',
    {why:'Acute is less than a right angle (90°), obtuse is more than 90° but less than 180°.'});
}
/* ---------- G-4b lines, shapes and symmetry ---------- */
function linesQ(){
  const k = rnd(3);
  if(k === 0){ const S = {parallel:'<line x1="10" y1="30" x2="110" y2="30"/><line x1="10" y1="70" x2="110" y2="70"/>', perpendicular:'<line x1="60" y1="10" x2="60" y2="90"/><line x1="10" y1="50" x2="110" y2="50"/>', intersecting:'<line x1="10" y1="20" x2="110" y2="80"/><line x1="10" y1="70" x2="110" y2="40"/>'};
    const t = pick(Object.keys(S)), o = shuffle(Object.keys(S));
    const label = t === 'intersecting' ? 'lines that cross but are not perpendicular' : t + ' lines';
    return {kind:'pic', v99:1, q:'Tap the ' + label + '.<div class="cap">' + {parallel:'Parallel lines never meet.', perpendicular:'Perpendicular lines meet at a right angle.', intersecting:'These lines cross, but not at a right angle.'}[t] + '</div>',
      opts:o.map(n => '<svg viewBox="0 0 120 100" class="v99ln2">' + S[n] + '</svg>'), a:o.indexOf(t), key:'ln:' + t + rnd(9), say:'Tap the ' + label + '.', spkLabel:'Hear it', mode:'story', audioRate:0.9}; }
  if(k === 1){ const Sh = [['a square', 4], ['a rectangle (not a square)', 2], ['an equilateral triangle', 3], ['a regular hexagon', 6], ['the letter A', 1], ['the letter H', 2]];
    const s = pick(Sh); return ch(big('⟷ ↕') + 'How many lines of symmetry does ' + s[0] + ' have?', pick3(s[1], [s[1] + 2, s[1] - 1 > 0 ? s[1] - 1 : s[1] + 1, s[1] * 2]), s[1], 'sy:' + s[0], 'How many lines of symmetry does ' + s[0] + ' have?'); }
  const T = [['A triangle with one right angle is a…','right triangle','acute triangle','obtuse triangle'],['A triangle with all angles smaller than a right angle is a…','acute triangle','right triangle','obtuse triangle'],
    ['A quadrilateral with two pairs of parallel sides is a…','parallelogram','trapezoid','triangle'],['Two lines that meet at a right angle are…','perpendicular','parallel','curved']];
  const t = pick(T); return ch(t[0], shuffle(t.slice(1)), t[1], 'lnq:' + t[0].slice(0, 20), t[0].replace('…', ' what?'));
}
/* ---------- G-4c measurement conversions ---------- */
function convert(){
  const C = [['feet','inches',12],['yards','feet',3],['hours','minutes',60],['minutes','seconds',60],['kilograms','grams',1000],['liters','milliliters',1000],['meters','centimeters',100],['pounds','ounces',16],['gallons','quarts',4]];
  const c = pick(C), n = 2 + rnd(c[2] >= 100 ? 8 : 9), ans = n * c[2];
  if(Math.random() < .7)
    return ch(big(n + ' ' + c[0] + ' = ▢ ' + c[1]) + '1 ' + (c[0] === 'feet' ? 'foot' : c[0].replace(/s$/, '')) + ' = ' + fmt(c[2]) + ' ' + c[1] + '. How many ' + c[1] + ' in ' + n + ' ' + c[0] + '?', pick3(ans, [n + c[2], Math.round(ans / 10), ans + c[2]]).map(fmt), fmt(ans), 'cv:' + c[0] + n, 'How many ' + c[1] + ' are in ' + n + ' ' + c[0] + '?',
      {why:'Bigger unit to smaller unit: multiply by ' + c[2] + '.'});
  const m = 1 + rnd(c[2] - 1), tot = n * c[2] + m;
  const SING = {feet:'foot', inches:'inch'}, unit1 = m === 1 ? (SING[c[1]] || c[1].replace(/s$/, '')) : c[1];
  return ch(big(n + ' ' + c[0] + ' ' + m + ' ' + unit1) + 'How many ' + c[1] + ' is that in all?', pick3(tot, [n + m, n * c[2], tot + c[2]]).map(fmt), fmt(tot), 'cv2:' + c[0] + n + m, 'How many ' + c[1] + ' is ' + n + ' ' + c[0] + ' and ' + m + ' ' + c[1] + '?');
}
/* ---------- G-4d area and perimeter formulas ---------- */
function areaFormula(){
  let w, h; do{ w = 6 + rnd(19); h = 3 + rnd(12); } while(w * h === 2 * (w + h) || w <= h);   /* length is the longer side */
  const A = w * h, P = 2 * (w + h), k = rnd(4), u = pick(['m', 'ft', 'cm']);
  if(k === 0) return ch(big('length ' + w + ' ' + u + ', width ' + h + ' ' + u) + 'A rectangular garden is ' + w + ' ' + u + ' long and ' + h + ' ' + u + ' wide. What is its area?', shuffle([A + ' sq ' + u, P + ' sq ' + u, (w + h) + ' sq ' + u]), A + ' sq ' + u, 'af1:' + w + 'x' + h, 'What is the area of a rectangle ' + w + ' by ' + h + '?');
  if(k === 1) return ch(big('length ' + w + ' ' + u + ', width ' + h + ' ' + u) + 'What is the perimeter of this rectangle?', shuffle([P + ' ' + u, A + ' ' + u, (w + h) + ' ' + u]), P + ' ' + u, 'af2:' + w + 'x' + h, 'What is the perimeter of a rectangle ' + w + ' by ' + h + '?');
  if(k === 2) return ch(big('Area ' + A + ' sq ' + u + ' · length ' + w + ' ' + u) + 'A rug has an area of ' + A + ' square ' + u + ' and a length of ' + w + ' ' + u + '. How wide is it?', pick3(h, [A - w, h + 1, Math.round(A / 2)]).map(v => v + ' ' + u), h + ' ' + u, 'af3:' + w + 'x' + h, 'The area is ' + A + ' and the length is ' + w + '. How wide?');
  return ch(big('Perimeter ' + P + ' ' + u + ' · length ' + w + ' ' + u) + 'A rectangle has a perimeter of ' + P + ' ' + u + ' and a length of ' + w + ' ' + u + '. How wide is it?', pick3(h, [P - w, P - 2 * w, h + 2]).map(v => v + ' ' + u), h + ' ' + u, 'af4:' + w + 'x' + h, 'The perimeter is ' + P + ' and the length is ' + w + '. How wide?');
}

const L = (id, skill, gen, sct, lesson) => ({id, skill, n:SHEET_N, sct, v99:1, gen, lesson});
const les = (title, sub, demo, steps, tip) => ({title, sub, demo:'<div class="say">' + demo + '</div>', steps, tip});
const NEW = {
  'F-2':[L('F-2a', 'Place value and rounding to a million', placeValue, 330, les('Big numbers', 'Each place is 10 times the one to its right', '4<b>7</b>2,158 → the 7 is worth 70,000', ['Name the places from the right: ones, tens, hundreds, thousands…','A digit’s value is the digit times its place.','To round, look at the digit just to the right.'], 'Read big numbers aloud with commas: "472 thousand, 158." Each comma is a new family of three.')),
          L('F-2b', 'Factors, multiples, prime and composite', factorsQ, 330, les('Factors and multiples', 'Which numbers go in evenly?', 'factors of 12: 1, 2, 3, 4, 6, 12', ['A factor divides a number with nothing left over.','A multiple is the number times 1, 2, 3, …','Prime: exactly two factors. Composite: more than two.'], 'Build rectangles from 12 tiles: 1×12, 2×6, 3×4. Each rectangle gives a factor pair.'))],
  'F-6':[L('F-6a', 'Long division: 3-digit ÷ 1-digit', longDiv, 420, les('Longer division', 'Same steps, one more digit', '738 ÷ 6 = 123', ['Divide the first digit (or two).','Multiply, subtract, bring down.','Repeat until every digit is used.'], 'Check each answer by multiplying back: 123 × 6 = 738.')),
          L('F-6b', 'Remainders in word problems', remainders, 390, les('What does the remainder mean?', 'Round up, drop it, or report it', '30 ÷ 4 = 7 R2', ['Divide and find the remainder.','Read the question: vans needed? Round up.','Whole bracelets? Drop the remainder. Left over? The remainder is the answer.'], 'The same division can have three different answers depending on the question. That is the whole point of this step.'))],
  'G-1':[L('G-1a', 'Compare fractions with different denominators', compareUnlike, 360, les('Compare unlike fractions', 'Make the pieces the same size, or use ½', '2⁄3 ▢ 3⁄5 → 10⁄15 &gt; 9⁄15', ['Is each fraction more or less than ½? That may be enough.','If not, rename both with the same bottom number.','Compare the tops.'], 'Fraction bars drawn one under the other make this visible.'))],
  'G-2':[L('G-2a', 'Mixed numbers and fractions', mixedQ, 360, les('Mixed numbers', 'Wholes and parts', '11⁄4 = 2 3⁄4', ['How many wholes fit? Divide the top by the bottom.','The leftover is the fraction part.','Going back: wholes × bottom + top.'], 'Draw circles cut into fourths and shade 11 pieces: two whole circles and three more.')),
          L('G-2c', 'Fraction × whole number', fracTimes, 330, les('Groups of a fraction', '3 × 2⁄5 is 3 groups of 2 fifths', '3 × 2⁄5 = 6⁄5', ['Multiply the top by the whole number.','Keep the bottom: the pieces are still fifths.','Change to a mixed number if it is more than 1.'], 'Say it in pieces: "3 groups of 2 fifths is 6 fifths." The bottom never changes.'))],
  'G-3':[L('G-3a', 'Decimals and fractions', decFrac, 330, les('Decimals are fractions', 'Tenths and hundredths', '7⁄10 = 0.7 = 70⁄100', ['One place after the point is tenths.','Two places is hundredths.','Tenths can be renamed as hundredths: times 10 on top and bottom.'], 'Money helps: 0.70 dollars is 70 cents, 70 hundredths of a dollar.'))],
  'G-4':[L('G-4a', 'Angles', angles, 330, les('Angles', 'Measured in degrees', 'right angle = 90°', ['Acute: less than 90°. Right: exactly 90°. Obtuse: more than 90°.','On a protractor, start at 0 on the bottom ray.','Read where the other ray crosses the scale.'], 'Use the corner of a piece of paper as a right-angle checker.')),
          L('G-4b', 'Lines, triangles and symmetry', linesQ, 330, les('Lines and symmetry', 'Parallel, perpendicular, symmetry', '= parallel &nbsp; ⊥ perpendicular', ['Parallel lines never meet.','Perpendicular lines meet at a right angle.','A line of symmetry folds a shape into matching halves.'], 'Fold paper shapes to find lines of symmetry.')),
          L('G-4c', 'Measurement conversions', convert, 330, les('Changing units', 'Big unit to small unit: multiply', '3 feet = 36 inches', ['Know the fact: 1 foot = 12 inches.','Big to small: multiply.','With extra small units, add them at the end.'], 'Keep a conversion card on the fridge: 12 in, 3 ft, 60 min, 1000 g, 1000 mL, 100 cm, 16 oz, 4 qt.')),
          L('G-4d', 'Area and perimeter formulas', areaFormula, 360, les('Area and perimeter formulas', 'A = length × width, P = 2 × (length + width)', '12 × 5 → area 60 sq m · perimeter 34 m', ['Area: multiply length by width.','Perimeter: add length and width, then double.','Missing side? Work backward: divide the area, or halve the perimeter and subtract.'], 'Always write the unit: square units for area, plain units for perimeter.'))]
};
function install(){
  if(MATH.some(l => l.id === 'F-2a')) return;
  Object.keys(NEW).forEach(after => { const i = MATH.findIndex(l => l.id === after); if(i >= 0) MATH.splice(i + 1, 0, ...NEW[after]); });
}
install();
window.V102_MATH = [].concat(...Object.values(NEW));
/* 4th-grade geometry and measurement come before order of operations (5th grade) and are a stage of their own */
(function(){
  const g = ['G-4a','G-4b','G-4c','G-4d'].map(id => MATH.find(l => l.id === id)).filter(Boolean);
  g.forEach(l => MATH.splice(MATH.indexOf(l), 1));
  const i4 = MATH.findIndex(l => l.id === 'G-4'); if(i4 >= 0) MATH.splice(i4, 0, ...g);
})();
try{ MATH_BAND.G = 4.5; }catch(e){}
const G4 = ['G-4a','G-4b','G-4c','G-4d'];
const is102 = initStages;
window.initStages = initStages = function(){
  is102();
  try{
    const k = MATH_STAGES.findIndex(st => st.ids.some(id => G4.includes(id))); if(k < 0) return;
    const st = MATH_STAGES[k]; if(st.ids.every(id => G4.includes(id))) return;
    const before = st.ids.slice(0, st.ids.indexOf('G-4a')), after = st.ids.filter(id => !G4.includes(id) && !before.includes(id));
    const parts = [{name:st.name, ids:before}, {name:'Geometry and measurement', ids:G4.slice()}, {name:'Order of operations', ids:after}].filter(p => p.ids.length);
    MATH_STAGES.splice(k, 1, ...parts);
  }catch(e){}
};
try{ initStages(); }catch(e){}
/* a stage test that was already passed before new steps were added is not taken again */
const finish102 = finish;
window.finish = finish = function(){
  const lv = sheet && sheet.level, sub = sheet && sheet.subject;
  const r = finish102.apply(this, arguments);
  try{
    const due = me && me.testDue && me.testDue[sub], stg = due && stagesFor(sub).find(st => st.name === due);
    /* no test for an already-passed stage, or for a stage of just one step (mastering it already proved it) */
    if(due && ((me.badges || []).some(b => b.subject === sub && b.stage === due) || (stg && stg.ids.length === 1))){
      delete me.testDue[sub];
      const list = ladder(sub), i = list.findIndex(l => l.id === lv);
      if(i >= 0 && i < list.length - 1 && me[sub] === lv) me[sub] = list[i + 1].id;
      save();
      const m = document.getElementById('rMsg'); if(m) m.textContent = m.textContent.replace(/A mixed stage test[^.]*\./, 'Stage test already passed — on to ' + me[sub] + '.');
    }
  }catch(e){}
  return r;
};
})();

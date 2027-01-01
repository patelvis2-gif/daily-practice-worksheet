/* =====================================================================
   V9.9 — 3rd-grade math, part 1 (Kumon practice + Singapore pictures)
   After D-5 (÷4):   D-5a ÷6 · D-5b ÷7 · D-5c ÷8 · D-5d ÷9   (then D-6 all division mixed)
   After D-6:        D-7a rounding to 10 and 100 · D-7b area by counting squares · D-7c area = rows × columns ·
                     D-7d perimeter · D-7e area or perimeter? · D-7f unit fractions on a number line ·
                     D-7g elapsed time · D-7h two-step word problems with a bar model
   Wrong answers come from real mistakes (area vs perimeter, rounding the wrong way, counting the
   start of a time span, adding instead of multiplying).
   ===================================================================== */
(function(){
'use strict';
const uniq = (a, cands, n) => { const s = [a]; cands.forEach(v => { if(s.length < n && v !== a && !s.includes(v) && v >= 0) s.push(v); });
  let k = 1; while(s.length < n){ const v = a + (k % 2 ? 1 : -1) * Math.ceil(k / 2); if(v >= 0 && !s.includes(v)) s.push(v); k++; } return shuffle(s); };
const ch = (q, optsVals, ansVal, key, say, extra) => {
  const o = optsVals.map(String), a = o.indexOf(String(ansVal));
  return Object.assign({kind:'choice', v99:1, q, opts:o, a, key, say: say || '', spkLabel:'Hear it', audioRate:0.88}, extra || {});
};
const big = s => '<div class="ln-big">' + s + '</div>';

/* a w × h grid of squares (area) or an outlined rectangle with side labels (perimeter) */
const NAMES = ['Mia','Leo','Ana','Sam','Priya','Omar','Zoe','Kai','Nora','Dev','Ella','Ben'];
/* a w × h grid of squares (area), or an outlined rectangle with its side lengths (labels = 'both' | 'one') */
function grid(w, h, labels, unit){
  const u = Math.min(30, Math.floor(240 / Math.max(w, h))), W = w * u, Hh = h * u, U = unit || 'cm';
  const padR = labels ? 90 : 60;
  let s = '<svg class="v99g" viewBox="' + (labels ? -30 : -30) + ' -26 ' + (W + padR) + ' ' + (Hh + 52) + '" width="' + Math.min(330, W + padR) + '">';
  if(!labels){
    for(let y = 0; y < h; y++) for(let x = 0; x < w; x++) s += '<rect x="' + x * u + '" y="' + y * u + '" width="' + u + '" height="' + u + '" class="sq"/>';
  } else {
    s += '<rect x="0" y="0" width="' + W + '" height="' + Hh + '" class="out"/>';
    s += '<text x="' + W / 2 + '" y="-8" text-anchor="middle">' + (labels === 'noTop' ? '?' : w + ' ' + U) + '</text>';
    s += '<text x="' + (W + 6) + '" y="' + (Hh / 2 + 5) + '">' + h + ' ' + U + '</text>';
  }
  return s + '</svg>';
}
/* an L shape made of two rectangles, drawn as squares */
function lShape(w1, h1, w2, h2){
  const u = Math.max(24, Math.floor(170 / Math.max(w1, w2))), W = Math.max(w1, w2) * u, Hh = (h1 + h2) * u;
  let s = '<svg class="v99g" viewBox="-10 -10 ' + (W + 20) + ' ' + (Hh + 20) + '" width="' + Math.min(300, W + 20) + '">';
  for(let y = 0; y < h1; y++) for(let x = 0; x < w1; x++) s += '<rect x="' + x * u + '" y="' + y * u + '" width="' + u + '" height="' + u + '" class="sq"/>';
  for(let y = 0; y < h2; y++) for(let x = 0; x < w2; x++) s += '<rect x="' + x * u + '" y="' + (h1 + y) * u + '" width="' + u + '" height="' + u + '" class="sq b"/>';
  return s + '</svg>';
}
function numberLine(den, mark, showEnds){
  const W = 280;
  let s = '<svg class="v99nl" viewBox="-14 -30 ' + (W + 28) + ' 70" width="100%">';
  s += '<line x1="0" y1="10" x2="' + W + '" y2="10"/>';
  for(let k = 0; k <= den; k++){
    const x = k * W / den;
    s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="20"/>';
    if(k === 0 || k === den) s += '<text x="' + x + '" y="38" text-anchor="middle">' + (k / den) + '</text>';
  }
  s += '<circle cx="' + (mark * W / den) + '" cy="10" r="7" class="pt"/>';
  return s + '</svg>';
}
const clock = (h, m) => h + ':' + String(m).padStart(2, '0');
const h12 = h => ((h - 1) % 12 + 12) % 12 + 1;
const frac = (n, d) => '<span class="v99f"><i>' + n + '</i><i>' + d + '</i></span>';

/* ---------- division ÷6 to ÷9: facts, plus missing factors and short stories (3.OA.3–4) ---------- */
const DIV = [6, 7, 8, 9].map((n, k) => {
  const L0 = divLevel('D-5' + 'abcd'[k], n, 185 + k * 5), g0 = L0.gen;
  L0.gen = function(){
    const r = Math.random(), q = 2 + rnd(9);
    if(r < .15) return ch(big('▢ × ' + n + ' = ' + q * n) + 'What number goes in the box?', uniq(q, [q + 1, q - 1, q * n - n], 3), q, 'mf:' + q + 'x' + n, 'What times ' + n + ' makes ' + q * n + '?');
    if(r < .25){ const who = pick(NAMES), thing = pick(['stickers','cards','marbles','grapes','beads']);
      return ch(big(q * n + ' ÷ ' + n + ' = ?') + who + ' shares ' + q * n + ' ' + thing + ' equally among ' + n + ' friends. How many does each friend get?', uniq(q, [q * n - n, q + n, q + 1], 3), q, 'ds:' + q + 'x' + n,
        who + ' shares ' + q * n + ' ' + thing + ' equally among ' + n + ' friends. How many does each friend get?'); }
    return g0.apply(this, arguments);
  };
  return L0;
});

/* ---------- generators ---------- */
function round10(){
  const kind = rnd(3);   /* 2-digit to ten · 3-digit to ten · 3-digit to hundred */
  if(kind < 2){
    let x; do{ x = kind === 0 ? 11 + rnd(88) : 101 + rnd(898); } while(x % 10 === 0);
    const r = Math.round(x / 10) * 10, lo = Math.floor(x / 10) * 10, other = r === lo ? lo + 10 : lo;
    return ch(big(x) + 'Round to the nearest ten.', uniq(r, [other, r === lo ? lo - 10 : lo + 20], 3), r, 'r10:' + x, 'Round ' + x + ' to the nearest ten.');
  }
  let x; do{ x = 101 + rnd(898); } while(x % 100 === 0);
  const r = Math.round(x / 100) * 100, lo = Math.floor(x / 100) * 100, other = r === lo ? lo + 100 : lo;
  return ch(big(x) + 'Round to the nearest hundred.', uniq(r, [other, r === lo ? (lo >= 200 ? lo - 100 : lo + 200) : lo + 200, Math.round(x / 10) * 10], 3), r, 'r100:' + x, 'Round ' + x + ' to the nearest hundred.');
}
const sqU = v => v + ' square units';
function areaCount(){
  if(Math.random() < .3){   /* an L shape: count every square (3.MD.7d) */
    const w1 = 2 + rnd(3), h1 = 1 + rnd(3), w2 = w1 + 1 + rnd(3), h2 = 1 + rnd(2), A = w1 * h1 + w2 * h2;
    return ch(lShape(w1, h1, w2, h2) + 'Each square is 1 square unit. What is the area of the whole shape?', uniq(A, [w1 * h1, w2 * h2, A + w1], 3).map(sqU), sqU(A), 'acl:' + w1 + h1 + w2 + h2, 'Count all the squares. What is the area of the whole shape?');
  }
  const w = 2 + rnd(7), h = 2 + rnd(5), A = w * h, P = 2 * (w + h);
  return ch(grid(w, h) + 'Each square is 1 square unit. What is the area?', uniq(A, [P, w + h, A + w], 3).map(sqU), sqU(A), 'ac:' + w + 'x' + h, 'Count the squares. What is the area?');
}
function areaMul(){
  const w = 3 + rnd(7), h = 2 + rnd(6), A = w * h;
  if(Math.random() < .5)
    return ch(grid(w, h, 'both') + 'What is the area of this rectangle?', uniq(A, [w + h, 2 * (w + h), A - w], 3).map(v => v + ' sq cm'), A + ' sq cm', 'aml:' + w + 'x' + h, 'Multiply the side lengths. What is the area?');
  return ch(grid(w, h) + 'Count the rows and the squares in one row, then multiply. What is the area?', uniq(A, [w + h, 2 * (w + h), A - w], 3).map(sqU), sqU(A), 'am:' + w + 'x' + h, 'Count the rows, and the squares in one row. Multiply. What is the area?');
}
function perimItem(w, h, P, A){
  const r = Math.random();
  if(r < .25){   /* missing side (3.MD.8) */
    return ch(grid(w, h, 'noTop') + 'The perimeter is ' + P + ' cm. How long is the top side?', uniq(w, [P - h, P - 2 * h, w + 1], 3).map(v => v + ' cm'), w + ' cm', 'pms:' + w + 'x' + h,
      'The perimeter is ' + P + ' centimeters. How long is the top side?');
  }
  return ch(grid(w, h, 'both') + 'What is the perimeter? (the distance all the way around)', shuffle([P + ' cm', A + ' sq cm', (A === w + h || w + h === P ? P + 2 : w + h) + ' cm']), P + ' cm', 'pm:' + w + 'x' + h,
    'What is the perimeter of this rectangle? Add all four sides.');
}
function areaOrPerim(){
  let w, h; do{ w = 3 + rnd(7); h = 2 + rnd(5); } while(w * h === 2 * (w + h));   /* area and perimeter must differ */
  const A = w * h, P = 2 * (w + h);
  const S = [['How much carpet covers this floor?', 'area'], ['How much fence goes all the way around this garden?', 'perimeter'],
    ['How many square tiles cover this patio?', 'area'], ['How much ribbon goes around the edge of this card?', 'perimeter'],
    ['How much paint covers the top of this table?', 'area'], ['How far is it to walk all the way around this field?', 'perimeter'],
    ['How much grass covers this yard?', 'area'], ['How long is the frame around this picture?', 'perimeter']];
  const s = pick(S), right = s[1] === 'area' ? A + ' sq m' : P + ' m';
  return ch(grid(w, h, 'both', 'm') + s[0], shuffle([A + ' sq m', P + ' m', P + ' sq m', A + ' m']), right, 'aop:' + s[0].slice(4, 14) + w + h, s[0]);
}
function unitFrac(){
  const d = pick([2, 3, 4, 6, 8]), atOne = Math.random() < .12, n = atOne ? d : 1 + rnd(d - 1), right = n + '/' + d, tell = Math.random() < .5;
  const val = c => { const [a, b] = c.split('/').map(Number); return a / b; }, same = c => Math.abs(val(c) - n / d) < 1e-9;
  /* real mistakes: counting tick marks instead of jumps ((n+1)/d), counting ticks as parts (n/(d+1)), the jump next to it */
  const cands = [(n + 1) + '/' + d, n + '/' + (d + 1), (n > 1 ? n - 1 : n + 2) + '/' + d];
  const o = [right]; cands.forEach(c => { if(o.length < 3 && !o.includes(c) && !same(c) && !c.startsWith('0/')) o.push(c); });
  let g = 0; while(o.length < 3 && g++ < 50){ const c = (1 + rnd(d + 1)) + '/' + (d + 2); if(!o.includes(c) && !same(c)) o.push(c); }
  const sh = shuffle(o);
  const q = tell ? 'The line from 0 to 1 is cut into ' + d + ' equal parts. What fraction is at the dot?' : 'What fraction is at the dot? Count the equal parts between 0 and 1 first.';
  return {kind:'choice', v99:1, q:numberLine(d, n) + q, opts:sh.map(x => { const [a, b] = x.split('/'); return frac(a, b); }), a:sh.indexOf(right), key:'fnl:' + right + (tell ? 't' : ''),
    say:q, spkLabel:'Hear it', audioRate:0.88};
}
const mins = v => v >= 60 ? (Math.floor(v / 60) + ' hour' + (v >= 120 ? 's' : '') + (v % 60 ? ' ' + (v % 60) + ' min' : '')) : v + ' minutes';
function elapsed(){
  const h = 1 + rnd(12), m = pick([0, 10, 15, 20, 25, 30, 40, 45, 50]), add = pick([15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 75, 90]);
  const end = h * 60 + m + add, eh = h12(Math.floor(end / 60)), em = end % 60;
  const who = pick(['Soccer practice', 'The movie', 'The piano lesson', 'The bus ride', 'Art class', 'The bake sale', 'Swim class']);
  const S = clock(h, m), E = clock(eh, em), k = rnd(3);
  if(k === 0){
    /* classic slip: subtract the clock numbers like ordinary numbers (2:25 − 1:45 → "80") */
    const naive = (eh * 100 + em) - (h * 100 + m);
    const c = [add + 60 <= 180 ? add + 60 : add - 10, naive > 0 && naive !== add && naive < 200 ? naive : add + 10, add - 5 > 0 ? add - 5 : add + 5];
    const o = []; [add].concat(c).forEach(v => { const t = mins(v); if(o.length < 3 && !o.includes(t)) o.push(t); }); while(o.length < 3) o.push(mins(add + 15 * o.length));
    return ch(big(S + ' → ' + E) + who + ' starts at ' + S + ' and ends at ' + E + '. How long is it?', shuffle(o), mins(add), 'el:' + h + m + add, who + ' starts at ' + S + ' and ends at ' + E + '. How long is it?');
  }
  if(k === 1){
    const w = [clock(h12(h + 1), m), clock(eh, (em + 10) % 60), clock(h12(eh + 1), em)].filter(x => x !== E && x !== S);
    const o = shuffle([E].concat([...new Set(w)].slice(0, 2)));
    return ch(big(S) + who + ' starts at ' + S + ' and lasts ' + mins(add) + '. When does it end?', o, E, 'el2:' + h + m + add, who + ' starts at ' + S + ' and lasts ' + mins(add) + '. When does it end?');
  }
  /* start unknown */
  const w = [clock(h12(eh - 1), em), clock(h, (m + 10) % 60), clock(h12(h - 1), m)].filter(x => x !== S && x !== E);
  const o = shuffle([S].concat([...new Set(w)].slice(0, 2)));
  return ch(big(E) + who + ' ended at ' + E + '. It lasted ' + mins(add) + '. When did it start?', o, S, 'el3:' + h + m + add, who + ' ended at ' + E + '. It lasted ' + mins(add) + '. When did it start?');
}
function barModel(){
  const k = rnd(5), who = pick(NAMES);
  if(k === 0){ const a = 4 + rnd(6), g = 3 + rnd(5), give = 2 + rnd(a * g - 3), ans = a * g - give;
    return ch('<div class="v99bar">' + ('<span>' + a + '</span>').repeat(g) + '</div><div class="cap">' + g + ' bags of ' + a + ' · ' + give + ' given away</div>' +
      who + ' has ' + g + ' bags with ' + a + ' apples in each. ' + who + ' gives away ' + give + ' apples. How many apples are left?',
      uniq(ans, [a * g, a + g - give > 0 ? a + g - give : ans + 2, ans + a], 3), ans, 'bm1:' + a + g + give, who + ' has ' + g + ' bags with ' + a + ' apples in each and gives away ' + give + '. How many are left?'); }
  if(k === 1){ const p = 3 + rnd(7), n = 2 + rnd(4), more = 5 + rnd(20), ans = p * n + more;
    return ch('<div class="v99bar">' + ('<span>$' + p + '</span>').repeat(n) + '<span class="add">$' + more + '</span></div>' +
      who + ' buys ' + n + ' books for $' + p + ' each and a backpack for $' + more + '. How much is that in all?',
      uniq(ans, [p + n + more, p * n, ans - p], 3).map(v => '$' + v), '$' + ans, 'bm2:' + p + n + more, who + ' buys ' + n + ' books for ' + p + ' dollars each and a backpack for ' + more + ' dollars. How much is that in all?'); }
  if(k === 2){ const tot = (4 + rnd(6)) * 6, parts = pick([2, 3, 6]), each = tot / parts, eat = 1 + rnd(Math.min(5, each - 1)), ans = each - eat;
    return ch('<div class="v99bar"><span class="mine">' + who + '</span>' + ('<span>?</span>').repeat(parts - 1) + '</div><div class="cap">' + tot + ' stickers in all</div>' +
      tot + ' stickers are shared equally by ' + parts + ' friends. Then ' + who + ' uses ' + eat + ' of ' + (who === 'Sam' || who === 'Leo' || who === 'Omar' || who === 'Kai' || who === 'Dev' || who === 'Ben' ? 'his' : 'her') + ' share. How many does ' + who + ' have left?',
      uniq(ans, [each, tot - eat, ans + 1], 3), ans, 'bm3:' + tot + parts + eat, tot + ' stickers are shared equally by ' + parts + ' friends. Then ' + who + ' uses ' + eat + '. How many are left?'); }
  if(k === 3){ /* how many more: comparison */ const s = 3 + rnd(6), t = 2 + rnd(3), a = s * t, ans = a - s, other = pick(NAMES.filter(x => x !== who));
    return ch('<div class="v99row"><b>' + other + '</b><div class="v99bar"><span>' + s + '</span>' + '<span class="gap"></span>'.repeat(t - 1) + '</div></div><div class="v99row"><b>' + who + '</b><div class="v99bar">' + ('<span>' + s + '</span>').repeat(t) + '</div></div>' +
      other + ' has ' + s + ' shells. ' + who + ' has ' + t + ' times as many. How many more shells does ' + who + ' have than ' + other + '?',
      uniq(ans, [a, s + t, s * (t + 1) - s], 3), ans, 'bm4:' + s + t, other + ' has ' + s + ' shells. ' + who + ' has ' + t + ' times as many. How many more does ' + who + ' have?'); }
  /* divide, then multiply */ const per = 2 + rnd(4), cost = 3 + rnd(6), n = per * (2 + rnd(4)), packs = n / per, ans = packs * cost;
  return ch('<div class="v99bar">' + ('<span>' + per + '</span>').repeat(packs) + '</div><div class="cap">' + n + ' pencils, ' + per + ' in a pack</div>' +
    who + ' needs ' + n + ' pencils. They come ' + per + ' in a pack, and each pack costs $' + cost + '. How much does ' + who + ' spend?',
    uniq(ans, [n * cost, packs + cost, ans + cost], 3).map(v => '$' + v), '$' + ans, 'bm5:' + per + cost + n, who + ' needs ' + n + ' pencils. They come ' + per + ' in a pack, and a pack costs ' + cost + ' dollars. How much is spent?');
}

const L = (id, skill, gen, sct, lesson) => ({id, skill, n:SHEET_N, sct, v99:1, gen, lesson});
const NEW = [
  L('D-7a', 'Rounding to 10 and 100', round10, 330, {title:'Rounding', sub:'Which ten or hundred is it closest to?',
    demo:'<div class="say">47 → 50 &nbsp; 43 → 40</div><div class="cap">5 or more rounds up.</div>',
    steps:['Find the two tens (or hundreds) it sits between.','Look at the next digit: 5 or more goes up, 4 or less stays.','Check: is your answer one of the two?'],
    tip:'Draw a number line from 40 to 50 and ask which end 47 is nearer. The "5 goes up" rule only makes sense once she sees the line.'}),
  L('D-7b', 'Area: count the squares', areaCount, 330, {title:'What is area?', sub:'How many squares cover it',
    demo:'<div class="say">▦▦▦<br>▦▦▦</div><div class="cap">6 squares → area is 6 square units.</div>',
    steps:['Area is how much space covers the inside.','Count every square inside.','The answer is in square units.'],
    tip:'Cover a book with sticky notes and count them. Area is always "how many squares fit," never the distance around.'}),
  L('D-7c', 'Area: rows × columns and side lengths', areaMul, 330, {title:'A faster way to find area', sub:'Rows times squares in each row',
    demo:'<div class="say">3 rows of 5 → 3 × 5 = 15</div>',
    steps:['Count how many rows.','Count how many squares in one row.','Multiply. If the sides have lengths, multiply the lengths: the answer is in square units.'],
    tip:'This is why arrays and times tables matter: area turns multiplication into a picture.'}),
  L('D-7d', 'Perimeter', function(){ const w = 3 + rnd(8); let h = Math.random() < .2 ? w : 2 + rnd(6); return perimItem(w, h, 2 * (w + h), w * h); }, 360,
    {title:'Perimeter', sub:'The distance all the way around',
    demo:'<div class="say">5 + 3 + 5 + 3 = 16 cm</div><div class="cap">A rectangle has two pairs of equal sides.</div>',
    steps:['Perimeter is the distance around the outside.','A rectangle has 4 sides: two long and two short.','Add all four sides.'],
    tip:'Walk around the edge of a rug and count steps, then count tiles on top of it. Around = perimeter; inside = area.'}),
  L('D-7e', 'Area or perimeter?', areaOrPerim, 300, {title:'Area or perimeter?', sub:'Inside or all the way around?',
    demo:'<div class="say">fence around → perimeter<br>carpet on the floor → area</div><div class="cap">Both numbers are in the choices — pick the one the question needs.</div>',
    steps:['Read the question: covering the inside, or going around the edge?','Inside → area: multiply the sides, answer in square units.','Around → perimeter: add all four sides.'],
    tip:'Mixing these up is the most common 3rd-grade geometry mistake. Ask "inside or around?" every time.'}),
  L('D-7f', 'Fractions on a number line', unitFrac, 360, {title:'Fractions on a number line', sub:'Equal jumps from 0 to 1',
    demo:'<div class="say">0 — ¼ — ½ — ¾ — 1</div><div class="cap">4 equal parts: each jump is one fourth.</div>',
    steps:['Count the equal parts between 0 and 1: that is the bottom number.','Count the jumps from 0 to the dot: that is the top number.','Read the fraction: jumps over parts.'],
    tip:'Fold a strip of paper into 4 and mark it. A fraction is a number with a place on the line, not only a slice of pizza.'}),
  L('D-7g', 'How much time has passed?', elapsed, 390, {title:'Elapsed time', sub:'Count on from the start',
    demo:'<div class="say">3:15 → 4:00 is 45 min<br>4:00 → 4:20 is 20 min</div><div class="cap">45 + 20 = 65 minutes = 1 hour 5 min</div>',
    steps:['Start at the start time.','Jump to the next full hour, then on to the end.','Add the jumps. 60 minutes is 1 hour.'],
    tip:'Use a real clock and move the hands. Jumping to the next o’clock first is the trick that makes these easy.'}),
  L('D-7h', 'Two-step word problems', barModel, 420, {title:'Draw it, then solve it', sub:'Two steps, one bar model',
    demo:'<div class="say">[5][5][5] − 4</div><div class="cap">3 groups of 5 is 15, minus 4 is 11.</div>',
    steps:['Read the whole problem.','Draw a bar for what you know; mark what you need.','Solve the first step, then the second.'],
    tip:'Singapore Math’s bar model is the single best tool for word problems. Ask her to draw it before any numbers.'})
];
function install(){
  if(MATH.some(l => l.id === 'D-5a')) return;
  const i5 = MATH.findIndex(l => l.id === 'D-5'); if(i5 >= 0) MATH.splice(i5 + 1, 0, ...DIV);
  const i6 = MATH.findIndex(l => l.id === 'D-6'); if(i6 >= 0) MATH.splice(i6 + 1, 0, ...NEW);
}
install();
window.V99_MATH = DIV.concat(NEW);

/* the D-7 steps are their own stage (with their own stage test), not part of Division */
const is99 = initStages;
window.initStages = initStages = function(){
  is99();
  try{
    const k = MATH_STAGES.findIndex(st => st.ids.includes('D-6')); if(k < 0) return;
    const d7 = MATH_STAGES[k].ids.filter(id => /^D-7/.test(id)); if(!d7.length) return;
    MATH_STAGES[k].ids = MATH_STAGES[k].ids.filter(id => !/^D-7/.test(id));
    MATH_STAGES.splice(k + 1, 0, {name:'Measurement, fractions and word problems', ids:d7});
  }catch(e){}
};
try{ initStages(); }catch(e){}

/* older children already past division: a one-time detour through the new 3rd-grade steps, then straight back */
const D7 = { includes: id => /^D-[78][a-k]$/.test(id || '') };   /* the whole 3rd-grade detour: D-7a … D-8g */
const migrate19 = migrate;
window.migrate = migrate = function(){
  migrate19();
  if(DB.v99 || !(DB.settings && DB.settings.v99detour)) return;
  DB.v99 = dayKey();
  (DB.students || []).forEach(s => {
    try{
      if(s.v99 || (s.age || 0) < 8) return; s.v99 = dayKey();
      const i = MATH.findIndex(l => l.id === s.math), f1 = MATH.findIndex(l => l.id === 'F-1'), f6 = MATH.findIndex(l => l.id === 'F-6');
      const did = (s.history || []).some(h => h.subject === 'math' && D7.includes(h.level));
      if(DB.settings && DB.settings.v99detour && i >= f1 && i <= f6 && !did){ s.v99return = s.math; s.math = 'D-7a'; if(s.testDue) delete s.testDue.math; }
    }catch(e){}
  });
};
const finish19 = finish;
window.finish = finish = function(){
  const lv = sheet && sheet.level, sub = sheet && sheet.subject, test = sheet && sheet.isTest;
  const r = finish19.apply(this, arguments);
  try{
    if(me && me.v99return && sub === 'math'){
      const moved = me.math !== lv, due = me.testDue && me.testDue.math;
      /* done when D-7h is mastered (its stage test comes due) or the stage test is passed */
      if((lv === 'D-8k' && (moved || due)) || (test && lv && /^D-8/.test(lv) && !D7.includes(me.math))){
        me.math = me.v99return; delete me.v99return; if(me.testDue) delete me.testDue.math; save();
        const m = document.getElementById('rMsg'); if(m) m.textContent = m.textContent.replace(/A mixed stage test[^.]*\./, '').replace(/Next time: [^.]*\./, '').trim() + ' 3rd-grade measurement done — back to ' + me.math + '.';
      } else if(!D7.includes(me.math) && me.math !== 'D-6'){ delete me.v99return; save(); }
    }
  }catch(e){}
  return r;
};
(function(){ const b = document.getElementById('v85SetLv'); if(b) b.addEventListener('click', () => { try{ if(me && me.v99return && !D7.includes(me.math)){ delete me.v99return; save(); } }catch(e){} }); })();

})();

/* the generic red "Directions" line is noise on these picture questions */
(function(){ const c0 = cell; window.cell = cell = function(it, i, single, n){ const d = c0(it, i, single, n);
  try{ if(d && it && it.v99){ const nt = d.querySelector('.note'); if(nt && /Directions/.test(nt.textContent)) nt.remove(); } }catch(e){} return d; }; })();

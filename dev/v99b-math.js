/* =====================================================================
   V9.9 part 2 — the rest of 3rd-grade math (its own stage after D-7h):
   D-8a × multiples of 10 · D-8b equivalent fractions on number lines · D-8c compare fractions ·
   D-8d scaled bar graphs · D-8e time to the minute · D-8f grams, kilograms and liters · D-8g quadrilaterals
   ===================================================================== */
(function(){
'use strict';
const ch = (q, opts, right, key, say, extra) => {
  const o = opts.map(String), a = o.indexOf(String(right));
  return Object.assign({kind:'choice', v99:1, q, opts:o, a, key, say: say || '', spkLabel:'Hear it', audioRate:0.88}, extra || {});
};
/* three different numbers: the answer plus real-mistake candidates, topped up nearby */
const pick3 = (a, cands) => { const s = [a]; cands.forEach(v => { if(s.length < 3 && v > 0 && !s.includes(v)) s.push(v); });
  let k = 1; while(s.length < 3){ const v = a + (k % 2 ? k : -k); if(v > 0 && !s.includes(v)) s.push(v); k++; } return shuffle(s); };
const big = s => '<div class="ln-big">' + s + '</div>';
const frac = (n, d) => '<span class="v99f"><i>' + n + '</i><i>' + d + '</i></span>';
const NAMES = ['Mia','Leo','Ana','Sam','Priya','Omar','Zoe','Kai','Nora','Dev','Ella','Ben'];

/* ---------- D-8a × multiples of 10 ---------- */
function times10(){
  const a = 2 + rnd(8), t = 2 + rnd(8);
  const it = mkNum(t * 10, a, '×'); it.v99 = 1; if(Math.random() < .5) delete it.stack; return it;
}
/* ---------- D-8b equivalent fractions on two number lines ---------- */
function twoLines(d1, d2, n1){
  const W = 280, line = (d, y, mark) => { let s = '<line x1="0" y1="' + y + '" x2="' + W + '" y2="' + y + '"/>';
    for(let k = 0; k <= d; k++){ const x = k * W / d; s += '<line x1="' + x + '" y1="' + (y - 9) + '" x2="' + x + '" y2="' + (y + 9) + '"/>'; }
    if(mark !== null) s += '<circle cx="' + (mark * W / d) + '" cy="' + y + '" r="7" class="pt"/>';
    return s; };
  return '<svg class="v99nl" viewBox="-14 -12 ' + (W + 28) + ' 128" width="100%">' + line(d1, 10, n1) + line(d2, 72, null) +
    '<text x="0" y="40" text-anchor="middle">0</text><text x="' + W + '" y="40" text-anchor="middle">1</text><text x="0" y="104" text-anchor="middle">0</text><text x="' + W + '" y="104" text-anchor="middle">1</text></svg>';
}
function equivLines(){
  const pair = pick([[2, 4], [2, 6], [2, 8], [3, 6], [4, 8], [6, 3], [8, 4], [4, 2], [8, 2], [6, 2]]), d1 = pair[0], d2 = pair[1];
  /* from a finer line to a coarser one, the dot must land on a shared point */
  const step = d1 > d2 ? d1 / d2 : 1, n1 = Math.random() < .1 ? d1 : step * (1 + rnd(Math.max(1, d1 / step - 1))), n2 = n1 * d2 / d1, right = n2 + '/' + d2;
  const val = c => { const [a, b] = c.split('/').map(Number); return a / b; };
  const cands = [n1 + '/' + d2, (n2 + 1) + '/' + d2, (n2 - 1) + '/' + d2, (n2 + 2) + '/' + d2].filter(c => Math.abs(val(c) - n1 / d1) > 1e-9 && val(c) > 0 && val(c) <= 1);
  const o = shuffle([right].concat([...new Set(cands)].slice(0, 2)));
  return {kind:'choice', v99:1, q:twoLines(d1, d2, n1) + 'The dot on the top line is at ' + frac(n1, d1) + '. Which fraction on the bottom line is at the same place?',
    opts:o.map(x => { const [a, b] = x.split('/'); return frac(a, b); }), a:o.indexOf(right), key:'eq:' + n1 + '/' + d1 + '=' + right + ':' + rnd(9),
    say:'The dot on the top line is at ' + n1 + ' over ' + d1 + '. Which fraction on the bottom line is at the same place?', spkLabel:'Hear it', audioRate:0.88};
}
/* ---------- D-8c compare fractions ---------- */
function bars(n, d){ return '<span class="v99fb">' + Array.from({length:d}, (_, k) => '<i' + (k < n ? ' class="on"' : '') + '></i>').join('') + '</span>'; }
function compareFrac(){
  const kind = rnd(3); let a, b, c, d;
  if(kind === 0){ b = d = pick([3, 4, 5, 6, 8]); a = 1 + rnd(b); do{ c = 1 + rnd(d); } while(c === a); }        /* same bottom number */
  else if(kind === 1){ a = c = 1 + rnd(3); b = a + 1 + rnd(5); do{ d = a + 1 + rnd(5); } while(d === b); }      /* same top number */
  else { b = pick([2, 3, 4, 6]); a = b; c = d = 1; const r = Math.random(); if(r < .35) a = 1 + rnd(b - 1); else if(r < .65) a = b + 1 + rnd(b); }   /* compared with 1 whole: less, equal, or more */
  const v1 = a / b, v2 = c / d, sym = Math.abs(v1 - v2) < 1e-9 ? '=' : v1 > v2 ? '>' : '<';
  const pic = a <= b && (kind === 1 || Math.random() < .5) ? '<div class="v99fbs">' + bars(a, b) + bars(c * (kind === 2 ? b : 1), kind === 2 ? b : d) + '</div>' : '';
  return ch('<div class="ln-big">' + frac(a, b) + ' &nbsp;▢&nbsp; ' + (kind === 2 ? '1' : frac(c, d)) + '</div>' + pic + 'Which sign goes in the box?',
    ['&gt; greater than', '&lt; less than', '= equal'], {'>':'&gt; greater than', '<':'&lt; less than', '=':'= equal'}[sym], 'cf:' + a + '/' + b + c + '/' + d,
    a + ' over ' + b + ', compared with ' + (kind === 2 ? 'one whole' : c + ' over ' + d) + '. Which sign goes in the box?',
    {why: kind === 0 ? 'Same size pieces: more pieces is more.' : kind === 1 ? 'Same number of pieces: bigger pieces (smaller bottom number) is more.' : 'When the top and bottom are the same, it is one whole; fewer pieces than that is less than 1.'});
}
/* ---------- D-8d scaled bar graphs ---------- */
function barGraph(){
  const scale = pick([2, 5, 10]), cats = shuffle([['🍎','apples'],['🍌','bananas'],['🍇','grapes'],['🍊','oranges'],['🍓','berries']]).slice(0, 4);
  const vals = cats.map(() => scale * (1 + rnd(6)) + (scale === 10 && Math.random() < .3 ? 5 : 0));   /* some bars end halfway between lines */
  const top = Math.ceil(Math.max(...vals) / scale) * scale, lines = top / scale, H = 150, W = 260, bw = 40;
  let s = '<svg class="v99bg" viewBox="-34 -10 ' + (W + 44) + ' ' + (H + 50) + '" width="100%">';
  for(let k = 0; k <= lines; k++){ const y = H - k * H / lines; s += '<line x1="0" y1="' + y + '" x2="' + W + '" y2="' + y + '" class="gl"/><text x="-8" y="' + (y + 5) + '" text-anchor="end">' + k * scale + '</text>'; }
  cats.forEach((c, k) => { const h = vals[k] / top * H, x = 14 + k * (W / 4); s += '<rect x="' + x + '" y="' + (H - h) + '" width="' + bw + '" height="' + h + '" class="b"/><text x="' + (x + bw / 2) + '" y="' + (H + 26) + '" text-anchor="middle" class="em">' + c[0] + '</text>'; });
  s += '</svg><div class="cap">Each line counts ' + scale + '. Fruit sold at a school snack table.</div>';
  const i = rnd(4), j = (i + 1 + rnd(3)) % 4;
  if(Math.random() < .5 || vals[i] === vals[j])
    return ch(s + 'How many ' + cats[i][1] + ' were sold?', pick3(vals[i], [vals[i] / scale, vals[i] + scale, vals[i] - scale]), vals[i], 'bg1:' + scale + vals.join('.') + i, 'How many ' + cats[i][1] + ' were sold?');
  const hi = vals[i] > vals[j] ? i : j, lo = hi === i ? j : i, diff = vals[hi] - vals[lo];
  return ch(s + 'How many more ' + cats[hi][1] + ' than ' + cats[lo][1] + ' were sold?', pick3(diff, [diff / scale, vals[hi] + vals[lo], vals[hi]]), diff, 'bg2:' + scale + vals.join('.') + hi + lo, 'How many more ' + cats[hi][1] + ' than ' + cats[lo][1] + ' were sold?');
}
/* ---------- D-8e time to the minute ---------- */
function clockFace(h, m){
  const R = 80, c = 90, ang = a => (a - 90) * Math.PI / 180, pt = (a, r) => [c + r * Math.cos(ang(a)), c + r * Math.sin(ang(a))];
  let s = '<svg class="v99clk" viewBox="0 0 180 180" width="240" style="max-width:70vw"><circle cx="90" cy="90" r="' + R + '" class="face"/>';
  for(let k = 0; k < 60; k++){ const [x1, y1] = pt(k * 6, k % 5 ? R - 5 : R - 11), [x2, y2] = pt(k * 6, R - 1); s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (k % 5 ? 'tk' : 'tk5') + '"/>'; }
  for(let k = 1; k <= 12; k++){ const [x, y] = pt(k * 30, R - 24); s += '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle">' + k + '</text>'; }
  const [hx, hy] = pt((h % 12) * 30 + m / 2, 42), [mx, my] = pt(m * 6, 66);
  s += '<line x1="90" y1="90" x2="' + hx + '" y2="' + hy + '" class="hh"/><line x1="90" y1="90" x2="' + mx + '" y2="' + my + '" class="mh"/><circle cx="90" cy="90" r="4"/></svg>';
  return s;
}
function toMinute(){
  const h = 1 + rnd(12); let m; do{ m = 1 + rnd(59); } while(m % 5 === 0);
  const t = (hh, mm) => hh + ':' + String(mm).padStart(2, '0'), right = t(h, m), h12 = x => ((x - 1) % 12 + 12) % 12 + 1;
  /* real mistakes: hour hand read as the next hour, minutes counted by ones at the number, off by 5 */
  const c = [t(m > 30 ? h12(h + 1) : h12(h - 1), m), t(h, m % 5 > 2 ? m - 1 : m + 1), t(h, (m + 5) % 60 || 5), t(h, m >= 5 ? m - 5 : m + 10)];
  const o = [right]; c.forEach(x => { if(o.length < 3 && !o.includes(x)) o.push(x); });
  return ch('<div class="v99clkw">' + clockFace(h, m) + '</div>What time does the clock show?', shuffle(o), right, 'tm:' + right, 'What time does the clock show?');
}
/* ---------- D-8f grams, kilograms, liters ---------- */
function massVol(){
  if(Math.random() < .55){
    const E = [['an apple','150 grams','150 kilograms','150 liters'],['a paper clip','1 gram','1 kilogram','1 liter'],['a bike','12 kilograms','12 grams','12 liters'],
      ['a bag of flour','2 kilograms','2 grams','2 liters'],['a pencil','5 grams','5 kilograms','5 liters'],['a dog','20 kilograms','20 grams','20 liters'],
      ['the water in a bathtub','150 liters','150 grams','15 liters'],['the water in a big bottle','1 liter','1 gram','100 liters'],['a watermelon','5 kilograms','5 grams','50 kilograms'],['a coin','5 grams','5 kilograms','5 liters'],['the water in a bucket','10 liters','10 grams','100 liters'],
      ['the milk in a big jug','4 liters','4 grams','40 liters']];
    const e = pick(E);
    return ch(big('⚖️') + 'Which is the best estimate for ' + e[0] + '?', shuffle(e.slice(1)), e[1], 'mv:' + e[0], 'Which is the best estimate for ' + e[0] + '?');
  }
  const who = pick(NAMES), k = rnd(3);
  if(k === 0){ const a = 2 + rnd(8), b = 2 + rnd(8), ans = a + b;
    return ch(big('⚖️ ' + a + ' kg + ' + b + ' kg') + who + ' carries a ' + a + ' kg bag and a ' + b + ' kg bag. How heavy are they together?', pick3(ans, [a * b, Math.abs(a - b), ans + 1]).map(v => v + ' kg'), ans + ' kg', 'mv1:' + a + b, who + ' carries a ' + a + ' kilogram bag and a ' + b + ' kilogram bag. How heavy are they together?'); }
  if(k === 1){ const per = 2 + rnd(4), n = 2 + rnd(5), ans = per * n;
    return ch(big('🥤 ' + n + ' × ' + per + ' L') + 'Each jug holds ' + per + ' liters. How many liters do ' + n + ' jugs hold?', pick3(ans, [per + n, ans + per, ans - per]).map(v => v + ' L'), ans + ' L', 'mv2:' + per + n, 'Each jug holds ' + per + ' liters. How many liters do ' + n + ' jugs hold?'); }
  const tot = (3 + rnd(5)) * 4, parts = 4, ans = tot / parts;
  return ch(big('💧 ' + tot + ' L ÷ ' + parts) + who + ' pours ' + tot + ' liters of water equally into ' + parts + ' tanks. How many liters go in each tank?', pick3(ans, [tot - parts, tot + parts, ans + 2]).map(v => v + ' L'), ans + ' L', 'mv3:' + tot, who + ' pours ' + tot + ' liters of water equally into ' + parts + ' tanks. How many liters in each?');
}
/* ---------- D-8g quadrilaterals ---------- */
const SH = {
  square:'<polygon points="20,20 80,20 80,80 20,80"/>',
  rectangle:'<polygon points="8,30 92,30 92,72 8,72"/>',
  rhombus:'<polygon points="50,6 78,50 50,94 22,50"/>',
  trapezoid:'<polygon points="30,25 70,25 92,78 8,78"/>',
  parallelogram:'<polygon points="28,25 94,25 72,78 6,78"/>',
  triangle:'<polygon points="50,12 90,85 10,85"/>',
  pentagon:'<polygon points="50,8 92,40 76,90 24,90 8,40"/>'
};
const shp = n => '<svg viewBox="0 0 100 100" class="v99q">' + SH[n] + '</svg>';
const FACT = {square:'4 equal sides and 4 square corners', rectangle:'4 square corners', rhombus:'4 equal sides',
  trapezoid:'exactly one pair of parallel sides (sides that never meet)', parallelogram:'two pairs of parallel sides'};
function quads(){
  const r = rnd(3);
  if(r === 0){
    const SUB = {rectangle:['square'], rhombus:['square'], parallelogram:['square','rectangle','rhombus']};   /* never mark a special case of the shape as wrong */
    const t = pick(Object.keys(FACT)), others = shuffle(['square','rectangle','rhombus','trapezoid','parallelogram','triangle','pentagon'].filter(x => x !== t && !(SUB[t] || []).includes(x))).slice(0, 2), o = shuffle([t].concat(others));
    return {kind:'pic', v99:1, q:'Tap the ' + t + '.<div class="cap">A ' + t + ' has ' + FACT[t] + '.</div>', opts:o.map(shp), a:o.indexOf(t), key:'qd:' + t, say:'Tap the ' + t + '. A ' + t + ' has ' + FACT[t] + '.', spkLabel:'Hear it', mode:'story', audioRate:0.88};
  }
  if(r === 1){
    const o = shuffle(['square','triangle','pentagon']); const all = shuffle(['rectangle','rhombus','trapezoid','parallelogram']);
    const opts = shuffle([all[0], 'triangle', 'pentagon']);
    return {kind:'pic', v99:1, q:'A quadrilateral has 4 sides. Tap the quadrilateral.', opts:opts.map(shp), a:opts.indexOf(all[0]), key:'qd4:' + all[0], say:'A quadrilateral has 4 sides. Tap the quadrilateral.', spkLabel:'Hear it', mode:'story', audioRate:0.88};
  }
  const Q = [['A square is also a …','rectangle','triangle','pentagon'],['A square is also a …','rhombus','trapezoid','triangle'],
    ['Every rectangle is also a …','parallelogram','rhombus','square'],['A shape with 4 equal sides and no square corners is a …','rhombus','rectangle','trapezoid'],
    ['A shape with 4 square corners and 2 long and 2 short sides is a …','rectangle','square','rhombus'],
    ['Which shape is both a rectangle and a rhombus?','square','trapezoid','parallelogram'],
    ['4 sides, only one pair of parallel sides. What is it?','trapezoid','rectangle','rhombus']];
  const q = pick(Q);
  return ch(q[0], shuffle(q.slice(1)), q[1], 'qdr:' + q[0].slice(0, 16) + q[1], q[0].replace('…', 'what?'));
}

const L = (id, skill, gen, sct, lesson) => ({id, skill, n:SHEET_N, sct, v99:1, gen, lesson});
const NEW = [
  L('D-8a', '× multiples of 10', times10, 240, {title:'Times tens', sub:'4 × 70 is 4 × 7 tens',
    demo:'<div class="say">4 × 7 = 28<br>4 × 70 = 280</div><div class="cap">4 groups of 7 tens is 28 tens.</div>',
    steps:['Cover the 0 and do the fact: 4 × 7 = 28.','The tens make it 28 tens.','28 tens is 280: put the 0 back.'],
    tip:'Say it in tens: "4 times 7 tens is 28 tens." That is why the zero moves over — not a trick, just place value.'}),
  L('D-8b', 'Equivalent fractions', equivLines, 360, {title:'Same place, different name', sub:'Fractions at the same point are equal',
    demo:'<div class="say">½ = 2⁄4</div><div class="cap">Cut each half into 2 pieces: 1 half is 2 fourths.</div>',
    steps:['Find the dot on the top line.','Look straight down to the bottom line.','Count the jumps there: that fraction is equal.'],
    tip:'Fold paper strips into halves, fourths and eighths and lay them side by side. Equal fractions line up.'}),
  L('D-8c', 'Compare fractions', compareFrac, 330, {title:'Which fraction is bigger?', sub:'Look at the pieces',
    demo:'<div class="say">3⁄8 &lt; 5⁄8 &nbsp; 1⁄3 &gt; 1⁄6</div>',
    steps:['Same bottom number: the pieces are the same size, so more pieces is more.','Same top number: fewer pieces in the whole means bigger pieces.','Top and bottom the same? That is one whole.'],
    tip:'Ask: would you rather have 1/3 or 1/6 of a pizza? Kids know bigger pieces win — this step makes that precise.'}),
  L('D-8d', 'Bar graphs with a scale', barGraph, 360, {title:'Reading a scaled bar graph', sub:'Each line can count more than 1',
    demo:'<div class="say">line = 5 → 3 lines = 15</div>',
    steps:['Read the numbers up the side first: what does each line count?','Find the top of the bar and read across.','For "how many more", find both numbers and subtract.'],
    tip:'The most common slip is counting lines instead of reading the numbers. Point to the side numbers every time.'}),
  L('D-8e', 'Time to the minute', toMinute, 360, {title:'Telling time to the minute', sub:'Count by 5s, then by 1s',
    demo:'<div class="say">7:23</div><div class="cap">Minute hand: 5, 10, 15, 20, then 21, 22, 23.</div>',
    steps:['Hour hand (short): which number has it passed?','Minute hand (long): count by 5s at each number.','Then count the small marks by 1s.'],
    tip:'If the short hand is between 7 and 8, it is still 7-something. Practice on a real clock with hands.'}),
  L('D-8f', 'Grams, kilograms and liters', massVol, 330, {title:'Mass and liquid volume', sub:'How heavy? How much does it hold?',
    demo:'<div class="say">paper clip ≈ 1 g &nbsp; bike ≈ 12 kg<br>big bottle ≈ 1 L</div>',
    steps:['Grams for light things, kilograms for heavy things.','Liters measure how much liquid fits.','Picture a real object you know, then choose.'],
    tip:'Let her hold a 1 kg bag of rice and a paper clip. Benchmarks in the hand beat memorized facts.'}),
  L('D-8g', 'Quadrilaterals', quads, 330, {title:'Shapes with four sides', sub:'Squares, rectangles, rhombuses and more',
    demo:'<div class="say">▭ ◇ ▱ ⏢</div><div class="cap">All quadrilaterals: 4 sides.</div>',
    steps:['A quadrilateral has 4 sides.','Check the sides: equal? Parallel?','Check the corners: square or not?'],
    tip:'A square is a special rectangle AND a special rhombus. Sorting shapes into groups is the 3rd-grade idea.'})
];
function install(){
  if(MATH.some(l => l.id === 'D-8a')) return;
  const i = MATH.findIndex(l => l.id === 'D-7h'); if(i >= 0) MATH.splice(i + 1, 0, ...NEW);
}
install();
window.V99B_MATH = NEW;
const D8 = NEW.map(l => l.id);
const is99b = initStages;
window.initStages = initStages = function(){
  is99b();
  try{
    const k = MATH_STAGES.findIndex(st => st.ids.some(id => D8.includes(id))); if(k < 0) return;
    const st = MATH_STAGES[k], d8 = st.ids.filter(id => D8.includes(id)); if(d8.length === st.ids.length) return;
    st.ids = st.ids.filter(id => !D8.includes(id));
    const after = MATH_STAGES.findIndex(x => x.ids.includes('D-7h'));
    MATH_STAGES.splice(after >= 0 ? after + 1 : k + 1, 0, {name:'Fractions, graphs and shapes', ids:d8});
  }catch(e){}
};
try{ initStages(); }catch(e){}
/* the generic red "Directions" line is noise on these picture questions (the v99 cell hook covers v99 items) */
})();

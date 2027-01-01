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
function grid(w, h, labels){
  const u = Math.min(30, Math.floor(240 / Math.max(w, h))), W = w * u, Hh = h * u;
  let s = '<svg class="v99g" viewBox="-30 -26 ' + (W + 90) + ' ' + (Hh + 52) + '" width="' + Math.min(330, W + 90) + '">';
  if(!labels){
    for(let y = 0; y < h; y++) for(let x = 0; x < w; x++) s += '<rect x="' + x * u + '" y="' + y * u + '" width="' + u + '" height="' + u + '" class="sq"/>';
  } else {
    s += '<rect x="0" y="0" width="' + W + '" height="' + Hh + '" class="out"/>';
    s += '<text x="' + W / 2 + '" y="-8" text-anchor="middle">' + w + ' cm</text>';
    s += '<text x="' + (W + 6) + '" y="' + (Hh / 2 + 5) + '">' + h + ' cm</text>';
  }
  return s + '</svg>';
}
function numberLine(den, mark){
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
const frac = (n, d) => '<span class="v99f"><i>' + n + '</i><i>' + d + '</i></span>';

/* ---------- division ÷6 to ÷9 ---------- */
const DIV = [6, 7, 8, 9].map((n, k) => divLevel('D-5' + 'abcd'[k], n, 185 + k * 5));

/* ---------- generators ---------- */
function round10(){
  const to100 = Math.random() < .5;
  if(!to100){ const x = 11 + rnd(88); const r = Math.round(x / 10) * 10, d = Math.floor(x / 10) * 10 === r ? r + 10 : Math.floor(x / 10) * 10;
    return ch(big(x) + 'Round to the nearest ten.', uniq(r, [d, x % 10 === 5 ? r - 10 : r + 10], 3), r, 'r10:' + x, 'Round ' + x + ' to the nearest ten.'); }
  const x = 101 + rnd(898); const r = Math.round(x / 100) * 100, low = Math.floor(x / 100) * 100, other = r === low ? low + 100 : low;
  return ch(big(x) + 'Round to the nearest hundred.', uniq(r, [other, Math.round(x / 10) * 10], 3), r, 'r100:' + x, 'Round ' + x + ' to the nearest hundred.');
}
function areaCount(){
  const w = 2 + rnd(5), h = 2 + rnd(3), A = w * h, P = 2 * (w + h);
  return ch(grid(w, h) + 'Each square is 1 square unit. What is the area?', uniq(A, [P, w + h, A + w], 3), A, 'ac:' + w + 'x' + h, 'Count the squares. What is the area?');
}
function areaMul(){
  const w = 3 + rnd(7), h = 2 + rnd(6), A = w * h;
  return ch(grid(w, h) + 'How many squares? Use rows × columns: ' + h + ' rows of ' + w + '.', uniq(A, [w + h, 2 * (w + h), A - w], 3), A, 'am:' + w + 'x' + h, h + ' rows of ' + w + '. How many squares?');
}
function perimItem(w, h, P, A){
  const vals = uniq(P, [w + h, A, P + 2], 3);
  return ch(grid(w, h, true) + 'What is the perimeter? (the distance all the way around)', vals.map(v => v + ' cm'), P + ' cm', 'pm:' + w + 'x' + h, 'What is the perimeter of this rectangle? Add all four sides.');
}
function areaOrPerim(){
  const S = [
    ['A fence goes all the way around a garden.', 'perimeter'], ['You cover a floor with square tiles.', 'area'],
    ['You glue ribbon around the edge of a card.', 'perimeter'], ['You paint the whole top of a table.', 'area'],
    ['You walk all the way around the park.', 'perimeter'], ['You cover a wall with square stickers.', 'area'],
    ['You put a frame around a picture.', 'perimeter'], ['You spread a blanket over a whole bed.', 'area']];
  const s = pick(S);
  return ch(big('?') + s[0] + ' Is that area or perimeter?', ['area', 'perimeter'], s[1], 'aop:' + s[0].slice(0, 18), s[0] + ' Is that area or perimeter?');
}
function unitFrac(){
  const d = pick([2, 3, 4, 6, 8]), n = 1 + rnd(d - 1), right = n + '/' + d;
  /* real mistakes: counting tick marks instead of parts (n/(d+1)), and the jump next to it */
  const cands = [n + '/' + (d + 1), (n < d - 1 ? n + 1 : n - 1) + '/' + d, '1/' + n];
  const val = c => { const [a, b] = c.split('/').map(Number); return a / b; }, same = c => Math.abs(val(c) - n / d) < 1e-9;
  const o = [right]; cands.forEach(c => { if(o.length < 3 && !o.includes(c) && !same(c) && c !== '1/1' && !c.startsWith('0/')) o.push(c); });
  let g = 0; while(o.length < 3 && g++ < 50){ const c = (1 + rnd(d + 1)) + '/' + (d + 2); if(!o.includes(c) && !same(c) && val(c) < 1) o.push(c); }
  const sh = shuffle(o);
  return {kind:'choice', v99:1, q:numberLine(d, n) + 'The line from 0 to 1 is cut into ' + d + ' equal parts. What fraction is at the dot?',
    opts:sh.map(x => { const [a, b] = x.split('/'); return frac(a, b); }), a:sh.indexOf(right), key:'fnl:' + right,
    say:'The line from 0 to 1 is cut into ' + d + ' equal parts. What fraction is at the dot?', spkLabel:'Hear it', audioRate:0.88};
}
function elapsed(){
  const h = 1 + rnd(10), m = pick([0, 15, 30, 45]), add = pick([15, 20, 30, 40, 45, 50, 60, 75, 90]);
  const end = h * 60 + m + add, eh = Math.floor(end / 60), em = end % 60;
  const who = pick(['Soccer practice', 'The movie', 'The piano lesson', 'The bus ride', 'Art class', 'The bake sale']);
  const mins = v => v >= 60 ? (Math.floor(v / 60) + ' hour' + (v >= 120 ? 's' : '') + (v % 60 ? ' ' + (v % 60) + ' min' : '')) : v + ' minutes';
  if(Math.random() < .5)
    return ch(big(clock(h, m) + ' → ' + clock(eh > 12 ? eh - 12 : eh, em)) + who + ' starts at ' + clock(h, m) + ' and ends at ' + clock(eh > 12 ? eh - 12 : eh, em) + '. How long is it?',
      uniq(add, [add + 60 <= 180 ? add + 60 : add - 10, Math.abs(add - 10) || add + 10, add + 5], 3).map(mins), mins(add), 'el:' + h + m + add, who + ' starts at ' + clock(h, m) + ' and ends at ' + clock(eh > 12 ? eh - 12 : eh, em) + '. How long is it?');
  const right = clock(eh > 12 ? eh - 12 : eh, em), wrongs = [clock(h + 1 > 12 ? h - 11 : h + 1, m), clock(eh > 12 ? eh - 12 : eh, (em + 10) % 60), clock(h, (m + add) % 60)].filter(x => x !== right);
  const w2 = [...new Set(wrongs)]; if(w2.length < 2) w2.push(clock(eh > 12 ? eh - 12 : eh, (em + 30) % 60));
  const o = shuffle([right].concat(w2.filter(x => x !== right).slice(0, 2)));
  return ch(big(clock(h, m)) + who + ' starts at ' + clock(h, m) + ' and lasts ' + mins(add) + '. When does it end?', o, right, 'el2:' + h + m + add, who + ' starts at ' + clock(h, m) + ' and lasts ' + mins(add) + '. When does it end?');
}
function barModel(){
  const k = rnd(3);
  if(k === 0){ const a = 4 + rnd(6), g = 3 + rnd(5), give = 2 + rnd(a * g - 3);
    const ans = a * g - give;
    return ch('<div class="v99bar"><span style="flex:' + g + '">' + g + ' bags × ' + a + '</span><span class="take">−' + give + '</span></div>' +
      'Mia has ' + g + ' bags with ' + a + ' apples in each. She gives away ' + give + ' apples. How many apples does she have now?',
      uniq(ans, [a * g, a + g - give, ans + a], 3), ans, 'bm1:' + a + g + give, 'Mia has ' + g + ' bags with ' + a + ' apples in each. She gives away ' + give + '. How many does she have now?'); }
  if(k === 1){ const p = 3 + rnd(7), n = 2 + rnd(4), more = 5 + rnd(20), ans = p * n + more;
    return ch('<div class="v99bar">' + '<span>' + p + '</span>'.repeat(n) + '<span class="add">+' + more + '</span></div>' +
      'Leo buys ' + n + ' books for $' + p + ' each and a backpack for $' + more + '. How much does he spend?',
      uniq(ans, [p + n + more, p * n, ans - p], 3).map(v => '$' + v), '$' + ans, 'bm2:' + p + n + more, 'Leo buys ' + n + ' books for ' + p + ' dollars each and a backpack for ' + more + ' dollars. How much does he spend?'); }
  const tot = (4 + rnd(6)) * 6, parts = pick([2, 3, 6]), eat = 1 + rnd(5), each = tot / parts, ans = each - eat;
  return ch('<div class="v99bar">' + ('<span>?</span>').repeat(parts) + '</div><div class="cap">' + tot + ' stickers in all</div>' +
    tot + ' stickers are shared equally by ' + parts + ' friends. Then Ana uses ' + eat + ' of hers. How many does Ana have left?',
    uniq(ans, [each, tot - eat, ans + 1], 3), ans, 'bm3:' + tot + parts + eat, tot + ' stickers are shared equally by ' + parts + ' friends. Then Ana uses ' + eat + ' of hers. How many does Ana have left?');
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
  L('D-7c', 'Area: rows × columns', areaMul, 330, {title:'A faster way to find area', sub:'Rows times squares in each row',
    demo:'<div class="say">3 rows of 5 → 3 × 5 = 15</div>',
    steps:['Count how many rows.','Count how many squares in one row.','Multiply: rows × squares in a row.'],
    tip:'This is why arrays and times tables matter: area turns multiplication into a picture.'}),
  L('D-7d', 'Perimeter', function(){ const w = 3 + rnd(8); let h = 2 + rnd(6); if(h === w) h = w === 2 ? 3 : w - 1; return perimItem(w, h, 2 * (w + h), w * h); }, 360,
    {title:'Perimeter', sub:'The distance all the way around',
    demo:'<div class="say">5 + 3 + 5 + 3 = 16 cm</div><div class="cap">A rectangle has two pairs of equal sides.</div>',
    steps:['Perimeter is the distance around the outside.','A rectangle has 4 sides: two long and two short.','Add all four sides.'],
    tip:'Walk around the edge of a rug and count steps, then count tiles on top of it. Around = perimeter; inside = area.'}),
  L('D-7e', 'Area or perimeter?', areaOrPerim, 300, {title:'Area or perimeter?', sub:'Inside or all the way around?',
    demo:'<div class="say">fence around → perimeter<br>tiles on the floor → area</div>',
    steps:['Read what is happening.','Covering the inside? That is area.','Going around the edge? That is perimeter.'],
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
})();

/* the generic red "Directions" line is noise on these picture questions */
(function(){ const c0 = cell; window.cell = cell = function(it, i, single, n){ const d = c0(it, i, single, n);
  try{ if(d && it && it.v99){ const nt = d.querySelector('.note'); if(nt && /Directions/.test(nt.textContent)) nt.remove(); } }catch(e){} return d; }; })();

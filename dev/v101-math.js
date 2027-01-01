/* =====================================================================
   V10.1 — the last pieces of 3rd-grade math (added to "Fractions, graphs and shapes"):
   D-8h line plots to the quarter inch (3.MD.4) · D-8i reading scales and measuring jugs (3.MD.2) ·
   D-8j number patterns (3.OA.9) · D-8k same perimeter, different area (3.MD.8)
   ===================================================================== */
(function(){
'use strict';
const ch = (q, opts, right, key, say) => { const o = opts.map(String), a = o.indexOf(String(right));
  return {kind:'choice', v99:1, q, opts:o, a, key, say: say || '', spkLabel:'Hear it', audioRate:0.88}; };
const pick3 = (a, cands) => { const s = [a]; cands.forEach(v => { if(s.length < 3 && v >= 0 && !s.includes(v)) s.push(v); });
  let k = 1; while(s.length < 3){ const v = a + (k % 2 ? k : -k); if(v >= 0 && !s.includes(v)) s.push(v); k++; } return shuffle(s); };
const Q = ['', '¼', '½', '¾'];
const inch = q => { const w = Math.floor(q / 4), r = q % 4; return (w ? w : (r ? '' : '0')) + Q[r]; };   /* quarters → "1¾" */

/* ---------- D-8h line plots ---------- */
function linePlot(){
  const lo = 12 + rnd(5), span = 6 + rnd(3), vals = [];   /* in quarter inches: crayons about 3 to 5 inches long */
  const n = 8 + rnd(5); for(let k = 0; k < n; k++) vals.push(lo + rnd(span));
  const W = 300, step = W / span, cnt = {};
  vals.forEach(v => { cnt[v] = (cnt[v] || 0) + 1; });
  const top = 14 * Math.max(6, ...Object.values(cnt)) + 10;
  let s = '<svg class="v99nl" viewBox="-16 -' + top + ' ' + (W + 32) + ' ' + (top + 40) + '" width="100%"><line x1="0" y1="0" x2="' + W + '" y2="0"/>';
  for(let k = 0; k <= span; k++){ const x = k * step, q = lo + k;
    s += '<line x1="' + x + '" y1="-6" x2="' + x + '" y2="6"/><text x="' + x + '" y="24" text-anchor="middle">' + inch(q) + '</text>';
    for(let j = 0; j < (cnt[q] || 0); j++) s += '<text x="' + x + '" y="' + (-12 - j * 14) + '" text-anchor="middle" class="xm">✕</text>'; }
  s += '</svg><div class="cap">Lengths of crayons, in inches. Each ✕ is one crayon.</div>';
  const keys = Object.keys(cnt).map(Number), k = rnd(3);
  if(k === 0){ const v = pick(keys), c = cnt[v];
    return ch(s + 'How many crayons are ' + inch(v) + ' inches long?', pick3(c, [c + 1, n - c, c - 1]), c, 'lp1:' + vals.join('.') + '.' + v, 'How many crayons are ' + inch(v) + ' inches long?'); }
  if(k === 1){ const max = Math.max(...keys), min = Math.min(...keys), d = max - min;
    const right = inch(d), o = [right]; [inch(d + 1), inch(Math.max(1, d - 1)), inch(d + 2)].forEach(x => { if(o.length < 3 && !o.includes(x)) o.push(x); });
    return ch(s + 'How much longer is the longest crayon than the shortest?', shuffle(o.map(x => x + ' in')), right + ' in', 'lp2:' + vals.join('.'), 'How much longer is the longest crayon than the shortest?'); }
  const cut = lo + 2 + rnd(span - 3), c = vals.filter(v => v > cut).length;
  return ch(s + 'How many crayons are longer than ' + inch(cut) + ' inches?', pick3(c, [vals.filter(v => v >= cut).length, n - c, c + 1]), c, 'lp3:' + vals.join('.') + '.' + cut, 'How many crayons are longer than ' + inch(cut) + ' inches?');
}
/* ---------- D-8i reading scales and jugs ---------- */
function jug(L, max, lab){
  const H = 160, y = H - L / max * H;
  let s = '<svg class="v99jug" viewBox="-40 -10 130 ' + (H + 20) + '" width="150"><rect x="0" y="' + y + '" width="60" height="' + (H - y) + '" class="w"/><rect x="0" y="0" width="60" height="' + H + '" class="g"/>';
  for(let k = 0; k <= max; k++){ const ty = H - k / max * H; s += '<line x1="0" y1="' + ty + '" x2="' + (k % lab ? 10 : 18) + '" y2="' + ty + '"/>' + (k % lab ? '' : '<text x="-6" y="' + (ty + 5) + '" text-anchor="end">' + k + '</text>'); }
  return s + '<text x="66" y="12">L</text></svg>';
}
function scaleBar(g){
  const W = 280;
  let s = '<svg class="v99nl" viewBox="-20 -22 ' + (W + 44) + ' 64" width="100%"><line x1="0" y1="10" x2="' + W + '" y2="10"/>';
  for(let k = 0; k <= 10; k++){ const x = k * W / 10; s += '<line x1="' + x + '" y1="' + (k % 2 ? 4 : 0) + '" x2="' + x + '" y2="20"/>' + (k % 2 ? '' : '<text x="' + x + '" y="38" text-anchor="middle">' + k * 100 + '</text>'); }
  return s + '<path d="M' + (g / 1000 * W) + ' 10 l-8 -20 h16 z" class="pt"/></svg>';
}
function scales(){
  if(Math.random() < .5){
    const max = pick([10, 20]), lab = max === 10 ? 2 : 5, L = 1 + rnd(max - 1);
    return ch('<div class="v99clkw">' + jug(L, max, lab) + '</div>How many liters of water are in the jug?', pick3(L, [L + 1, L - 1, Math.round(L / lab) * lab === L ? L + lab : Math.round(L / lab) * lab]).map(v => v + ' L'), L + ' L', 'jug:' + max + ':' + L, 'How many liters of water are in the jug?');
  }
  const g = 100 * (1 + rnd(9));
  return ch(scaleBar(g) + '<div class="cap">A kitchen scale, in grams. The arrow shows the weight of a bag of apples.</div>How heavy is the bag?', pick3(g, [g + 100, g - 100, g / 100]).map(v => v + ' g'), g + ' g', 'ksc:' + g, 'How heavy is the bag of apples?');
}
/* ---------- D-8j number patterns ---------- */
function patterns(){
  const k = rnd(3);
  if(k === 0){ const st = 2 + rnd(8), d = pick([3, 4, 6, 7, 8, 9]), seq = [0, 1, 2, 3].map(i => st + i * d), ans = st + 4 * d;
    return ch('<div class="ln-big">' + seq.join(', ') + ', ▢</div>What number comes next?', pick3(ans, [ans + 1, ans - d + 1, ans + d]), ans, 'pt1:' + st + d, 'What number comes next? ' + seq.join(', ')); }
  if(k === 1){
    const F = [['3 × any number','sometimes one, sometimes the other','even'],['any number + 1','sometimes one, sometimes the other','even'],['any number × 5','sometimes one, sometimes the other','odd'],['even + even','even','odd'],['odd + odd','even','odd'],['even + odd','odd','even'],['4 × any number','even','odd'],['any number × 2','even','odd'],['odd × odd','odd','even'],['5 × any number','ends in 0 or 5','ends in 3 or 8']];
    const f = pick(F); const opts3 = [...new Set(f[1] === 'sometimes one, sometimes the other' ? ['even', 'odd', f[1]] : [f[1], f[2], 'sometimes one, sometimes the other'])];
    return ch('<div class="ln-big">' + f[0] + ' = ?</div>The answer is always…', shuffle(opts3), f[1], 'pt2:' + f[0], f[0] + ': the answer is always what?'); }
  const m = pick([2, 3, 4, 5, 6, 9]), rows = [1, 2, 3, 4].map(i => [i, i * m]), ask = 6 + rnd(4);
  return ch('<table class="v99tbl"><tr><th>Boxes</th>' + rows.map(r => '<td>' + r[0] + '</td>').join('') + '<td>' + ask + '</td></tr><tr><th>Cookies</th>' + rows.map(r => '<td>' + r[1] + '</td>').join('') + '<td>?</td></tr></table>Find the rule. How many cookies are in ' + ask + ' boxes?',
    pick3(ask * m, [ask + m, ask * m + m, 4 * m + m]), ask * m, 'pt3:' + m + ask, 'Find the rule. How many cookies are in ' + ask + ' boxes?');
}
/* ---------- D-8k same perimeter, different area ---------- */
function rect(w, h){ const u = 15; let g = ''; for(let x = 1; x < w; x++) g += '<line x1="' + x * u + '" y1="0" x2="' + x * u + '" y2="' + h * u + '"/>'; for(let y = 1; y < h; y++) g += '<line x1="0" y1="' + y * u + '" x2="' + w * u + '" y2="' + y * u + '"/>';
  return '<svg viewBox="-4 -4 ' + (w * u + 8) + ' ' + (h * u + 8) + '" width="' + (w * u + 8) + '" height="' + (h * u + 8) + '" class="v99rq"><rect x="0" y="0" width="' + w * u + '" height="' + h * u + '"/>' + g + '</svg>'; }
function samePerim(){
  const P2 = pick([8, 9, 10, 12]), opts = [];   /* half the perimeter */
  for(let w = 1; w < P2; w++){ const h = P2 - w; if(w <= h && w * 14 <= 160 && h * 14 <= 170) opts.push([w, h]); }
  const pickd = shuffle(opts).slice(0, 3); while(pickd.length < 3) pickd.push([1, P2 - 1]);
  const uniq = [...new Map(pickd.map(r => [r.join('x'), r])).values()]; if(uniq.length < 3) return samePerim();
  const big = Math.random() < .6, best = uniq.slice().sort((a, b) => (b[0] * b[1]) - (a[0] * a[1]))[big ? 0 : 2], lab = r => r[0] + ' by ' + r[1];
  return {kind:'pic', v99:1, q:'All three rectangles have a perimeter of ' + 2 * P2 + ' units. Tap the one with the ' + (big ? 'greatest' : 'smallest') + ' area.' + (Math.random() < .5 ? '<div class="cap">From left to right: ' + uniq.map(lab).join(' · ') + '</div>' : '<div class="cap">Each small square is 1 square unit.</div>'),
    opts:uniq.map(r => rect(r[0], r[1])), a:uniq.indexOf(best), key:'spa:' + P2 + (big ? 'g' : 's') + uniq.map(r => r.join('x')).join('.'),
    say:'All three rectangles have a perimeter of ' + 2 * P2 + '. Tap the one with the ' + (big ? 'greatest' : 'smallest') + ' area.', spkLabel:'Hear it', mode:'story', audioRate:0.88};
}
const L = (id, skill, gen, sct, lesson) => ({id, skill, n:SHEET_N, sct, v99:1, gen, lesson});
const NEW = [
  L('D-8h', 'Line plots to the quarter inch', linePlot, 390, {title:'Line plots', sub:'Each ✕ is one measurement',
    demo:'<div class="say">1 — 1¼ — 1½ — 1¾ — 2</div><div class="cap">Three ✕ above 1½ means three things were 1½ inches.</div>',
    steps:['Read the numbers under the line: they go up by quarters.','Count the ✕ above a number.','For "how much longer," subtract the smallest from the biggest.'],
    tip:'Measure a few pencils with a ruler to the nearest quarter inch and make a line plot together.'}),
  L('D-8i', 'Reading scales and measuring jugs', scales, 330, {title:'Reading a scale', sub:'Figure out what each mark means',
    demo:'<div class="say">labels 0, 2, 4 → each small mark is 1</div>',
    steps:['Look at two labelled marks.','Count the spaces between them to see what each mark is worth.','Read where the water or arrow is.'],
    tip:'Use a real measuring jug and kitchen scale. The skill is working out what the unlabelled marks mean.'}),
  L('D-8j', 'Number patterns', patterns, 330, {title:'Patterns', sub:'Find the rule',
    demo:'<div class="say">7, 14, 21, 28 … +7</div><div class="cap">odd + odd is always even</div>',
    steps:['Look at how each number changes.','Say the rule: add 7, or times 3.','Use the rule to find the missing number.'],
    tip:'Ask "why?": odd + odd is even because the two leftover ones make a pair.'}),
  L('D-8k', 'Same perimeter, different area', samePerim, 330, {title:'Same fence, different garden', sub:'Rectangles with the same perimeter',
    demo:'<div class="say">1 by 7 → area 7<br>4 by 4 → area 16</div><div class="cap">Both have perimeter 16.</div>',
    steps:['All the rectangles have the same distance around.','Find each area: multiply the sides.','The closer to a square, the bigger the area.'],
    tip:'Make rectangles from a 16-inch string. Which one holds the most squares? It surprises most kids.'})
];
function install(){
  if(MATH.some(l => l.id === 'D-8h')) return;
  const i = MATH.findIndex(l => l.id === 'D-8g'); if(i >= 0) MATH.splice(i + 1, 0, ...NEW);
}
install();
const IDS = NEW.map(l => l.id);
const is101 = initStages;
window.initStages = initStages = function(){
  is101();
  try{
    const from = MATH_STAGES.find(st => st.ids.some(id => IDS.includes(id)) && !st.ids.includes('D-8g'));
    const to = MATH_STAGES.find(st => st.ids.includes('D-8g'));
    if(!to) return;
    if(from){ from.ids = from.ids.filter(id => !IDS.includes(id)); }
    IDS.forEach(id => { if(!to.ids.includes(id)) to.ids.push(id); });
    for(let k = MATH_STAGES.length - 1; k >= 0; k--) if(!MATH_STAGES[k].ids.length) MATH_STAGES.splice(k, 1);
  }catch(e){}
};
try{ initStages(); }catch(e){}
})();

/* =====================================================================
   V10.7 — 5th-grade fractions (CCSS 5.NF) added to the 5th-grade stage, and the thin old H-1/H-2 rebuilt:
   G5-j a fraction is a division · G5-k add and subtract unlike fractions · G5-l unlike fractions in word problems ·
   G5-m fraction × fraction (area model) · G5-n multiplying as scaling · G5-o dividing with unit fractions
   H-1 (rebuilt) mixed numbers with unlike denominators · H-2 (rebuilt) dividing fractions by fractions (6.NS.1)
   ===================================================================== */
(function(){
'use strict';
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const lcm = (a, b) => a / gcd(a, b) * b;
const simp = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
const frac = (n, d) => '<span class="v99f"><i>' + n + '</i><i>' + d + '</i></span>';
/* show n/d in simplest form as a fraction, whole number or mixed number */
const show = (n, d) => { [n, d] = simp(n, d); if(d === 1) return String(n); if(n > d){ const w = Math.floor(n / d); return '<span class="v99mx"><b>' + w + '</b>' + frac(n % d, d) + '</span>'; } return frac(n, d); };
const key = (n, d) => simp(n, d).join('/');
const big = s => '<div class="ln-big">' + s + '</div>';
const NAMES = ['Mia','Leo','Ana','Sam','Priya','Omar','Zoe','Kai','Nora','Dev','Ella','Ben'];
/* a choice item whose options are fractions [n,d]; duplicates by value are removed, so only one option is right */
function fq(q, right, wrongs, k, say, why){
  const seen = new Set([key(...right)]), o = [right];
  wrongs.forEach(w => { if(o.length < 3 && w[1] > 0 && w[0] > 0 && !seen.has(key(...w))){ seen.add(key(...w)); o.push(w); } });
  let g = 1; while(o.length < 3){ const w = [right[0] + g, right[1]]; if(!seen.has(key(...w))){ seen.add(key(...w)); o.push(w); } g++; }
  /* the right answer must not be the only option above 1 (or below 1), nor the only whole number */
  const side = x => x[0] > x[1] ? 1 : x[0] < x[1] ? -1 : 0, whole = x => x[0] % x[1] === 0;
  const add = (i, w) => { if(w[0] > 0 && w[1] > 0 && !seen.has(key(...w))){ seen.delete(key(...o[i])); seen.add(key(...w)); o[i] = w; return true; } return false; };
  if(o.slice(1).every(w => side(w) !== side(right))){
    const r = right, c = side(r) > 0 ? [[r[0] + r[1], r[1]], [r[0] - 1, r[1]], [r[0] + 1, r[1]]] : [[r[0], r[1] + 1], [r[0] + 1, r[1] + 1], [Math.max(1, r[0] - 1), r[1]]];
    c.some(w => side(w) === side(r) && add(2, w));
  }
  if(whole(right) && !o.slice(1).some(whole)){ const v = right[0] / right[1]; [[v + 1, 1], [v - 1, 1], [v * 2, 1]].some(w => add(1, w)); }
  const sh = shuffle(o);
  return {kind:'choice', v99:1, q, opts:sh.map(x => show(...x)), a:sh.findIndex(x => key(...x) === key(...right)), key:k, say, spkLabel:'Hear it', audioRate:0.92, why};
}
const D = [2, 3, 4, 5, 6, 8, 10, 12];
/* a numerator already in simplest form with this denominator, so questions look like the answers */
const num = b => { let a; do{ a = 1 + rnd(b - 1); } while(gcd(a, b) > 1); return a; };
function pair(){ let b, d; do{ b = pick(D); d = pick(D); } while(b === d || lcm(b, d) > 24); return [b, d]; }

/* ---------- G5-j a fraction is a division ---------- */
function fracDiv(){
  const who = pick(NAMES), n = 2 + rnd(7), d = 2 + rnd(6); if(n % d === 0) return fracDiv();
  if(Math.random() < .5) return fq(big(n + ' ÷ ' + d + ' = ?'), [n, d], [n > d ? [Math.floor(n / d) * n + n % d, n] : [d, n], [d, n], [n, d + n], [1, d]], 'fd1:' + n + '/' + d, n + ' divided by ' + d + '.', 'Sharing ' + n + ' wholes among ' + d + ' gives each ' + n + '/' + d + '.');
  return fq(big('🍕') + who + ' shares ' + n + ' pizzas equally among ' + d + ' friends. How much pizza does each friend get?', [n, d], [n > d ? [Math.floor(n / d) * n + n % d, n] : [d, n], [d, n], [1, d], [n, d * n]], 'fd2:' + n + '/' + d,
    who + ' shares ' + n + ' pizzas equally among ' + d + ' friends. How much does each get?', n + ' ÷ ' + d + ' = ' + n + '/' + d + ' of a pizza each.');
}
/* ---------- G5-k add and subtract unlike fractions ---------- */
function unlike(){
  const [b, d] = pair(), a = num(b), c = num(d), add = Math.random() < .55 || a * d <= c * b, L = lcm(b, d);
  const top = add ? a * (L / b) + c * (L / d) : a * (L / b) - c * (L / d);
  if(top <= 0) return unlike();
  return fq('<div class="ln-big">' + frac(a, b) + (add ? ' + ' : ' − ') + frac(c, d) + ' = ?</div>', [top, L], [[add ? a + c : Math.abs(a - c), b + d], [add ? a + c : Math.abs(a - c), L], [top + 1, L]],
    'fu:' + a + '/' + b + (add ? '+' : '-') + c + '/' + d, a + ' over ' + b + (add ? ' plus ' : ' minus ') + c + ' over ' + d + '.',
    'Rename with a common denominator: ' + a + '/' + b + ' = ' + a * (L / b) + '/' + L + ' and ' + c + '/' + d + ' = ' + c * (L / d) + '/' + L + '. Then ' + (add ? 'add' : 'subtract') + ' the tops.');
}
/* ---------- G5-l word problems with unlike fractions ---------- */
function unlikeWords(){
  const who = pick(NAMES), [b, d] = pair(), a = num(b), c = num(d), L = lcm(b, d), k = rnd(3);
  if(k === 0){ const top = a * (L / b) + c * (L / d);
    return fq(big('🏃') + who + ' ran ' + a + '/' + b + ' of a mile in the morning and ' + c + '/' + d + ' of a mile after school. How far did ' + who + ' run in all?', [top, L], [[a + c, b + d], [a + c, L], [top - 1 > 0 ? top - 1 : top + 2, L]],
      'fl1:' + a + '/' + b + '+' + c + '/' + d, who + ' ran ' + a + ' over ' + b + ' of a mile and then ' + c + ' over ' + d + '. How far in all?', 'Use a common denominator of ' + L + '.'); }
  if(k === 1){ if(a * d <= c * b) return unlikeWords(); const top = a * (L / b) - c * (L / d);
    return fq(big('🧃') + 'A jug had ' + a + '/' + b + ' of a liter of juice. ' + who + ' poured out ' + c + '/' + d + ' of a liter. How much is left?', [top, L], [[Math.abs(a - c), Math.abs(b - d) || 1], [a * (L / b) + c * (L / d), L], [top + 1, L]],
      'fl2:' + a + '/' + b + '-' + c + '/' + d, 'A jug had ' + a + ' over ' + b + ' of a liter. ' + who + ' poured out ' + c + ' over ' + d + '. How much is left?', 'Use a common denominator of ' + L + ', then subtract.'); }
  /* estimate with benchmarks (5.NF.2) */
  const band = rnd(3); let x, y, s, t = 0;
  do{ const [b2, d2] = pair(); x = [num(b2), b2]; y = [num(d2), d2]; s = x[0] / x[1] + y[0] / y[1]; t++; }
  while(t < 400 && (Math.abs(s - .5) < .12 || Math.abs(s - 1) < .12 || (s < .5 ? 0 : s < 1 ? 1 : 2) !== band));
  if(Math.abs(s - .5) < .12 || Math.abs(s - 1) < .12) return unlikeWords();
  return estItem(x[0], x[1], y[0], y[1], s);
}
function estItem(a, b, c, d, s){
  const o = ['less than ½', 'between ½ and 1', 'more than 1'], near = o[s < .5 ? 0 : s < 1 ? 1 : 2];
  return {kind:'choice', v99:1, q:'<div class="ln-big">' + frac(a, b) + ' + ' + frac(c, d) + '</div>Without working it out exactly: is the sum less than ½, between ½ and 1, or more than 1?', opts:o, a:o.indexOf(near),
    key:'fl3:' + a + '/' + b + '+' + c + '/' + d, say:'Estimate ' + a + ' over ' + b + ' plus ' + c + ' over ' + d + '.', spkLabel:'Hear it', audioRate:0.92,
    why:'Compare each fraction with ½: ' + a + '/' + b + ' is ' + (a / b < .5 ? 'less than' : a / b > .5 ? 'more than' : 'equal to') + ' ½ and ' + c + '/' + d + ' is ' + (c / d < .5 ? 'less than' : c / d > .5 ? 'more than' : 'equal to') + ' ½.'};
}
/* ---------- G5-m fraction × fraction with an area model ---------- */
function areaFrac(a, b, c, d){
  const W = 180, Hh = 120; let s = '<svg class="v99fa" viewBox="-4 -4 ' + (W + 8) + ' ' + (Hh + 8) + '" width="200">';
  for(let i = 0; i < b; i++) for(let j = 0; j < d; j++){
    const cls = (i < a && j < c) ? 'both' : (i < a ? 'col' : (j < c ? 'row' : ''));
    s += '<rect x="' + i * W / b + '" y="' + j * Hh / d + '" width="' + W / b + '" height="' + Hh / d + '" class="' + cls + '"/>'; }
  return s + '</svg>';
}
function fracTimesFrac(){
  let b = pick([2, 3, 4, 5, 6]), d = pick([2, 3, 4, 5, 6]), a = num(b), c = num(d);
  if(Math.random() < .3){ const w = 2 + rnd(8), top = a * w;
    return fq(big(w + ' × ' + frac(a, b) + ' = ?'), [top, b], [[top, b * w], [a + w, b], [a, b * w]], 'ff2:' + w + 'x' + a + '/' + b, w + ' times ' + a + ' over ' + b + '.', w + ' groups of ' + a + '/' + b + ' is ' + top + '/' + b + '.'); }
  const pic = Math.random() < .6 ? '<div class="v99clkw">' + areaFrac(a, b, c, d) + '</div><div class="cap"><span class="v107k col"></span> ' + a + '/' + b + ' &nbsp; <span class="v107k row"></span> ' + c + '/' + d + ' &nbsp; <span class="v107k both"></span> both</div>' : '';
  return fq('<div class="ln-big">' + frac(a, b) + ' × ' + frac(c, d) + ' = ?</div>' + pic, [a * c, b * d], [[a + c, b + d], [a * c, b + d], [a * d, b * c]], 'ff1:' + a + '/' + b + 'x' + c + '/' + d,
    a + ' over ' + b + ' times ' + c + ' over ' + d + '.', 'Multiply the tops and the bottoms: ' + a * c + '/' + b * d + '. In the picture, ' + a * c + ' of the ' + b * d + ' small boxes are dark.');
}
/* ---------- G5-m2 multiplying fractions in word problems (5.NF.4b, 5.NF.6) ---------- */
function multWords(){
  const who = pick(NAMES), b = pick([2, 3, 4, 5, 6]), d = pick([2, 3, 4, 5, 6, 8]), a = num(b), c = num(d), k = rnd(3);
  const unit = (it, u) => (it.opts = it.opts.map(o => o + ' ' + (o === '1' && u === 'cups' ? 'cup' : u)), it);
  if(k === 0) return unit(fq(big('🌱') + 'A garden is ' + frac(a, b) + ' m long and ' + frac(c, d) + ' m wide. What is its area?', [a * c, b * d], [[a + c, b + d], [a * d + c * b, b * d], [a * c, b + d]],
    'mw1:' + a + '/' + b + 'x' + c + '/' + d, 'A garden is ' + a + ' over ' + b + ' meters long and ' + c + ' over ' + d + ' meters wide. What is its area?', 'Area = length × width = ' + a + '/' + b + ' × ' + c + '/' + d + ' square meters.'), 'm²');
  if(k === 1) return fq(big('🏫') + frac(a, b) + ' of the class walks to school. ' + frac(c, d) + ' of those walkers bring a dog. What fraction of the class walks with a dog?', [a * c, b * d], [[a + c, b + d], [a * d, b * c], [c, b * d]],
    'mw2:' + a + '/' + b + 'x' + c + '/' + d, a + ' over ' + b + ' of the class walks. ' + c + ' over ' + d + ' of those bring a dog. What fraction of the class walks with a dog?', '“Of” means multiply: ' + c + '/' + d + ' × ' + a + '/' + b + '.');
  const w = 1 + rnd(3);
  return unit(fq(big('🧁') + 'A recipe needs ' + show(w * b + a, b) + ' cups of flour. ' + who + ' makes ' + frac(c, d) + ' of the recipe. How much flour is needed?', [(w * b + a) * c, b * d], [[(w * b + a) + c, b + d], [w * c + a * c, b * d], [(w * b + a) * d, b * c]],
    'mw3:' + w + ' ' + a + '/' + b + 'x' + c + '/' + d, 'A recipe needs ' + w + ' and ' + a + ' over ' + b + ' cups of flour. ' + who + ' makes ' + c + ' over ' + d + ' of it. How much flour?', 'Change the mixed number to ' + (w * b + a) + '/' + b + ', then multiply by ' + c + '/' + d + '.'), 'cups');
}
/* ---------- H-1: all four fraction operations, mixed review (start of 6th grade) ---------- */
function fracReview(){ return pick([unlike, mixedUnlike, fracTimesFrac, multWords, unitDiv])(); }
/* ---------- G5-n multiplying as scaling (5.NF.5) ---------- */
function scaling(){
  const n = 12 + rnd(88), k = rnd(3);
  const e = 2 + rnd(8), near = Math.random() < .4;
  const f = k === 0 ? (near ? [e + 3 - 1, e + 3] : [num(5 + rnd(4)), 0]) : k === 1 ? (near ? [e + 3 + 1, e + 3] : [0, 0]) : [e, e];
  if(k === 0 && !near) f[1] = [5, 6, 7, 8][rnd(4)], f[0] = num(f[1]);
  if(k === 1 && !near){ f[1] = 2 + rnd(4); do{ f[0] = f[1] + 1 + rnd(f[1] * 2); } while(gcd(f[0], f[1]) > 1); }
  const v = f[0] / f[1], right = v < 1 ? 'less than ' + n : v > 1 ? 'greater than ' + n : 'equal to ' + n;
  const o = ['less than ' + n, 'equal to ' + n, 'greater than ' + n];
  return {kind:'choice', v99:1, q:'<div class="ln-big">' + n + ' × ' + (k === 1 && !near && f[0] > f[1] && f[0] % f[1] && Math.random() < .5 ? show(f[0], f[1]) : frac(f[0], f[1])) + '</div>Without multiplying: is the answer less than, equal to, or greater than ' + n + '?', opts:o, a:o.indexOf(right),
    key:'sc:' + n + 'x' + f.join('/'), say:n + ' times ' + f[0] + ' over ' + f[1] + '. Is the answer less than, equal to, or greater than ' + n + '?', spkLabel:'Hear it', audioRate:0.92,
    why:'Multiplying by a fraction less than 1 makes it smaller; by exactly 1 keeps it the same; by more than 1 makes it bigger.'};
}
/* ---------- G5-o dividing with unit fractions (5.NF.7) ---------- */
function unitDiv(){
  const who = pick(NAMES), d = 2 + rnd(7), w = 2 + rnd(7), k = rnd(3); if(w === 2 && d === 2) return unitDiv();
  if(k === 0) return fq(big(frac(1, d) + ' ÷ ' + w + ' = ?'), [1, d * w], [[w, d], [1, d + w], [d, w]], 'ud1:1/' + d + '÷' + w, '1 over ' + d + ' divided by ' + w + '.', 'Sharing 1/' + d + ' into ' + w + ' equal parts makes each part 1/' + d * w + '.');
  if(k === 1){ const r = w * d;
    const o = shuffle([String(r), show(w, d), String(w + d)]);
    return {kind:'choice', v99:1, q:big(w + ' ÷ ' + frac(1, d) + ' = ?'), opts:o, a:o.indexOf(String(r)), key:'ud2:' + w + '÷1/' + d, say:w + ' divided by 1 over ' + d + '.', spkLabel:'Hear it', audioRate:0.92,
      why:'How many ' + '1/' + d + 's fit in ' + w + '? Each whole holds ' + d + ', so ' + w + ' × ' + d + ' = ' + r + '.'}; }
  const r = w * d, o = shuffle([String(r), show(w, d), String(w + d)]);
  return {kind:'choice', v99:1, q:big('🍞') + who + ' has ' + w + ' loaves of bread and cuts each into pieces that are ' + frac(1, d) + ' of a loaf. How many pieces are there?', opts:o, a:o.indexOf(String(r)),
    key:'ud3:' + w + '÷1/' + d, say:who + ' has ' + w + ' loaves and cuts them into pieces that are 1 over ' + d + ' of a loaf. How many pieces?', spkLabel:'Hear it', audioRate:0.92, why:w + ' ÷ 1/' + d + ' = ' + r + '.'};
}
/* ---------- H-1 rebuilt: mixed numbers with unlike denominators ---------- */
function mixedUnlike(){
  const [b, d] = pair(), w1 = 1 + rnd(4), a = num(b), w2 = 1 + rnd(3), c = num(d), L = lcm(b, d), add = Math.random() < .55;
  const t1 = (w1 * b + a) * (L / b), t2 = (w2 * d + c) * (L / d), top = add ? t1 + t2 : t1 - t2;
  if(top <= 0) return mixedUnlike();
  const mx = (w, n, dd) => '<span class="v99mx"><b>' + w + '</b>' + frac(n, dd) + '</span>';
  return fq('<div class="ln-big">' + mx(w1, a, b) + (add ? ' + ' : ' − ') + mx(w2, c, d) + ' = ?</div>', [top, L], [[(add ? w1 + w2 : w1 - w2) * L + (add ? a + c : a - c), L], [top + L, L], [top - 1, L]],
    'mu:' + w1 + ' ' + a + '/' + b + (add ? '+' : '-') + w2 + ' ' + c + '/' + d, w1 + ' and ' + a + ' over ' + b + (add ? ' plus ' : ' minus ') + w2 + ' and ' + c + ' over ' + d + '.',
    'Rename the fractions with denominator ' + L + ', ' + (add ? 'add' : 'subtract') + ' (regroup a whole if needed), then simplify.');
}
/* ---------- H-2 rebuilt: dividing fractions by fractions (6.NS.1) ---------- */
function fracDivFrac(){
  const b = pick([2, 3, 4, 5, 6, 8]), d = pick([2, 3, 4, 5, 6, 8]), a = num(b), c = num(d);
  return fq('<div class="ln-big">' + frac(a, b) + ' ÷ ' + frac(c, d) + ' = ?</div>', [a * d, b * c], [[a * c, b * d], [b * c, a * d], [a * d + 1, b * c]], 'fdf:' + a + '/' + b + '÷' + c + '/' + d,
    a + ' over ' + b + ' divided by ' + c + ' over ' + d + '.', 'Multiply by the reciprocal: ' + a + '/' + b + ' × ' + d + '/' + c + ' = ' + a * d + '/' + b * c + '. Ask: how many ' + c + '/' + d + 's fit in ' + a + '/' + b + '?');
}

const L = (id, skill, gen, sct, lesson) => ({id, skill, n:SHEET_N, sct, v99:1, gen, lesson});
const les = (title, sub, demo, steps, tip) => ({title, sub, demo:'<div class="say">' + demo + '</div>', steps, tip});
const NEW = [
  L('G5-j', 'A fraction is a division', fracDiv, 330, les('Fractions are divisions', 'a ÷ b = a⁄b', '3 pizzas shared by 4 → 3⁄4 each', ['The top number is what is being shared.','The bottom number is how many share it.','So 3 ÷ 4 is the same as 3⁄4.'], 'Cut 3 paper circles among 4 people: each gets 3 quarter-pieces, 3/4 of a circle.')),
  L('G5-k', 'Add and subtract unlike fractions', unlike, 390, les('Unlike denominators', 'Make the pieces the same size first', '1⁄2 + 1⁄3 = 3⁄6 + 2⁄6 = 5⁄6', ['Find a common denominator (a multiple of both).','Rename each fraction.','Add or subtract the tops, then simplify.'], 'Never add the bottoms: 1/2 + 1/3 is not 2/5. Fraction strips show why.')),
  L('G5-k2', 'Mixed numbers with unlike denominators', mixedUnlike, 420, les('Mixed numbers, unlike denominators', 'Rename, then add or subtract', '2 1⁄2 + 1 2⁄3 = 4 1⁄6', ['Rename the fractions with a common denominator.','Add or subtract the wholes and the fractions.','Regroup if the fraction part is too big or too small.'], 'Changing both to fractions first is slower but never fails.')),
  L('G5-l', 'Fraction word problems and estimates', unlikeWords, 390, les('Fractions in stories', 'Add, subtract, and estimate', '1⁄2 + 3⁄8 is a bit less than 1', ['Decide: put together (add) or take away (subtract).','Use a common denominator.','Check with benchmarks: is each fraction more or less than ½?'], 'Estimating first catches most mistakes: if both fractions are under ½, the sum is under 1.')),
  L('G5-m', 'Fraction × fraction', fracTimesFrac, 390, les('Multiplying fractions', 'A part of a part', '2⁄3 × 3⁄4 = 6⁄12 = 1⁄2', ['Multiply the tops.','Multiply the bottoms.','Simplify if you can.'], 'Draw it: shade 2/3 one way and 3/4 the other way. The overlap is the answer.')),
  L('G5-m2', 'Multiplying fractions in word problems', multWords, 420, les('Fraction × fraction in real life', 'Area and “of”', 'A 3⁄4 m × 2⁄3 m garden has area 1⁄2 m²', ['Decide what is being multiplied: side lengths, or a fraction “of” a fraction.','Change mixed numbers to improper fractions.','Multiply and simplify.'], 'Draw the garden on grid paper: the shaded corner is the area.')),
  L('G5-n', 'Multiplying as scaling', scaling, 330, les('Bigger or smaller?', 'Predict before you multiply', '20 × 3⁄4 &lt; 20 &nbsp; 20 × 5⁄4 &gt; 20', ['Is the fraction less than 1, equal to 1, or more than 1?','Less than 1 → the answer shrinks.','More than 1 → the answer grows.'], 'This is the idea behind recipes and maps: scale up or down.')),
  L('G5-o', 'Dividing with unit fractions', unitDiv, 360, les('Dividing with unit fractions', 'Sharing a part, or counting parts', '1⁄3 ÷ 2 = 1⁄6 &nbsp; 4 ÷ 1⁄3 = 12', ['A unit fraction ÷ a whole number: share it into more pieces (smaller).','A whole number ÷ a unit fraction: how many pieces fit? (bigger)','Check with a drawing.'], 'Ask "how many thirds are in 4 cakes?" — kids can count 12 pieces before learning any rule.'))
];
function install(){
  if(MATH.some(l => l.id === 'G5-j')) return;
  const i = MATH.findIndex(l => l.id === 'G5-i'); if(i >= 0) MATH.splice(i + 1, 0, ...NEW);
  const H1 = MATH.find(l => l.id === 'H-1'), H2 = MATH.find(l => l.id === 'H-2');
  if(H1){ H1.skill = 'Fractions: all four operations'; delete H1.build; H1.gen = fracReview; H1.v99 = 1;
    H1.lesson = les('All four operations', 'Which one does this problem need?', '+ − : common denominator &nbsp; × : tops and bottoms &nbsp; ÷ : flip and multiply', ['Read the sign (or the story) first.','Add or subtract: make a common denominator.','Multiply straight across; divide by multiplying by the reciprocal.'], 'A mixed review is the check that 5th-grade fractions have stuck before 6th-grade ratios.'); }
  if(H2){ H2.skill = 'Dividing fractions by fractions'; delete H2.build; H2.gen = fracDivFrac; H2.v99 = 1;
    H2.lesson = les('Dividing fractions', 'How many of these fit in that?', '3⁄4 ÷ 1⁄8 = 6', ['Ask how many of the second fraction fit into the first.','Or multiply by the reciprocal (flip the second fraction).','Simplify the answer.'], 'Start with easy ones you can picture: how many 1/4 cups are in 3/4 of a cup?'); }
}
install();
const IDS = NEW.map(l => l.id);
const is107 = initStages;
window.initStages = initStages = function(){
  is107();
  try{
    const to = MATH_STAGES.find(st => st.ids.includes('G5-i')); if(!to) return;
    MATH_STAGES.forEach(st => { if(st !== to) st.ids = st.ids.filter(id => !IDS.includes(id)); });
    IDS.forEach(id => { if(!to.ids.includes(id)) to.ids.push(id); });
    to.name = '5th grade: decimals, fractions, volume and coordinates';
    for(let k = MATH_STAGES.length - 1; k >= 0; k--) if(!MATH_STAGES[k].ids.length) MATH_STAGES.splice(k, 1);
  }catch(e){}
};
try{ initStages(); }catch(e){}
window.V107_MATH = NEW;
window.V107H = {fq, show, frac, key, gcd, num};
})();

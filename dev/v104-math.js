/* =====================================================================
   V10.4 — the core of 4th grade completed (CCSS 4.NBT.5–6, 4.NF.3–5, 4.NF.7, 4.MD.7, 4.OA.1–3):
   F-4a multiply with an area model · F-6c 4-digit ÷ 1-digit with remainders ·
   G-2b add and subtract fractions and mixed numbers · G-2d fraction word problems ·
   G-3b tenths + hundredths, compare decimals, decimals on a number line ·
   G-4e unknown angles · F-6d "times as many" and multi-step problems
   ===================================================================== */
(function(){
'use strict';
const ch = (q, opts, right, key, say, extra) => { const o = opts.map(String), a = o.indexOf(String(right));
  return Object.assign({kind:'choice', v99:1, q, opts:o, a, key, say: say || '', spkLabel:'Hear it', audioRate:0.9}, extra || {}); };
const pick3 = (a, cands) => { const s = [a]; cands.forEach(v => { if(s.length < 3 && v > 0 && !s.includes(v)) s.push(v); });
  let k = 1; while(s.length < 3){ const v = a + (k % 2 ? k : -k); if(v > 0 && !s.includes(v)) s.push(v); k++; } return shuffle(s); };
const big = s => '<div class="ln-big">' + s + '</div>';
const frac = (n, d) => '<span class="v99f"><i>' + n + '</i><i>' + d + '</i></span>';
const mixed = (w, n, d) => '<span class="v99mx">' + (w ? '<b>' + w + '</b>' : '') + (n ? frac(n, d) : '') + '</span>';
const fmt = n => n.toLocaleString('en-US');
const NAMES = ['Mia','Leo','Ana','Sam','Priya','Omar','Zoe','Kai','Nora','Dev','Ella','Ben'];
const fracOpts = (pairs, right) => { const seen = new Set(), o = []; pairs.forEach(p => { const k = p.join('/'); if(!seen.has(k) && p[0] >= 0 && p[1] > 0){ seen.add(k); o.push(p); } });
  const sh = shuffle(o.slice(0, 3)); return {opts:sh, a:sh.findIndex(p => p.join('/') === right.join('/'))}; };

/* ---------- F-4a area model ---------- */
function areaModel(){
  const two = Math.random() < .5;
  if(two){
    const a = 11 + rnd(88), b = 11 + rnd(38), at = Math.floor(a / 10) * 10, ao = a % 10, bt = Math.floor(b / 10) * 10, bo = b % 10;
    if(!ao || !bo) return areaModel();
    const parts = [at * bt, at * bo, ao * bt, ao * bo], ans = a * b;
    const box = '<table class="v99am"><tr><th></th><th>' + at + '</th><th>' + ao + '</th></tr><tr><th>' + bt + '</th><td>' + fmt(parts[0]) + '</td><td>' + fmt(parts[2]) + '</td></tr><tr><th>' + bo + '</th><td>' + fmt(parts[1]) + '</td><td>?</td></tr></table>';
    return ch(big(a + ' × ' + b) + box + 'Fill in the last box, then add all four parts. What is ' + a + ' × ' + b + '?', pick3(ans, [parts[0] + parts[3], ans - parts[1], parts[0] + parts[1] + parts[2]]).map(fmt), fmt(ans), 'am2:' + a + 'x' + b,
      a + ' times ' + b + '. Use the area model.', {why:fmt(parts[0]) + ' + ' + fmt(parts[1]) + ' + ' + fmt(parts[2]) + ' + ' + fmt(parts[3]) + ' = ' + fmt(ans)});
  }
  const n = 1000 + rnd(8999), m = 3 + rnd(7), th = Math.floor(n / 1000) * 1000, hu = Math.floor(n % 1000 / 100) * 100, te = Math.floor(n % 100 / 10) * 10, on = n % 10, ans = n * m;
  const cells = [th, hu, te, on].filter(Boolean);
  const box = '<table class="v99am"><tr><th></th>' + cells.map(c => '<th>' + fmt(c) + '</th>').join('') + '</tr><tr><th>' + m + '</th>' + cells.map((c, i) => '<td>' + (i === cells.length - 1 ? '?' : fmt(c * m)) + '</td>').join('') + '</tr></table>';
  return ch(big(fmt(n) + ' × ' + m) + box + 'Fill in the last box, then add the parts. What is ' + fmt(n) + ' × ' + m + '?', pick3(ans, [ans - on * m, ans + m * 10, th * m + hu * m]).map(fmt), fmt(ans), 'am1:' + n + 'x' + m, fmt(n) + ' times ' + m + '. Add the parts of the area model.');
}
/* ---------- F-6c 4-digit ÷ 1-digit with remainders ---------- */
function bigDiv(){
  const b = 3 + rnd(7), q = Math.ceil(1000 / b) + rnd(Math.floor(9999 / b) - Math.ceil(1000 / b)), r = rnd(b), n = q * b + r;
  if(n > 9999) return bigDiv();
  const right = r ? fmt(q) + ' R' + r : fmt(q);
  const alt = [r ? fmt(q) + ' R' + (r + 1 < b ? r + 1 : r - 1) : fmt(q) + ' R1', r ? fmt(q + 1) + ' R' + r : fmt(q + 1), fmt(Math.floor(q / 10)) + (r ? ' R' + r : '')];
  const o = [right]; alt.forEach(x => { if(o.length < 3 && !o.includes(x) && !/ R0$/.test(x)) o.push(x); });
  return ch(big(fmt(n) + ' ÷ ' + b + ' = ?'), shuffle(o), right, 'bd:' + n + ':' + b, fmt(n) + ' divided by ' + b + '.', {why:fmt(q) + ' × ' + b + (r ? ' + ' + r : '') + ' = ' + fmt(n)});
}
/* ---------- G-2b add and subtract fractions and mixed numbers ---------- */
function addSubFrac(){
  const d = pick([4, 5, 6, 8, 10, 12]), k = rnd(3);
  if(k === 0){ let a = 2 + rnd(d - 2), b = 1 + rnd(a - 1); const ans = [a - b, d];
    const f = fracOpts([ans, [a - b, 0], [a + b, d], [a - b + 1, d], [a - b, d - 1]].filter(p => p[1]), ans);
    return {kind:'choice', v99:1, q:'<div class="ln-big">' + frac(a, d) + ' − ' + frac(b, d) + ' = ?</div>', opts:f.opts.map(p => frac(p[0], p[1])), a:f.a, key:'fs:' + a + '-' + b + '/' + d, say:a + ' over ' + d + ' minus ' + b + ' over ' + d + '.', spkLabel:'Hear it', audioRate:0.9, why:'Same size pieces: subtract the tops, keep the bottom.'}; }
  if(k === 1){ /* decompose */ const n = 3 + rnd(d - 3 > 0 ? d - 3 : 1), a1 = 1 + rnd(n - 1), a2 = n - a1;
    const right = a1 + '/' + d + ' + ' + a2 + '/' + d, w1 = a1 + '/' + d + ' + ' + a2 + '/' + (d * 2), w2 = a1 + '/' + d + ' + ' + (a2 + 1) + '/' + d;
    const o = shuffle([right, w1, w2]);
    return ch('<div class="ln-big">' + frac(n, d) + ' = ?</div>Which is another way to write it?', o, right, 'fdc:' + n + '/' + d + ':' + a1, n + ' over ' + d + '. Which is another way to write it?', {why:'The tops add to ' + n + ' and the pieces stay ' + d + 'ths.'}); }
  const w1 = 1 + rnd(3), n1 = 1 + rnd(d - 1), w2 = 1 + rnd(3), n2 = 1 + rnd(d - 1), add = Math.random() < .6;
  if(!add && (w1 * d + n1) <= (w2 * d + n2)) return addSubFrac();
  const tot = add ? (w1 * d + n1) + (w2 * d + n2) : (w1 * d + n1) - (w2 * d + n2), W = Math.floor(tot / d), N = tot % d;
  const cand = [[W, N], [add ? w1 + w2 : w1 - w2, add ? (n1 + n2) % d : Math.abs(n1 - n2)], [W + 1, N], [W, (N + 1) % d], [W - 1 >= 0 ? W - 1 : W + 2, N]];
  const seen = new Set(), o = []; cand.forEach(c => { const key = c.join(' '); if(!seen.has(key) && c[0] >= 0){ seen.add(key); o.push(c); } });
  const sh = shuffle(o.slice(0, 3));
  return {kind:'choice', v99:1, q:'<div class="ln-big">' + mixed(w1, n1, d) + ' ' + (add ? '+' : '−') + ' ' + mixed(w2, n2, d) + ' = ?</div>', opts:sh.map(c => mixed(c[0], c[1], d) || '0'), a:sh.findIndex(c => c[0] === W && c[1] === N),
    key:'mxs:' + w1 + ' ' + n1 + (add ? '+' : '-') + w2 + ' ' + n2 + '/' + d, say:w1 + ' and ' + n1 + ' over ' + d + (add ? ' plus ' : ' minus ') + w2 + ' and ' + n2 + ' over ' + d + '.', spkLabel:'Hear it', audioRate:0.9,
    why:'Change both to fractions (or regroup a whole), ' + (add ? 'add' : 'subtract') + ', then change back to a mixed number.'};
}
/* ---------- G-2d fraction word problems (add, subtract, fraction × whole) ---------- */
function fracWords(){
  const who = pick(NAMES), d = pick([4, 8, 3, 6]), k = rnd(3);
  if(k === 0){ const a = 1 + rnd(d - 1), b = 1 + rnd(d - 1), t = a + b, W = Math.floor(t / d), N = t % d;
    const right = W ? (N ? W + ' ' + N + '/' + d : String(W)) : t + '/' + d;
    const o = shuffle([...new Set([right, t + '/' + (d * 2), (t + 1) + '/' + d])]);
    return ch(big('🥧') + who + ' ate ' + a + '/' + d + ' of a pie and a friend ate ' + b + '/' + d + '. How much pie did they eat together?', o, right, 'fw1:' + a + '+' + b + '/' + d, who + ' ate ' + a + ' over ' + d + ' of a pie and a friend ate ' + b + ' over ' + d + '. How much together?'); }
  if(k === 1){ const a = 2 + rnd(d - 2), b = 1 + rnd(a - 1), right = (a - b) + '/' + d;
    const o = shuffle([...new Set([right, (a + b) + '/' + d, (a - b) + '/' + (d * 2 === d ? d + 1 : 2 * d)])]);
    return ch(big('🎀') + who + ' had ' + a + '/' + d + ' of a yard of ribbon and used ' + b + '/' + d + ' of a yard. How much ribbon is left?', o, right, 'fw2:' + a + '-' + b + '/' + d, who + ' had ' + a + ' over ' + d + ' of a yard of ribbon and used ' + b + ' over ' + d + '. How much is left?'); }
  const n = Math.random() < .5 ? 1 : 2 + rnd(Math.max(1, d - 2)), m = 3 + rnd(6), t = n * m, W = Math.floor(t / d), N = t % d, right = W ? (N ? W + ' ' + N + '/' + d : String(W)) : t + '/' + d;
  const o = shuffle([...new Set([right, n + '/' + (d * m), (m + n) + '/' + d])]);
  return ch(big('🥛') + who + ' drinks ' + n + '/' + d + ' of a liter of milk each day for ' + m + ' days. How much milk is that?', o.map(x => x + ' L'), right + ' L', 'fw3:' + m + 'x' + n + '/' + d, who + ' drinks ' + n + ' over ' + d + ' of a liter each day for ' + m + ' days. How much milk?');
}
/* ---------- G-3b decimals: tenths + hundredths, compare, number line ---------- */
function decimals2(){
  const k = rnd(3);
  if(k === 0){ const t = 1 + rnd(9), h = 1 + rnd(9), right = (t * 10 + h) + '/100';
    const o = shuffle([...new Set([right, (t + h) + '/100', (t + h) + '/10'])]);
    return ch('<div class="ln-big">' + frac(t, 10) + ' + ' + frac(h, 100) + ' = ?</div>Change tenths to hundredths first.', o.map(x => { const [a, b] = x.split('/'); return frac(a, b); }), frac(t * 10 + h, 100), 'dth:' + t + '+' + h, t + ' tenths plus ' + h + ' hundredths.', {why:t + '/10 = ' + t * 10 + '/100, so the answer is ' + (t * 10 + h) + '/100 = ' + ((t * 10 + h) / 100).toFixed(2) + '.'}); }
  if(k === 1){ let a = (1 + rnd(9)) / 10, b = (10 + rnd(90)) / 100; if(Math.abs(a - b) < 1e-9) b += 0.01; const A = a.toFixed(1), B = b.toFixed(2), sym = a > b ? '&gt;' : '&lt;';
    return ch(big(A + ' &nbsp;▢&nbsp; ' + B) + 'Which sign goes in the box?', ['&gt; greater than', '&lt; less than', '= equal'], sym === '&gt;' ? '&gt; greater than' : '&lt; less than', 'dcm:' + A + ':' + B, 'Compare ' + A + ' and ' + B + '.', {why:'Write both with two places: ' + a.toFixed(2) + ' and ' + B + '. Longer does not mean bigger.'}); }
  const h = 5 + rnd(90), W = 280;
  let s = '<svg class="v99nl" viewBox="-14 -26 ' + (W + 28) + ' 66" width="100%"><line x1="0" y1="10" x2="' + W + '" y2="10"/>';
  for(let i = 0; i <= 10; i++){ const x = i * W / 10; s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="20"/>' + (i % 5 ? '' : '<text x="' + x + '" y="38" text-anchor="middle">' + (i / 10).toFixed(1) + '</text>'); }
  const tenth = Math.round(h / 10); s += '<circle cx="' + (tenth * W / 10) + '" cy="10" r="7" class="pt"/></svg>';
  const right = (tenth / 10).toFixed(1); if(tenth === 0 || tenth === 10) return decimals2();
  const o = shuffle([right, (tenth / 100).toFixed(2), String(tenth)]);
  return ch(s + 'What decimal is at the dot?', o, right, 'dnl:' + tenth, 'What decimal is at the dot?');
}
/* ---------- G-4e unknown angles ---------- */
function angleFig(total, known){
  const c = [40, 120], R = 100, rad = x => x * Math.PI / 180, pt = a => [c[0] + R * Math.cos(rad(-a)), c[1] + R * Math.sin(rad(-a))];
  const straight = total === 180, cx = straight ? 150 : 40, C = [cx, 120], P = a => [C[0] + R * Math.cos(rad(-a)), C[1] + R * Math.sin(rad(-a))];
  const [kx, ky] = P(known), [ex, ey] = P(total), arc = (a0, a1, r) => { const [x0, y0] = [C[0] + r * Math.cos(rad(-a0)), C[1] + r * Math.sin(rad(-a0))], [x1, y1] = [C[0] + r * Math.cos(rad(-a1)), C[1] + r * Math.sin(rad(-a1))]; return 'M' + x0 + ' ' + y0 + ' A' + r + ' ' + r + ' 0 0 0 ' + x1 + ' ' + y1; };
  const mid = (a0, a1, r) => [C[0] + r * Math.cos(rad(-(a0 + a1) / 2)), C[1] + r * Math.sin(rad(-(a0 + a1) / 2))];
  const [lx, ly] = mid(0, known, 58), [qx, qy] = mid(known, total, 58);
  let s = '<svg class="v99ang" viewBox="' + (straight ? '30 0 240 140' : '0 0 180 140') + '" width="' + (straight ? 300 : 220) + '" style="max-width:90vw">';
  s += '<line x1="' + C[0] + '" y1="' + C[1] + '" x2="' + (C[0] + R + 10) + '" y2="' + C[1] + '" class="ray"/>';
  s += '<line x1="' + C[0] + '" y1="' + C[1] + '" x2="' + ex + '" y2="' + ey + '" class="ray"/>';
  s += '<line x1="' + C[0] + '" y1="' + C[1] + '" x2="' + kx + '" y2="' + ky + '" class="ray2"/>';
  if(!straight) s += '<path d="M' + (C[0] + 14) + ' ' + C[1] + ' V' + (C[1] - 14) + ' H' + C[0] + '" class="sq"/>';
  s += '<path d="' + arc(0, known, 34) + '" class="arc"/><path d="' + arc(known, total, 40) + '" class="arc2"/>';
  s += '<text x="' + lx + '" y="' + (ly + 5) + '" text-anchor="middle" class="kn">' + known + '°</text><text x="' + qx + '" y="' + (qy + 5) + '" text-anchor="middle" class="kn">?</text>';
  return s + '<circle cx="' + C[0] + '" cy="' + C[1] + '" r="4"/></svg>';
}
function unknownAngle(){
  if(Math.random() < .5){ const a = 15 + rnd(61), b = 90 - a;
    return ch('<div class="v99clkw">' + angleFig(90, a) + '</div>The whole angle is a right angle. What is the missing angle?', pick3(b, [180 - a, a, b + 10]).map(v => v + '°'), b + '°', 'ua1:' + a, 'The whole angle is a right angle. One part is ' + a + ' degrees. What is the missing angle?', {why:'A right angle is 90°. 90° − ' + a + '° = ' + b + '°.'}); }
  const a = 25 + rnd(131), b = 180 - a;
  return ch('<div class="v99clkw">' + angleFig(180, a) + '</div>The two angles make a straight line. What is the missing angle?', pick3(b, [90 - a > 0 ? 90 - a : a + 10, a, b - 10]).map(v => v + '°'), b + '°', 'ua2:' + a, 'The two angles make a straight line. One is ' + a + ' degrees. What is the missing angle?', {why:'A straight line is 180°. 180° − ' + a + '° = ' + b + '°.'});
}
/* ---------- F-6d "times as many" and multi-step ---------- */
function timesAsMany(){
  const who = pick(NAMES), other = pick(NAMES.filter(x => x !== who)), k = rnd(3), s = 3 + rnd(9), t = 2 + rnd(7);
  if(k === 0) return ch(big('⭐') + other + ' has ' + s + ' stickers. ' + who + ' has ' + t + ' times as many. How many stickers does ' + who + ' have?', pick3(s * t, [s + t, s * t - s, s * (t + 1)]), s * t, 'tm1:' + s + 'x' + t, other + ' has ' + s + ' stickers. ' + who + ' has ' + t + ' times as many. How many?');
  if(k === 1){ const big2 = s * t;
    return ch(big('📚') + who + ' read ' + big2 + ' pages. That is ' + t + ' times as many as ' + other + '. How many pages did ' + other + ' read?', pick3(s, [big2 - t, big2 * t, s + 1]), s, 'tm2:' + big2 + ':' + t, who + ' read ' + big2 + ' pages, ' + t + ' times as many as ' + other + '. How many did ' + other + ' read?'); }
  const price = 4 + rnd(9), n = 3 + rnd(6), cost = price * n, paid = [20, 50, 100].find(v => v > cost) || 100, change = paid - cost;
  if(paid <= cost) return timesAsMany();
  return ch(big('🎟️') + who + ' buys ' + n + ' tickets for $' + price + ' each and pays with $' + paid + '. How much change does ' + who + ' get?', pick3(change, [price * n, paid - price, change + price]).map(v => '$' + v), '$' + change, 'tm3:' + price + 'x' + n + ':' + paid, who + ' buys ' + n + ' tickets for ' + price + ' dollars each and pays with ' + paid + ' dollars. How much change?');
}

const L = (id, skill, gen, sct, lesson) => ({id, skill, n:SHEET_N, sct, v99:1, gen, lesson});
const les = (title, sub, demo, steps, tip) => ({title, sub, demo:'<div class="say">' + demo + '</div>', steps, tip});
const NEW = {
  'F-4':[L('F-4a', 'Multiply with an area model', areaModel, 390, les('The area model', 'Split numbers by place value, multiply each part', '23 × 14 → 200 + 80 + 30 + 12 = 322', ['Split each number into tens and ones (or thousands, hundreds…).','Multiply each pair of parts to fill the boxes.','Add all the parts.'], 'The area model shows why the standard method works. Once it makes sense, the column method is just a shortcut.'))],
  'F-6b':[L('F-6c', '4-digit ÷ 1-digit with remainders', bigDiv, 420, les('Dividing big numbers', 'Divide, multiply, subtract, bring down', '4,573 ÷ 6 = 762 R1', ['Start with the biggest place that 6 fits into.','Divide, multiply, subtract, bring down the next digit.','Whatever is left at the end is the remainder.'], 'Check: quotient × divisor + remainder should give back the starting number.')),
         L('F-6d', '“Times as many” and multi-step problems', timesAsMany, 390, les('Times as many', 'Compare by multiplying', '3 times as many as 5 → 15', ['“Times as many” means multiply.','If you know the bigger amount, divide to find the smaller.','For two steps, solve one part, then use it.'], 'Draw one bar for the smaller amount and several equal bars for the bigger amount.'))],
  'G-2a':[L('G-2b', 'Add and subtract fractions and mixed numbers', addSubFrac, 390, les('Adding and subtracting fractions', 'Same-size pieces', '2 3⁄4 + 1 2⁄4 = 4 1⁄4', ['Add or subtract the tops; the bottom stays the same.','With mixed numbers, add the wholes and the parts.','If the parts make more than a whole, regroup.'], 'Use fraction strips: you can only add pieces of the same size.')),
         L('G-2d', 'Fraction word problems', fracWords, 390, les('Fractions in stories', 'Add, subtract, or multiply', '3 × 1⁄4 liter = 3⁄4 liter', ['Read what happens: put together, take away, or the same amount many times?','Add, subtract, or multiply the fraction.','Write the answer with its unit.'], 'Ask her to draw the pie, ribbon or jug before solving.'))],
  'G-3a':[L('G-3b', 'Decimals: add, compare, number line', decimals2, 360, les('More with decimals', 'Tenths and hundredths', '0.3 + 0.04 = 0.34 &nbsp; 0.5 &gt; 0.45', ['To add tenths and hundredths, change tenths to hundredths.','To compare, line up the decimal points and write both with two places.','On a number line, each small jump is one tenth.'], 'Longer is not bigger: 0.5 is more than 0.45. Money makes it clear: 50¢ vs 45¢.'))],
  'G-4b':[L('G-4e', 'Finding unknown angles', unknownAngle, 330, les('Angles add up', 'A right angle is 90°, a straight line is 180°', '35° + ? = 90° → 55°', ['Find the whole: 90° for a right angle, 180° for a straight line.','Subtract the part you know.','Check: the parts add up to the whole.'], 'Fold a paper corner into two parts and measure both — they always make 90°.'))]
};
function install(){
  if(MATH.some(l => l.id === 'F-4a')) return;
  Object.keys(NEW).forEach(after => { const i = MATH.findIndex(l => l.id === after); if(i >= 0) MATH.splice(i + 1, 0, ...NEW[after]); });
}
install();
const G4 = ['G-4e'];
const is104 = initStages;
window.initStages = initStages = function(){
  is104();
  try{ const from = MATH_STAGES.find(st => st.ids.includes('G-4e') && !st.ids.includes('G-4b')), to = MATH_STAGES.find(st => st.ids.includes('G-4b'));
    if(from && to){ from.ids = from.ids.filter(id => id !== 'G-4e'); to.ids.splice(to.ids.indexOf('G-4b') + 1, 0, 'G-4e'); }
    for(let k = MATH_STAGES.length - 1; k >= 0; k--) if(!MATH_STAGES[k].ids.length) MATH_STAGES.splice(k, 1);
  }catch(e){}
};
try{ initStages(); }catch(e){}
window.V104_MATH = [].concat(...Object.values(NEW));
})();

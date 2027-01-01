/* =====================================================================
   V10.5 — 5th-grade math (CCSS 5.NBT, 5.MD, 5.G), before the 6th-grade H levels:
   G-5a powers of ten · G-5b decimals to thousandths: read, compare, round ·
   G-5c 3-digit × 2-digit · G-5d divide by a 2-digit number · G-5e add and subtract decimals ·
   G-5f multiply and divide decimals · G-5g volume · G-5h the coordinate plane · G-5i metric conversions
   ===================================================================== */
(function(){
'use strict';
const ch = (q, opts, right, key, say, extra) => { const o = opts.map(String), a = o.indexOf(String(right));
  return Object.assign({kind:'choice', v99:1, q, opts:o, a, key, say: say || '', spkLabel:'Hear it', audioRate:0.92}, extra || {}); };
const uniq3 = (right, cands) => { const o = [right]; cands.forEach(c => { if(o.length < 3 && !o.includes(c)) o.push(c); }); return shuffle(o); };
const big = s => '<div class="ln-big">' + s + '</div>';
const fmt = n => n.toLocaleString('en-US');
const dec = (x, p) => { const s = x.toFixed(p); return s.includes('.') ? s.replace(/\.?0+$/, '') : s; };   /* 2.50 → "2.5" */
const NAMES = ['Mia','Leo','Ana','Sam','Priya','Omar','Zoe','Kai','Nora','Dev','Ella','Ben'];

/* ---------- G-5a powers of ten ---------- */
function powers10(){
  const k = rnd(3);
  if(k === 0){ const e = 1 + rnd(5), v = Math.pow(10, e);
    return ch(big('10<sup>' + e + '</sup> = ?'), uniq3(fmt(v), [fmt(10 * e), fmt(v * 10), fmt(v / 10)]), fmt(v), 'p10:' + e, 'What is 10 to the power of ' + e + '?', {why:'10 to the ' + e + ' means ' + e + ' tens multiplied: a 1 with ' + e + ' zeros.'}); }
  const x = (10 + rnd(990)) / 100, e = 1 + rnd(3), mul = Math.random() < .5;
  const right = mul ? dec(x * Math.pow(10, e), 2) : dec(x / Math.pow(10, e), 5);
  const wrong1 = mul ? dec(x * Math.pow(10, e - 1 || 2), 2) : dec(x / Math.pow(10, e + 1), 6), wrong2 = mul ? dec(x / Math.pow(10, e), 5) : dec(x * Math.pow(10, e), 2);
  return ch(big(dec(x, 2) + (mul ? ' × ' : ' ÷ ') + fmt(Math.pow(10, e)) + ' = ?'), uniq3(right, [wrong1, wrong2, dec(+right * 10, 6)]), right, 'p10b:' + x + (mul ? 'x' : 'd') + e, dec(x, 2) + (mul ? ' times ' : ' divided by ') + Math.pow(10, e) + '.',
    {why:(mul ? 'Multiplying' : 'Dividing') + ' by ' + fmt(Math.pow(10, e)) + ' moves every digit ' + e + ' place' + (e > 1 ? 's' : '') + ' to the ' + (mul ? 'left' : 'right') + '.'});
}
/* ---------- G-5b decimals to thousandths ---------- */
function thousandths(){
  const k = rnd(3);
  if(k === 0){ const n = 1 + rnd(9), t = rnd(10), h = rnd(10), th = 1 + rnd(9), x = n + t / 10 + h / 100 + th / 1000, s = x.toFixed(3);
    const names = ['tenths','hundredths','thousandths'], pos = rnd(3), d = +s.split('.')[1][pos]; if(!d) return thousandths();
    const val = d / Math.pow(10, pos + 1), right = dec(val, 3);
    return ch(big(s) + 'What is the value of the digit ' + d + ' in the ' + names[pos] + ' place?', uniq3(right, [String(d), dec(val * 10, 3), dec(val / 10, 4)]), right, 'th1:' + s + ':' + pos, 'What is the value of the digit ' + d + ' in the ' + names[pos] + ' place of ' + s + '?'); }
  if(k === 1){ let a = (100 + rnd(900)) / 1000, b = (10 + rnd(90)) / 100; if(Math.abs(a - b) < 1e-9) b += .01; const A = dec(a, 3), B = dec(b, 2);
    return ch(big(A + ' &nbsp;▢&nbsp; ' + B) + 'Which sign goes in the box?', ['&gt;', '&lt;', '='], a > b ? '&gt;' : '&lt;', 'th2:' + A + ':' + B, 'Compare ' + A + ' and ' + B + '.', {why:'Write both with three places and compare digit by digit. More digits does not mean bigger.'}); }
  const x = (1000 + rnd(9000)) / 1000, to = pick([0, 1, 2]), word = ['whole number', 'tenth', 'hundredth'][to];
  const f = Math.pow(10, to), r = Math.round(x * f) / f, right = r.toFixed(to), other = ((Math.round(x * f) === Math.floor(x * f) ? Math.floor(x * f) + 1 : Math.floor(x * f)) / f).toFixed(to);
  if(Math.abs(x * f - Math.floor(x * f) - .5) < 1e-9) return thousandths();
  return ch(big(x.toFixed(3)) + 'Round to the nearest ' + word + '.', uniq3(right, [other, x.toFixed(to + 1), (r + (r >= x ? -2 : 2) / f).toFixed(to)].filter(c => Math.abs(+c - r) > 1e-9)), right, 'th3:' + x.toFixed(3) + ':' + to, 'Round ' + x.toFixed(3) + ' to the nearest ' + word + '.');
}
/* ---------- G-5c 3-digit × 2-digit (write the answer) ---------- */
function mult32(){ const it = mkNum(101 + rnd(899), 11 + rnd(88), '×'); it.v99 = 1; return it; }
/* ---------- G-5d divide by a 2-digit number ---------- */
function div2(){
  if(Math.random() < .6){ const b = 11 + rnd(39), q = 11 + rnd(Math.max(1, Math.floor(9999 / b) - 11)); if(b * q > 9999) return div2(); const it = mkNum(b * q, b, '÷'); it.v99 = 1; return it; }
  const b = 12 + rnd(38), q = 5 + rnd(60), r = 1 + rnd(b - 1), n = b * q + r, right = q + ' R' + r;
  const cands = [q + ' R' + (r + 1 < b ? r + 1 : r - 1), (q + 1) + ' R' + r, (q - 1) + ' R' + r].filter(x => !/ R0$/.test(x));
  return ch(big(fmt(n) + ' ÷ ' + b + ' = ?'), uniq3(right, cands), right, 'd2:' + n + ':' + b, fmt(n) + ' divided by ' + b + '.',
    {why:'Estimate with round numbers first, then check: ' + q + ' × ' + b + ' + ' + r + ' = ' + fmt(n) + '.'});
}
/* ---------- G-5e add and subtract decimals ---------- */
function addSubDec(){
  const add = Math.random() < .55, a = (100 + rnd(9900)) / 100, b = (1 + rnd(99)) / (Math.random() < .5 ? 10 : 100);
  if(!add && b >= a) return addSubDec();
  const r = add ? a + b : a - b, right = dec(r, 2);
  /* real mistake: lining up the last digits instead of the decimal points */
  const mis = (() => { const A = a.toFixed(2).replace('.', ''), B = dec(b, 2).replace('.', '').replace(/^0+/, '') || '0'; const v = add ? (+A + +B) / 100 : (+A - +B) / 100; return dec(v, 2); })();
  return ch(big(dec(a, 2) + (add ? ' + ' : ' − ') + dec(b, 2) + ' = ?'), uniq3(right, [mis, dec(add ? r + .1 : (r > .1 ? r - .1 : r + .1), 2), dec(r + 1, 2)]), right, 'ad:' + a + (add ? '+' : '-') + b, dec(a, 2) + (add ? ' plus ' : ' minus ') + dec(b, 2) + '.',
    {why:'Line up the decimal points, not the last digits. Fill empty places with zeros.'});
}
/* ---------- G-5f multiply and divide decimals ---------- */
function mulDivDec(){
  const k = rnd(3);
  if(k === 0){ const a = (11 + rnd(89)) / 10, m = 2 + rnd(8), right = dec(a * m, 2);
    return ch(big(dec(a, 1) + ' × ' + m + ' = ?'), uniq3(right, [dec(a * m * 10, 1), dec(a * m / 10, 3), dec(a * m + .1, 2)]), right, 'md1:' + a + 'x' + m, dec(a, 1) + ' times ' + m + '.', {why:'Multiply as whole numbers (' + Math.round(a * 10) + ' × ' + m + ' = ' + Math.round(a * 10) * m + '), then put back one decimal place.'}); }
  if(k === 1){ const a = (1 + rnd(9)) / 10, b = (1 + rnd(9)) / 10, right = dec(a * b, 2);
    return ch(big(dec(a, 1) + ' × ' + dec(b, 1) + ' = ?'), uniq3(right, [dec(a * b * 10, 2), dec(a + b, 1), dec(a * b * 100, 0)]), right, 'md2:' + a + 'x' + b, dec(a, 1) + ' times ' + dec(b, 1) + '.', {why:'Tenths times tenths makes hundredths: ' + Math.round(a * 10) + ' × ' + Math.round(b * 10) + ' = ' + Math.round(a * 10) * Math.round(b * 10) + ' hundredths.'}); }
  const m = 2 + rnd(7), q = (11 + rnd(89)) / 10, n = q * m, right = dec(q, 1);
  return ch(big(dec(n, 2) + ' ÷ ' + m + ' = ?'), uniq3(right, [dec(q * 10, 0), dec(q / 10, 2), dec(q + .1, 1)]), right, 'md3:' + dec(n, 2) + ':' + m, dec(n, 2) + ' divided by ' + m + '.', {why:'Divide as usual and keep the decimal point in the same place.'});
}
/* ---------- G-5g volume ---------- */
function prism(l, w, h){
  const u = 34, dx = 17, dy = 13; let s = '<svg class="v99vol" viewBox="-4 -' + (w * dy + 4) + ' ' + (l * u + w * dx + 12) + ' ' + (h * u + w * dy + 8) + '" width="' + Math.min(340, l * u + w * dx + 12) + '" style="max-width:85vw">';
  for(let z = 0; z < h; z++) for(let y = w - 1; y >= 0; y--) for(let x = 0; x < l; x++){
    const X = x * u + y * dx, Y = (h - 1 - z) * u - y * dy;
    if(y === 0 || z === h - 1 || x === l - 1){
      if(y === 0) s += '<rect x="' + X + '" y="' + Y + '" width="' + u + '" height="' + u + '" class="f"/>';
      if(z === h - 1) s += '<path d="M' + X + ' ' + Y + ' l' + dx + ' ' + (-dy) + ' h' + u + ' l' + (-dx) + ' ' + dy + 'z" class="t"/>';
      if(x === l - 1) s += '<path d="M' + (X + u) + ' ' + Y + ' l' + dx + ' ' + (-dy) + ' v' + u + ' l' + (-dx) + ' ' + dy + 'z" class="s"/>';
    } }
  return s + '</svg>';
}
function volume(){
  const l = 2 + rnd(4), w = 2 + rnd(3), h = 2 + rnd(3), V = l * w * h;
  if(Math.random() < .5)
    return ch('<div class="v99clkw">' + prism(l, w, h) + '</div>' + (Math.random() < .5 ? 'The box is ' + l + ' cubes long, ' + w + ' cubes deep and ' + h + ' cubes tall. ' : 'Count the cubes along each edge. ') + 'What is its volume?', uniq3(V + ' cubic units', [(l * w + w * h + l * h) + ' cubic units', (l + w + h) + ' cubic units', (l * w) + ' cubic units', (V + l * w) + ' cubic units']), V + ' cubic units', 'vo1:' + l + w + h,
      'The box is ' + l + ' cubes long, ' + w + ' deep and ' + h + ' tall. What is its volume?', {why:'Volume = length × width × height = ' + l + ' × ' + w + ' × ' + h + ' = ' + V + ' cubic units. One layer has ' + l * w + ' cubes, and there are ' + h + ' layers.'});
  const L = 4 + rnd(9), W = 2 + rnd(6), Hh = 2 + rnd(8), v = L * W * Hh, u = pick(['cm', 'in', 'ft']);
  if(Math.random() < .5) return ch(big('V = ' + L + ' × ' + W + ' × ' + Hh) + 'A box is ' + L + ' ' + u + ' long, ' + W + ' ' + u + ' wide and ' + Hh + ' ' + u + ' tall. What is its volume?', uniq3(v + ' cubic ' + u, [(L + W + Hh) + ' cubic ' + u, (L * W) + ' cubic ' + u, 2 * (L * W + W * Hh + L * Hh) + ' cubic ' + u]), v + ' cubic ' + u, 'vo2:' + L + 'x' + W + 'x' + Hh, 'What is the volume of a box ' + L + ' by ' + W + ' by ' + Hh + '?');
  return ch(big('V = ' + v + ' cubic ' + u) + 'A box holds ' + v + ' cubic ' + u + '. It is ' + L + ' ' + u + ' long and ' + W + ' ' + u + ' wide. How tall is it?', uniq3(Hh + ' ' + u, [(v - L * W) + ' ' + u, (Hh + 1) + ' ' + u, (L * W) + ' ' + u]), Hh + ' ' + u, 'vo3:' + L + 'x' + W + 'x' + Hh, 'The volume is ' + v + '. The length is ' + L + ' and the width is ' + W + '. How tall?');
}
/* ---------- G-5h the coordinate plane ---------- */
function grid10(px, py, label){
  const u = 24, N = 10; let s = '<svg class="v99cp" viewBox="-22 -8 ' + (N * u + 34) + ' ' + (N * u + 34) + '" width="100%">';
  for(let i = 0; i <= N; i++){ s += '<line x1="' + i * u + '" y1="0" x2="' + i * u + '" y2="' + N * u + '" class="gl"/><line x1="0" y1="' + i * u + '" x2="' + N * u + '" y2="' + i * u + '" class="gl"/>';
    s += '<text x="' + i * u + '" y="' + (N * u + 16) + '" text-anchor="middle">' + i + '</text>' + (i ? '<text x="-8" y="' + (N * u - i * u + 4) + '" text-anchor="end">' + i + '</text>' : ''); }
  s += '<line x1="0" y1="' + N * u + '" x2="' + N * u + '" y2="' + N * u + '" class="ax"/><line x1="0" y1="0" x2="0" y2="' + N * u + '" class="ax"/>';
  s += '<circle cx="' + px * u + '" cy="' + (N * u - py * u) + '" r="7" class="pt"/><text x="' + (px * u + 10) + '" y="' + (N * u - py * u - 8) + '" class="lb">' + label + '</text></svg>';
  return s;
}
function coords(){
  let x = 1 + rnd(9), y = 1 + rnd(9); if(x === y) y = y % 9 + 1;
  const right = '(' + x + ', ' + y + ')';
  return ch(grid10(x, y, 'A') + 'What are the coordinates of point A?', uniq3(right, ['(' + y + ', ' + x + ')', '(' + x + ', ' + (y + 1) + ')', '(' + (x + 1) + ', ' + y + ')']), right, 'cp:' + x + ',' + y, 'What are the coordinates of point A?',
    {why:'Go across first (the x number), then up (the y number): (' + x + ', ' + y + ').'});
}
/* ---------- G-5i metric conversions ---------- */
function metric(){
  const C = [['meters','centimeters',100],['kilometers','meters',1000],['liters','milliliters',1000],['kilograms','grams',1000],['centimeters','millimeters',10]];
  const c = pick(C), toSmall = Math.random() < .6;
  if(toSmall){ const x = (5 + rnd(95)) / 10, right = fmt(Math.round(x * c[2]));
    return ch(big(dec(x, 1) + ' ' + c[0] + ' = ▢ ' + c[1]), uniq3(right, [fmt(Math.round(x * c[2] / 10)), fmt(Math.round(x * c[2] * 10)), dec(x, 1)]), right, 'mc1:' + c[0] + x, 'How many ' + c[1] + ' are in ' + dec(x, 1) + ' ' + c[0] + '?', {why:'Big unit to small unit: multiply by ' + fmt(c[2]) + '.'}); }
  const n = (1 + rnd(99)) * (c[2] / 10), right = dec(n / c[2], 2);
  return ch(big(fmt(n) + ' ' + c[1] + ' = ▢ ' + c[0]), uniq3(right, [dec(n / c[2] * 10, 2), dec(n / c[2] / 10, 3), fmt(n * c[2])]), right, 'mc2:' + c[1] + n, 'How many ' + c[0] + ' are in ' + fmt(n) + ' ' + c[1] + '?', {why:'Small unit to big unit: divide by ' + fmt(c[2]) + '.'});
}

const L = (id, skill, gen, sct, lesson) => ({id, skill, n:SHEET_N, sct, v99:1, gen, lesson});
const les = (title, sub, demo, steps, tip) => ({title, sub, demo:'<div class="say">' + demo + '</div>', steps, tip});
const NEW = [
  L('G5-a', 'Powers of ten', powers10, 330, les('Powers of ten', 'Moving digits, not the decimal point', '10³ = 1,000 &nbsp; 3.45 × 100 = 345', ['10 to a power is a 1 followed by that many zeros.','× 10, × 100, × 1,000: digits move 1, 2, 3 places to the left.','÷ 10, ÷ 100, ÷ 1,000: digits move to the right.'], 'A place-value chart makes this visible: slide the digits, the decimal point stays put.')),
  L('G5-b', 'Decimals to thousandths', thousandths, 360, les('Thousandths', 'Three places after the point', '2.345 → 3 tenths, 4 hundredths, 5 thousandths', ['Name the places: tenths, hundredths, thousandths.','To compare, write both with the same number of places.','To round, look one place to the right.'], 'Money goes to hundredths; thousandths show up in science and sports timing.')),
  L('G5-c', '3-digit × 2-digit', mult32, 540, les('Bigger multiplication', 'Two rows, then add', '324 × 26 = 8,424', ['Multiply by the ones digit.','Multiply by the tens digit — remember the 0 placeholder.','Add the two rows.'], 'Estimate first: 324 × 26 is about 300 × 30 = 9,000. A wild answer is easy to spot.')),
  L('G5-d', 'Divide by a 2-digit number', div2, 540, les('Dividing by 2-digit numbers', 'Estimate, then adjust', '864 ÷ 24 = 36', ['Round the divisor to estimate how many times it fits.','Multiply, subtract, and bring down.','If the estimate was too big or small, adjust by 1.'], 'Make a quick list of multiples of the divisor (24, 48, 72…) before starting.')),
  L('G5-e', 'Add and subtract decimals', addSubDec, 360, les('Adding decimals', 'Line up the points', '12.5 + 3.47 = 15.97', ['Line up the decimal points.','Fill empty places with zeros.','Add or subtract as usual and bring the point straight down.'], 'The most common mistake is lining up the last digits. Grid paper helps.')),
  L('G5-f', 'Multiply and divide decimals', mulDivDec, 390, les('Multiplying decimals', 'Whole-number facts, then place the point', '0.3 × 0.4 = 0.12', ['Multiply as if there were no decimal points.','Count the decimal places in the numbers you multiplied.','Put that many places in the answer.'], 'Estimate: 0.3 × 0.4 should be smaller than both numbers, since you take part of a part.')),
  L('G5-g', 'Volume', volume, 390, les('Volume', 'How many cubes fill it?', 'V = length × width × height', ['Count the cubes in one layer: length × width.','Count the layers: the height.','Multiply. Volume is in cubic units.'], 'Build boxes with sugar cubes or blocks. Volume is layers of area.')),
  L('G5-h', 'The coordinate plane', coords, 330, les('Coordinates', 'Across, then up', '(3, 5): 3 across, 5 up', ['Start at (0, 0), where the axes meet.','The first number tells how far across.','The second number tells how far up.'], '“Walk along the hall, then up the stairs” — x before y.')),
  L('G5-i', 'Metric conversions', metric, 330, les('Metric units', 'Everything is powers of ten', '2.5 m = 250 cm', ['Know the links: 100 cm in a meter, 1,000 m in a kilometer, 1,000 mL in a liter, 1,000 g in a kilogram.','Big to small: multiply.','Small to big: divide.'], 'Metric conversions are the powers-of-ten step in disguise.'))
];
function install(){
  if(MATH.some(l => l.id === 'G5-a')) return;
  const i = MATH.findIndex(l => l.id === 'G-4'); if(i >= 0) MATH.splice(i + 1, 0, ...NEW);
}
install();
const IDS = NEW.map(l => l.id);
const is105 = initStages;
window.initStages = initStages = function(){
  is105();
  try{
    MATH_STAGES.forEach(st => { st.ids = st.ids.filter(id => !IDS.includes(id)); });
    for(let k = MATH_STAGES.length - 1; k >= 0; k--) if(!MATH_STAGES[k].ids.length) MATH_STAGES.splice(k, 1);
    const k = MATH_STAGES.findIndex(st => st.ids.includes('G-4'));
    MATH_STAGES.splice(k >= 0 ? k + 1 : MATH_STAGES.length, 0, {name:'5th grade: decimals, volume and coordinates', ids:IDS.slice()});
  }catch(e){}
};
try{ initStages(); }catch(e){}
window.V105_MATH = NEW;
try{ MATH_BAND.G5 = 5; }catch(e){}
})();

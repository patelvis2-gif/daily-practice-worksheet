/* =====================================================================
   V9.6 — math: understanding before speed (Singapore) + Kumon practice
   New steps:
     after A-3 (facts to 20):  A-3a make 10 · A-3b doubles · A-3c fact families · A-3d missing numbers
     after B-10d (grade 2):    B-11a hundreds/tens/ones · B-11b compare to 1,000 · B-11c ±10 and ±100 ·
                               B-11d 3-digit + no regrouping · E-1 3-digit + · B-11e 3-digit − no regrouping · E-2 3-digit − ·
                               B-12a time to 5 minutes · B-12b dollars and cents · B-12c shapes ·
                               B-12d halves, thirds, fourths · B-12e picture and bar graphs · B-12f two-step problems
   3-digit adding and subtracting (E-1, E-2) move from after division to here, where
   school teaches them (2nd grade), before times tables.
   ===================================================================== */
(function(){
'use strict';
const H = s => esc(String(s == null ? '' : s));
const V = window.V87 || {};
const uniq = (a, cands, n) => { const s = [a]; cands.forEach(v => { if(s.length < n && v !== a && !s.includes(v) && v >= 0) s.push(v); });
  let k = 1; while(s.length < n){ const v = a + (k % 2 ? 1 : -1) * Math.ceil(k / 2); if(v >= 0 && !s.includes(v)) s.push(v); k++; } return shuffle(s); };
const ch = (q, optsVals, ansVal, key, say, extra) => {
  const o = optsVals.map(String), a = o.indexOf(String(ansVal));
  return Object.assign({kind:'choice', v96:1, q, opts:o, a, key, say: say || '', spkLabel:'Hear it', audioRate:0.86}, extra || {});
};
const big = s => '<div class="ln-big">' + s + '</div>';

/* ---------- pictures ---------- */
function tenFrames(a, b){
  /* a in the first frame (filled to 10 by part of b), rest of b in the second */
  const fill = Math.min(10, a + b), first = [];
  for(let k = 0; k < 10; k++) first.push(k < a ? 'a' : k < fill ? 'b' : '');
  const rest = a + b - 10, second = [];
  for(let k = 0; k < 10; k++) second.push(k < rest ? 'b' : '');
  const f = arr => '<div class="v96tf">' + arr.map(c => '<i class="' + c + '"></i>').join('') + '</div>';
  return '<div class="v96tfs">' + f(first) + (rest > 0 ? f(second) : '') + '</div>';
}
function placeBlocks(n){
  const h = Math.floor(n / 100), t = Math.floor(n % 100 / 10), o = n % 10;
  let s = '<div class="v96pv">';
  s += '<span class="flats">' + '<i class="flat"></i>'.repeat(h) + '</span>';
  s += '<span class="rods">' + '<i class="rod"></i>'.repeat(t) + '</span>';
  s += '<span class="ones">' + '<i class="one"></i>'.repeat(o) + '</span>';
  return s + '</div>';
}
const SHAPES = {3:'triangle', 4:'square', 5:'pentagon', 6:'hexagon', 8:'octagon'};
function polySVG(n, rect){
  if(rect) return '<svg viewBox="0 0 160 110" class="v96shape"><rect x="10" y="20" width="140" height="70" rx="2"/></svg>';
  const pts = [];
  for(let k = 0; k < n; k++){ const a = -Math.PI / 2 + k * 2 * Math.PI / n + (n === 4 ? Math.PI / 4 : n === 8 ? Math.PI / 8 : 0);
    pts.push((80 + 60 * Math.cos(a)).toFixed(1) + ',' + (60 + 60 * Math.sin(a) * (n === 4 ? 1 : 1)).toFixed(1)); }
  return '<svg viewBox="0 0 160 125" class="v96shape"><polygon points="' + pts.join(' ') + '"/></svg>';
}
function fracSVG(n, k, round){
  if(round){
    let s = '<svg viewBox="0 0 120 120" class="v96frac"><circle cx="60" cy="60" r="54" class="bg"/>';
    for(let j = 0; j < n; j++){
      const a0 = -Math.PI / 2 + j * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n;
      const x0 = 60 + 54 * Math.cos(a0), y0 = 60 + 54 * Math.sin(a0), x1 = 60 + 54 * Math.cos(a1), y1 = 60 + 54 * Math.sin(a1);
      s += '<path d="M60,60 L' + x0.toFixed(1) + ',' + y0.toFixed(1) + ' A54,54 0 ' + (n === 1 ? 1 : 0) + ',1 ' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Z" class="' + (j < k ? 'on' : 'off') + '"/>';
    }
    return s + '</svg>';
  }
  let s = '<svg viewBox="0 0 200 80" class="v96frac">';
  const w = 180 / n;
  for(let j = 0; j < n; j++) s += '<rect x="' + (10 + j * w).toFixed(1) + '" y="10" width="' + w.toFixed(1) + '" height="60" class="' + (j < k ? 'on' : 'off') + '"/>';
  return s + '</svg>';
}
function barGraph(cats, vals, pic){
  const max = Math.max(...vals), top = Math.max(5, Math.ceil(max / 2) * 2), H0 = 150, W = 60 * cats.length + 50;
  let s = '<svg viewBox="0 0 ' + W + ' 200" class="v96bar">';
  for(let v = 0; v <= top; v += top > 10 ? 2 : 1){
    const y = 170 - v * H0 / top;
    s += '<line x1="38" x2="' + (W - 6) + '" y1="' + y + '" y2="' + y + '" class="grid"/><text x="30" y="' + (y + 5) + '" class="ax">' + v + '</text>';
  }
  cats.forEach((c, k) => {
    const x = 50 + k * 60, h = vals[k] * H0 / top;
    s += '<rect x="' + x + '" y="' + (170 - h) + '" width="40" height="' + h + '" class="bar"/><text x="' + (x + 20) + '" y="194" class="cat">' + H(pic[k]) + '</text>';
  });
  return s + '</svg>';
}

/* ---------- generators ---------- */
function make10(){
  const a = 6 + rnd(4), need = 10 - a, b = need + 1 + rnd(9 - need), rest = b - need;   /* 7+4 … 9+9: always crosses 10 */
  if(Math.random() < .5){
    return ch(tenFrames(a, b) + big(a + ' + ' + b + ' = 10 + ▢'), uniq(rest, [b, need, rest + 1, rest - 1], 4), rest, 'mk10:' + a + '+' + b,
      'Move ' + need + ' over to make ten. ' + a + ' plus ' + b + ' is ten plus what?', {why:'Take ' + need + ' from the ' + b + ' to fill the ten. ' + rest + ' are left, so it is 10 + ' + rest + ' = ' + (10 + rest) + '.'});
  }
  return Object.assign(mkNum(a, b, '+'), {stack:0, v96:1, key:'mk10n:' + a + '+' + b});
}
function doubles(){
  const d = 2 + rnd(8), near = Math.random() < .6;
  if(near){
    const b = d + 1;
    if(Math.random() < .5) return ch(big(d + ' + ' + b + ' = ?') + '<small>Double ' + d + ' is ' + (2 * d) + '. One more?</small>', uniq(2 * d + 1, [2 * d, 2 * d + 2, d + b + 10, d + 1], 4), 2 * d + 1, 'nd:' + d,
      d + ' plus ' + b + '. Double ' + d + ' is ' + (2 * d) + '. What is one more?', {why:b + ' is one more than ' + d + ', so ' + d + ' + ' + b + ' is double ' + d + ' (' + (2 * d) + ') plus 1 = ' + (2 * d + 1) + '.'});
    return Object.assign(mkNum(d, b, '+'), {stack:0, v96:1, key:'ndn:' + d});
  }
  return Object.assign(mkNum(d, d, '+'), {stack:0, v96:1, key:'dbl:' + d});
}
function family(){
  const a = 2 + rnd(8), b = 2 + rnd(8), s = a + b, t = rnd(3);
  if(t === 0) return ch(big(a + ' + ' + b + ' = ' + s) + 'So ' + s + ' − ' + b + ' = ?', uniq(a, [b, s, a + 1, a - 1], 4), a, 'fam:' + a + b,
    a + ' plus ' + b + ' is ' + s + '. So ' + s + ' take away ' + b + ' is?', {why:'Same three numbers. If ' + a + ' and ' + b + ' make ' + s + ', taking ' + b + ' away from ' + s + ' leaves ' + a + '.'});
  if(t === 1){
    const right = s + ' − ' + a + ' = ' + b, opts = shuffle([right, s + ' − ' + b + ' = ' + (b === a ? a + 1 : b), a + ' − ' + b + ' = ' + s, s + ' + ' + a + ' = ' + b]);
    return {kind:'choice', v96:1, q:big(a + ' + ' + b + ' = ' + s) + 'Which one is in the same fact family?', opts, a:opts.indexOf(right), key:'famw:' + a + b,
      say:'Which one belongs to the same fact family?', spkLabel:'Hear it', why:'A fact family uses the same three numbers: ' + a + ', ' + b + ' and ' + s + '.'};
  }
  return Object.assign(mkNum(s, b, '−'), {stack:0, v96:1, key:'famn:' + s + '-' + b});
}
function missing(){
  const a = 2 + rnd(9), b = 2 + rnd(9), s = a + b, t = rnd(4);
  if(t === 0) return ch(big('▢ + ' + b + ' = ' + s), uniq(a, [s, s + b, a + 1, a - 1], 4), a, 'mis1:' + a + b, 'What number plus ' + b + ' makes ' + s + '?',
    {why:'Think: ' + b + ' and what make ' + s + '? Count up from ' + b + ' to ' + s + ', or do ' + s + ' − ' + b + ' = ' + a + '.'});
  if(t === 1) return ch(big(s + ' − ▢ = ' + a), uniq(b, [s, a, b + 1, b - 1], 4), b, 'mis2:' + s + a, s + ' take away what leaves ' + a + '?',
    {why:'From ' + s + ' down to ' + a + ' is ' + b + '.'});
  if(t === 2){
    const c = 1 + rnd(Math.min(9, s - 2)), d = s - c, truth = Math.random() < .5, e = truth ? d : d + (Math.random() < .5 || d < 2 ? 1 : -1);
    return ch(big(a + ' + ' + b + ' = ' + c + ' + ' + e) + 'Is this true?', ['true', 'false'], truth ? 'true' : 'false', 'eq:' + a + b + c + e,
      'Is ' + a + ' plus ' + b + ' the same as ' + c + ' plus ' + e + '?', {why:'The = sign means both sides are the same amount. ' + a + ' + ' + b + ' = ' + s + ' and ' + c + ' + ' + e + ' = ' + (c + e) + '.'});
  }
  return ch(big(a + ' + ▢ = ' + s), uniq(b, [s, a, b + 1, b - 1], 4), b, 'mis3:' + a + s, a + ' plus what makes ' + s + '?',
    {why:'Count up from ' + a + ' to ' + s + ': that is ' + b + '.'});
}
function place(){
  const h = 1 + rnd(9), t = rnd(10), o = rnd(10), n = h * 100 + t * 10 + o, kind = rnd(3);
  if(kind === 0) return ch(placeBlocks(n) + 'What number is this?', uniq(n, [h * 100 + o * 10 + t, t * 100 + h * 10 + o, h * 10 + t + o * 100, n + 10, n - 10].filter(v => v >= 100 && v < 1000), 4), n, 'pv:' + n,
    'Count the hundreds, then the tens, then the ones. What number is this?', {why:h + ' hundreds, ' + t + ' tens and ' + o + ' ones make ' + n + '.'});
  if(kind === 1){
    const tt = Math.random() < .5 ? 0 : t, nn = h * 100 + tt * 10 + o;
    return ch(big(h + ' hundreds, ' + tt + ' tens, ' + o + ' ones'), uniq(nn, [h * 10 + o, h * 100 + o * 10, Number('' + h + o), nn + 100].filter(v => v > 0), 4), nn, 'pvw:' + nn,
      h + ' hundreds, ' + tt + ' tens and ' + o + ' ones. What number is that?', {why:'Write the hundreds, then the tens, then the ones' + (tt === 0 ? ' — a zero holds the tens place.' : '.') + ' That is ' + nn + '.'});
  }
  const which = pick(['hundreds','tens','ones']), val = which === 'hundreds' ? h * 100 : which === 'tens' ? t * 10 : o;
  return ch(big(String(n)) + 'What is the value of the ' + which + ' digit?', uniq(val, [h, t, o, h * 100, t * 10].filter(v => v !== val), 4), val, 'pvv:' + n + which,
    'In ' + n + ', what is the ' + which + ' digit worth?', {why:'In ' + n + ' the ' + which + ' digit is worth ' + val + '.'});
}
function compare3(){
  if(Math.random() < .7){
    let a = 100 + rnd(900), b = Math.random() < .4 ? Number(String(a).split('').reverse().join('')) : 100 + rnd(900);
    if(b < 100) b += 100; if(Math.random() < .1) b = a;
    const sym = a > b ? '>' : a < b ? '<' : '=';
    return {kind:'choice', v96:1, q:big(a + ' &nbsp;▢&nbsp; ' + b) + 'Which sign goes in the box?', opts:['&gt; greater than','&lt; less than','= equal'], a:['>','<','='].indexOf(sym),
      key:'c3:' + a + ':' + b, say:'Compare ' + a + ' and ' + b + '. Start with the hundreds.', spkLabel:'Hear it', why:'Compare hundreds first, then tens, then ones.'};
  }
  const s = new Set(); while(s.size < 3) s.add(100 + rnd(900));
  const nums = [...s], sm = Math.min(...nums);
  return ch('Which number is the smallest?', nums, sm, 'c3s:' + nums.join(','), 'Which number is the smallest?', {why:'Look at the hundreds digit first.'});
}
function tens100(){
  /* only one digit changes: no crossing a hundred or a thousand */
  const d = pick([10, 100]), plus = Math.random() < .55;
  let h = 1 + rnd(9), t = rnd(10), o = rnd(10);
  if(d === 10){ if(plus && t === 9) t = rnd(9); if(!plus && t === 0) t = 1 + rnd(9); }
  else { if(plus && h === 9) h = 1 + rnd(8); if(!plus && h === 1) h = 2 + rnd(8); }
  const a = h * 100 + t * 10 + o;
  return Object.assign(mkNum(a, d, plus ? '+' : '−'), {stack:0, v96:1, key:'t100:' + a + (plus ? '+' : '-') + d});
}
/* regroup once: the ones make a new ten, nothing else regroups */
function add3once(){
  const o1 = 1 + rnd(9), o2 = 10 - o1 + rnd(o1), t1 = rnd(8), t2 = rnd(8 - t1), h1 = 1 + rnd(7), h2 = 1 + rnd(8 - h1);
  const A = h1 * 100 + t1 * 10 + o1, B = h2 * 100 + t2 * 10 + Math.min(9, o2);
  return Object.assign(mkNum(A, B, '+'), {v96:1, key:'a3o:' + A + '+' + B});
}
function sub3once(){
  const o1 = rnd(9), o2 = o1 + 1 + rnd(9 - o1), t1 = 1 + rnd(9), t2 = rnd(t1), h1 = 2 + rnd(8), h2 = 1 + rnd(h1 - 1);
  const A = h1 * 100 + t1 * 10 + o1, B = h2 * 100 + t2 * 10 + o2;
  return Object.assign(mkNum(A, B, '−'), {v96:1, key:'s3o:' + A + '-' + B});
}
/* 3-digit with regrouping, answers within 1,000 (2nd grade) */
function add3(){ const a = 105 + rnd(700), b = 105 + rnd(Math.max(1, 894 - a)); return mkNum(a, Math.min(b, 999 - a), '+'); }
function add3easy(){
  const a = [1 + rnd(8), rnd(9), rnd(9)], b = a.map((x, k) => rnd(10 - x - (k === 0 ? 1 : 0)));
  if(b[0] < 1) b[0] = 1;
  const A = a[0] * 100 + a[1] * 10 + a[2], B = b[0] * 100 + b[1] * 10 + b[2];
  return Object.assign(mkNum(A, B, '+'), {v96:1, key:'a3e:' + A + '+' + B});
}
function sub3easy(){
  const a = [2 + rnd(8), rnd(10), rnd(10)], b = a.map((x, k) => rnd(x + 1 - (k === 0 ? 1 : 0)));
  if(b[0] < 1) b[0] = 1;
  const A = a[0] * 100 + a[1] * 10 + a[2], B = b[0] * 100 + b[1] * 10 + b[2];
  if(A - B < 1) return sub3easy();
  return Object.assign(mkNum(A, B, '−'), {v96:1, key:'s3e:' + A + '-' + B});
}
const fmt5 = (h, m) => h + ':' + String(m).padStart(2, '0');
function time5(){
  const h = 1 + rnd(12), m = 5 * rnd(12);
  const c = new Set([fmt5(h, m), fmt5(h % 12 + 1, m), fmt5(h, (m + 30) % 60), fmt5(h, (60 - m) % 60 || 30)]);
  let k = 1; while(c.size < 4){ c.add(fmt5(h, (m + 5 * k) % 60)); k++; }
  const opts = shuffle([...c]);
  return {kind:'choice', v96:1, clock:{h, m}, q:'<div class="v87clkwrap">' + V.clockSVG(h, m) + '</div>What time is it?', opts, a:opts.indexOf(fmt5(h, m)),
    key:'t5:' + fmt5(h, m), say:'What time is it? The short hand tells the hour. Count the long hand by fives.', spkLabel:'Hear it',
    why:(m ? 'The short hand has passed ' + h + '.' : 'The short hand points to ' + h + '.') + ' The long hand points to ' + (m / 5 || 12) + '; counting by fives that is ' + m + ' minutes. ' + fmt5(h, m) + '.'};
}
const $c = c => '$' + (c / 100).toFixed(2);
function dollars(){
  const bills = 1 + rnd(4), q = rnd(4), d = rnd(4), n = rnd(2), p = rnd(5), total = bills * 100 + q * 25 + d * 10 + n * 5 + p;
  const coins = [].concat(Array(q).fill('q'), Array(d).fill('d'), Array(n).fill('n'), Array(p).fill('p'));
  const billsHTML = '<div class="v96bills">' + '<span class="bill">$1</span>'.repeat(bills) + '</div>';
  /* wrong answers come from real counting mistakes, not a neat pattern */
  const errs = [q ? total - 15 * Math.min(q, 2) : null, p ? total - p : null, d ? total - 5 * d : null, total + 100, total - 100 * (bills > 1 ? 1 : 0), total + 5, total + 1].filter(v => v && v > 0 && v !== total);
  const sh = shuffle([total].concat(shuffle([...new Set(errs)]).slice(0, 3)));
  for(let k = 2; sh.length < 4; k++){ const v = total + 10 * k + 3; if(!sh.includes(v)) sh.splice(rnd(sh.length + 1), 0, v); }
  return {kind:'choice', v96:1, q:billsHTML + (coins.length ? V.coinsHTML(coins) : '') + 'How much money?', opts:sh.map($c), a:sh.indexOf(total), key:'usd:' + total + ':' + coins.join(''),
    say:'Count the dollars first, then the coins from biggest to smallest.', spkLabel:'Hear it',
    why:bills + (bills === 1 ? ' dollar' : ' dollars') + ' and ' + (total - bills * 100) + ' cents is ' + $c(total) + '.'};
}
function shapes(){
  const t = rnd(4);
  if(t === 0){ const n = pick([3, 4, 5, 6, 8]); return ch(polySVG(n) + 'How many sides?', uniq(n, [n + 1, n - 1, n + 2], 4), n, 'sides:' + n, 'Count the sides. How many?', {why:'Touch each side as you count: ' + n + '.'}); }
  if(t === 1){ const n = pick([3, 4, 5, 6, 8]), name = SHAPES[n], opts = shuffle([name].concat(sample(Object.values(SHAPES).filter(x => x !== name), 3)));
    return {kind:'choice', v96:1, q:polySVG(n) + 'What is this shape called?', opts, a:opts.indexOf(name), key:'sname:' + n, say:'What is this shape called?', spkLabel:'Hear it', why:'It has ' + n + ' sides, so it is a ' + name + '.'}; }
  if(t === 2){ const opts = shuffle(['rectangle','square','triangle','hexagon']);
    return {kind:'choice', v96:1, q:polySVG(4, true) + 'What is this shape called?', opts, a:opts.indexOf('rectangle'), key:'srect', say:'What is this shape called?', spkLabel:'Hear it', why:'4 sides and 4 square corners, with two long sides and two short sides: a rectangle.'}; }
  const solid = pick([['🎲','cube'],['🥫','cylinder'],['⚽','sphere'],['🍦','cone']]), opts = shuffle(['cube','cylinder','sphere','cone']);
  return {kind:'choice', v96:1, q:'<div class="v85pic">' + solid[0] + '</div>What solid shape is it like?', opts, a:opts.indexOf(solid[1]), key:'solid:' + solid[1], say:'What solid shape is it like?', spkLabel:'Hear it', why:'It is shaped like a ' + solid[1] + '.'};
}
const FN = {2:'half', 3:'third', 4:'fourth'};
const NUMW = ['zero','one','two','three','four'];
const FW = (k, n) => NUMW[k] + ' ' + (k > 1 ? (n === 2 ? 'halves' : FN[n] + 's') : FN[n] || ('/' + n));
function fractions(){
  const n = pick([2, 3, 4]), k = 1 + rnd(n - 1 || 1), t = rnd(3), round = Math.random() < .5;
  if(t < 2){
    const right = FW(k, n), c = [...new Set([FW(n - k, n), k < 4 && n < 4 ? FW(k, n + 1) : FW(k, 2), FW(Math.min(k + 1, n), n), k === 1 ? FW(1, n === 2 ? 3 : 2) : FW(1, n)])].filter(x => x !== right && !/^0 /.test(x));
    const opts = shuffle([right].concat(shuffle(c).slice(0, 3)));
    while(opts.length < 3) opts.push(FW(1, [2,3,4].find(m => !opts.includes(FW(1, m)))));
    return {kind:'choice', v96:1, q:fracSVG(n, k, round) + 'How much is shaded?', opts, a:opts.indexOf(right), key:'fr:' + n + k + round,
      say:'How many equal parts? How many are shaded?', spkLabel:'Hear it', why:'There are ' + n + ' equal parts and ' + k + ' shaded: ' + right + '.'};
  }
  const m = n * (1 + rnd(4)), a = m / n;
  return ch(big('One ' + FN[n] + ' of ' + m + ' = ?') + '<small>Share ' + m + ' into ' + n + ' equal groups.</small>', uniq(a, [m - a, m, a + 1, n], 4), a, 'frof:' + n + m,
    'One ' + FN[n] + ' of ' + m + ' is how many? Share ' + m + ' into ' + n + ' equal groups.', {why:m + ' shared into ' + n + ' equal groups is ' + a + ' in each group.'});
}
const GRAPHS = [[['apples','bananas','grapes','pears'],['🍎','🍌','🍇','🍐']],[['dogs','cats','fish','birds'],['🐶','🐱','🐟','🐦']],[['red','blue','green','yellow'],['🟥','🟦','🟩','🟨']],[['soccer','swim','art','music'],['⚽','🏊','🎨','🎵']]];
function graphs(){
  const g = pick(GRAPHS), vals = g[0].map(() => 1 + rnd(9)), t = rnd(3);
  const i = rnd(4); let j = rnd(4); while(j === i) j = rnd(4);
  const pic = barGraph(g[0], vals, g[1]);
  if(t === 0) return ch(pic + 'How many children picked ' + g[1][i] + ' ' + g[0][i] + '?', uniq(vals[i], [vals[i] + 1, vals[i] - 1, vals[j]], 4), vals[i], 'gr1:' + vals.join() + i,
    'Find the bar. Look across to the numbers. How many?', {why:'The ' + g[0][i] + ' bar reaches ' + vals[i] + '.'});
  if(t === 1){ const mx = Math.max(...vals); if(vals.filter(v => v === mx).length > 1) return graphs();
    const idx = vals.indexOf(mx), opts = g[0].slice();
    return {kind:'choice', v96:1, q:pic + 'Which was picked the most?', opts:opts.map((x, k) => g[1][k] + ' ' + x), a:idx, key:'gr2:' + vals.join(), say:'Which bar is the tallest?', spkLabel:'Hear it', why:'The tallest bar is ' + g[0][idx] + '.'}; }
  if(vals[i] === vals[j]) return graphs();
  const hi = vals[i] > vals[j] ? i : j, lo = hi === i ? j : i, d = vals[hi] - vals[lo];
  return ch(pic + 'How many more picked ' + g[1][hi] + ' than ' + g[1][lo] + '?', uniq(d, [vals[hi], vals[lo], vals[hi] + vals[lo], d + 1], 4), d, 'gr3:' + vals.join() + hi + lo,
    'How many more? Compare the two bars.', {why:vals[hi] + ' − ' + vals[lo] + ' = ' + d + '.'});
}
const TWO_NAMES = ['Mia','Leo','Ava','Ben','Zoe','Max','Nina','Omar'], TWO_THINGS = ['stickers','marbles','shells','cards','beads','stamps'];
function twoStep(){
  const p = pick(TWO_NAMES), th = pick(TWO_THINGS), t = rnd(3);
  let a, q, step1, w;
  if(t === 0){ const x = 20 + rnd(40), y = 10 + rnd(30), z = 5 + rnd(Math.min(25, x + y - 6)); a = x + y - z; step1 = x + y;
    q = p + ' had ' + x + ' ' + th + '. ' + p + ' got ' + y + ' more, then gave ' + z + ' away. How many ' + th + ' does ' + p + ' have now?'; w = x + ' + ' + y + ' = ' + step1 + ', then ' + step1 + ' − ' + z + ' = ' + a + '.'; }
  else if(t === 1){ const x = 50 + rnd(45), y = 5 + rnd(20), z = 5 + rnd(20); a = x - y - z; step1 = x - y;
    q = p + ' had ' + x + ' ' + th + '. ' + p + ' used ' + y + ' on Monday and ' + z + ' on Tuesday. How many are left?'; w = x + ' − ' + y + ' = ' + step1 + ', then ' + step1 + ' − ' + z + ' = ' + a + '.'; }
  else { const x = 15 + rnd(30), y = 5 + rnd(20), p2 = pick(TWO_NAMES.filter(n => n !== p)); step1 = x + y; a = x + step1;
    q = p + ' has ' + x + ' ' + th + '. ' + p2 + ' has ' + y + ' more than ' + p + '. How many ' + th + ' do they have together?'; w = p2 + ' has ' + x + ' + ' + y + ' = ' + step1 + '. Together: ' + x + ' + ' + step1 + ' = ' + a + '.'; }
  const wrongOp = t === 0 ? step1 + (q.match(/gave (\d+)/) ? +q.match(/gave (\d+)/)[1] : 0) : t === 1 ? a + 2 * (step1 - a) : step1;
  const errs = [step1, wrongOp, a + (Math.random() < .5 ? 1 : -1), a + (Math.random() < .5 ? 10 : -10)].filter(v => v > 0 && v !== a);
  const opts = shuffle([a].concat([...new Set(errs)].slice(0, 3)));
  while(opts.length < 4){ const v = a + 2 + opts.length; if(!opts.includes(v)) opts.push(v); }
  return {kind:'choice', v96:1, q:'<p class="v87story">' + H(q) + '</p>Work it out on paper, then tap the answer.', opts:opts.map(String), a:opts.indexOf(a), key:'two:' + t + ':' + a + ':' + step1,
    say:q, spkLabel:'Hear the story', audioRate:0.86, why:'Two steps: ' + w};
}

/* ---------- levels ---------- */
const lesson = (title, sub, demo, steps, tip) => ({title, sub, demo, steps, tip});
const lvl = (id, skill, sct, gen, les, extra) => Object.assign({id, skill, n:SHEET_N, sct, v96:1, lesson:les, gen}, extra || {});
const NEW = {
  mk10: lvl('A-3a', 'Make 10 to add', 330, make10, lesson('Make a ten', 'Fill the ten first, then add the rest',
    tenFrames(8, 5) + '<div class="cap">8 + 5: move 2 to fill the ten. 10 + 3 = 13.</div>',
    ['How many more does the first number need to make 10?','Take that many from the second number.','10 plus what is left.'],
    'This is the core Singapore strategy for facts past 10. Use an egg carton with 10 cups: fill it, then count what spills over. Once she sees 8 + 5 as 10 + 3, the facts become easy and stay.')),
  dbl: lvl('A-3b', 'Doubles and near doubles', 300, doubles, lesson('Doubles', 'Double facts, then one more', '<div class="say">6 + 6 = 12 &nbsp;→&nbsp; 6 + 7 = 13</div>',
    ['Learn the doubles: 2+2, 3+3 … 9+9.','If the numbers are next to each other, double the smaller one.','Then add 1.'],
    'Doubles are the easiest facts to remember (fingers, egg cartons, spider legs). 6 + 7 is "double 6 and one more".')),
  fam: lvl('A-3c', 'Fact families: adding and taking away', 330, family, lesson('Fact families', 'Three numbers, four facts',
    '<div class="say">3 + 5 = 8 · 5 + 3 = 8<br>8 − 5 = 3 · 8 − 3 = 5</div>',
    ['Find the three numbers.','The biggest is the whole; the other two are parts.','Whole minus one part is the other part.'],
    'Subtraction is the same fact as addition, backwards. When she is stuck on 13 − 5, ask "5 and what make 13?" This is how she gets subtraction facts without counting back.')),
  mis: lvl('A-3d', 'Missing numbers and the = sign', 360, missing, lesson('What is missing?', '= means "the same as"',
    '<div class="say">▢ + 4 = 9 &nbsp;→&nbsp; 5</div><div class="cap">4 and what make 9?</div>',
    ['The = sign means both sides are the same amount.','Think: what number makes it balance?','Use a fact you know: 4 and 5 make 9.'],
    'Many children think = means "the answer comes next". Balance scales help: both sides must weigh the same. This is the first step to algebra.')),
  pv: lvl('B-11a', 'Hundreds, tens and ones', 360, place, lesson('Hundreds', '10 tens make a hundred',
    placeBlocks(243) + '<div class="cap">2 hundreds, 4 tens, 3 ones = 243.</div>',
    ['Count the flats: hundreds.','Count the rods: tens.','Count the little cubes: ones. Write them in that order.'],
    'Use dimes and dollars: 10 pennies = a dime, 10 dimes = a dollar. Zeros are the tricky part — 4 hundreds and 6 ones is 406, not 46.')),
  cmp3: lvl('B-11b', 'Compare numbers to 1,000', 300, compare3, lesson('Bigger or smaller', 'Compare the hundreds first', '<div class="say">482 &lt; 512</div><div class="cap">4 hundreds is less than 5 hundreds.</div>',
    ['Compare the hundreds.','If they match, compare the tens.','Then the ones.'], 'Same rule as with 2 digits, one more place.')),
  t100: lvl('B-11c', 'Add or take away 10 and 100', 270, tens100, lesson('Jumps of 10 and 100', 'Only one digit changes', '<div class="say">345 + 100 = 445<br>345 + 10 = 355</div>',
    ['Adding 100 changes the hundreds digit.','Adding 10 changes the tens digit.','The other digits stay the same.'], 'Mental math — have her say it without writing it down.')),
  a3e: lvl('B-11d', '3-digit addition, no regrouping', 300, add3easy, lesson('Three columns', 'Ones, tens, then hundreds', '<div class="say">231 + 452 = 683</div>',
    ['Add the ones.','Add the tens.','Add the hundreds.'], 'Line up the places. If the places are not lined up, everything goes wrong.'), {stack:1}),
  a3o: lvl('B-11f', '3-digit addition, regroup the ones', 330, add3once, lesson('Make a new ten', 'Regroup the ones only', '<div class="say">248 + 135 = 383</div><div class="cap">8 + 5 = 13: write 3, carry 1 ten.</div>',
    ['Add the ones. If it is 10 or more, write the ones and carry 1 ten.','Add the tens, plus the carried ten.','Add the hundreds.'], 'One regroup at a time, like Kumon. Show it with dimes and pennies: 10 pennies become a dime.'), {stack:1}),
  s3o: lvl('B-11g', '3-digit subtraction, regroup once', 360, sub3once, lesson('Trade a ten', 'Regroup from the tens only', '<div class="say">352 − 127 = 225</div><div class="cap">2 − 7 can’t: trade a ten, 12 − 7 = 5.</div>',
    ['Ones first. If the top is smaller, trade 1 ten for 10 ones.','Subtract the ones, then the tens.','Then the hundreds.'], 'Same trade as with 2 digits. Dimes and pennies show it.'), {stack:1}),
  s3e: lvl('B-11e', '3-digit subtraction, no regrouping', 300, sub3easy, lesson('Three columns, taking away', 'Ones, tens, then hundreds', '<div class="say">587 − 243 = 344</div>',
    ['Take away the ones.','Then the tens.','Then the hundreds.'], 'Start at the ones, every time.'), {stack:1}),
  t5: lvl('B-12a', 'Telling time to 5 minutes', 330, time5, lesson('Five-minute time', 'Count the long hand by fives', '<div class="v87clkwrap sm">' + (V.clockSVG ? V.clockSVG(4, 25) : '') + '</div><div class="cap">Short hand past 4, long hand on 5: 4:25.</div>',
    ['The short hand tells the hour it has passed.','Count the long hand by fives: 5, 10, 15…','Say the hour, then the minutes.'], 'Point at the numbers and count by fives together. An analog clock in the kitchen is the best practice.')),
  usd: lvl('B-12b', 'Dollars and cents', 360, dollars, lesson('Dollars and cents', '100 cents make a dollar', '<div class="say">$1 + 25¢ + 10¢ = $1.35</div>',
    ['Count the dollars first.','Then quarters (25), dimes (10), nickels (5), pennies (1).','Write dollars, a dot, then cents.'], 'Let her count real coins. The quarter is new — 4 quarters make a dollar.')),
  shp: lvl('B-12c', 'Shapes: sides and solids', 300, shapes, lesson('Shapes', 'Count sides and corners', polySVG(6) + '<div class="cap">6 sides: a hexagon.</div>',
    ['Count the sides.','Tri = 3, penta = 5, hexa = 6, octa = 8.','Solids: cube, cylinder, sphere, cone.'], 'Go on a shape hunt around the house: cans are cylinders, balls are spheres.')),
  frc: lvl('B-12d', 'Halves, thirds and fourths', 330, fractions, lesson('Equal parts', 'A fraction is equal parts of a whole', fracSVG(4, 1, true) + '<div class="cap">4 equal parts, 1 shaded: one fourth.</div>',
    ['Count the equal parts: 2 is halves, 3 is thirds, 4 is fourths.','Count the shaded parts.','The parts must be the same size.'], 'Cut a sandwich or pizza into halves and fourths. Ask: "Are the pieces fair — all the same size?"')),
  grp: lvl('B-12e', 'Bar graphs', 330, graphs, lesson('Reading a graph', 'Bars show how many', barGraph(['a','b','c'], [3, 5, 2], ['🍎','🍌','🍇']) + '<div class="cap">Find the bar, look across to the number: 5 bananas.</div>',
    ['Find the bar for the thing you want.','Look straight across to the numbers.','To compare, subtract the smaller from the bigger.'], 'Make a graph together: how many of each color of car on a walk.')),
  two: lvl('B-12f', 'Two-step story problems', 420, twoStep, lesson('Two steps', 'Solve one part, then the next', '<div class="say">had 24, got 15, gave 9<br>24 + 15 = 39 → 39 − 9 = 30</div>',
    ['Read the whole story.','Find the first thing that happens and work it out.','Use that answer for the second step.'], 'Have her draw a bar for each step on scrap paper. The common mistake is stopping after step one.'))
};
window.V96_MATH = NEW;

function install(){
  if(MATH.some(l => l.id === 'A-3a')) return;
  const at = id => MATH.findIndex(l => l.id === id);
  const insAfter = (id, items) => { const i = at(id); if(i >= 0) MATH.splice(i + 1, 0, ...items); };
  insAfter('A-3', [NEW.mk10, NEW.dbl, NEW.fam, NEW.mis]);
  /* move 3-digit +/− from after division to 2nd grade */
  const e1 = MATH.splice(at('E-1'), 1)[0], e2 = MATH.splice(at('E-2'), 1)[0];
  e1.gen = add3; e1.skill = '3-digit addition';
  insAfter('B-10d', [NEW.pv, NEW.cmp3, NEW.t100, NEW.a3e, NEW.a3o, e1, NEW.s3e, NEW.s3o, e2, NEW.t5, NEW.usd, NEW.shp, NEW.frc, NEW.grp, NEW.two]);
}
install();

/* stages: the 2nd-grade strand (3-digit numbers, time, money, shapes, fractions, graphs) is its own stage */
const G2 = new Set(['B-11a','B-11b','B-11c','B-11d','B-11f','E-1','B-11e','B-11g','E-2','B-12a','B-12b','B-12c','B-12d','B-12e','B-12f']);
const FACTS = new Set(['A-3a','A-3b','A-3c','A-3d']);
const initStages16 = initStages;
window.initStages = initStages = function(){
  initStages16();
  const out = [];
  MATH.forEach(L => {
    const nm = G2.has(L.id) ? 'Three-digit numbers, time, money and shapes' : (FACTS.has(L.id) ? 'Adding and taking away to 20' : MATH_STAGE_NAMES[band(L.id)]);
    if(!nm) return;
    const last = out[out.length - 1];
    if(last && last.name === nm) last.ids.push(L.id); else out.push({name:nm, ids:[L.id]});
  });
  MATH_STAGES = out;
};
try{ MATH_BAND.E = 2; }catch(e){}   /* only 3-digit adding and subtracting are left in E: 2nd grade */
/* the fact-strategy detour goes at the standard pace (3 good days) */
const steady16 = window.v94mathSteady;
window.v94mathSteady = () => { try{ if(me && me.v96return && FACT.includes(me.math)) return false; }catch(e){} return steady16 ? steady16() : false; };
(function(){ const b = document.getElementById('v85SetLv'); if(b) b.addEventListener('click', () => { try{
    if(!me) return;
    const i = MATH.findIndex(l => l.id === me.math), c0 = MATH.findIndex(l => l.id === 'C-0a'), d6 = MATH.findIndex(l => l.id === (MATH.some(x => x.id === 'D-8g') ? 'D-8g' : 'D-6'));
    if(me.v96return && !FACT.includes(me.math)) delete me.v96return;
    if(me.v96skip && me.math !== 'E-1' && me.math !== 'E-2') delete me.v96skip;
    if(me.v96needE && !(i >= c0 && i <= d6)) delete me.v96needE;
    save(); }catch(e){} }); })();

/* the generic red "Directions" line is noise on these questions */
const cell16 = cell;
window.cell = cell = function(it, i, single, n){
  const d = cell16(it, i, single, n);
  try{ if(d && it && it.v96){ const nt = d.querySelector('.note'); if(nt && /Directions/.test(nt.textContent)) nt.remove(); } }catch(e){}
  return d;
};

/* fact strategies for a child who already passed A-3: a one-time detour, then straight back */
const FACT = ['A-3a','A-3b','A-3c','A-3d'];
const finish16 = finish;
window.finish = finish = function(){
  const lv = sheet && sheet.level, sub = sheet && sheet.subject, skip = !sheet || sheet.isTest || sheet.isCheckup;
  const r = finish16.apply(this, arguments);
  try{
    const moved = me && me.math !== lv, test = me && me.testDue && me.testDue.math;
    const note = txt => { const m = document.getElementById('rMsg'); if(m) m.textContent = m.textContent.replace(/A mixed stage test[^.]*\./, '').replace(/Next time: [^.]*\./, '').trim() + ' ' + txt; };
    if(!skip && sub === 'math' && me){
      if(me.v96return && lv === 'A-3d' && ((moved && !FACT.includes(me.math)) || test)){
        me.math = me.v96return; delete me.v96return; if(me.testDue) delete me.testDue.math; save();
        note('Fact strategies done — back to ' + me.math + '.');
      } else if(me.v96return && !FACT.includes(lv)){ delete me.v96return; save(); }
      /* older children who had 3-digit work after division: finish it, then carry on at F-1 */
      if(me.v96skip && (moved || test) && (lv === 'E-1' || lv === 'E-2')){
        const has = id => (me.history || []).some(h => h.subject === 'math' && h.level === id && h.mastered);
        me.math = lv === 'E-1' ? 'E-2' : (!MATH.some(x => x.id === 'D-8g') || has('D-8g')) ? 'F-1' : has('D-7h') ? 'D-8a' : 'D-7a'; if(lv === 'E-2') delete me.v96skip; if(me.testDue) delete me.testDue.math; save();
        note('Next time: ' + me.math + '.');
      }
      if(me.v96needE && (moved || test) && lv === (MATH.some(x => x.id === 'D-8g') ? 'D-8g' : 'D-6')){
        me.math = 'E-1'; me.v96skip = 1; delete me.v96needE; if(me.testDue) delete me.testDue.math; save();
        note('Next time: E-1 — 3-digit addition, then on to F-1.');
      }
    }
  }catch(e){}
  return r;
};
const migrate16 = migrate;
window.migrate = migrate = function(){
  migrate16();
  if(DB.v96) return;
  DB.v96 = dayKey();
  (DB.students || []).forEach(s => {
    try{
      if(s.v96) return; s.v96 = dayKey();
      const i = MATH.findIndex(l => l.id === s.math), a3 = MATH.findIndex(l => l.id === 'A-3'), c1 = MATH.findIndex(l => l.id === 'C-1');
      const idx = id => MATH.findIndex(l => l.id === id);
      if(s.math === 'E-1' || s.math === 'E-2'){ s.v96skip = 1; if(s.testDue) delete s.testDue.math; return; }
      /* on times tables or division and never did 3-digit work: do it after D-6, then F-1 */
      const young7 = (s.age || 0) >= 1 && s.age <= 7;
      if(i >= idx(young7 ? 'C-1' : 'C-0a') && i <= idx('D-6') && !(s.history || []).some(h => h.subject === 'math' && (h.level === 'E-1' || h.level === 'E-2'))) s.v96needE = 1;
      /* 7 and under, past the facts but not yet on times tables: learn the strategies first */
      if((s.age || 0) >= 1 && s.age <= 7 && i > a3 + 4 && i < c1 && !(s.testDue && s.testDue.math)){
        const onRunway = s.math === 'C-0a' || s.math === 'C-0b';
        s.v96return = onRunway ? 'B-11a' : s.math; s.math = 'A-3a';
        s.seen = (s.seen || []).filter(x => !FACT.some(id => x === 'm:' + id));
      }
    }catch(e){}
  });
};
})();

/* =====================================================================
   V8.7 — YOUNG ADDING PATH (age 5 and under)
   Adding and taking away are learned with pictures first:
   count them all → one more → take away → add or take away?
   Then the Kumon adding levels keep a picture under every problem,
   answers stay small, and she taps the answer instead of writing it.
   ===================================================================== */
(function(){
const young = () => { try{ return !!(me && (me.age || 0) > 0 && me.age <= 5); }catch(e){ return false; } };
const optsTo = max => Array.from({length:max}, (_, i) => i + 1);
const PIC_E = ['🍎','⭐','🐟','🍪','🦆','🎈','🐝','🚗'];

/* a number problem shown as two groups of pictures; she taps the answer */
function picItem(x, y, op, cap){
  const add = op === '+', a = add ? x + y : x - y, e = pick(PIC_E);
  const say = add ? x + ' and ' + y + ' more. Count them all. How many in all?'
                  : x + ', take away ' + y + '. Count what is left.';
  return {kind:'story', type: add ? 'join' : 'sep', x, y, e, a, pic:1,
    q: x + (add ? ' + ' : ' − ') + y + ' = ?', text: x + (add ? ' + ' : ' − ') + y, say, audioRate:0.8,
    opts: optsTo(Math.max(10, cap || 10)), key:'pic:' + x + (add ? '+' : '-') + y};
}
function oneMoreItem(){
  const x = 1 + rnd(9), e = pick(PIC_E);
  return {kind:'story', type:'join', x, y:1, e, a:x + 1, pic:1, onemore:1,
    q:'1 more than ' + x + ' is ?', text:'1 more than ' + x, say:'What is one more than ' + x + '? Say ' + x + ', then the next number.',
    audioRate:0.8, opts: optsTo(10), key:'more1:' + x};
}
function addTo(cap, minY){ let x, y, g = 0; do { x = 1 + rnd(cap - 1); y = (minY || 1) + rnd(cap - 1); } while((x + y > cap) && g++ < 60); if(x + y > cap){ x = 1; y = cap - 1; } return [x, y]; }
function takeFrom(cap){ const x = 2 + rnd(cap - 1); const y = 1 + rnd(x - 1); return [x, y]; }
function storyTo(type, cap){
  const s = type === 'join' ? addTo(cap) : takeFrom(cap);
  return window.v85storyItem(type, s[0], s[1], 10);
}

const P = {};
P.p1 = {id:'4A-P1', skill:'Put together with pictures, to 5', n:SHEET_N, sct:420, audio:1,
  lesson:{title:'Putting together', sub:'Two groups become one bigger group',
    demo:'<div class="say">🍎🍎 + 🍎 = 3</div><div class="cap">2 apples and 1 more apple. Count them all: 1, 2, 3.</div>',
    steps:['Look at the first group.','Look at the group that comes to join.','Count them all, touching each one. That is how many in all.'],
    tip:'This is what "plus" means: two groups put together. Use real things — 2 grapes on the table, add 1 more, count them all. ' +
        'Say "and" before you say "plus": "2 and 1 more is 3." Small numbers only, so the idea is the only new thing.'},
  gen(){ const [x, y] = addTo(5); return Math.random() < .35 ? window.v85storyItem('join', x, y, 10) : picItem(x, y, '+', 5); }};
P.p2 = {id:'4A-P2', skill:'One more', n:SHEET_N, sct:420, audio:1,
  lesson:{title:'One more', sub:'One more is the next number when you count',
    demo:'<div class="say">⭐⭐⭐⭐ + ⭐ = 5</div><div class="cap">One more than 4 is 5 — the number after 4.</div>',
    steps:['Find the number.','Say it out loud.','Say the next number. That is one more.'],
    tip:'This joins adding to counting, which she already knows. Play it everywhere: "You have 3 crackers. Here is one more. How many now?" ' +
        'When she can answer without recounting from 1, she is ready for "+ 1" on paper.'},
  gen(){ return oneMoreItem(); }};
P.p3 = {id:'4A-P3', skill:'Put together with pictures, to 10', n:SHEET_N, sct:440, audio:1,
  lesson:{title:'Putting together, up to 10', sub:'Count them all, or count on from the bigger group',
    demo:'<div class="say">🐟🐟🐟🐟🐟 + 🐟🐟 = 7</div><div class="cap">Start at 5, then count on: 6, 7.</div>',
    steps:['Look at both groups.','Count them all, touching each one.','Too many to count? Start at the first number and count on.'],
    tip:'Counting on (start at 5, say "6, 7") is the next big step after counting all. Do not push it — let her count all until she starts skipping ahead on her own.'},
  gen(){ const [x, y] = addTo(10); return Math.random() < .35 ? window.v85storyItem('join', x, y, 10) : picItem(x, y, '+', 10); }};
P.p4 = {id:'4A-P4', skill:'Take away with pictures, to 5', n:SHEET_N, sct:420, audio:1,
  lesson:{title:'Taking away', sub:'Some go away. How many are left?',
    demo:'<div class="say">🍪🍪🍪🍪 − 🍪 = 3</div><div class="cap">4 cookies. 1 gets eaten. 3 are left.</div>',
    steps:['Count how many there are at the start.','Some go away — they are crossed out.','Count the ones that are left.'],
    tip:'"Minus" means some go away. Act it out: 4 crackers, she eats 1, how many left? Crossing out on paper is the same thing she just did with the crackers.'},
  gen(){ const [x, y] = takeFrom(5); return Math.random() < .35 ? window.v85storyItem('sep', x, y, 10) : picItem(x, y, '−', 5); }};
P.p5 = {id:'4A-P5', skill:'Take away with pictures, to 10', n:SHEET_N, sct:440, audio:1,
  lesson:{title:'Taking away, up to 10', sub:'Cross out the ones that go away, count the rest',
    demo:'<div class="say">🎈🎈🎈🎈🎈🎈🎈 − 🎈🎈 = 5</div><div class="cap">7 balloons. 2 pop. 5 are left.</div>',
    steps:['Count how many at the start.','The crossed-out ones went away.','Count the ones left.'],
    tip:'Keep it physical a little longer: real things, take some away, count what is left. The picture on the sheet is the same idea.'},
  gen(){ const [x, y] = takeFrom(10); return Math.random() < .35 ? window.v85storyItem('sep', x, y, 10) : picItem(x, y, '−', 10); }};
P.p6 = {id:'4A-P6', skill:'Add or take away? (pictures, to 10)', n:SHEET_N, sct:460, audio:1,
  lesson:{title:'More, or go away?', sub:'Listen for what happens',
    demo:'<div class="say">"more come" → put together</div><div class="cap">"go away" → take away</div>',
    steps:['Listen to the story or look at the sign.','More coming? Put them together.','Some going away? Take them away and count what is left.'],
    tip:'The real understanding is knowing WHICH to do. Make up tiny stories at dinner — "3 peas, I eat 1" or "2 forks, I bring 2 more" — and ask: more, or go away?'},
  gen(){ const add = Math.random() < .5;
    if(Math.random() < .5) return storyTo(add ? 'join' : 'sep', 10);
    const s = add ? addTo(10) : takeFrom(10); return picItem(s[0], s[1], add ? '+' : '−', 10); }};
window.V87_YOUNG = P;

if(!MATH.some(l => l.id === '4A-P1')){
  const i = MATH.findIndex(l => l.id === '4A-1');
  if(i > -1) MATH.splice(i, 0, P.p1, P.p2, P.p3, P.p4, P.p5, P.p6);
}

/* Kumon adding and taking-away levels: for age 5 and under, keep the answer small and draw it */
const CAP = {};
['4A-1','4A-2','4A-3','4A-4','4A-5','3A-1','3A-2','3A-3'].forEach(id => CAP[id] = 10);
['3A-4','3A-5','3A-6','3A-7','3A-8'].forEach(id => CAP[id] = 15);
for(let k = 1; k <= 8; k++) CAP['2A-' + k] = 10;
for(let k = 9; k <= 13; k++) CAP['2A-' + k] = 15;
MATH.forEach(L => {
  if(!CAP[L.id] || typeof L.gen !== 'function' || L._young) return;
  const g0 = L.gen; L._young = 1;
  L.gen = function(){
    let it = g0.apply(this, arguments);
    if(!young() || !it || it.kind !== 'math' || (it.op !== '+' && it.op !== '−')) return it;
    const cap = CAP[L.id];
    for(let t = 0; t < 40 && (it.a > cap || it.a <= 0 || it.top > cap); t++){ const n = g0.apply(this, arguments); if(n && n.kind === 'math') it = n; }
    if(it.a > cap || it.a <= 0) return it;
    return picItem(it.top, it.bottom, it.op, cap);
  };
});

/* story problems mixed into those levels stay inside the same small numbers */
const buildY = buildSheet;
window.buildSheet = buildSheet = function(subject){
  const sh = buildY(subject);
  try{
    const cap = sh && CAP[sh.level];
    if(cap && young()) sh.items.forEach((it, k) => {
      if(it.kind !== 'story' || it.pic || (it.a <= cap && it.x <= cap)) return;
      const type = it.type === 'join' ? 'join' : 'sep';
      const n = type === 'join' ? addTo(Math.min(cap, 10)) : takeFrom(Math.min(cap, 10));
      sh.items[k] = Object.assign({given:''}, window.v85storyItem(type, n[0], n[1], 10), {review: it.review, mixed: it.mixed});
    });
  }catch(e){ console.warn('v87 young', e); }
  return sh;
};

/* the equation is the big thing on picture problems */
const cellY = cell;
window.cell = cell = function(it, i, single, n){
  const d = cellY(it, i, single, n);
  try{ if(it && it.pic){ d.classList.add('v87pic'); const sp = d.querySelector('.v85spk'); if(sp) sp.textContent = '🔊 Hear it'; d.querySelectorAll('.note').forEach(x => { if(/^Directions:/.test(x.textContent)) x.remove(); }); } }catch(e){}
  return d;
};

/* one-time: a young child on bare adding or taking away goes back to the picture steps */
const migrateY = migrate;
window.migrate = migrate = function(){
  migrateY();
  DB.students.forEach(s => {
    if(s.v87y) return;
    s.v87y = dayKey();
    if((s.age || 0) > 0 && s.age <= 5 && /^(4A-[1-5]|3A-\d+|2A-\d+)$/.test(s.math || '')){
      s.math = '4A-P1';
      s.seen = (s.seen || []).filter(x => x !== 'm:4A-P1');
      if(s.testDue) delete s.testDue.math;
    }
  });
};
})();

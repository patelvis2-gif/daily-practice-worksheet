/* =====================================================================
   V9.8 — early-years path cleanup
   1. Heart words: small, useful sets (a, I, the, is …) instead of "because, been, before".
   2. Phonics after E-7: E-8 endings -s/-ing/-ed · E-8b doubling and drop-e · E-9 soft c and g ·
      E-10 -le and two-syllable words (same small-step format as V9.5).
   3. The hard everyday-spelling list (2A) moves to after B-3 (word meanings), where it fits.
   4. Kindergarten math: seven repeat counting levels merged away; shapes and "longer or
      shorter" added, as in Singapore and Common Core kindergarten.
   ===================================================================== */
(function(){
'use strict';
const H = s => esc(String(s == null ? '' : s));

/* ---------- 1. heart words ---------- */
const SETS = [
  ['a','I','the','is','to','and'],
  ['was','of','said','you','are','he','she'],
  ['they','have','do','what','where','we','my'],
  ['come','some','one','two','were','there','here']
];
const ALLH = SETS.flat();
/* wrong answers come from these same early words, same first letter first (the / to / they), so she looks past the first letter */
const HOMO = {to:['two'], two:['to'], there:['their'], one:['won']};   /* never offer two words that sound the same */
function heartChoices(w, upto){
  const lw = w.toLowerCase(), base = upto ? SETS.slice(0, upto).flat() : ALLH;
  let pool = base.filter(x => x.toLowerCase() !== lw && !(HOMO[lw] || []).includes(x.toLowerCase()));
  if(pool.length < 4) pool = ALLH.filter(x => x.toLowerCase() !== lw && !(HOMO[lw] || []).includes(x.toLowerCase()));
  const clash = (x, got) => got.some(g => (HOMO[g.toLowerCase()] || []).includes(x.toLowerCase()));
  const picks = [];
  shuffle(pool.filter(x => x[0].toLowerCase() === lw[0])).forEach(x => { if(picks.length < 2 && !clash(x, picks)) picks.push(x); });
  let guard = 0;
  while(picks.length < 2 && guard++ < 50){ const x = pick(pool); if(!picks.includes(x) && !clash(x, picks)) picks.push(x); }
  return shuffle([w].concat(picks));
}
try{
  SETS.forEach((set, k) => { if(SIGHT_SETS[k]) SIGHT_SETS[k].splice(0, SIGHT_SETS[k].length, ...set); });
  const hh = window.v85heartHTML || (w => H(w));
  ENG.filter(L => /^4A-[1-5]$/.test(L.id)).forEach(L => {
    const i = +L.id.slice(3), set = i === 5 ? ALLH : SETS[i - 1];
    L.build = n => Array.from({length:n}, () => { const w = pick(set), opts = heartChoices(w, i === 5 ? 0 : i);
      return {kind:'choice', say:w, q:'Tap the word you hear', opts, a:opts.indexOf(w), key:'sw:' + w}; });
    if(i === 5){
      L.skill = 'Heart words, all sets mixed';
      if(L.lesson){ L.lesson.demo = '<div class="say">' + ['said','they','were'].map(hh).join(' &nbsp; ') + '</div><div class="cap">All four sets, mixed up.</div>'; }
    } else {
      L.skill = 'Heart words, set ' + i + ': ' + set.join(', ');
      if(L.lesson){ L.lesson.title = 'Heart words — set ' + i;
        L.lesson.demo = '<div class="say">' + set.slice(0, 3).map(hh).join(' &nbsp; ') + '</div><div class="cap">Sound out what you can. The ♥ part you learn by heart.</div>'; }
    }
  });
}catch(e){ console.warn('v98 heart words', e); }

/* ---------- 2. phonics after E-7 ---------- */
const S = window.V95_STEPS, levelFor = window.V95_levelFor;
if(S && levelFor){
S['E-8'] = {skill:'Endings: -s, -ing and -ed', pat:['s','ing','ed'],
  lesson:['Word endings', 'Read the base word, then the ending', 'jump + ing → <b>jumping</b> &nbsp; jump + ed → <b>jumped</b>',
    ['Cover the ending and read the base word.','Add the ending: -s, -ing, or -ed.','-ed can sound like /t/ (jumped), /d/ (played) or /ed/ (melted).'],
    'Have her cover the ending with a finger, read the base word, then slide the finger off. -ed tells it already happened; -ing tells it is happening now.'],
  words:[['fishing','🎣',['wishing','fixing']],['singing','🎤',['ringing','stinging']],['camping','🏕️',['stamping','cramping']],['reading','📖',['resting','reaching']],
    ['jumped','',['jumps','jumping']],['kicked','',['kicks','kicking']],['melted','',['melts','melting']],['played','',['plays','playing']],
    ['helping','',['helped','helps']],['rested','',['rests','resting']],['sleeps','',['sleeping','slept']]],
  cloze:[['Yesterday I ___ the ball.','kicked','kicks','kicking'],['The dog is ___ in the yard right now.','playing','plays','played'],
    ['Yesterday the snowman ___ in the sun.','melted','melting','melts'],['Dad ___ me fix my bike last night.','helped','helps','helping'],
    ['We are ___ a song right now.','singing','sings','sang'],['Last week we ___ by the lake.','camped','camping','camps']],
  qs:[['Kim jumped into the pond and splashed her dad.','What did Kim do?','jumped into the pond','played in the sand','rested on a chair'],
    ['The kids are fishing at the lake.','What are the kids doing now?','fishing','camping','sleeping'],
    ['The snowman melted when the sun came out.','What happened to the snowman?','it melted','it jumped','it played'],
    ['Max played catch and then rested on the grass.','What did Max do after catch?','rested on the grass','went fishing','sang a song']]};
S['E-8b'] = {skill:'Doubling and drop the e: hopping, hoping', pat:['double','drop e'],
  lesson:['Double or drop?', 'Short vowel: double. Silent e: drop it.', 'hop → <b>hopping</b> &nbsp; hope → <b>hoping</b>',
    ['Short vowel and one consonant at the end (hop)? Double it: hopping.','Silent e at the end (hope)? Drop the e: hoping.','The double letter keeps the vowel short.'],
    'This is why "hopping" and "hoping" mean different things. Write both and let her find the base word of each. Reading comes first; spelling them will follow.'],
  words:[['hopping','🐇',['hoping','hopped']],['running','🏃',['rubbing','humming']],['skating','⛸️',['skated','skipping']],['swimming','🏊',['swinging','skimming']],
    ['hoping','',['hopping','hoped']],['taping','',['tapping','taped']],['tapping','',['taping','tapped']],['baked','',['backed','bakes']],
    ['stopped','',['stepped','stops']],['riding','',['ridding','rides']],['shopping','',['shipping','shaping']],['smiled','',['smelled','smiles']]],
  cloze:[['The frog is ___ across the yard.','hopping','hoping','hopped'],['I am ___ we can go to the park.','hoping','hopping','hopped'],
    ['Last night Mom ___ a cake.','baked','backed','bakes'],['Yesterday the bus ___ at the corner.','stopped','stepped','stops'],
    ['We went ___ at the mall.','shopping','shipping','shaping'],['She is ___ her bike to the park.','riding','ridding','rides']],
  qs:[['The frog was hopping, and Lin was hoping to catch it.','What was the frog doing?','hopping','hoping','sleeping'],
    ['Dad baked a cake and we ate it.','What did Dad do?','baked a cake','backed up the van','sold a cake'],
    ['The kids were skating on the pond.','Where were the kids skating?','on the pond','on the road','in the gym'],
    ['Ana smiled when the rain stopped.','When did Ana smile?','when the rain stopped','when it started to rain','at bedtime']]};
S['E-9'] = {skill:'Soft c and soft g: cell, gem', pat:['ce','ci','cy','ge','gi','gy'],
  lesson:['Soft c and soft g', 'Before e, i or y: c says /s/, g often says /j/', 'c + e + ll → <b>cell</b> &nbsp; p + a + ge → <b>page</b>',
    ['Look at the letter after c or g.','e, i or y after it? c says /s/, g says /j/.','Otherwise c says /k/ and g says /g/ (cat, gum).'],
    'Sort words into two piles with her: cat/cent, gum/gem. The letter after c or g decides. (g has exceptions like "get" and "girl" — those are fine to just know.)'],
  words:[['cell','',['sell','cent']],['rice','🍚',['rich','ride']],['mice','🐭',['nice','mile']],['ice','🧊',['ace','is']],
    ['gem','💎',['gum','get']],['cage','',['cake','came']],['page','',['pace','pad']],['dance','💃',['dice','dancer']],
    ['face','',['fake','fact']],['germ','',['gum','term']],['race','',['rack','rake']],['cent','',['sent','can']],['fence','',['fend','fed']]],
  cloze:[['We eat ___ with our curry.','rice','rich','ride'],['The bird sat in its ___.','cage','cake','came'],
    ['Turn the ___ of the book.','page','pace','pass'],['Three blind ___ ran away.','mice','nice','mile'],
    ['Put some ___ in your drink.','ice','ace','is'],['Wash your hands to get rid of every ___.','germ','gum','gem']],
  qs:[['The mice ran into the cage.','Where did the mice run?','into the cage','into the rice','onto the page'],
    ['Ben found a red gem in the sand.','What did Ben find?','a gem','a cent','a cage'],
    ['We will dance on the stage.','What will we do on the stage?','dance','sing','eat rice'],
    ['Put the ice in the cage for the bird.','Where does the ice go?','in the cage','on the page','in the rice']]};
S['E-10'] = {skill:'-le and two-syllable words', pat:['le','2 syllables'],
  lesson:['Two parts', 'Split the word, read each part', 'rab | bit → <b>rabbit</b> &nbsp; can | dle → <b>candle</b>',
    ['Find the vowels: each part has one.','Split between the two middle consonants: rab | bit, nap | kin.','-le at the end: the consonant before it goes with it (can | dle, pud | dle).'],
    'Clap the parts together: "rab-bit", "pump-kin". Cover one part with a finger, read the other, then put them together.'],
  words:[['candle','🕯️',['handle','cannon']],['apple','🍎',['ankle','paddle']],['turtle','🐢',['tickle','turnip']],['puzzle','🧩',['puddle','nuzzle']],
    ['rabbit','🐇',['ribbon','rocket']],['basket','🧺',['blanket','bottle']],['muffin','',['mitten','puffin']],['kitten','🐱',['mitten','bitten']],
    ['pumpkin','🎃',['napkin','pumping']],['sunset','',['sunlit','upset']],['jungle','',['juggle','jingle']],['pencil','✏️',['pedal','kennel']],['napkin','',['pumpkin','nap']],['puddle','',['paddle','puzzle']]],
  cloze:[['Blow out the ___ on the cake.','candle','handle','cannon'],['The ___ hid in its shell.','turtle','tickle','tumble'],
    ['We carved a ___ for fall.','pumpkin','napkin','pumping'],['Put the eggs in the ___.','basket','blanket','bottle'],
    ['The ___ played with a ball of yarn.','kitten','mitten','bitten'],['Wipe your hands on a ___.','napkin','pumpkin','nap']],
  qs:[['The rabbit hopped past the puddle.','What did the rabbit hop past?','the puddle','the candle','the basket'],
    ['We ate an apple muffin at sunset.','When did we eat?','at sunset','at lunch','in the morning'],
    ['The kitten sat in the basket by the candle.','Where did the kitten sit?','in the basket','in the puddle','on the turtle'],
    ['The turtle did a puzzle.','What did the turtle do?','a puzzle','a dance','a race']]};
}

/* ---------- 4. kindergarten math ---------- */
const ring = (d, n) => '<span class="v98ln" style="width:' + (d * 26) + 'px;background:' + n + '"></span>';
function kShapes(){
  const shapes = [['circle','<svg viewBox="0 0 100 100" class="v98ks"><circle cx="50" cy="50" r="40"/></svg>'],
    ['square','<svg viewBox="0 0 100 100" class="v98ks"><rect x="14" y="14" width="72" height="72"/></svg>'],
    ['triangle','<svg viewBox="0 0 100 100" class="v98ks"><polygon points="50,10 92,88 8,88"/></svg>'],
    ['rectangle','<svg viewBox="0 0 120 100" class="v98ks"><rect x="8" y="26" width="104" height="48"/></svg>']];
  const t = shapes[rnd(4)], turn = [0, 0, 15, -20, 30][rnd(5)], sc = [0.7, 0.85, 1][rnd(3)];
  const vary = svg => svg.replace('class="v98ks"', 'class="v98ks" style="transform:rotate(' + turn + 'deg) scale(' + sc + ')"');
  if((me && (me.age || 0) > 5) && Math.random() < .5){
    t[1] = vary(t[1]);
    const opts = shuffle(shapes.map(s => s[0]));
    return {kind:'choice', v98:1, q:t[1] + 'What shape is this?', opts, a:opts.indexOf(t[0]), key:'ks:' + t[0], say:'What shape is this?', spkLabel:'Hear it', audioRate:0.85,
      why:t[0] === 'circle' ? 'It is round with no corners: a circle.' : t[0] === 'triangle' ? 'It has 3 sides: a triangle.' : t[0] === 'square' ? '4 sides all the same length, and 4 square corners: a square.' : '4 sides and 4 square corners, 2 long sides and 2 short sides: a rectangle.'};
  }
  const opts = shuffle(shapes.slice()).slice(0, 3); if(!opts.includes(t)) opts[rnd(3)] = t;
  return {kind:'pic', v98:1, q:'Tap the ' + t[0] + '.', opts:opts.map(s => vary(s[1])), a:opts.indexOf(t), key:'ksp:' + t[0], say:'Tap the ' + t[0] + '.', spkLabel:'Hear it', mode:'story', audioRate:0.85};
}
function kLength(){
  const off = Math.random() < .4 ? [rnd(3), rnd(3)] : [0, 0];
  /* uneven starts only with a clear difference, so the longer one is easy to see once both ends are checked */
  let a = 2 + rnd(7), b = 2 + rnd(7); while(b === a || (off[0] + off[1] && (Math.abs(a - b) < 2 || (a > b) !== (a + off[0] > b + off[1])))) { a = 2 + rnd(7); b = 2 + rnd(7); }
  const longer = Math.random() < .6, word = longer ? 'longer' : 'shorter';
  const ans = longer ? (a > b ? 0 : 1) : (a < b ? 0 : 1);
  /* sometimes the two do not start at the same place: look at both ends */
  let k = 0;
  const bar = (d, c) => '<span style="display:inline-block;width:' + (off[k++] * 26) + 'px"></span>' + ring(d, c);
  return {kind:'pic', v98:1, q:'Which one is ' + word + '?', opts:[bar(a, '#f08c00'), bar(b, '#3b5bdb')], a:ans, key:'kl:' + a + ':' + b + word,
    say:'Which one is ' + word + '?', spkLabel:'Hear it', mode:'story', audioRate:0.85};
}
const KNEW = [
  {id:'5A-4s', skill:'Shapes: circle, square, triangle, rectangle', n:SHEET_N, sct:300, audio:1, v98:1, gen:kShapes,
   lesson:{title:'Shapes', sub:'Circles are round; the others have corners', demo:'<div class="say">● ■ ▲ ▬</div>',
     steps:['A circle is round, with no corners.','A triangle has 3 sides and 3 corners.','A rectangle has 4 sides and 4 square corners. A square is a rectangle with all 4 sides the same.'],
     tip:'Go on a shape hunt: plates are circles, windows are rectangles, pizza slices are triangles.'}},
  {id:'5A-4l', skill:'Longer or shorter', n:SHEET_N, sct:300, audio:1, v98:1, gen:kLength,
   lesson:{title:'Longer or shorter', sub:'Line them up at the same start', demo:'<div class="cap">Line up the ends, then see which one sticks out further.</div>',
     steps:['Look where both things start.','See which one goes further.','That one is longer. The other one is shorter.'],
     tip:'Compare spoons, shoes and crayons side by side. Always line up one end first — that is the key idea of measuring.'}}
];

/* ---------- install and one-time moves ---------- */
const DROP_M = {'6A-2':'6A-6', '6A-3':'6A-8', '5A-2':'5A-3'};
function install(){
  if(ENG.some(l => l.id === 'E-10')) return;
  const at = (list, id) => list.findIndex(l => l.id === id);
  if(S && levelFor){
    const i7 = at(ENG, 'E-7');
    if(i7 >= 0) ENG.splice(i7 + 1, 0, levelFor('E-8'), levelFor('E-8b'), levelFor('E-9'), levelFor('E-10'));
  }
  /* 2A spelling list moves to after B-3 */
  const twoA = ENG.filter(l => /^2A-\d+$/.test(l.id));
  twoA.forEach(l => ENG.splice(at(ENG, l.id), 1));
  const b3 = at(ENG, 'B-3'); if(b3 >= 0) ENG.splice(b3 + 1, 0, ...twoA);
  /* kindergarten math */
  Object.keys(DROP_M).forEach(id => { const i = at(MATH, id); if(i >= 0) MATH.splice(i, 1); });
  const im = at(MATH, '5A-4m'); if(im >= 0) MATH.splice(im + 1, 0, ...KNEW);
}
install();

const migrate18 = migrate;
window.migrate = migrate = function(){
  /* removed counting levels: map to the next kept one before anything else checks the level */
  try{ (DB.students || []).forEach(s => { if(DROP_M[s.math]){ s.math = DROP_M[s.math]; if(s.testDue) delete s.testDue.math; } }); }catch(e){}
  migrate18();
  if(DB.v98) return;
  DB.v98 = dayKey();
  (DB.students || []).forEach(s => {
    try{
      if(s.v98) return; s.v98 = dayKey();
      /* the hard spelling list moved later: anyone on it does the new phonics steps, then word endings */
      if(/^2A-\d+$/.test(s.english || '')){ s.english = 'E-8'; if(s.testDue) delete s.testDue.english; }
    }catch(e){}
  });
};

/* "knows through 30" used to point at the removed 1–30 review; it now starts at 31–40 */
try{
  window.setMathKnownTo30 = function(){
    if(!me) return;
    me.math = '5A-3'; me.testDue = me.testDue || {}; delete me.testDue.math; save();
    alert('Math is set to start teaching 31 to 40. Reading progress was not changed.');
    try{ paintParent(); }catch(e){}
  };
}catch(e){}

/* the everyday-spelling list (2A) now comes after B-3. A child who already mastered a 2A set
   before this update does not repeat it. */
function skipDone2A(s){
  if(!s || !s.v98) return false;
  let moved = false, guard = 0;
  while(/^2A-\d+$/.test(s.english || '') && guard++ < 5){
    const id = s.english;
    const done = (s.history || []).some(h => h.subject === 'english' && h.level === id && h.mastered && !h.v94old && h.d <= s.v98);
    if(!done) break;
    const i = ENG.findIndex(l => l.id === id), nx = ENG[i + 1];
    if(!nx) break;
    s.english = nx.id; moved = true;
  }
  return moved;
}
const finish18 = finish;
window.finish = finish = function(){
  const r = finish18.apply(this, arguments);
  try{ if(me && skipDone2A(me)) save(); }catch(e){}
  return r;
};

/* the length choices stack full-width, lined up on the left, so the ends really can be compared */
const cell18 = cell;
window.cell = cell = function(it, i, single, n){
  const d = cell18(it, i, single, n);
  try{ if(d && it && /^kl:/.test(it.key || '')) d.classList.add('v98len'); }catch(e){}
  return d;
};
})();

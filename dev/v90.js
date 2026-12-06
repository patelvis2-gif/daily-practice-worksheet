/* =====================================================================
   V9.0 — writing taught one sentence skill at a time
   Replaces "write two sentences / write a paragraph" (old C-3 to C-6) with
   eight tap-based steps in the style of Kumon and The Writing Revolution:
   sentence or not → build it → who + did what → make it bigger (when, where,
   why) → describing words → because / but / so → join two sentences →
   sentences that belong together. Handwriting of these happens in Write
   together, with a grown-up.
   ===================================================================== */
(function(){
'use strict';
const H = s => esc(String(s == null ? '' : s));
const FR = window.V90_FRAG, KN = window.V90_KERNEL, EX = window.V90_EXPAND, AD = window.V90_ADJ,
      CJ = window.V90_CONJ, CB = window.V90_COMBINE, BL = window.V90_BELONG, PARAS = window.V89_PARAS, SENTS = window.V89_SENTS;

/* more stories + words to know join the Read & prove library */
(function merge(){
  const ST = window.V89_STORIES, MORE = window.V90_MORE, W = window.V90_WORDS || {};
  ['R1','R2','R3'].forEach(b => {
    (MORE[b] || []).forEach(s => { if(!ST[b].some(x => x.t === s.t)) ST[b].push(s); });
    ST[b].forEach(s => { if(!s.w && W[s.t]) s.w = W[s.t]; });
  });
})();

const frame = (model, cap) => '<div class="sentenceFrame"><div class="model">' + model + '</div><div class="cap">' + cap + '</div></div>';
const plain = h => String(h).replace(/<br>/g, ' ').replace(/<[^>]+>/g, '').replace(/___/g, 'blank').replace(/[\u201C\u201D]/g, '');
const ch = (q, opts, right, key, why) => {
  const o = shuffle(opts.slice());
  return {kind:'choice', q, opts:o.map(H), a:o.indexOf(right), key, why, v90:1, spkLabel:'Hear it', say:plain(q) + ' Is it: ' + o.join('? Or ') + '?'};
};
const withSay = it => { if(it.kind === 'choice' && !it.say){ it.say = plain(it.q) + ' Is it: ' + it.opts.map(plain).join('? Or ') + '?'; it.spkLabel = 'Hear it'; it.v90 = 1; } return it; };
const words = s => String(s).trim().split(/\s+/).filter(Boolean);
const okTiles = s => !/["“”:;(),]/.test(s) && !/\b(and|or)\b/i.test(s) &&
  !words(s).slice(1).some(w => /^[A-Z]/.test(w) && w !== 'I') && words(s).length >= 4 && words(s).length <= 9;
function tiles(s, key){
  const units = words(s);
  let bank, g = 0;
  do { bank = shuffle(units.map((u, k) => k)); } while(g++ < 30 && bank.every((v, k) => v === k));
  return {kind:'order', units, bank, unit:'word', placed:[], given:'', key, q:'Build the sentence.', hear:s, src:s};
}
function paraTiles(p, key){
  let bank, g = 0;
  do { bank = shuffle(p.map((u, k) => k)); } while(g++ < 30 && bank.every((v, k) => v === k));
  return {kind:'order', units:p.slice(), bank, unit:'sentence', placed:[], given:'', key,
          q:'Put the sentences in order: the big idea, a detail, then the ending.'};
}
const SENT_OPTS = ['Yes, a whole sentence','No, it needs a WHO','No, it needs a DID-WHAT'];
const lc = t => t.charAt(0).toLowerCase() + t.slice(1).replace(/\.$/, '');
const FRWHY = {s:() => 'It has a WHO and a DID-WHAT, so it is a whole sentence.', who:t => 'It has no WHO. Who ' + lc(t) + '? Add a who, like "The dog".', did:t => 'It has no DID-WHAT. What did ' + lc(t) + ' do?'};
const TYPE_IX = {s:0, who:1, did:2};
const ASK = {when:'WHEN', where:'WHERE', why:'WHY'};
const WHY = {when:'WHEN words tell a time.', where:'WHERE words tell a place.', why:'WHY words tell the reason, often starting with because.'};

const LEVELS = [
 {id:'C-3', audio:1, skill:'Sentence or not? Who + did what', n:8, sct:420,
  lesson:{title:'Is it a whole sentence?', sub:'A sentence tells WHO and what they DID',
   demo:frame('<b>The dog</b> <u>ran</u>. ✓', 'WHO: the dog. DID WHAT: ran. "ran to the park." is not a sentence — who ran?'),
   steps:['Find the WHO — the person, animal or thing.','Find the DID-WHAT — what they did.','If one is missing, it is not a whole sentence yet.'],
   tip:'This is the first step in The Writing Revolution approach many schools use: before writing more, she learns to hear when a thought is complete. Say a few out loud at dinner — "ate all the cookies" — and let her ask "who?"'},
  build(n){ return sample(FR, n).map(r => withSay({why:FRWHY[r[1]](r[0]), kind:'choice', q:'Is this a whole sentence?<br><b>“' + H(r[0]) + '”</b>', opts:SENT_OPTS.slice(), a:TYPE_IX[r[1]], key:'v90fr:' + r[0]})); }},
 {id:'C-3b', audio:1, skill:'Build the sentence', n:8, sct:540,
  lesson:{title:'Build a sentence', sub:'Capital at the start, period at the end',
   demo:frame('The &nbsp;cat &nbsp;sat &nbsp;on &nbsp;the &nbsp;mat.', 'Tap the word with the capital letter first. The word with the period goes last.'),
   steps:['Read all the word tiles.','Find the word with a capital letter — it goes first.','Put the rest in an order that makes sense, ending with the period.'],
   tip:'Building sentences from tiles is how Kumon and most reading programs bridge reading and writing: she thinks about word order without the work of handwriting.'},
  build(n){
    const pool = shuffle([...new Set(SENTS.easy.concat(SENTS.more, EX.map(e => e.k + ' ' + e.where + '.')))].filter(okTiles));
    return pool.slice(0, n).map(s => tiles(s, 'v90bt:' + s.slice(0, 20)));
  }},
 {id:'C-4', audio:1, skill:'Who + did what: finish the sentence', n:8, sct:420,
  lesson:{title:'The two parts of a sentence', sub:'WHO + DID WHAT',
   demo:frame('<b>The baby</b> ____.', 'The WHO is there. Add a DID-WHAT: <b>laughed</b>.'),
   steps:['Read the sentence. Is the WHO missing, or the DID-WHAT?','Pick the words that fill that part.','Read the whole sentence again. Does it make sense?'],
   tip:'Every sentence she writes from now on is built on this: a who and a did-what. Later steps just add to it.'},
  build(n){ return sample(KN, n).map(r => ch('Which words finish the sentence?<br><b>' + H(r[0]) + '</b>', [r[1], r[2], r[3]], r[1], 'v90kn:' + r[0], r[4] === 'who' ? 'The sentence needs a WHO: a person, animal or thing. ' + r[1] + '.' : 'The sentence needs a DID-WHAT: what happened. ' + r[1] + '.')); }},
 {id:'C-4b', audio:1, skill:'Make it bigger: when, where, why', n:8, sct:480,
  lesson:{title:'Make it bigger', sub:'Add when, where or why',
   demo:frame('The dog ran <b>to the park</b> <u>after breakfast</u>.', 'WHERE: to the park. WHEN: after breakfast. Now the sentence tells more.'),
   steps:['Start with a small sentence: The dog ran.','Ask a question: Where? When? Why?','Add the words that answer it.'],
   tip:'Sentence expansion is the heart of The Writing Revolution. A 6-year-old who can turn "I played" into "I played tag at recess because it was sunny" is ready for real writing. Practice it out loud in the car.'},
  build(n){
    return sample(EX, n).map((e, i) => {
      const t = pick(['when','where','why']);
      if(i % 3 === 2){
        const right = e.k + ' ' + e[t] + '.';
        const others = ['when','where','why'].filter(x => x !== t);
        return ch('Make it bigger! Which sentence tells <b>' + ASK[t] + '</b>?', [right, e.k + '.', e.k + ' ' + e[others[0]] + '.'], right, 'v90ex2:' + e.k + t, WHY[t] + ' ' + right);
      }
      return ch('Which words tell <b>' + ASK[t] + '</b>?<br><b>' + H(e.k) + ' ___.</b>', [e.when, e.where, e.why], e[t], 'v90ex:' + e.k + t, WHY[t] + ' ' + e.k + ' ' + e[t] + '.');
    });
  }},
 {id:'C-4c', audio:1, skill:'Describing words', n:8, sct:420,
  lesson:{title:'Describing words', sub:'Tell more about the WHO or the thing',
   demo:frame('The <b>tiny</b> kitten slept.', '"tiny" tells what the kitten is like.'),
   steps:['Find the thing in the sentence.','Pick a word that tells what it is like: size, color, how it feels.','Read it again. Can you picture it better?'],
   tip:'Ask "what kind?" when she writes a noun: a dog → what kind of dog? A fluffy brown dog.'},
  build(n){ return sample(AD, n).map(r => ch('Which word tells more about it?<br><b>' + H(r[0]) + '</b>', [r[1], r[2], r[3]], r[1], 'v90ad:' + r[0], 'A describing word tells what something is like. ' + r[0].replace('___', r[1]))); }},
 {id:'C-5', audio:1, skill:'because, but, so', n:9, sct:480,
  lesson:{title:'because, but, so', sub:'Three words that grow a sentence',
   demo:frame('I put on my coat <b>because</b> it was cold.<br>It was cold, <b>so</b> I put on my coat.<br>I put on my coat, <b>but</b> I was still cold.', 'because = why. so = what happened next. but = a surprise.'),
   steps:['because tells WHY.','so tells WHAT HAPPENED because of it.','but tells something DIFFERENT or surprising.'],
   tip:'because-but-so is one of the strongest early writing exercises there is. Give her a start — "Dogs are good pets" — and ask her to finish it all three ways out loud.'},
  build(n){ return sample(CJ, n).map(r => withSay({why:({because:'because tells WHY.', so:'so tells what happened next.', but:'but tells a surprise or something different.'})[r[1]] + ' ' + r[0].replace('___', r[1]), kind:'choice', q:'Which word fits?<br><b>' + H(r[0]) + '</b>', opts:['because','but','so'], a:['because','but','so'].indexOf(r[1]), key:'v90cj:' + r[0]})); }},
 {id:'C-5b', audio:1, skill:'Join two sentences', n:6, sct:480,
  lesson:{title:'Join two sentences into one', sub:'Use and, but or so',
   demo:frame('The cat is black. The cat is soft.<br>→ <b>The cat is black and soft.</b>', 'One smooth sentence instead of two choppy ones.'),
   steps:['Read both short sentences.','Find what is the same, and what is new.','Join them with and, but or so — keep the capital and the period.'],
   tip:'Sentence combining is how writers stop sounding choppy. When she writes "I have a dog. My dog is brown.", ask her how to say it in one sentence.'},
  build(n){ return sample(CB, n).map(r => ch('Join them into one good sentence:<br><b>' + H(r[0]) + ' ' + H(r[1]) + '</b>', [r[2], r[3], r[4]], r[2], 'v90cb:' + r[0], 'One smooth sentence, joined with and, but or so: ' + r[2])); }},
 {id:'C-6', audio:1, skill:'Sentences that belong together', n:6, sct:600,
  lesson:{title:'Sentences that belong together', sub:'A big idea and a detail',
   demo:frame('Dogs make great pets. <b>They love to play and go on walks.</b>', 'The second sentence tells more about the first.'),
   steps:['Read the first sentence. What is it about?','Pick the sentence that tells more about the same thing.','Then put 3 sentences in order: big idea, detail, ending.'],
   tip:'This is the bridge to paragraphs. Keep it small: one idea and one detail that belongs. Write together is where she writes her own.'},
  build(n){
    const out = sample(BL, Math.max(1, n - 2)).map(r => ch('Which sentence belongs with this one?<br><b>' + H(r[0]) + '</b>', [r[1], r[2], r[3]], r[1], 'v90bl:' + r[0], 'It tells more about the same idea: ' + r[1]));
    sample(PARAS, Math.min(2, n - out.length)).forEach(p => out.push(paraTiles(p, 'v90pa:' + p[0].slice(0, 16))));
    return out;
  }}
];

/* swap the new steps into the ladder in place of the old C-3 … C-6 */
(function swap(){
  const a = ENG.findIndex(l => l.id === 'C-3');
  const z = ENG.findIndex(l => l.id === 'C-6');
  if(a < 0 || z < a || ENG.some(l => l.id === 'C-3b')) return;
  ENG.splice(a, z - a + 1, ...LEVELS);
})();
window.V90_LEVELS = LEVELS;
/* the sentence steps read themselves aloud; the generic "listen carefully" direction is not needed */
const cell10 = cell;
window.cell = cell = function(it, i, single, n){
  const d = cell10(it, i, single, n);
  if(it && it.v90 && d){ const nt = d.querySelector('.note'); if(nt && /Directions/.test(nt.textContent)) nt.remove(); }
  if(it && it.kind === 'trace' && d) talkTrace(it, d);
  return d;
};
/* V9.1 — tracing talks. A pre-reader cannot read "finish each stroke first", so when
   Done tracing can't finish yet she hears why, the button wiggles, and the next start dot
   is named. The button looks "not yet" until every stroke is in. */
const strokesIn = it => (it.traceStep || 0) >= ((GLYPH[it.ch] || []).length);
function paintDone(it, btn){ if(btn) btn.classList.toggle('v91wait', !strokesIn(it)); }
function talkTrace(it, d){
  const btn = d.querySelector('.traceDone');
  if(!btn || btn.__v91) return;
  btn.__v91 = true;
  const orig = btn.onclick;
  btn.onclick = e => {
    const done = strokesIn(it), good = done && traceScore(it) >= 0.70;
    if(phase === 'mark'){ return orig ? orig.call(btn, e) : undefined; }
    if(!done){
      say('Keep going! Trace number ' + ((it.traceStep || 0) + 1) + ' next. Start on the green dot.', 0.9);
      btn.classList.remove('v91nudge'); void btn.offsetWidth; btn.classList.add('v91nudge');
    } else if(!good){
      say('One line needs another try. Tap undo, then trace it again.', 0.9);
    } else {
      /* say the praise and the next letter's prompt together, so one doesn't cut off the other */
      const praise = pick(['Great job!','Beautiful!','You did it!','Nice tracing!']);
      const l = activeIdx(), at = l.indexOf(sheet.items.indexOf(it)), nx = at > -1 ? sheet.items[l[at + 1]] : null;
      if(sheet.single && nx && nx.say && nx.spoke !== true && nx.kind === 'trace'){ nx.spoke = true; say(praise + ' ' + nx.say, 0.9); }
      else say(praise, 1);
    }
    return orig ? orig.call(btn, e) : undefined;
  };
  paintDone(it, btn);
  const cv = d.querySelector('.tracecv');
  if(cv) ['pointerup','pointercancel'].forEach(ev => cv.addEventListener(ev, () => setTimeout(() => paintDone(it, btn), 30)));
  ['undoTrace','again'].forEach(c => { const b = d.querySelector('.' + c); if(b) b.addEventListener('click', () => setTimeout(() => paintDone(it, btn), 30)); });
}

/* one time: a child sitting on an old writing level starts the new steps at the beginning */
const OLD = new Set(['C-3','C-4','C-5','C-6']);
const migrate10 = migrate;
window.migrate = migrate = function(){
  migrate10();
  if(DB.v90) return;
  DB.v90 = dayKey();
  DB.students.forEach(s => {
    /* sheets on the old free-writing levels share these ids: keep them, but under their own name,
       so they never count toward (or step her back from) the new steps */
    (s.history || []).forEach(h => { if(h.subject === 'english' && OLD.has(h.level)){ h.level = h.level + ' (old)'; h.v90old = true; } });
    s.misses = (s.misses || []).filter(m => !(m.subject === 'english' && OLD.has(m.level)));
    s.seen = (s.seen || []).filter(t => !['e:C-3','e:C-4','e:C-5','e:C-6'].includes(t));
    if(OLD.has(s.english)){
      /* she already writes whole sentences: old C-5/C-6 start at "make it bigger" (step 4) */
      const to = {'C-3':'C-3', 'C-4':'C-4', 'C-5':'C-4b', 'C-6':'C-4b'}[s.english];
      s.v90moved = s.english; s.english = to;
      if(s.testDue) delete s.testDue.english;
    }
    /* stories start at the level her ladder place allows (2nd grade for the C levels); they adjust from there */
    if(!s.v90band){
      const i = ENG.findIndex(l => l.id === s.english);
      const at = id => ENG.findIndex(l => l.id === id);
      if(i >= at('B-1') && i <= at('D-2')) s.v90band = 'R3';
      else if(i >= at('E-2') && i < at('B-1')) s.v90band = 'R2';
    }
  });
};
/* explanations for "try two with me" on the sentence steps */
window.V87 = window.V87 || {};
const explain9 = window.V87.explain;
window.V87.explain = function(it, L, subject){
  if(it && it.why && it.kind === 'choice'){
    const right = it.opts[it.a];
    return [{html:'<div class="q" style="font-size:1.2rem">' + it.q + '</div>', say:plain(it.q)},
            {html:'<div class="q" style="font-size:1.2rem">' + it.q + '</div><div class="sentenceFrame"><div class="model"><b class="ok">' + right + '</b></div><div class="cap">' + H(it.why) + '</div></div>', say:it.why}];
  }
  return explain9 ? explain9(it, L, subject) : null;
};
/* V9.2 — a quick double tap on Check my work must not save the same sheet twice */
const mark12 = mark;
window.mark = mark = function(checked){
  if(phase === 'mark') return;
  if(sheet && sheet.__finished) return;
  return mark12(checked);
};
const markFix12 = markFix;
window.markFix = markFix = function(){
  if(phase !== 'fix') return;
  return markFix12();
};
const finish12 = finish;
window.finish = finish = function(){
  if(!sheet || sheet.__finished) return;
  sheet.__finished = true;
  return finish12();
};
/* never read underscores aloud */
const say10 = say;
window.say = say = function(text, rate){ return say10(text == null ? text : String(text).replace(/_{2,}/g, 'blank'), rate); };
})();

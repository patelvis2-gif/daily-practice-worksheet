/* =====================================================================
   V9.8 — 2nd-grade reading (after D-2), no dead end at the grade-level cap,
   stage tests that cover every step, and a weekly "Read to me" check with a grown-up.
   New steps: D-3 key details · D-4 sequence · D-5 main idea · D-6 inference with proof ·
              D-7 word meaning from context · D-8 summarizing · D-9 mixed reading
   Each sheet: two passages (one story, one non-fiction or how-to), questions on each.
   ===================================================================== */
(function(){
'use strict';
const H = s => esc(String(s == null ? '' : s));
const P = window.V98_PASSAGES || [];
const sentences = x => window.V98_SPLIT(x);
const ch = (q, right, wrongs, key) => { const o = shuffle([right].concat(wrongs)); return {kind:'choice', v98:1, q, opts:o.map(H), a:o.indexOf(right), key}; };

const Q = {
  d: p => ch(H(p.d[0]), p.d[1], p.d.slice(2), 'v98d:' + p.t),
  first: p => ch(p.g === 'how' ? 'Which step comes first?' : 'What happened first?', p.s[0], [p.s[1], p.s[2]], 'v98s1:' + p.t),
  mid: p => ch(p.g === 'how' ? 'Which step comes in the middle?' : 'What happened in the middle?', p.s[1], [p.s[0], p.s[2]], 'v98s2:' + p.t),
  last: p => ch(p.g === 'how' ? 'Which step comes last?' : 'What happened last?', p.s[2], [p.s[0], p.s[1]], 'v98s3:' + p.t),
  m: p => ch(p.g === 'story' ? 'What is this story mostly about?' : 'What is the main idea?', p.m[0], p.m.slice(1), 'v98m:' + p.t),
  i: p => ch(H(p.i[0]), p.i[1], p.i.slice(2, 4), 'v98i:' + p.t),
  /* inference + proof in one item (Read & prove): pick the answer, then tap any sentence that proves it */
  ip: p => { const o = shuffle([p.i[1], p.i[2], p.i[3]]);
    return {kind:'read', v98:1, title:p.t, sents:sentences(p.x), q:p.i[0], opts:o, a:o.indexOf(p.i[1]), ev:p.i[4].slice(), pick:null, evPick:null, given:'', key:'v98ip:' + p.t}; },
  v: p => ch('In “' + H(p.t) + '”, what does <b>' + H(p.v[0]) + '</b> mean?', p.v[1], p.v.slice(2), 'v98v:' + p.t),
  u: p => ch('Which is the best summary?', p.u[0], p.u.slice(1), 'v98u:' + p.t)
};
const SEQ = new Set(['first','mid','last']);
const PLAN = {
  'D-3':['d','v','first','last'], 'D-4':['first','mid','last','d'], 'D-5':['m','d','u','v'],
  'D-6':['ip','d','m','v'], 'D-7':['v','d','i','m'], 'D-8':['u','m','d','i'], 'D-9':null
};
/* least recently seen passage first, so a story does not come back for well over a week */
function pickPassage(pool){
  if(!me) return pick(pool);
  const used = me.v98used = me.v98used || {}, now = Date.now();
  /* any text not seen in 10 days, at random; if every one was seen, the one seen longest ago */
  const age = p => (!used[p.t] || used[p.t] > now) ? Infinity : now - used[p.t];   /* a date in the future (clock changed) counts as old */
  const fresh = pool.filter(p => age(p) > 10 * 86400000);
  const p = fresh.length ? pick(fresh) : pick(pool.slice().sort((a, b) => age(b) - age(a)).slice(0, Math.max(1, Math.ceil(pool.length / 4))));
  used[p.t] = Date.now();
  return p;
}
const TEN_DAYS = 10 * 86400000;
function sheetFor(id, n){
  const stories = P.filter(p => p.g === 'story');
  let others = P.filter(p => p.g !== 'story' && (id !== 'D-4' || p.s));
  /* D-4 needs texts with an order. Once every how-to text was seen in the last 10 days, use a second story instead */
  if(id === 'D-4' && me){ const used = me.v98used || {}; if(!others.some(p => !used[p.t] || Date.now() - used[p.t] > TEN_DAYS)) others = stories; }
  const first = pickPassage(stories);
  const pair = [first, pickPassage(others.filter(p => p !== first))];
  const per = Math.max(1, Math.floor((n - 2) / 2)), out = [];
  pair.forEach(p => {
    let plan = (PLAN[id] || shuffle(['d','first','last','m','i','v','u'])).filter(k => !SEQ.has(k) || p.s);
    ['d','m','v','u','i'].forEach(k => { if(plan.length < per && !plan.includes(k)) plan.push(k); });
    let qs = plan.slice(0, per).map(k => Q[k](p));
    /* the Read & prove item shows the story itself, with tappable sentences: no second copy above it */
    /* Read & prove shows the story itself; the passage block stays (hidden) so the sheet keeps its story grouping */
    out.push(Object.assign({kind:'passage', title:p.t, text:p.x, v98:1}, qs[0] && qs[0].kind === 'read' ? {v98hide:1} : {}));
    out.push(...qs);
  });
  return out;
}
const L = (id, skill, title, sub, demo, steps, tip) => ({id, skill, n:SHEET_N, sct:780, v98:1,
  lesson:{title, sub, demo:'<div class="say">' + demo + '</div>', steps, tip}, build(n){ return sheetFor(id, n); }});
const NEW = [
  L('D-3', 'Key details: who, what, where', 'Key details', 'The answer is in the words', 'Where did Ella hear the sound?<br><b>under the porch</b>',
    ['Read the whole passage first.','Read the question. Find the words in the passage that answer it.','Tap the answer that matches those words.'],
    'Ask "show me where it says that." Going back to the words is what good readers do, at every grade.'),
  L('D-4', 'Sequence: first, middle, last', 'First, middle, last', 'Stories and steps happen in order', 'First… then… last…',
    ['Read the passage.','Find what happened at the beginning, in the middle and at the end.','Tap the one the question asks for.'],
    'At dinner, ask for a retelling of the day, in order. Retelling in order is a strong sign of understanding.'),
  L('D-5', 'Main idea', 'The main idea', 'What is it mostly about?', 'Not one small detail — the big idea',
    ['Read the whole passage.','Ask: what is almost every sentence about?','Skip answers that are only one small detail, or not in the passage at all.'],
    'A main idea covers the whole passage; a detail covers one sentence. Ask: "Is that the whole thing, or one piece of it?"'),
  L('D-6', 'Inference: read between the lines', 'Figure it out, then prove it', 'Use clues from the story', 'Clue + what you know = inference',
    ['The story does not say it straight out.','Pick the answer the clues point to.','Then prove it: tap a sentence in the story that helps you know.'],
    'Inference is the skill that separates good readers. Every answer must be proven with a sentence from the text.'),
  L('D-7', 'Word meaning from context', 'Word detective', 'Use the words around it', 'It was a gray kitten, <b>trembling</b> and soaked from the rain → shaking because of fear or cold',
    ['Find the word in the passage.','Read the sentence around it.','Try each answer in its place: which one makes sense?'],
    'When a new word comes up in a book, ask for a guess from the sentence before you explain it.'),
  L('D-8', 'Summarizing', 'Sum it up', 'The big parts, beginning to end', 'Who + what happened + how it ended',
    ['Read the whole passage.','A summary tells the big parts, including how it ends.','Skip answers that stop in the middle or get a detail wrong.'],
    'Ask for a book retold "in one sentence." It is hard at first — that is what makes it useful.'),
  L('D-9', 'Mixed reading', 'All reading skills', 'Details, order, main idea, clues, words and summaries', 'Read carefully, then prove it',
    ['Read the passage twice.','Look back for every answer.','Watch for answers that are only a small detail.'],
    'Mixed practice is how skills stick. This step keeps every reading skill sharp.')
];
function install(){
  if(ENG.some(l => l.id === 'D-3')) return;
  const i = ENG.findIndex(l => l.id === 'D-2');
  if(i >= 0) ENG.splice(i + 1, 0, ...NEW);
}
install();
window.V98_READING = NEW;
try{ ENG_BAND['2A'] = 2; ENG_BAND.C = 2; ENG_BAND.D = 2.5; }catch(e){}   /* the ladder order only ever goes up: E 1.5, A/B/2A/C 2, D 2.5, F 3.5 */

/* ---------- stage tests: every step in a long stage gets a question; passages capped at 3 ---------- */
const test18 = buildTest;
window.buildTest = buildTest = function(subject){
  const keepUsed = me && me.v98used ? Object.assign({}, me.v98used) : null;   /* building a test must not use up the story bank */
  const sh = test18(subject);
  try{
    const st = sh && me && stageOf(subject, me[subject]);
    const list = ladder(subject), all = st ? st.ids.map(id => list.find(l => l.id === id)).filter(Boolean) : [];
    /* only the steps she has reached: a test never asks about a step still to come */
    const at = all.findIndex(l => l.id === me[subject]), levels = at >= 0 ? all.slice(0, at + 1) : all;
    if(levels.length > 10 || (subject === 'english' && levels.length > 1 && levels.some(l => l.v98))){
      const N = 20, cut = Math.floor(levels.length * 2 / 3);
      const want = new Set(levels.slice(cut).concat(shuffle(levels.slice(0, cut))).slice(0, N));
      const chosen = levels.filter(l => want.has(l));
      /* reading steps are tested with their passage: at most 3 passages, spread over the stage with the newest step always in.
         Every other step gives one question. A question is never shown without its passage. */
      const got = new Map(), built = new Map();
      const sheetOf = L0 => { if(!built.has(L0)) built.set(L0, (L0.build(10) || []).filter(i => !i.v95rev)); return built.get(L0); };
      const hasText = L0 => { try{ return typeof L0.gen !== 'function' && sheetOf(L0).some(i => i.kind === 'passage' || i.kind === 'read'); }catch(e){ return false; } };
      const textLv = chosen.filter(hasText), plainLv = chosen.filter(l => !textLv.includes(l));
      const tn = textLv.length, spread = tn ? [textLv[tn - 1]].concat(shuffle(textLv.slice(0, tn - 1))) : [];   /* newest step always, then others at random */
      const inTest = new Set();
      spread.forEach(L0 => {
        try{
          if(inTest.size >= 3) return;   /* at most 3 stories */
          const b = sheetOf(L0), starts = b.map((it, k) => it.kind === 'passage' ? k : -1).filter(k => k >= 0);
          if(!starts.length && b[0]) starts.push(0);
          /* each sheet has two passages: take the first one not already in this test */
          const k0 = starts.find(k => !inTest.has(b[k].title) && (k === 0 || b[k - 1].kind !== 'passage'));
          if(k0 === undefined) return;
          const grp = [b[k0]]; let k = k0 + 1;
          while(k < b.length && b[k].kind === 'passage'){ grp.push(b[k]); k++; }   /* two passages read together (compare) stay together */
          for(; k < b.length && grp.filter(i => i.kind !== 'passage').length < 4 && b[k].kind !== 'passage'; k++) grp.push(b[k]);
          if(!grp.some(i => i.kind !== 'passage')) return;   /* never a passage without questions */
          inTest.add(grp[0].title);
          got.set(L0, grp.map(i => Object.assign({lv:L0.id}, i)));
        }catch(e){}
      });
      plainLv.forEach(L0 => {
        try{
          const q = typeof L0.gen === 'function' ? L0.gen() : sheetOf(L0).find(i => i.kind !== 'passage');
          if(q) got.set(L0, [Object.assign({stack:L0.stack, lv:L0.id}, q)]);
        }catch(e){}
      });
      let items = [];
      chosen.forEach(L0 => { if(got.has(L0)) items.push(...got.get(L0)); });
      /* top up from steps without passages */
      let guard = 0;
      const seenQ = new Set(items.map(i => (i.key || '') + JSON.stringify(i.opts || i.a || '')));   /* never the same question twice in one test */
      while(plainLv.length && items.filter(i => i.kind !== 'passage').length < Math.min(N, 12) && guard++ < 40){
        const L0 = pick(plainLv);
        try{ const q = typeof L0.gen === 'function' ? L0.gen() : (L0.build(6) || []).find(i => i.kind !== 'passage' && i.kind !== 'read' && !i.v95rev);
          const sig = q && ((q.key || '') + JSON.stringify(q.opts || q.a || ''));
          if(q && !seenQ.has(sig)){ seenQ.add(sig); items.push(Object.assign({stack:L0.stack, lv:L0.id}, q)); } }catch(e){}
      }
      if(items.filter(i => i.kind !== 'passage').length >= (plainLv.length ? 10 : 6)){
        items.forEach(it => { if(it.kind !== 'read') it.given = (it.kind === 'choice' || it.kind === 'pic') ? null : ''; try{ seqSafe(it); }catch(e){} if(writeMode() && it.kind === 'math') it.penMath = true; });
        if(subject === 'english' && typeof window.v94untype === 'function') items = window.v94untype({subject:'english', level:'test', items}).items;
        sh.items = items;
      }
    }
  }catch(e){ console.warn('v98 test', e); }
  try{ if(me && keepUsed){ me.v98used = keepUsed; (sh && sh.items || []).forEach(i => { if((i.kind === 'passage' || i.kind === 'read') && i.title) me.v98used[i.title] = Date.now(); }); } }catch(e){}
  return sh;
};

/* ---------- grade-level cap: no dead end. Once the top level is mastered, each sheet reviews an earlier step ---------- */
const CAP = {math:'C-0b', english:'F-2'};
const kid7 = s => !!s && (s.age || 0) >= 1 && (s.age || 0) <= 7;
const capOn = s => !!s && (s.gradeCap !== undefined ? !!s.gradeCap : kid7(s));
function masteredCap(sub){
  return new Set((me.history || []).filter(h => h.subject === sub && h.level === CAP[sub] && h.mastered && !h.v94old && !h.v98mix).map(h => h.d)).size >= 3;
}
function reviewPool(sub){
  const list = ladder(sub), c = list.findIndex(l => l.id === CAP[sub]);
  let from = sub === 'math' ? c - 18 : list.findIndex(l => l.id === 'C-1');
  if(from < 0) from = Math.max(0, c - 14);
  return list.slice(from, c).filter(l => typeof l.gen === 'function' || typeof l.build === 'function');
}
const build18 = buildSheet;
window.buildSheet = buildSheet = function(subject){
  let sh = build18(subject);
  try{
    if(sh && me && !sh.v89 && !sh.isTest && capOn(me) && CAP[subject] && me[subject] === CAP[subject] && sh.level === CAP[subject] && masteredCap(subject)){
      const pool = reviewPool(subject);
      if(pool.length){
        me.v98rot = me.v98rot || {};
        const k = ((me.v98rot[subject] || 0) + 1) % pool.length; me.v98rot[subject] = k;
        const L0 = pool[(k * 7) % pool.length];         /* steps through the whole pool, so every skill comes back */
        /* build it exactly like a normal sheet of that level, then file it under the cap level */
        const keep = me[subject]; let rev = null;
        me[subject] = L0.id;
        try{ rev = build18(subject); } finally { me[subject] = keep; }
        if(rev && rev.items && rev.items.length){
          rev.level = CAP[subject]; rev.v98mix = L0.id; rev.skill = 'Review: ' + L0.skill;
          sh = rev;
        }
      }
    }
  }catch(e){ console.warn('v98 mix', e); }
  return sh;
};
/* a review sheet is tagged in history, and a weak review sheet never moves her down from the cap */
const finish18 = finish;
window.finish = finish = function(){
  const mix = typeof sheet !== 'undefined' && sheet && sheet.v98mix, sub = mix && sheet.subject;
  const r = finish18.apply(this, arguments);
  try{
    if(mix && me){
      const h = (me.history || []).find(x => x.subject === sub);
      if(h && h.level === CAP[sub]) h.v98mix = mix;
      if(me[sub] !== CAP[sub]) me[sub] = CAP[sub];
      save();
    }
  }catch(e){}
  return r;
};

/* ---------- "Read to me": a one-minute read-aloud with a grown-up, same passage all week ---------- */
/* Benchmarks: words correct per minute, 50th percentile (Hasbrouck & Tindal, 2017): fall / winter / spring */
const NORM = {1:[null, 29, 60], 2:[50, 84, 100], 3:[83, 97, 112], 4:[94, 120, 133]};
const eIdx = id => ENG.findIndex(l => l.id === id);
const reader = () => !!me && eIdx(me.english) >= eIdx('E-1') && me.v98read !== false && ((me.age || 0) <= 8 || me.v98read === true);
const weekKey = () => dayKey(weekStartDate());
function weekPassage(){
  const w = me.v98flWeek;
  if(w && w.wk === weekKey() && w.text) return w;
  const i = eIdx(me.english);
  let title, text;
  if(i >= eIdx('C-1')){ const p = pickPassage(P); title = p.t; text = p.x; }
  else {
    /* phonics readers: six decodable sentences from the steps she has already done */
    const S = window.V95_STEPS || {}, done = Object.keys(S).filter(id => eIdx(id) >= 0 && eIdx(id) <= i);
    const sents = [];
    (done.length ? done : ['E-2b']).forEach(id => (S[id] ? S[id].qs : []).forEach(q => sents.push(q[0])));
    title = 'Sentences I can read';
    text = shuffle(sents).slice(0, 6).join(' ') || 'The cat sat on the mat. The dog ran to the log.';
  }
  me.v98flWeek = {wk:weekKey(), title, text}; save();
  return me.v98flWeek;
}
/* results go into the same list as the parent screen's 1-minute reading check */
const thisWeek = () => (me.fluency || []).filter(r => r.d >= weekKey()).length;
function ensureCard(){
  let c = document.getElementById('cardFluency');
  if(c) return c;
  const after = document.getElementById('cardTogether') || document.getElementById('cardEng'); if(!after) return null;
  c = document.createElement('button');
  c.className = 'sheet-card v89together v98card'; c.id = 'cardFluency';
  c.innerHTML = '<span class="lv">🎤</span><span><h3>Read to me <span class="badge v89badge">WITH A GROWN-UP</span></h3><p id="descFluency"></p></span><span class="pips" id="doneFluency"></span><span class="tick"></span>';
  after.insertAdjacentElement('afterend', c);
  c.onclick = () => openFluency();
  return c;
}
const home18 = paintHome;
window.paintHome = paintHome = function(){
  home18();
  try{
    const c = ensureCard(); if(!c) return;
    c.style.display = reader() ? '' : 'none';
    if(reader()){
      const n = thisWeek();
      document.getElementById('descFluency').textContent = 'One minute reading out loud · same passage all week · ' + Math.min(n, 3) + ' of 3';
      document.getElementById('doneFluency').innerHTML = dots(Math.min(n, 3), 3);
    }
  }catch(e){}
};
let FL = null;
function openFluency(){
  const w = weekPassage(), words = w.text.split(/\s+/).filter(Boolean);
  FL = {title:w.title, words, miss:new Set(), start:0, secs:0, last:-1, stage:'ready', timer:null, note:''};
  let ov = document.getElementById('v98fl');
  if(!ov){ ov = document.createElement('div'); ov.id = 'v98fl'; ov.className = 'v98fl'; document.body.appendChild(ov); }
  ov.style.display = 'flex';
  paintFluency();
}
function closeFluency(){ const ov = document.getElementById('v98fl'); if(ov) ov.style.display = 'none'; if(FL && FL.timer) clearInterval(FL.timer); FL = null; try{ paintHome(); }catch(e){} }
function season(){ const m = new Date().getMonth(); return (m >= 7 && m <= 10) ? 0 : (m === 11 || m <= 2) ? 1 : 2; }
function normLine(){
  const age = me.age || 0; if(age < 6) return '';
  const g = Math.max(1, Math.min(4, age - 5)), n = NORM[g], s = season(), names = ['fall','winter','spring'];
  return '<p class="v98flnorm">Typical for grade ' + g + ': ' + names.map((nm, k) => n[k] == null ? '' : (k === s ? '<b>about ' + n[k] + ' in ' + nm + ' (now)</b>' : 'about ' + n[k] + ' in ' + nm)).filter(Boolean).join(', ') + '.</p>';
}
function paintFluency(){
  const ov = document.getElementById('v98fl'); if(!ov || !FL) return;
  const nm = (me && me.name) || 'your child';
  const help = {ready:'Grown-up: tap Start, then ' + nm + ' reads out loud for one minute. Tap any word that is missed, skipped, or that you have to say. Self-corrections count as right.',
    reading:'Tap a missed word (tap again to undo). It stops by itself at one minute. Tap Stop the moment ' + nm + ' finishes, if that is sooner.',
    last:'Now tap the last word that was read.', done:''}[FL.stage];
  let body = '<div class="v98flbox"><div class="v98flhead"><b>Read to me</b><button class="v98x" id="v98flX" aria-label="Close">✕</button></div>';
  if(FL.stage !== 'done'){
    body += '<div class="v98fltitle">' + H(FL.title) + '</div><p class="v98flhelp">' + (FL.note ? '<b>' + H(FL.note) + '</b> ' : '') + H(help) + '</p>';
    body += '<div class="v98flbar">' + (FL.stage === 'ready' ? '<button class="primary" id="v98flGo">Start ▶</button>' :
      FL.stage === 'reading' ? '<span class="v98clock" id="v98flClock">' + FL.secs + 's</span><button class="primary" id="v98flStop">Stop ■</button>' : '<span class="v98clock">Tap the last word</span>') + '</div>';
    body += '<div class="v98fltext">' + FL.words.map((w, k) =>
      '<span class="w' + (FL.miss.has(k) ? ' miss' : '') + (k === FL.last ? ' last' : '') + '" data-k="' + k + '">' + H(w) + '</span>').join(' ') + '</div>';
  } else {
    const r = FL.result;
    body += '<div class="v98flres"><div class="v98big">' + r.wcpm + '</div><div>words correct per minute</div><p>' + r.words + ' words read, ' + r.errors + ' missed, in ' + r.secs + ' seconds · <b>' + r.acc + '% accurate</b></p>' +
      normLine() +
      '<p class="v98flnorm">' + (r.acc < 95 ? 'Accuracy under 95% means this passage is still hard — read it together a few times before the next check.' : 'Smooth, accurate reading matters more than speed. Reread this same passage this week and watch the number climb.') + '</p>' +
      '<button class="primary" id="v98flDone">Done</button></div>';
  }
  ov.innerHTML = body + '</div>';
  ov.querySelector('#v98flX').onclick = closeFluency;
  const go = ov.querySelector('#v98flGo'); if(go) go.onclick = () => {
    FL.stage = 'reading'; FL.start = Date.now(); FL.secs = 0; FL.note = '';
    FL.timer = setInterval(() => { if(!FL) return; FL.secs = Math.round((Date.now() - FL.start) / 1000); const c = document.getElementById('v98flClock'); if(c) c.textContent = FL.secs + 's'; if(FL.secs >= 60) stop(true); }, 250);
    paintFluency();
  };
  const stop = auto => {
    if(!FL || FL.stage !== 'reading') return;
    const el = (Date.now() - FL.start) / 1000;
    if(!auto && el < 2) return;                          /* a double tap on Start is not a Stop */
    clearInterval(FL.timer); FL.timer = null;
    if(!auto && el < 15){                                 /* too short to give a fair number */
      FL.stage = 'ready'; FL.miss = new Set(); FL.note = 'Too short to score — a check needs at least 15 seconds of reading.'; paintFluency(); return;
    }
    FL.secs = Math.max(15, Math.min(60, Math.round(el))); FL.stage = 'last'; paintFluency();
  };
  const st = ov.querySelector('#v98flStop'); if(st) st.onclick = () => stop(false);
  ov.querySelectorAll('.v98fltext .w').forEach(s => s.onclick = () => {
    const k = +s.dataset.k;
    if(FL.stage === 'reading'){ FL.miss.has(k) ? FL.miss.delete(k) : FL.miss.add(k); s.classList.toggle('miss'); }
    else if(FL.stage === 'last'){
      FL.last = k;
      const words = k + 1, errors = [...FL.miss].filter(j => j <= k).length;
      const wcpm = Math.round(Math.max(0, words - errors) * 60 / FL.secs), acc = Math.round((words - errors) / words * 100);
      FL.result = {d:dayKey(), title:FL.title, wcpm, errors, words, secs:FL.secs, acc, v98:1};
      me.fluency = (me.fluency || []).concat([FL.result]).slice(-24); save();
      FL.stage = 'done'; paintFluency();
    }
  });
  const dn = ov.querySelector('#v98flDone'); if(dn) dn.onclick = closeFluency;
}
window.V98_openFluency = openFluency;

/* questions about a passage are never repeated on another day without that passage
   (missed-question repeats and the 2/7/21-day reviews both check usable()) */
try{ const u0 = usable; window.usable = usable = function(it){ return !(it && (it.v98 || /^v98/.test(it.key || ''))) && u0(it); }; }catch(e){}

/* the generic red "Directions" line is noise on these questions */
const cell18 = cell;
window.cell = cell = function(it, i, single, n){
  const d = cell18(it, i, single, n);
  try{ if(d && it && (it.v98 || /^sw:/.test(it.key || ''))){ const nt = d.querySelector('.note'); if(nt && /Directions/.test(nt.textContent)) nt.remove(); } }catch(e){}
  return d;
};
})();

/* =====================================================================
   V10.0 — reading for grades 3–5, rebuilt in the same style as 2nd grade (D-3..D-9):
   longer passages (165–210 words), two per sheet, questions on each, proof for inferences.
     F-3 main idea and details (gr 3) · F-4 inference with proof (gr 3) · F-4b character and theme (gr 3)
     G-1 word meaning and figurative phrases (gr 4) · G-2 summarizing (gr 4) · G-2b theme and character (gr 4)
     H-1 text structure and author's purpose (gr 5) · H-2 figurative language (gr 5)
   The old one-passage versions of these steps are replaced; level ids stay the same.
   ===================================================================== */
(function(){
'use strict';
const P = window.V100_PASSAGES || [], S = window.V98_SPLIT;
const H = s => esc(String(s == null ? '' : s));
const ch = (q, right, wrongs, key) => { const o = shuffle([right].concat(wrongs)); return {kind:'choice', v98:1, v100:1, q, opts:o.map(H), a:o.indexOf(right), key}; };
const readItem = (p, f, key) => { const src = p[f], o = shuffle([src[1], src[2], src[3]]);
  let acc = 0; const paraAt = p.x.split('\n\n').map(part => { const at = acc; acc += S(part).length; return at; });
  return {kind:'read', v98:1, v100:1, paraAt, title:p.t, sents:S(p.x), q:src[0], opts:o, a:o.indexOf(src[1]), ev:src[4].slice(), pick:null, evPick:null, given:'', key:key + p.t}; };
const DEV = ['simile','metaphor','personification','hyperbole'];
const Q = {
  m: p => ch(p.g === 'story' ? 'What is this story mostly about?' : 'What is the main idea?', p.m[0], p.m.slice(1), 'v98xm:' + p.t),
  d: p => ch(H(p.d[0]), p.d[1], p.d.slice(2), 'v98xd:' + p.t),
  i: p => ch(H(p.i[0]), p.i[1], p.i.slice(2, 4), 'v98xi:' + p.t),
  ip: p => readItem(p, 'i', 'v98xip:'),
  cp: p => p.ct ? readItem(p, 'ct', 'v98xcp:') : null,
  v: p => ch('In “' + H(p.t) + '”, what does <b>' + H(p.v[0]) + '</b> mean?', p.v[1], p.v.slice(2), 'v98xv:' + p.t),
  u: p => ch('Which is the best summary?', p.u[0], p.u.slice(1), 'v98xu:' + p.t),
  th: p => p.th ? ch('Which is the best theme, or lesson, of this story?', p.th[0], p.th.slice(1), 'v98xth:' + p.t) : null,
  fl: p => p.fl ? ch('In “' + H(p.t) + '”, what does <b>“' + H(p.fl[0]) + '”</b> mean?', p.fl[1], p.fl.slice(2), 'v98xfl:' + p.t) : null,
  fd: p => p.fd ? (() => { const right = p.fd[1], not = p.fd[2] || [], o = shuffle([right].concat(shuffle(DEV.filter(x => x !== right && !not.includes(x))).slice(0, 2)));
      return {kind:'choice', v98:1, v100:1, q:'<b>“' + H(p.fd[0]) + '”</b> is an example of…', opts:o, a:o.indexOf(right), key:'v98xfd:' + p.t,
        why:{simile:'A simile compares two things using "like" or "as."', metaphor:'A metaphor says one thing IS another.', personification:'Personification gives human actions to something that is not human.', hyperbole:'Hyperbole is a huge exaggeration.'}[right]}; })() : null,
  ts: p => p.ts ? ch('Which text structure does this passage mostly use?', p.ts[0], p.ts.slice(1), 'v98xts:' + p.t) : null,
  ap: p => p.ap ? ch('Why did the author most likely write this passage?', p.ap[0], p.ap.slice(1), 'v98xap:' + p.t) : null
};
const SPEC = {
  'F-3':{gr:3, genres:['story','info'], plan:['m','d','v','u']},
  'F-4':{gr:3, genres:['story','info'], plan:['ip','d','v','m']},
  'F-4b':{gr:3, genres:['story'], plan:['cp','th','d','fl','m','v','i','u']},
  'G-1':{gr:4, genres:['story','info'], plan:['v','fl','d','m']},
  'G-2':{gr:4, genres:['story','info'], plan:['u','m','d','v']},
  'G-2b':{gr:4, genres:['story'], plan:['th','cp','u','i','d','v','fl','m']},
  'H-1':{gr:5, genres:['info','info'], plan:['ts','ap','m','d']},
  'H-2':{gr:5, genres:['story'], plan:['fd','th','v','cp','d','m','i','u']},
  /* V11.4: grades 7–8, one longer passage and eight questions, drawn only from the grade 7–8 bank */
  'I-1':{gr:8, min:7, genres:['story'], plan:['th','cp','u','i','fl','fd','v','m']},
  'I-2':{gr:8, min:7, genres:['info'], plan:['m','u','ip','ts','ap','d','v']}
};
function pickPassage(pool, own){
  const used = (me && (me.v98used = me.v98used || {})) || {}, now = Date.now();
  const age = p => (!used[p.t] || used[p.t] > now) ? Infinity : now - used[p.t];
  const ownFresh = (own || []).filter(p => age(p) > 10 * 86400000);
  const fresh = ownFresh.length ? ownFresh : pool.filter(p => age(p) > 10 * 86400000);   /* her own grade first while it lasts */
  const p = fresh.length ? pick(fresh) : pick(pool.slice().sort((a, b) => age(b) - age(a)).slice(0, Math.max(1, Math.ceil(pool.length / 3))));
  if(me) used[p.t] = now;
  return p;
}
function sheetFor(id, n){
  const sp = SPEC[id], per = Math.max(1, Math.floor((n - sp.genres.length) / sp.genres.length)), out = [], got = [];
  sp.genres.forEach(g => {
    /* her grade first, then the grade below, so there are always fresh passages */
    /* her grade and every grade below it (from 3), so a passage does not come back for well over a week */
    let pool = P.filter(p => p.g === g && p.lv <= sp.gr && p.lv >= (sp.min || 0) && !got.includes(p) && (id !== 'H-2' || p.fd));
    const own = sp.min ? pool : pool.filter(p => p.lv === sp.gr);
    const p = pickPassage(pool, own); got.push(p);
    const usedK = new Set(sp.plan.filter(k => Q[k](p)));
    let qs = sp.plan.map(k => Q[k](p)).filter(Boolean);
    ['d','m','v','u','i','th','fl'].forEach(k => { if(k === 'i' && usedK.has('ip')) return; if(qs.length < per && !usedK.has(k)){ const q = Q[k](p); if(q){ qs.push(q); usedK.add(k); } } });
    qs = qs.slice(0, per);
    out.push(Object.assign({kind:'passage', title:p.t, text:p.x, v98:1}, qs[0] && qs[0].kind === 'read' ? {v98hide:1} : {}));
    out.push(...qs);
  });
  return out;
}
const LESSON = {
  'F-3':['Main idea and details','What is it mostly about, and what proves it?','Main idea = the big point · details = the proof',
    ['Read the whole passage.','Ask: what is almost every sentence about?','Find details that back up that idea.'],'A main idea covers the whole passage. Ask: "Is that the whole thing, or one piece of it?"'],
  'F-4':['Inference with evidence','Figure it out, then prove it','Clue + what you know = inference',
    ['The answer is not said straight out.','Pick the answer the clues point to.','Then tap a sentence that proves it.'],'Every inference needs proof from the text. Ask "which sentence told you?"'],
  'F-4b':['Characters and theme','Who are they, and what is the lesson?','Actions show character · the lesson is the theme',
    ['Watch what a character does and says.','Choose a word that fits, and tap the sentence that shows it.','The theme is the lesson the story teaches.'],'Ask: "What did the character DO that shows that?" Actions are the evidence.'],
  'G-1':['Word meaning and figurative phrases','Use the words around it','The wind howled like a hungry wolf → loud and fierce',
    ['Find the word or phrase in the passage.','Read the sentences around it.','Try each answer in its place; picture what the author means.'],'When a phrase does not make sense literally, it probably means something more.'],
  'G-2':['Summarizing','The big parts, beginning to end','Who or what + what happened + how it ended',
    ['Read the whole passage.','A summary tells the most important parts, including the ending.','Skip answers that stop early or get a detail wrong.'],'Ask for a chapter retold "in two sentences." It is hard — that is what makes it useful.'],
  'G-2b':['Theme and character','The lesson, and how characters show it','A theme is a lesson for anyone, not a detail of this story',
    ['Think about what the main character learned.','Say it as a lesson for anyone.','Check: does the whole story support it?'],'A theme is never a single event. "Be brave even when scared" — not "Leo played the piano."'],
  'H-1':['Text structure and author’s purpose','How is it built, and why was it written?','describe · sequence · compare · cause and effect · problem and solution · opinion',
    ['Look at how the ideas are connected.','Signal words help: because, first, unlike, however.','Ask why the author wrote it: to inform, persuade, or entertain.'],'Knowing the structure helps a reader find information fast in textbooks.'],
  'H-2':['Figurative language','Meaning beyond the literal words','like/as → simile · is → metaphor · human actions → personification · huge exaggeration → hyperbole',
    ['Find the phrase.','Name the kind: simile, metaphor, personification, or hyperbole.','Explain what the author really means.'],'Naming the device matters less than explaining the meaning. Ask "what is the author telling us?"'],
  'I-1':['Theme and character development','How a character changes, and what it means','conflict → choices → change → theme',
    ['Notice what the main character wants and what gets in the way.','Track how their feelings and choices change, and find the sentences that show it.','The theme is what that change teaches about life, said for anyone.'],'Ask: “What does the character understand at the end that they did not at the start?”'],
  'I-2':['Central idea of an informational text','The big idea and how the details build it','central idea + key details = summary',
    ['Read the whole passage before deciding the central idea.','Check that every paragraph supports it.','A summary gives the central idea and key details, with no opinions.'],'Cover the title and ask: what would I title this? That is often the central idea.']
};
const SKILL = {'F-3':'Main idea and supporting details','F-4':'Inference and evidence','F-4b':'Character traits and theme','G-1':'Vocabulary and figurative phrases in context',
  'G-2':'Summarizing a passage','G-2b':'Theme and character development','H-1':'Text structure and author purpose','H-2':'Figurative language','I-1':'Theme and character development','I-2':'Central idea of an informational text'};
function lessonOf(id){ const x = LESSON[id]; return {title:x[0], sub:x[1], demo:'<div class="say">' + x[2] + '</div>', steps:x[3], tip:x[4]}; }
function install(){
  if(!P.length) return;
  Object.keys(SPEC).forEach(id => {
    let L = ENG.find(l => l.id === id);
    if(!L){
      L = {id, n:SHEET_N, sct:840};
      const after = id === 'F-4b' ? 'F-4' : id === 'G-2b' ? 'G-2' : null, i = ENG.findIndex(l => l.id === after);
      if(i < 0) return;
      ENG.splice(i + 1, 0, L);
    }
    L.skill = SKILL[id]; L.lesson = lessonOf(id); L.v98 = 1; L.v100 = 1; L.sct = 840; delete L.gen;
    L.build = n => sheetFor(id, n);
  });
}
install();
window.V100_SPEC = SPEC;
/* H-1 and H-2 get a stage (and a stage test) of their own */
try{ ENG_STAGE_NAMES.H = 'Reading like a writer'; initStages(); }catch(e){}
/* old one-passage questions from before V10.0 are never repeated without their passage */
try{ const u0 = usable; window.usable = usable = function(it){ return !(it && /^(main:|infer:|sum:)/.test(it.key || '')) && u0(it); }; }catch(e){}
})();

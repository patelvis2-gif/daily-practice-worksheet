/* =====================================================================
   V11.4 — grades 7–8 reading rebuilt with real passages:
   I-1 theme and character (stories) and I-2 central idea (information texts) run on the V10 passage engine (v100-reading.js);
   J-1 rhetoric: a persuasive piece with claim, techniques, tone, audience, paragraph purpose, evidence with proof, word meaning;
   J-2 sources: two research questions, each with three sources — reliability, bias, fact or opinion, what to do next.
   ===================================================================== */
(function(){
'use strict';
const RH = window.V114_RHET || [], SR = window.V114_SRC || [], S = window.V98_SPLIT;
const H = s => esc(String(s == null ? '' : s));
const ch = (q, right, wrongs, key) => { const o = shuffle([right].concat(wrongs)); return {kind:'choice', v98:1, v114:1, q, opts:o.map(H), a:o.indexOf(right), key}; };
function fresh(pool, n){
  const used = (me && (me.v98used = me.v98used || {})) || {}, now = Date.now(), age = p => (!used[p.t] || used[p.t] > now) ? Infinity : now - used[p.t];
  const out = [];
  for(let i = 0; i < n; i++){
    const left = pool.filter(p => !out.includes(p)), f = left.filter(p => age(p) > 7 * 86400000);
    const p = f.length ? pick(f) : left.slice().sort((a, b) => age(b) - age(a))[0];
    out.push(p); if(me) used[p.t] = now;
  }
  return out;
}
const TECH_WHY = {'appeal to emotion (pathos)':'Pathos makes the reader feel something: pity, pride, worry or hope.', 'appeal to logic (logos)':'Logos uses facts, numbers and reasons.',
  'appeal to trust or authority (ethos)':'Ethos makes the speaker or source seem trustworthy or expert.', 'rhetorical question':'A rhetorical question is asked for effect, not for an answer.',
  'loaded language':'Loaded language uses words with strong feelings attached.', 'repetition for emphasis':'Repeating words or a structure drives a point home.'};
function rhetSheet(){
  const [p] = fresh(RH, 1), ss = S(p.x);
  let acc = 0; const paraAt = p.x.split('\n\n').map(part => { const at = acc; acc += S(part).length; return at; });
  const o = shuffle([p.e[1], p.e[2], p.e[3]]);
  const ev = {kind:'read', v98:1, v114:1, paraAt, title:p.t, sents:ss, q:p.e[0], opts:o, a:o.indexOf(p.e[1]), ev:p.e[4].slice(), pick:null, evPick:null, given:'', key:'v98je:' + p.t};
  const tech = p.tech.map((t, i) => Object.assign(ch('<b>“' + H(t[0]) + '”</b><br>Which technique is the author using here?', t[1], t.slice(2), 'v98jt' + i + ':' + p.t), {why:TECH_WHY[t[1]]}));
  return [{kind:'passage', title:p.t, text:p.x, v98:1, v98hide:1},
    ev,
    ch('What is the author’s main claim?', p.c[0], p.c.slice(1), 'v98jc:' + p.t),
    ...tech,
    ch('Which words best describe the author’s tone?', p.tone[0], p.tone.slice(1), 'v98jo:' + p.t),
    ch('Who is the author most likely trying to persuade?', p.aud[0], p.aud.slice(1), 'v98ja:' + p.t),
    ch(H(p.pp[0]), p.pp[1], p.pp.slice(2), 'v98jp:' + p.t),
    ch('In “' + H(p.t) + '”, what does <b>' + H(p.v[0]) + '</b> mean?', p.v[1], p.v.slice(2), 'v98jv:' + p.t)];
}
function srcText(p){ return 'Research question: ' + p.q + '\n\n' + p.src.map(s => 'Source ' + s.n + ': ' + s.d).join('\n\n'); }
function srcSheet(){
  const out = [];
  fresh(SR, 2).forEach(p => {
    out.push({kind:'passage', title:p.t, text:srcText(p), v98:1});
    out.push(ch(H(p.rel[0]), p.rel[1], p.rel.slice(2), 'v98jr:' + p.t));
    out.push(ch(H(p.bias[0]), p.bias[1], p.bias.slice(2), 'v98jb:' + p.t));
    out.push({kind:'choice', v98:1, v114:1, q:'Is this a fact or an opinion?<div class="v98ref">“' + H(p.fo[0]) + '”</div>', opts:['fact', 'opinion'], a:p.fo[1] === 'fact' ? 0 : 1, key:'v98jf:' + p.t,
      why:p.fo[1] === 'fact' ? 'A fact can be checked and proven.' : 'An opinion is a belief or judgment; it cannot be proven true or false.'});
    out.push(ch(H(p.next[0]), p.next[1], p.next.slice(2), 'v98jn:' + p.t));
  });
  return out;
}
function install(){
  const J1 = ENG.find(l => l.id === 'J-1'), J2 = ENG.find(l => l.id === 'J-2');
  if(J1 && RH.length){ J1.skill = 'Rhetoric and persuasive techniques'; J1.v98 = 1; J1.sct = 840; delete J1.gen; J1.build = () => rhetSheet();
    J1.lesson = {title:'How writers persuade', sub:'Claim, techniques, tone and audience', demo:'<div class="say">logos = facts and reasons · pathos = feelings · ethos = trust</div>',
      steps:['Find the claim: what does the writer want readers to think or do?','Notice the techniques: facts, feelings, trust, questions, strong words, repetition.','Ask who the audience is and whether the evidence really supports the claim.'],
      tip:'Strong writers mix techniques. A careful reader asks: is the feeling backed up by facts?'}; }
  if(J2 && SR.length){ J2.skill = 'Source credibility and bias'; J2.v98 = 1; J2.sct = 780; delete J2.gen; J2.build = () => srcSheet();
    J2.lesson = {title:'Judging sources', sub:'Who wrote it, and why?', demo:'<div class="say">expert + evidence + recent = reliable · selling something = possible bias</div>',
      steps:['Ask who made the source and whether they know the topic.','Ask what they gain: are they selling or promoting something?','Check facts against another reliable source.'],
      tip:'A source can be friendly and still be wrong. Look for evidence, not confidence.'}; }
}
install();
/* grades 7–8 reading get stages (and stage tests) of their own */
try{ ENG_STAGE_NAMES.I = 'Middle-school reading: theme and central idea'; ENG_STAGE_NAMES.J = 'Middle-school reading: rhetoric and sources'; initStages(); }catch(e){}
/* grade 7–8 sheets are long (one 270–340-word text and 8 questions) and the banks are smallest: one sheet a day unless a parent chose a number */
const pd114 = v87PerDay;
window.v87PerDay = function(sub){
  const base = pd114(sub);
  try{ if(sub === 'english' && me && !me.perDayEngSet && /^[IJ]-[12]$/.test(me.english)) return Math.min(base, 1); }catch(e){}
  return base;
};
})();

/* =====================================================================
   V10.6 — G-3 compare two texts and H-3 claims, reasons and evidence, rebuilt with real passages.
   G-3: two short passages on one topic, read together, then questions across both.
   H-3: one argument passage; claim, reason, best evidence (tap the proof), counterclaim, fact or opinion, word meaning.
   ===================================================================== */
(function(){
'use strict';
const A = window.V106_ARGS || [], PR = window.V106_PAIRS || [], S = window.V98_SPLIT;
const H = s => esc(String(s == null ? '' : s));
const ch = (q, right, wrongs, key) => { const o = shuffle([right].concat(wrongs)); return {kind:'choice', v98:1, v106:1, q, opts:o.map(H), a:o.indexOf(right), key}; };
function fresh(pool){
  const used = (me && (me.v98used = me.v98used || {})) || {}, now = Date.now(), age = p => (!used[p.t] || used[p.t] > now) ? Infinity : now - used[p.t];
  const f = pool.filter(p => age(p) > 7 * 86400000), p = f.length ? pick(f) : pool.slice().sort((a, b) => age(b) - age(a))[0];
  if(me) used[p.t] = now; return p;
}
function argSheet(){
  const p = fresh(A), ss = S(p.x);
  let acc = 0; const paraAt = p.x.split('\n\n').map(part => { const at = acc; acc += S(part).length; return at; });
  const o = shuffle([p.e[1], p.e[2], p.e[3]]);
  const ev = {kind:'read', v98:1, v106:1, paraAt, title:p.t, sents:ss, q:p.e[0], opts:o, a:o.indexOf(p.e[1]), ev:p.e[4].slice(), pick:null, evPick:null, given:'', key:'v98ae:' + p.t};
  const fo = {kind:'choice', v98:1, v106:1, q:'Is this a fact or an opinion?<div class="v98ref">“' + H(p.fo[0]) + '”</div>', opts:['fact', 'opinion'], a:p.fo[1] === 'fact' ? 0 : 1, key:'v98afo:' + p.t,
    why:p.fo[1] === 'fact' ? 'A fact can be checked and proven.' : 'An opinion tells what someone believes or thinks should happen.'};
  /* the proof item shows the whole argument, so the plain passage block stays hidden (as on D-6) */
  return [{kind:'passage', title:p.t, text:p.x, v98:1, v98hide:1},
    ev,
    ch('What is the author’s main claim?', p.c[0], p.c.slice(1), 'v98ac:' + p.t),
    ch(H(p.r[0]), p.r[1], p.r.slice(2), 'v98ar:' + p.t),
    ch(p.ccq || 'Which opposing view does the author answer?', p.cc[0], p.cc.slice(1), 'v98acc:' + p.t),
    fo,
    ch('In “' + H(p.t) + '”, what does <b>' + H(p.v[0]) + '</b> mean?', p.v[1], p.v.slice(2), 'v98av:' + p.t)];
}
function pairSheet(){
  const p = fresh(PR), k = 'Text 2: ' + p.b.t;
  const T = ['Text 1: ' + p.a.t, 'Text 2: ' + p.b.t, 'both texts'];
  const where = (txt, right, kk) => ({kind:'choice', v98:1, v106:1, q:'Where does it say this?<div class="v98ref">' + H(txt.charAt(0).toUpperCase() + txt.slice(1)) + '</div>', opts:T.map(H), a:right, key:kk + k});
  return [{kind:'passage', title:'Text 1: ' + p.a.t, text:p.a.x, v98:1}, {kind:'passage', title:'Text 2: ' + p.b.t, text:p.b.x, v98:1},
    ch('What is true of <b>both</b> passages?', p.both[0], p.both.slice(1), 'v98pb:' + k),
    ch(H(p.diff[0]), p.diff[1], p.diff.slice(2), 'v98pd:' + k),
    ch(H(p.onlyA[0]), p.onlyA[1], p.onlyA.slice(2), 'v98po:' + k),
    p.w ? where(p.w[0], p.w[1], 'v98pw1:') : where(p.onlyA[1], 0, 'v98pw1:'),
    ch('What does <b>' + H(p.v[0]) + '</b> mean in these passages?', p.v[1], p.v.slice(2), 'v98pv:' + k)];
}
function install(){
  const G3 = ENG.find(l => l.id === 'G-3'), H3 = ENG.find(l => l.id === 'H-3');
  if(G3 && PR.length){ G3.skill = 'Compare and contrast two texts'; G3.v98 = 1; G3.sct = 780; delete G3.gen; G3.build = () => pairSheet();
    G3.lesson = {title:'Compare two texts', sub:'Alike and different', demo:'<div class="say">Both … · Only one … · Unlike …</div>',
      steps:['Read both passages.','Ask: what do both say? What does only one say?','Look for words like both, however, unlike, instead.'],
      tip:'A Venn diagram on scrap paper helps: overlap in the middle, differences on the sides.'}; }
  if(H3 && A.length){ H3.skill = 'Claims, reasons and evidence'; H3.v98 = 1; H3.sct = 780; delete H3.gen; H3.build = () => argSheet();
    H3.lesson = {title:'Reading an argument', sub:'Claim → reasons → evidence', demo:'<div class="say">Claim: what the author wants you to believe<br>Evidence: facts that back it up</div>',
      steps:['Find the claim: what does the author want readers to think or do?','Find the reasons and the facts that support them.','Notice the other side: what opposing view does the author answer?'],
      tip:'Ask: "How do you know that is true?" Strong evidence can be checked; opinions cannot.'}; }
}
install();
/* reading sheets with passages are long (10–15 minutes), and the story banks are finite: fewer a day (1 on G-3/H-3, whose banks are smallest; grade 3 went back to 2 once V10.9 added twelve passages), unless a parent chose a number */
const pd106 = v87PerDay;
window.v87PerDay = function(sub){
  const base = pd106(sub);
  try{ if(sub === 'english' && me && !me.perDayEngSet){ const L = ENG.find(l => l.id === me.english); if(L && L.v98) return Math.min(base, /^[GH]-3$/.test(L.id) ? 1 : 2); } }catch(e){}
  return base;
};
/* short G-3 / H-3 sheets allow one slip, like longer sheets */
const acc106 = v87AccuracyOK;
window.v87AccuracyOK = function(score, total){
  try{ if(sheet && /^[GH]-3$/.test(sheet.level) && sheet.items && sheet.items.some(i => i.v106)){
    const l = sheet.items.filter(i => i.kind !== 'passage' && !i.review && !i.retention && !i.mixed);
    if(l.length >= 5) return l.filter(i => i.firstWrong).length <= 1; } }catch(e){}
  return acc106(score, total);
};
})();

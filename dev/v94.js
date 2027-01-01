/* =====================================================================
   V9.4 — grade-level pace for young children, and no typing on her own
   1. No typing: for children 7 and under, story questions that used to
      need a typed sentence become "pick the best full-sentence answer".
      Writing stays in Write together, with a grown-up.
   2. Grade-level cap (7 and under): math stays in first-grade work
      (through C-0b, equal groups) and reading/writing stays through F-2,
      until a parent turns the cap off in Settings.
   3. Steady math pace (7 and under): a math level moves up after 4 good
      days over at least 3 days apart, like reading.
   4. One time: a child 7 or under who was already on times tables or
      later goes back to B-9 (2-digit adding and subtracting); her earlier
      passes on B-9 and later don't count, so she really practises each one.
   ===================================================================== */
(function(){
'use strict';
const H = s => esc(String(s == null ? '' : s));
const ANS = window.V94_ANS || {};
const kid7 = s => !!s && (s.age || 0) >= 1 && (s.age || 0) <= 7;
const noTyping = () => !!me && (me.typing !== undefined ? !me.typing : kid7(me));
const capOn = s => !!s && (s.gradeCap !== undefined ? !!s.gradeCap : kid7(s));
const mathSteady = () => !!me && (me.mathPace ? me.mathPace === 'steady' : kid7(me));
const CAP = {math:'C-0b', english:'F-2'};
const at = (sub, id) => ladder(sub).findIndex(l => l.id === id);
const above = (sub, level) => { const c = at(sub, CAP[sub]), i = at(sub, level); return c >= 0 && i > c; };
const capped = sub => capOn(me) && CAP[sub] && !above(sub, me[sub]);

/* the ladder as finish() sees it: ends at the cap, unless she is already past it */
window.v94cap = function(sub, list, level){
  try{
    if(!capOn(me) || !CAP[sub]) return list;
    const j = list.findIndex(l => l.id === CAP[sub]);
    const i = list.findIndex(l => l.id === level);
    if(j < 0 || i < 0 || i > j) return list;
    return list.slice(0, j + 1);
  }catch(e){ return list; }
};
window.v94mathSteady = () => { try{ return mathSteady(); }catch(e){ return false; } };

/* ---------------- typed answers → tap answers ---------------- */
const plain = h => String(h).replace(/<br>/g, ' ').replace(/<[^>]+>/g, '');
function tapAnswer(it){
  const a = ANS[it.q];
  if(!a) return null;
  const o = shuffle(a.slice());
  return {kind:'choice', q:H(it.q) + '<br><span class="v94sub">Tap the best answer.</span>', opts:o.map(H), a:o.indexOf(a[0]),
          key:'v94:' + it.q.slice(0, 40), why:'Look back at the story. ' + a[0], v90:1, v94:1, spkLabel:'Hear it',
          say:it.q + ' Is it: ' + o.join('? Or ') + '?', given:null};
}
const typed = it => it && it.kind === 'write';
function untype(sh){
  if(!sh || sh.subject !== 'english' || sh.v89 || !Array.isArray(sh.items) || !noTyping()) return sh;
  if(!sh.items.some(typed)) return sh;
  /* tap answers where we have them; at her grade levels a sentence question without one is left out,
     above them (cap turned off) it stays as it was */
  const atGrade = ENG.findIndex(l => l.id === sh.level) <= ENG.findIndex(l => l.id === CAP.english);
  const before = sh.items.length;
  sh.items = sh.items.map(it => { if(!typed(it)) return it; const t = tapAnswer(it); if(t && it.lv && !t.lv) t.lv = it.lv; return t || (atGrade ? null : it); }).filter(Boolean);
  if(sh.items.length < before){
    /* a story (or a run of stories) with no questions left after it is dropped too */
    const keep = sh.items.map(() => true);
    for(let k = 0; k < sh.items.length; k++){
      if(sh.items[k].kind !== 'passage') continue;
      let e = k; while(e + 1 < sh.items.length && sh.items[e + 1].kind === 'passage') e++;
      const has = e + 1 < sh.items.length;
      for(let j = k; j <= e; j++) keep[j] = has;
      k = e;
    }
    sh.items = sh.items.filter((it, k) => keep[k]);
  }
  return sh;
}
window.v94untype = untype;
const build14 = buildSheet;
window.buildSheet = buildSheet = function(subject){
  if(!me || !capped(subject)) return untype(build14(subject));
  const rq = me.reviewQueue, ms = me.misses;
  me.reviewQueue = (rq || []).filter(r => !(r.subject === subject && above(subject, r.level)));
  me.misses = (ms || []).filter(m => !(m.subject === subject && above(subject, m.level)));
  try{ return untype(build14(subject)); }
  finally{
    /* keep anything the build added or used up, plus the held-back items */
    const heldR = (rq || []).filter(r => r.subject === subject && above(subject, r.level));
    const heldM = (ms || []).filter(m => m.subject === subject && above(subject, m.level));
    me.reviewQueue = (me.reviewQueue || []).concat(heldR);
    me.misses = (me.misses || []).concat(heldM);
  }
};
const test14 = buildTest;
window.buildTest = buildTest = function(subject){ return untype(test14(subject)); };
const redo14 = redoSaved;
window.redoSaved = redoSaved = function(){
  const r = redo14.apply(this, arguments);
  try{
    if(sheet && sheet.redo && sheet.subject === 'english' && noTyping() && sheet.items.some(typed)){
      const orig = sheet.items.slice();
      untype(sheet);
      if(!sheet.items.some(i => i.kind !== 'passage')) sheet.items = orig;
      sel = sheet.items.findIndex(i => i.kind !== 'passage');
      render();
    }
  }catch(e){}
  return r;
};

/* at the top of her grade level: say so, instead of "the retention window is not complete" */
const finish14 = finish;
window.finish = finish = function(){
  const sub = sheet && sheet.subject, lv = sheet && sheet.level, test = sheet && sheet.isTest;
  const r = finish14.apply(this, arguments);
  try{
    if(!test && sub && capOn(me) && lv === CAP[sub] && me[sub] === CAP[sub] && me.history[0] && me.history[0].mastered){
      const m = document.getElementById('rMsg');
      if(m && /retention window|Mastery pass|mastery pass/.test(m.textContent)){
        const tail = m.textContent.replace(/^.*?(stays in place rather than skipping ahead\.|before moving up\.|confirms it stuck\.)\s*/, '');
        m.textContent = (sub === 'math' ? 'Top of first-grade math. ' : 'Top of her grade level. ') +
          'She keeps practising here until a grown-up turns off Stay at grade level in Settings.' + (tail ? ' ' + tail : '');
      }
    }
  }catch(e){}
  return r;
};

/* ---------------- one-time move back to grade level ---------------- */
function settle(s){
  if(!kid7(s) || s.gradeCap === false) return;
  const mi = MATH.findIndex(l => l.id === s.math), mc1 = MATH.findIndex(l => l.id === 'C-1'), mb9 = MATH.findIndex(l => l.id === 'B-9');
  if(mi >= mc1 && mc1 > 0 && mb9 > 0){
    s.v94mathFrom = s.math; s.math = 'B-9';
    if(s.testDue) delete s.testDue.math;
    const later = new Set(MATH.slice(mb9).map(l => l.id));
    (s.history || []).forEach(h => { if(h.subject === 'math' && later.has(h.level)) h.v94old = true; });
  }
  /* spaced review from levels above her grade level (times tables) stops showing up on her sheets */
  ['math','english'].forEach(sub => {
    if(sub === 'english' && ENG.findIndex(l => l.id === s.english) > ENG.findIndex(l => l.id === CAP.english)) return;
    s.reviewQueue = (s.reviewQueue || []).filter(r => !(r.subject === sub && above(sub, r.level)));
    s.misses = (s.misses || []).filter(m => !(m.subject === sub && above(sub, m.level)));
  });
}
const migrate14 = migrate;
window.migrate = migrate = function(){
  migrate14();
  if(DB.v94) return;
  DB.v94 = dayKey();
  (DB.students || []).forEach(s => { try{ settle(s); }catch(e){} });
};

/* ---------------- Settings: three switches ---------------- */
function seg4(id, opts, cur, set){
  const r = document.getElementById(id); if(!r) return;
  r.innerHTML = '';
  opts.forEach(([v, label]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label; b.setAttribute('aria-pressed', String(cur === v));
    b.onclick = () => { set(v); save(); paintV94(); try{ paintHome(); }catch(e){} };
    r.appendChild(b);
  });
}
function paintV94(){
  if(!me) return;
  const p = document.getElementById('v89Panel'); if(!p) return;
  let box = document.getElementById('v94Box');
  if(!box){
    box = document.createElement('div'); box.id = 'v94Box';
    box.innerHTML = '<h4 style="margin-top:16px">Pace</h4>' +
      '<label class="hint v89lab">Stay at grade level</label><div class="ages v89seg" id="v94CapRow"></div>' +
      '<label class="hint v89lab">Math pace</label><div class="ages v89seg" id="v94MathRow"></div>' +
      '<label class="hint v89lab">Writing sentence answers on her own</label><div class="ages v89seg" id="v94TypeRow"></div>' +
      '<div class="hint v89note" id="v94Note"></div>';
    const r = document.getElementById('v89Retells');
    const h = r ? r.previousElementSibling : null;
    if(h && h.tagName === 'H4') p.insertBefore(box, h); else p.appendChild(box);
  }
  seg4('v94CapRow', [[true, 'On'], [false, 'Off']], capOn(me), v => { me.gradeCap = v; });
  seg4('v94MathRow', [['steady', 'Steady · 4 good days'], ['standard', 'Standard · 3']], mathSteady() ? 'steady' : 'standard', v => { me.mathPace = v; });
  seg4('v94TypeRow', [[false, 'Off · tap answers'], [true, 'On']], !noTyping(), v => { me.typing = v; });
  const note = [];
  if(capOn(me) && (above('math', me.math) || above('english', me.english))) note.push('Her level is set above grade level, so the cap does not hold her back there. Pick a lower level under Current level if you want it to.');
  note.push(capOn(me) ? 'Grade level: math stops at C-0b (equal groups) and reading stops at F-2, so she goes deeper instead of faster. Turn this off to let her move on to times tables and harder reading.' : 'Grade level: off. She moves up the whole ladder as fast as she masters it.');
  note.push(mathSteady() ? 'Math pace: a level moves up after 4 good days spread over at least 4 calendar days.' : 'Math pace: a level moves up after 3 good days.');
  note.push(noTyping() ? 'Sentence answers: off. Story questions are tap answers; she writes sentences only in Write together, with you.' : 'Sentence answers: on. Some story questions ask her to write or type a sentence on her own.');
  if(me.v94mathFrom) note.push('Math moved back from ' + me.v94mathFrom + ' to B-9 in V9.4. Earlier passes from B-9 on are kept in her history but do not count toward moving up.');
  const n = document.getElementById('v94Note'); if(n) n.innerHTML = note.map(x => '<span>' + H(x) + '</span>').join('');
}
const pp14 = window.paintV89Parent;
if(typeof pp14 === 'function') window.paintV89Parent = function(){ const r = pp14.apply(this, arguments); try{ paintV94(); }catch(e){} return r; };
const parent14 = paintParent;
window.paintParent = paintParent = function(){ const r = parent14.apply(this, arguments); try{ paintV94(); }catch(e){} return r; };
})();

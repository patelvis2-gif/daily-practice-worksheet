/* =====================================================================
   V9.5 — glue for the rebuilt phonics steps
   1. Reading items: the answer buttons wait 1.2 s the first time she sees
      the word, so she looks and sounds it out instead of tapping.
   2. One time (DB.v95): a child 5 or under who was on the old sound steps
      (E-2 to E-4b) starts again at E-2b (-ck, -ll, -ss, -ff), the first of the new small steps.
      Her old passes on those steps don't count, because the old sheets
      read the word to her first.
   ===================================================================== */
(function(){
'use strict';
const cell15 = cell;
const waited = new WeakSet();   /* not saved with the item, so a missed word waits again when it comes back */
window.cell = cell = function(it, i, single, n){
  const d = cell15(it, i, single, n);
  try{
    if(d && it && it.v95){ const nt = d.querySelector('.note'); if(nt && /Directions/.test(nt.textContent)) nt.remove(); }
    if(d && it && it.v95read && phase === 'work' && it.given == null && !waited.has(it)){
      waited.add(it);
      d.classList.add('v95wait');
      setTimeout(() => d.classList.remove('v95wait'), 1200);
    }
  }catch(e){}
  return d;
};

const OLD = /^E-(2|2b|3|4|4b|5|5b|5c|6)$/;
const NEWSTEPS = ['E-2b','E-2','E-2c','E-2d','E-3','E-3b','E-3c','E-3d','E-3e','E-4a','E-4','E-4b','E-4c'];
function settle(s){
  if(!s || s.v95) return;
  s.v95 = dayKey();
  if(!(s.age >= 1 && s.age <= 5)) return;
  if(!/^E-(2|2b|3|4|4b)$/.test(s.english || '')) return;
  s.v95from = s.english; s.english = 'E-2b';
  if(s.testDue) delete s.testDue.english;
  (s.history || []).forEach(h => { if(h.subject === 'english' && OLD.test(h.level)) h.v94old = true; });
  s.seen = (s.seen || []).filter(x => !NEWSTEPS.some(id => x === 'e:' + id));
  s.misses = (s.misses || []).filter(m => !(m.subject === 'english' && OLD.test(m.level || '')));
  s.reviewQueue = (s.reviewQueue || []).filter(r => !(r.subject === 'english' && OLD.test(r.level || '')));
}
const migrate15 = migrate;
window.migrate = migrate = function(){
  migrate15();
  if(DB.v95) return;
  DB.v95 = dayKey();
  (DB.students || []).forEach(s => { try{ settle(s); }catch(e){} });
};
window.v95settle = settle;
})();

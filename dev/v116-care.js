/* =====================================================================
   V11.6 — running the app for the family, not just the child:
   1. Progress sync: every finished sheet (and a daily level snapshot) is queued on the device and sent to a private
      Google Sheet in the parent's account through a small Apps Script web app (dev/sync/Code.gs). Nothing is sent until
      a parent pastes the web-app link in Parent → Progress sync. The queue survives offline days.
   2. Level notes from the weekly review live in the PRIVATE Google Drive (file "daily-practice-overrides.json",
      read by the same Apps Script), never in this public repo. Each child gets a random id on the device (me.uid);
      notes are matched by that id, apply once, and move the child the same way the Parent "Set level" button does.
   3. Placement check: a short two-round check (about 14 + up to 12 questions) that finds where a child really is.
      It only RECOMMENDS a level; a parent applies it.
   4. Progress map: per subject, which steps are done, which look shaky, what is next, and a one-week summary.
   ===================================================================== */
(function(){
'use strict';
const H = s => esc(String(s == null ? '' : s));
const gid = id => document.getElementById(id);
const VERSION = (document.title.match(/V[\d.]+/) || [''])[0];
const LS = 'dp-sync-v1';
const store = () => { try{ return JSON.parse(localStorage.getItem(LS)) || {}; }catch(e){ return {}; } };
const keep = s => { try{ localStorage.setItem(LS, JSON.stringify(s)); }catch(e){} };
const today = () => dayKey();
const subName = s => s === 'math' ? 'Math' : 'Reading';
const lvl = (sub, id) => ladder(sub).find(l => l.id === id);
const rid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
function uidOf(){ if(!me) return ''; if(!me.uid){ me.uid = 'k' + Math.random().toString(36).slice(2, 10); try{ save(); }catch(e){} } return me.uid; }
/* the same clean move the Parent "Set level" button makes: no stale stage test, lesson shown again, detours cleared */
function moveTo(sub, lv){
  me[sub] = lv;
  if(me.testDue) delete me.testDue[sub];
  const t = (sub === 'math' ? 'm:' : 'e:') + lv; me.seen = (me.seen || []).filter(x => x !== t);
  if(sub === 'math') ['v87return','v96return','v96needE','v96skip','v99return'].forEach(k => delete me[k]);
  save();
}

/* ---------------- 1. progress sync ---------------- */
function missedOf(){
  try{ return live().filter(it => it.firstWrong).slice(0, 6).map(it => (it.key || '').slice(0, 40)).join(' | '); }catch(e){ return ''; }
}
function queue(rec){
  rec.uid = rec.uid || rid(); rec.child = uidOf();
  const s = store(); const q = (s.queue || []).concat([rec]); if(q.length > 500){ s.dropped = (s.dropped || 0) + q.length - 500; } s.queue = q.slice(-500); keep(s);
}
function snapshotLevels(){
  if(!me) return;
  const s = store(); s.snap = s.snap || {};
  const k = me.name + '|' + today();
  if(s.snap[k]) return;
  s.snap[k] = 1; Object.keys(s.snap).forEach(x => { if(!x.endsWith(today())) delete s.snap[x]; });
  keep(s);
  let streak = '';
  try{ streak = overallReport().streak; }catch(e){}
  queue({type:'levels', date:today(), kid:me.name, age:me.age || '', math:me.math, reading:me.english, stars:me.stars || 0, streak, version:VERSION});
}
let sending = false;
async function flush(){
  const s = store();
  if(!s.url || sending || !(s.queue || []).length || !navigator.onLine) return;
  sending = true;
  const batch = s.queue.slice(0, 100);
  try{
    /* a plain-text POST follows Apps Script's redirect and the reply can be read; the queue is cleared only on "ok" */
    const res = await fetch(s.url, {method:'POST', redirect:'follow', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify({records:batch})});
    const txt = (await res.text()).trim();
    if(txt !== 'ok') throw new Error('the Google script answered: ' + txt.slice(0, 60));
    const s2 = store(); delete s2.err; const gone = new Set(batch.map(r=>r.uid)); s2.queue = (s2.queue || []).filter(r=>!gone.has(r.uid)); s2.sent = (s2.sent || 0) + batch.length; s2.last = new Date().toISOString(); keep(s2);
  }catch(e){ const s2 = store(); s2.err = String(e && e.message || e); keep(s2); }
  sending = false;
  try{ paintSyncPanel(); }catch(e){}
}
window.v116flush = flush;
const fin116 = finish;
window.finish = finish = function(){
  const before = me ? (me.history || []).length : 0, s0 = sheet, missed = missedOf(), first = s0 && !s0._q116;
  const r = fin116.apply(this, arguments);
  try{
    if(me && s0 && first){ s0._q116 = 1;
      const h = (me.history || [])[0];
      const kind = s0.isPlacement ? 'placement' : s0.isCheckup ? 'checkup' : s0.isTest ? 'stage test' : 'sheet';
      if(kind === 'placement' || kind === 'checkup' || (me.history || []).length !== before || (h && h.level === s0.level && h.d === today())){
        const score = s0.firstScore != null ? s0.firstScore : (h ? h.score : ''), total = s0.total || (h ? h.total : '');
        queue({type:'sheet', date:today(), kid:me.name, age:me.age || '', subject:s0.subject, level:s0.level, skill:(lvl(s0.subject, s0.level) || {}).skill || s0.skill || '',
          kind, score, total, seconds:Math.round(s0.firstTime || elapsed || 0), mastered:h && kind === 'sheet' ? !!h.mastered : '', missed, version:VERSION});
      }
      snapshotLevels(); flush();
    }
  }catch(e){ console.error('v116 sync', e); }
  return r;
};
window.addEventListener('online', () => flush());
setTimeout(() => { try{ snapshotLevels(); flush(); }catch(e){} }, 4000);
setInterval(() => { try{ flush(); }catch(e){} }, 5 * 60000);

/* ---------------- 2. level notes from the weekly review (private, via the Apps Script) ---------------- */
let notesFetched = {};
async function fetchNotes(){
  const s = store(); if(!me || !s.url || !navigator.onLine) return;
  const u = uidOf(); if(notesFetched[u] === today()) return; notesFetched[u] = today();
  try{
    const res = await fetch(s.url + '?child=' + encodeURIComponent(u), {redirect:'follow'});
    const list = JSON.parse(await res.text());
    if(Array.isArray(list)){ const s3 = store(); s3.notes = s3.notes || {}; s3.notes[u] = list.slice(0, 20); keep(s3); applyOverrides(); }
  }catch(e){}
}
function applyOverrides(){
  if(!me) return;
  const s = store(), list = (s.notes && s.notes[uidOf()]) || []; me.ovDone = me.ovDone || [];
  let changed = false;
  list.forEach(o => {
    if(!o || !o.id || me.ovDone.includes(o.id) || !lvl(o.sub, o.level)) return;
    me.ovDone.push(o.id); changed = true;
    if(o.onlyIf && me[o.sub] !== o.onlyIf) return;
    moveTo(o.sub, o.level);
    me.notes116 = (me.notes116 || []).concat([{d:today(), text:String(o.note || ('Moved ' + subName(o.sub) + ' to ' + o.level + '.')).slice(0, 200)}]).slice(-20);
  });
  if(changed) save();
}
try{ const sw = window.startSubject; if(typeof sw === 'function'){ window.startSubject = startSubject = function(){ try{ applyOverrides(); fetchNotes(); }catch(e){} return sw.apply(this, arguments); }; } }catch(e){}
setTimeout(() => { try{ uidOf(); applyOverrides(); fetchNotes(); }catch(e){} }, 3000);

/* ---------------- 3. placement check ---------------- */
const GRADE_MAX = {math:'K-1', english:'K-1'};   /* the ladder past grade 8 is not placed into */
function stagesOf(sub, capped){
  let list = ladder(sub);
  if(capped && typeof v94cap === 'function'){ const c = v94cap(sub, list, me[sub]); if(c.length < list.length){ /* under the grade cap: the cap plus one stage */
    const st0 = (sub === 'math' ? MATH_STAGES : ENG_STAGES), capLast = c[c.length - 1].id, si = st0.findIndex(x => x.ids.includes(capLast)), nxt = st0[si + 1];
    const endId = nxt ? nxt.ids[nxt.ids.length - 1] : capLast; list = list.slice(0, list.findIndex(l => l.id === endId) + 1); } }
  const stop = list.findIndex(l => l.id === GRADE_MAX[sub]), ids = new Set(list.slice(0, stop < 0 ? list.length : stop).map(l => l.id));
  return (sub === 'math' ? MATH_STAGES : ENG_STAGES).map(st => ({name:st.name, ids:st.ids.filter(id => ids.has(id))})).filter(st => st.ids.length);
}
function unitFrom(sub, id){
  const L = lvl(sub, id); if(!L) return [];
  let raw = [];
  try{ if(typeof L.gen === 'function'){ for(let g = 0; g < 4; g++) raw.push(L.gen()); } else raw = L.build(SHEET_N) || []; }catch(e){ return []; }
  const pi = raw.findIndex(i => i && i.kind === 'passage');
  let unit;
  if(pi >= 0){
    /* a question that belongs to this passage comes with it */
    const P = raw[pi], q = raw.find(i => i && i.kind !== 'passage' && (i.key || '').endsWith(':' + P.title) && i.kind !== 'write');
    if(!q) return [];
    unit = [Object.assign({}, P, {v98hide:q.kind === 'read' ? 1 : P.v98hide}), q];
  } else {
    const ok = raw.filter(it => it && it.kind !== 'write' && it.kind !== 'trace' && it.kind !== 'draw' && it.kind !== 'say');
    if(!ok.length) return [];
    unit = [pick(ok)];
  }
  unit = JSON.parse(JSON.stringify(unit));
  unit.forEach(it => { it.lv = id; if(it.kind !== 'passage'){ it.given = (it.kind === 'choice' || it.kind === 'pic') ? null : ''; try{ seqSafe(it); }catch(e){} if(writeMode() && it.kind === 'math') it.penMath = true; } });
  return unit;
}
function curStage(sub, st){
  let cur = st.findIndex(s => s.ids.includes(me[sub]));
  if(cur < 0){ const L = ladder(sub); cur = L.findIndex(l => l.id === me[sub]) > L.findIndex(l => l.id === GRADE_MAX[sub]) ? st.length - 1 : 0; }
  return cur;
}
function round1(sub){
  const st = stagesOf(sub, true), cur = curStage(sub, st);
  const lo = Math.max(0, Math.min(cur - 4, st.length - 8)), pickSt = st.slice(lo, lo + 8);
  const items = []; const plan = [];
  pickSt.forEach(s => { const n = s.ids.length, k = n > 10 ? 4 : 2, ids = [...Array(k)].map((_, j) => s.ids[Math.min(n - 1, Math.round((j + 1) * n / k) - 1)]).filter((x, i, a) => a.indexOf(x) === i);
    ids.forEach(id => { const u = unitFrom(sub, id); if(u.length) items.push(...u); }); plan.push({name:s.name, ids}); });
  return {items, plan};
}
function round2(sub, stName){
  const s = stagesOf(sub, true).find(x => x.name === stName); const items = [];
  if(!s) return {items};
  const ids = s.ids.length > 12 ? s.ids.filter((_, i) => i % Math.ceil(s.ids.length / 12) === 0) : s.ids;
  ids.forEach(id => { const u = unitFrom(sub, id); if(u.length) items.push(...u); });
  return {items, ids};
}
function startPlacement(sub, round, stName){
  const r = round === 2 ? round2(sub, stName) : round1(sub);
  if(!r.items.filter(i => i.kind !== 'passage').length){ alert('The placement check could not be built for this level range.'); return; }
  const carry = round > 1 && sheet && sheet.isPlacement ? sheet : null;
  sheet = {subject:sub, level:me[sub], skill:'Placement check · part ' + round, isPlacement:true, round, stName, plan:r.plan || (carry && carry.plan), ids:r.ids, checked:(carry && carry.checked) || [],
    sct:Math.max(600, r.items.length * 60), single:true, items:r.items, assignedFor:today(), firstScore:undefined, firstTime:undefined};
  workAheadDay = null; phase = 'work'; sel = sheet.items.findIndex(i => i.kind !== 'passage');
  gid('sheetId').textContent = subName(sub) + ' placement check';
  gid('sheetSkill').textContent = 'Part ' + round + (round === 1 ? ' · finding the right place' : ' · looking closely');
  gid('clock').textContent = '0:00'; gid('clock').style.color = ''; gid('bar').style.width = '0%';
  show('work'); render(); startClock(false);
  try{ say('Placement check. Some questions are easy and some are hard. Just do your best.', 0.86); }catch(e){}
}
window.v116startPlacement = startPlacement;
function byLevel(){ const out = {}; live().forEach(it => { const k = it.lv; out[k] = out[k] || {n:0, ok:0}; out[k].n++; if(!it.firstWrong) out[k].ok++; }); return out; }
const fin116b = finish;
window.finish = finish = function(){
  if(!(sheet && sheet.isPlacement)) return fin116b.apply(this, arguments);
  clearInterval(ticker);
  const sub = sheet.subject, res = byLevel(), st = stagesOf(sub);
  const secs = Math.round(sheet.firstTime || elapsed), score = sheet.firstScore, total = sheet.total;
  me.placement = me.placement || {};
  let msg, rec = null;
  const L0 = ladder(sub), at = id => L0.findIndex(l => l.id === id), curI = at(me[sub]);
  const missedIn = (p, r) => p.ids.some(id => r[id] && r[id].ok < r[id].n);
  let nextStage = null;
  if(sheet.round === 1){
    /* part 2 looks closely at the first stage with a miss — or, if nothing was missed, the highest stage checked */
    const order = sheet.plan, b0 = order.find(p => missedIn(p, res)) || order[order.length - 1];
    me.placement[sub] = {d:today(), part1:res, stage:b0.name, plan:order.map(p => p.name)};
    nextStage = b0.name;
  } else {
    const ids = sheet.ids || [], firstMiss = ids.find(id => res[id] && res[id].ok < res[id].n);
    sheet.checked.push(sheet.stName);
    if(firstMiss) rec = firstMiss;
    else {
      /* clean: go on to the next part-1 stage that had a miss; if none, start the stage after this one */
      const p1 = (me.placement[sub] || {}).part1 || {}, order = sheet.plan || [], i = order.findIndex(p => p.name === sheet.stName);
      const later = order.slice(i + 1).find(p => missedIn(p, p1) && !sheet.checked.includes(p.name));
      if(later && sheet.round < 4) nextStage = later.name;
      else { const s2 = st.find(x => x.name === sheet.stName), nx = st[st.indexOf(s2) + 1]; rec = nx ? nx.ids[0] : ids[ids.length - 1];
        /* a clean check never places a child below where they already are */
        if(at(rec) < curI) rec = me[sub]; }
    }
  }
  if(nextStage){
    save();
    msg = sheet.round === 1 ? 'Part 1 done! One more short part to find exactly the right place.' : 'Great! One more short part.';
    const nr = sheet.round + 1, keepSheet = sheet;
    showResult(score, total, secs, msg, 'Keep going', () => { sheet = keepSheet; startPlacement(sub, nr, nextStage); });
  } else {
    /* under the grade cap, never recommend past the cap */
    try{ if(typeof v94cap === 'function'){ const c = v94cap(sub, L0, me[sub]); if(c.length < L0.length && at(rec) > at(c[c.length - 1].id)) rec = c[c.length - 1].id; } }catch(e){}
    me.placement[sub] = Object.assign(me.placement[sub] || {}, {d:today(), rec, was:me[sub], applied:false, checked:sheet.checked.slice()});
    save();
    msg = 'Placement check finished. Thank you! A grown-up will look at the result.';
    showResult(score, total, secs, msg, 'Back to today', () => { workAheadDay = null; show('home'); });
  }
  try{ me.sheets = me.sheets || []; me.sheets.unshift(snapshotSheet()); me.sheets = me.sheets.slice(0, KEEP_SHEETS); }catch(e){}
  me.stars = (me.stars || 0) + 3; save();
  try{ queue({type:'sheet', date:today(), kid:me.name, age:me.age || '', subject:sub, level:me[sub], skill:'placement part ' + sheet.round + (rec ? ' → ' + rec : ''), kind:'placement', score, total, seconds:secs, mastered:'', missed:missedOf(), version:VERSION}); flush(); }catch(e){}
};
function showResult(score, total, secs, msg, btn, go){
  gid('stamp').textContent = '🧭'; gid('stamp').classList.toggle('pass', true);
  gid('rScore').textContent = score + '/' + total; gid('rTime').textContent = mmss(secs); gid('rStars').textContent = '+3 ⭐';
  gid('rMsg').textContent = msg; gid('rDone').textContent = btn; gid('rDone').onclick = go;
  try{ SOUND.levelup(); }catch(e){}
  show('result');
}

/* ---------------- 4. progress map and weekly summary (parent) ---------------- */
function shakySet(sub){
  const out = new Set();
  const h = (me.history || []).filter(x => x.subject === sub);
  const byL = {}; h.slice(0, 40).forEach(x => { (byL[x.level] = byL[x.level] || []).push(x); });
  Object.keys(byL).forEach(k => { const r = byL[k].slice(0, 3); if(r.length >= 2 && r.filter(x => !x.accuracyMastered).length >= 2) out.add(k); });
  (me.checkups || []).filter(c => c.subject === sub).slice(-2).forEach(c => (c.slipped || []).forEach(k => out.add(k)));
  (me.misses || []).filter(m => m.subject === sub && m.n >= 3).forEach(m => out.add(m.level));
  return out;
}
function weekSummary(sub){
  const cut = dayKey(new Date(Date.now() - 6 * 86400000));
  const h = (me.history || []).filter(x => x.subject === sub && x.d >= cut);
  const sc = h.reduce((a, x) => a + (x.score || 0), 0), tt = h.reduce((a, x) => a + (x.total || 0), 0), mins = Math.round(h.reduce((a, x) => a + (x.secs || 0), 0) / 60);
  const days = new Set(h.map(x => x.d)).size;
  return {n:h.length, acc:tt ? Math.round(sc / tt * 100) : null, mins, days};
}
function notesFor(sub){
  const notes = [], h = (me.history || []).filter(x => x.subject === sub);
  if(h.length >= 2 && !h[0].accuracyMastered && !h[1].accuracyMastered && h[0].level === h[1].level) notes.push('Two weak sheets in a row on ' + h[0].level + ' — the lesson replays and the step stays until it is solid.');
  if(h.length && h[0].accuracyMastered && h[0].onTime === false) notes.push('Accurate but slower than the target on ' + h[0].level + '; speed builds with the daily sheets.');
  const last = h.length ? h[0].d : null;
  if(last){ const gap = Math.round((new Date(today() + 'T12:00:00') - new Date(last + 'T12:00:00')) / 86400000); if(gap >= 3) notes.push('No ' + subName(sub).toLowerCase() + ' sheets for ' + gap + ' days.'); }
  const p = me.placement && me.placement[sub];
  if(p && p.rec && !p.applied && p.rec !== me[sub]) notes.push('Placement check recommends ' + p.rec + ' (now ' + me[sub] + ').');
  return notes;
}
function mapHTML(sub){
  const st = stagesOf(sub), list = ladder(sub), curI = list.findIndex(l => l.id === me[sub]), shaky = shakySet(sub);
  const si = curStage(sub, st);
  let html = '';
  st.forEach((s, i) => {
    const doneN = s.ids.filter(id => list.findIndex(l => l.id === id) < curI).length, all = s.ids.length;
    if(i < si - 1 || i > si + 1){ if(i === si - 2) html += '<div class="v116more">✓ ' + (si - 1) + ' earlier stages done</div>'; return; }
    html += '<div class="v116st' + (i === si ? ' cur' : '') + '"><b>' + H(s.name) + '</b> <small>' + doneN + '/' + all + '</small><div class="v116steps">' +
      s.ids.map(id => { const j = list.findIndex(l => l.id === id), L = list[j];
        const cls = j < curI ? (shaky.has(id) ? 'shaky' : 'done') : j === curI ? 'now' : 'next';
        return '<span class="v116c ' + cls + '" title="' + H(L.skill || '') + '">' + (cls === 'done' ? '✓ ' : cls === 'shaky' ? '⚠ ' : cls === 'now' ? '● ' : '') + H(id) + '</span>'; }).join('') + '</div></div>';
  });
  const L = list[curI] || {}, w = weekSummary(sub), notes = notesFor(sub), p = me.placement && me.placement[sub];
  return '<div class="v116sub"><h5>' + subName(sub) + '</h5>' +
    '<p class="hint" style="text-align:left;margin:2px 0 8px"><b>Now:</b> ' + H(me[sub]) + ' · ' + H(L.skill || '') + '</p>' +
    '<p class="hint" style="text-align:left;margin:0 0 8px"><b>This week:</b> ' + (w.n ? w.n + ' sheets on ' + w.days + ' day' + (w.days === 1 ? '' : 's') + ', ' + w.acc + '% first-try, ' + w.mins + ' min' : 'no sheets yet') + '</p>' +
    html +
    (list[curI + 1] ? '<p class="hint" style="text-align:left;margin:8px 0 0"><b>Next:</b> ' + H(list[curI + 1].id) + ' · ' + H(list[curI + 1].skill || '') + '</p>' : '') +
    (shaky.size ? '<p class="hint" style="text-align:left;margin:6px 0 0">⚠ <b>Shaky:</b> ' + [...shaky].slice(0, 6).map(id => H(id) + ' (' + H((lvl(sub, id) || {}).skill || '') + ')').join(', ') + ' — these come back in practice.</p>' : '') +
    (notes.length ? '<ul class="v116notes">' + notes.map(n => '<li>' + H(n) + '</li>').join('') + '</ul>' : '') +
    (p && p.rec && !p.applied && p.rec !== me[sub] ? '<div class="rowbtns"><button data-apply116="' + sub + '">Use placement result: ' + H(p.rec) + '</button></div>' : '') +
    '<div class="rowbtns"><button data-place116="' + sub + '">Run ' + subName(sub).toLowerCase() + ' placement check</button></div></div>';
}
function paintSyncPanel(){
  const box = gid('v116sync'); if(!box) return;
  const s = store();
  box.querySelector('.v116stat').textContent = (s.url ? ('Connected. ' + (s.sent || 0) + ' records sent' + (s.last ? ', last ' + new Date(s.last).toLocaleString() : '') + '. Waiting to send: ' + (s.queue || []).length + '.' + (s.err ? ' Last try failed (' + s.err + '); it will retry.' : ''))
    : ('Not connected yet. ' + (s.queue || []).length + ' records are saved on this device and will be sent once connected.')) + (s.dropped ? ' ' + s.dropped + ' older records were dropped while waiting.' : '') + ' ' + me.name + '’s sync id: ' + uidOf() + '.';
}
function paint116(){
  const par = gid('parent'); if(!par || !me) return;
  let wrap = gid('v116map');
  if(!wrap){
    wrap = document.createElement('div'); wrap.className = 'panel'; wrap.id = 'v116map';
    const anchor = par.querySelectorAll('.panel')[1]; anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
    const sync = document.createElement('div'); sync.className = 'panel'; sync.id = 'v116sync';
    sync.innerHTML = '<h4>Progress sync</h4><p class="hint v116stat" style="text-align:left;margin:0 0 8px"></p>' +
      '<input class="inp" id="v116url" placeholder="Paste the Google web-app link here" autocomplete="off">' +
      '<div class="rowbtns"><button id="v116save">Save link</button><button id="v116send">Send now</button></div>' +
      '<p class="hint" style="text-align:left;margin-top:8px">Sends each finished sheet (name, level, score, time, missed questions) to a private Google Sheet in your account, so the weekly review can spot problems and fix them. Leave empty to keep everything on this device only.</p>';
    wrap.parentNode.insertBefore(sync, wrap.nextSibling);
    gid('v116save').onclick = () => { const v = gid('v116url').value.trim(); const s = store();
      if(v && !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(v)){ alert('That does not look like an Apps Script web-app link. It should start with https://script.google.com/macros/s/ and end with /exec.'); return; }
      s.url = v || ''; keep(s); gid('v116url').value = ''; snapshotLevels(); flush(); paintSyncPanel(); };
    gid('v116send').onclick = () => { flush(); setTimeout(paintSyncPanel, 1500); };
    wrap.addEventListener('click', e => {
      const a = e.target.closest('[data-apply116]'), pl = e.target.closest('[data-place116]');
      if(a){ const sub = a.dataset.apply116, p = me.placement[sub]; if(confirm('Move ' + subName(sub) + ' from ' + me[sub] + ' to ' + p.rec + ' (' + ((lvl(sub, p.rec) || {}).skill || '') + ')?')){ p.applied = true; moveTo(sub, p.rec); paintParent(); } }
      if(pl){ const sub = pl.dataset.place116; if(confirm('Start a ' + subName(sub).toLowerCase() + ' placement check for ' + me.name + ' now?\n\nIt takes about 10–20 minutes in 2–3 short parts and only recommends a level. If she writes answers by hand, you will be asked to mark those before each part finishes.')) startPlacement(sub, 1); }
    });
  }
  const notes = (me.notes116 || []).slice(-3).reverse();
  wrap.innerHTML = '<h4>Progress map</h4>' + (notes.length ? '<ul class="v116notes">' + notes.map(n => '<li>' + H(n.d + ': ' + n.text) + '</li>').join('') + '</ul>' : '') + mapHTML('math') + mapHTML('english');
  paintSyncPanel();
}
const pp116 = paintParent;
window.paintParent = paintParent = function(){ const r = pp116.apply(this, arguments); try{ paint116(); }catch(e){ console.error('v116 parent', e); } return r; };
window.V116 = {store, queue, flush, stagesOf, unitFrom, round1, round2, mapHTML, applyOverrides, uidOf, moveTo};
})();

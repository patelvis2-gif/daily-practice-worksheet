/* =====================================================================
   V8.9 — reading she can do on her own
   1. "Read & prove": a daily reading sheet. She reads a short story,
      answers, then taps the sentence that proves her answer.
   2. Sentence building with word tiles (no pencil needed).
   3. Retell out loud: she records the story in her own words for a grown-up.
   4. Writing "with a grown-up": handwriting moves to a short Write-together
      sheet; solo sheets use tapping and tiles so she never waits on a parent.
   5. Steady reading pace: 4 good days on a reading level at age 6–7.
   ===================================================================== */
(function(){
'use strict';
const H = s => esc(String(s == null ? '' : s));
const ST = window.V89_STORIES, SENTS = window.V89_SENTS, ENDS = window.V89_ENDINGS, PARAS = window.V89_PARAS;
const KINDS = new Set(['read','order','retell']);
window.V89_KINDS = KINDS;
const idxOf = id => ENG.findIndex(l => l.id === id);
const nowIdx = () => idxOf(me && me.english);

/* ---------------- settings (per child) ---------------- */
const readOn   = () => !!me && me.v89read !== false;
const together = () => !!me && (me.writeTogether !== undefined ? !!me.writeTogether : (me.age || 0) <= 7);
const steady   = () => !!me && (me.engPace ? me.engPace === 'steady' : ((me.age || 0) >= 6 && (me.age || 0) <= 7));
window.v89steady = () => { try{ return steady(); }catch(e){ return false; } };

/* reading band from her place on the English ladder; '' = no reading sheet yet */
function readBand(){
  const i = nowIdx();
  if(i < 0 || i < idxOf('5A-6')) return '';
  if(i < idxOf('E-2')) return 'R1';
  if(i < idxOf('B-1')) return 'R2';
  if(i <= idxOf('D-2')) return 'R3';
  return '';
}
const canWrite = () => nowIdx() >= idxOf('3A-1t');

/* which of the day's English sheets are reading sheets: the 2nd, and the 4th when she does 4+ */
function readingSlots(){
  const g = perDay('english');
  return g <= 1 ? [] : g <= 3 ? [1] : [1, 3];
}
function readingsOn(k){ return (me.history || []).filter(h => h.reading && (h.assignedFor || h.d) === k).length; }
function readingDue(k){
  if(!me || !readOn() || !readBand()) return false;
  return readingSlots().includes(sheetsForDay('english', k));
}
window.v89readingDue = k => { try{ return readingDue(k || dayKey()); }catch(e){ return false; } };

/* ---------------- building the reading sheet ---------------- */
function pickStory(b){
  const list = ST[b];
  me.v89seen = me.v89seen || {};
  let seen = (me.v89seen[b] || []).filter(i => i < list.length);
  let pool = list.map((s, i) => i).filter(i => !seen.includes(i));
  if(!pool.length){ seen = seen.slice(-3); pool = list.map((s, i) => i).filter(i => !seen.includes(i)); }
  const i = pick(pool);
  seen.push(i);
  me.v89seen[b] = seen.slice(-list.length);
  return {story:list[i], i};
}
function readItem(story, b, i, q, k){
  const opts = shuffle([q[1], q[2], q[3]]);
  const ev = Array.isArray(q[4]) ? q[4].slice() : (q[4] >= 0 ? [q[4]] : []);
  return {kind:'read', title:story.t, sents:story.s.slice(), q:q[0], opts, a:opts.indexOf(q[1]), ev,
          pick:null, evPick:null, given:'', key:'rd:' + b + ':' + i + ':' + k};
}
const words = s => String(s).trim().split(/\s+/).filter(Boolean);
const buildable = (s, max) => !/["“”:;(),]/.test(s) && !/\b(and|or)\b/i.test(s) &&
  !words(s).slice(1).some(w => /^[A-Z]/.test(w) && w !== 'I') && words(s).length >= 4 && words(s).length <= max;
function orderItem(units, key, opt){
  opt = opt || {};
  const n = units.length;
  let bank, g = 0;
  do { bank = shuffle(units.map((u, k) => k)); } while(g++ < 30 && n > 1 && bank.every((v, k) => v === k));
  return {kind:'order', units:units.slice(), bank, unit:opt.unit || 'word', placed:[], given:'', key,
          q:opt.q || (opt.unit === 'sentence' ? 'Put the sentences in order.' : 'Build the sentence.'),
          hear:opt.say || null, src:opt.src || ''};
}
const sentenceOrder = (s, key) => orderItem(words(s), key, {say:s, src:s});
function retellItem(story, b, i){
  return {kind:'retell', title:story.t, given:'', key:'rt:' + b + ':' + i + ':' + dayKey()};
}
function buildReading(k){
  const b = readBand() || 'R1';
  const {story, i} = pickStory(b);
  const items = story.q.map((q, n) => readItem(story, b, i, q, n));
  const max = b === 'R3' ? 10 : 8;
  let cands = story.s.filter(s => buildable(s, max));
  if(cands.length < 2){
    const extra = (b === 'R1' ? SENTS.easy : SENTS.more).filter(s => !cands.includes(s) && buildable(s, 10));
    cands = cands.concat(shuffle(extra));
  }
  sample(cands, 2).forEach((s, n) => items.push(sentenceOrder(s, 'ro:' + b + ':' + i + ':' + n)));
  if(readingsOn(k) === 0) items.push(retellItem(story, b, i));
  return {subject:'english', level:'RD-' + b.slice(1), skill:'Read it, answer it, prove it', sct:900, single:true,
          items, assignedFor:k, v89:'read', story:story.t, firstScore:undefined, firstTime:undefined};
}

/* ---------------- building the write-together sheet ---------------- */
function togetherWords(){
  const L = lvl('english', me.english);
  let out = [];
  try{
    for(let t = 0; t < 3 && out.length < 8; t++){
      (typeof L.build === 'function' ? L.build(10) : []).forEach(it => {
        const w = it && (it.word || it.readWord);
        if(typeof w === 'string' && /^[a-z]{2,9}$/.test(w) && !out.includes(w)) out.push(w);
      });
    }
  }catch(e){}
  if(out.length < 4){
    const i = nowIdx();
    const list = i < idxOf('E-2') ? FAMILIES.flatMap(f => f[1])
      : i < idxOf('B-1') ? ['ship','chop','frog','stop','cake','bike','rain','tree','boat','star','night','shell','lunch','smile']
      : ['friend','because','again','school','water','every','could','would','people','animal','before','after','little','pretty'];
    out = out.concat(shuffle(list.filter(w => !out.includes(w))));
  }
  return shuffle(out.slice(0, 8)).slice(0, 4);
}
function dictationSentence(){
  const b = readBand();
  if(b === 'R2' || b === 'R3') return pick(SENTS.more.filter(s => words(s).length <= 7));
  return pick(SENTS.easy);
}
function buildTogether(){
  const items = togetherWords().map(w => ({kind:'spell', word:w, hint:'', hw:true, pad:'slots', slots:w.length,
    key:'wt:' + w, say:w, given:''}));
  const s = dictationSentence();
  items.push({kind:'write', hw:true, pad:'lines', rows:2, q:'Listen, then write the whole sentence.', answer:s,
    accept:[s.toLowerCase().split(' ')[1] || 'a'], say:s, v89dict:true, key:'wtd:' + s.slice(0, 18), given:''});
  if(nowIdx() >= idxOf('C-1')){
    const p = pick(['Write a sentence about your favorite animal.','Write a sentence about something you did today.',
      'Write a sentence about your family.','Write a sentence about a place you like to go.']);
    items.push({kind:'write', hw:true, pad:'lines', rows:2, q:p, answer:'Any complete sentence: capital letter, period, makes sense.',
      accept:['a'], key:'wtp:' + p.slice(6, 30), given:''});
  }
  return {subject:'english', level:'WT', skill:'Write together', sct:900, single:true, items,
          assignedFor:dayKey(), v89:'together', firstScore:undefined, firstTime:undefined};
}
function togetherThisWeek(){
  const wk = dayKey(weekStartDate());
  return (me.v89together || []).filter(x => x.d >= wk).length;
}

/* ---------------- solo sheets: no handwriting waiting on a grown-up ---------------- */
const SOLO_LEVELS = new Set(['C-3','C-4','C-5','C-6','D-1','D-2']);
function soloWriting(items, level){
  if(!Array.isArray(items) || !items.some(it => it && it.kind === 'write')) return items;
  const lvAt = it => it.lv || level;
  if(!items.some(it => it && it.kind === 'write' && (SOLO_LEVELS.has(lvAt(it)) || idxOf(lvAt(it)) <= idxOf('D-2')))) return items;
  const used = new Set();
  const fresh = (list) => { list = list.filter(s => buildable(s, 10)); const l = shuffle(list.filter(s => !used.has(s))); const s = l[0] || pick(list); used.add(s); return s; };
  let lastPassage = null, endN = 0, paraN = 0;
  const out = [];
  items.forEach(it => {
    if(it && it.kind === 'passage'){ lastPassage = it; out.push(it); return; }
    if(!it || it.kind !== 'write' || it.hw){ out.push(it); return; }
    const lv = lvAt(it);
    if(!SOLO_LEVELS.has(lv) && idxOf(lv) > idxOf('D-2')){ out.push(it); return; }
    let rep = null;
    if(lv === 'C-4'){
      const e = ENDS[(endN++ + rnd(ENDS.length)) % ENDS.length];
      if(!used.has(e[0])){
        used.add(e[0]);
        const opts = shuffle([e[1], e[2], e[3]]);
        rep = {kind:'choice', q:'Which ending makes sense?<br><b>' + H(e[0]) + '</b>', opts:opts.map(H), a:opts.indexOf(e[1]), key:'v89end:' + e[0].slice(0, 16)};
      }
    } else if(lv === 'C-5' || lv === 'C-6'){
      const p = PARAS.filter(x => !used.has(x[0]));
      const para = p.length ? pick(p) : pick(PARAS);
      used.add(para[0]); paraN++;
      const units = lv === 'C-5' ? para.slice(0, 2) : para.slice();
      rep = orderItem(units, 'v89para:' + para[0].slice(0, 16), {unit:'sentence', q: lv === 'C-5' ? 'Which sentence comes first? Put them in order.' : 'Put the sentences in order: the big idea, a detail, then the ending.'});
    } else if(lastPassage && lastPassage.text){
      const ss = String(lastPassage.text).match(/[^.!?]+[.!?]+/g) || [];
      const ok = ss.map(s => s.trim()).filter(s => buildable(s, 10) && !used.has(s));
      if(ok.length){ const s = pick(ok); used.add(s); rep = sentenceOrder(s, 'v89so:' + s.slice(0, 18)); }
    }
    if(!rep){ const s = fresh(lv === 'C-3' && nowIdx() < idxOf('C-4') ? SENTS.easy.concat(SENTS.more) : SENTS.more); rep = sentenceOrder(s, 'v89so:' + s.slice(0, 18)); }
    if(it.review) rep.review = true;
    if(it.lv) rep.lv = it.lv;
    out.push(rep);
  });
  return out;
}
function withoutHandwriting(fn){
  const hw = me.handwrite;
  me.handwrite = false;
  try{ return fn(); }
  finally{ if(hw === undefined) delete me.handwrite; else me.handwrite = hw; }
}
/* old misses that need a pencil stay out of solo sheets; spelling misses come back typed */
const penMiss = m => m && m.item && (m.item.kind === 'hw' || m.item.kind === 'write' || m.level === 'WT' || /^RD-/.test(String(m.level || '')));
function plain(it){
  if(it && it.kind === 'spell' && it.hw){ it = Object.assign({}, it); delete it.hw; delete it.pad; delete it.slots; }
  return it;
}
function solo(fn){
  const keep = me.misses;
  me.misses = (keep || []).filter(m => !(m.subject === 'english' && penMiss(m)));
  try{ return withoutHandwriting(fn); }
  finally{ me.misses = keep; }
}
const build9 = buildSheet;
window.buildSheet = buildSheet = function(subject){
  if(subject !== 'english' || !me || !together()) return build9(subject);
  const sh = solo(() => build9(subject));
  try{ sh.items = soloWriting(sh.items.filter(it => it && it.kind !== 'hw').map(plain), sh.level); }catch(e){ console.error('v89 solo', e); }
  return sh;
};
const test9 = buildTest;
window.buildTest = buildTest = function(subject){
  if(subject !== 'english' || !me || !together()) return test9(subject);
  const sh = solo(() => test9(subject));
  try{ sh.items = soloWriting(sh.items.filter(it => it && it.kind !== 'hw').map(plain), sh.level); }catch(e){ console.error('v89 solo test', e); }
  return sh;
};

/* =====================================================================
   WORKSHEET CELLS
   ===================================================================== */
const lockedNow = it => phase === 'mark' || (phase === 'fix' && !it.wrong);
function shell(it, i, single, n){
  const d = document.createElement('div');
  d.className = 'item v89cell' + (i === sel ? ' sel' : '') + (phase === 'fix' && it.wrong ? ' redo' : '');
  if(single) d.style.cssText = 'border:none;padding:14px 12px';
  d.innerHTML = single ? '' : '<span class="n">' + (n || i + 1) + '</span>' + (it.review ? '<span class="rev">REVIEW</span>' : '');
  return d;
}
function speakBtn(label, text, rate){
  const b = document.createElement('button');
  b.className = 'speak v89spk'; b.type = 'button';
  b.textContent = '🔊 ' + label;
  b.onclick = e => { e.stopPropagation(); say(text, rate || 0.85); };
  return b;
}
function next(i){ sel = i; afterAnswer(); }

function readCell(it, i, single, n){
  const d = shell(it, i, single, n);
  const locked = lockedNow(it);
  const proving = it.pick !== null && it.pick !== undefined && it.ev.length > 0;
  const box = document.createElement('div');
  box.className = 'v89story' + (proving && !locked ? ' proving' : '');
  box.innerHTML = '<div class="v89ttl">' + H(it.title) + '</div>';
  const txt = document.createElement('div'); txt.className = 'v89text';
  it.sents.forEach((s, k) => {
    const sp = document.createElement('span');
    let cls = 'v89s';
    if(proving && !locked) cls += ' tap';
    if(it.evPick === k) cls += ' pick';
    if(it.reveal && it.ev.includes(k)) cls += ' proof';
    sp.className = cls; sp.textContent = s;
    sp.onclick = e => {
      e.stopPropagation();
      if(locked || !proving) return;
      it.evPick = k; it.given = 'done';
      next(i);
    };
    txt.appendChild(sp); txt.appendChild(document.createTextNode(' '));
  });
  box.appendChild(txt);
  d.appendChild(box);
  const qrow = document.createElement('div'); qrow.className = 'v89qrow';
  qrow.innerHTML = '<div class="v89q">' + H(it.q) + '</div>';
  qrow.appendChild(speakBtn('Hear the question', it.q + ' Is it: ' + it.opts.join('? Or ') + '?', 0.85));
  d.appendChild(qrow);
  const opts = document.createElement('div'); opts.className = 'opts v89opts';
  it.opts.forEach((o, k) => {
    const b = document.createElement('button');
    b.className = 'opt' + (it.pick === k ? ' pick' : '');
    b.textContent = o;
    if(locked){ b.disabled = true; if(phase === 'mark' && it.pick === k && k !== it.a) b.classList.add('miss'); }
    if(it.reveal && k === it.a) b.classList.add('correct');
    b.onclick = e => {
      e.stopPropagation();
      if(locked) return;
      it.pick = k; it.evPick = null;
      if(!it.ev.length){ it.given = 'done'; next(i); return; }
      it.given = ''; sel = i; render();
      const st = document.querySelector('#paper .v89story.proving');
      if(st) st.scrollIntoView({block:'nearest', behavior:'smooth'});
      updateBar();
    };
    opts.appendChild(b);
  });
  d.appendChild(opts);
  if(proving && !locked){
    d.insertAdjacentHTML('beforeend', it.evPick === null || it.evPick === undefined
      ? '<div class="v89prove">👆 Now prove it: tap the sentence in the story that tells you.</div>'
      : '<div class="v89prove done">✓ Proof found. Tap a different sentence to change it.</div>');
  } else if(!it.ev.length && !locked && (it.pick === null || it.pick === undefined)){
    d.insertAdjacentHTML('beforeend', '<div class="v89hint">Think about the whole story.</div>');
  }
  if(it.reveal && it.ev.length) d.insertAdjacentHTML('beforeend', '<div class="v89hint">The green sentence is the proof.</div>');
  d.insertAdjacentHTML('beforeend', markHTML(it));
  d.onclick = () => selectMe(i);
  return d;
}

function orderCell(it, i, single, n){
  const d = shell(it, i, single, n);
  const locked = lockedNow(it);
  const sentences = it.unit === 'sentence';
  const top = document.createElement('div'); top.className = 'v89qrow';
  top.innerHTML = '<div class="v89q">' + (sentences ? '🧩 ' : '🧩 ') + H(it.q) + '</div>';
  if(it.hear) top.appendChild(speakBtn('Hear it', it.hear, 0.8));
  d.appendChild(top);
  const line = document.createElement('div');
  line.className = 'v89line' + (sentences ? ' sents' : '');
  it.placed.forEach((u, p) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'v89tile on';
    b.textContent = (sentences ? (p + 1) + '. ' : '') + it.units[u];
    b.disabled = locked;
    b.onclick = e => { e.stopPropagation(); if(locked) return; it.placed.splice(p, 1); it.given = ''; sel = i; render(); updateBar(); };
    line.appendChild(b);
  });
  for(let k = it.placed.length; k < it.units.length; k++){
    const s = document.createElement('span');
    s.className = 'v89slot' + (k === it.placed.length && !locked ? ' next' : '');
    if(sentences) s.textContent = (k + 1) + '.';
    line.appendChild(s);
  }
  d.appendChild(line);
  const bank = document.createElement('div');
  bank.className = 'v89bank' + (sentences ? ' sents' : '');
  it.bank.forEach(u => {
    if(it.placed.includes(u)) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'v89tile';
    b.textContent = it.units[u];
    b.disabled = locked;
    b.onclick = e => {
      e.stopPropagation();
      if(locked) return;
      it.placed.push(u);
      if(it.placed.length >= it.units.length){ it.given = it.placed.map(x => it.units[x]).join(sentences ? ' | ' : ' '); next(i); }
      else { sel = i; render(); }
    };
    bank.appendChild(b);
  });
  d.appendChild(bank);
  if(!locked && !it.placed.length) d.insertAdjacentHTML('beforeend', '<div class="v89hint">' + (sentences ? 'Tap the sentence that comes first.' : 'Tap the first word. It starts with a capital letter.') + '</div>');
  if(it.reveal) d.insertAdjacentHTML('beforeend', '<div class="note">' + H(it.units.join(' ')) + '</div>');
  d.insertAdjacentHTML('beforeend', markHTML(it));
  d.onclick = () => selectMe(i);
  return d;
}

/* ---------------- retell: record it for a grown-up ---------------- */
const IDB = {
  db:null,
  open(){
    if(this.db) return this.db;
    this.db = new Promise((res, rej) => {
      try{
        const r = indexedDB.open('daily-practice-v89', 1);
        r.onupgradeneeded = () => { const db = r.result; if(!db.objectStoreNames.contains('retell')){ const s = db.createObjectStore('retell', {keyPath:'id'}); s.createIndex('sid', 'sid'); } };
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      }catch(e){ rej(e); }
    });
    this.db.catch(() => { this.db = null; });
    return this.db;
  },
  async tx(mode, fn){
    const db = await this.open();
    return new Promise((res, rej) => {
      const t = db.transaction('retell', mode), s = t.objectStore('retell');
      let out; const r = fn(s);
      if(r) r.onsuccess = () => { out = r.result; };
      t.oncomplete = () => res(out);
      t.onerror = () => rej(t.error);
      t.onabort = () => rej(t.error);
    });
  },
  put(rec){ return this.tx('readwrite', s => s.put(rec)); },
  del(id){ return this.tx('readwrite', s => s.delete(id)); },
  async list(sid){
    const all = await this.tx('readonly', s => s.index('sid').getAll(sid));
    return (all || []).sort((a, b) => b.t - a.t);
  }
};
window.V89_IDB = IDB;
async function keepRetell(rec){
  await IDB.put(rec);
  const all = await IDB.list(rec.sid);
  for(const old of all.slice(10)) await IDB.del(old.id);
}
let REC = null;   /* the recording in progress */
const canRecord = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
function stopRec(keep){
  if(!REC) return;
  if(REC.pending){ REC = null; return; }
  if(REC.stopping) return;
  REC.stopping = true;
  REC.keep = !!keep;
  clearInterval(REC.timer);
  try{ if(REC.mr && REC.mr.state !== 'inactive') REC.mr.stop(); else REC.finish && REC.finish(); }catch(e){ REC.finish && REC.finish(); }
}
async function startRec(it, i){
  if(REC || !canRecord()) return;
  REC = {pending:true, it};
  render();
  try{ speechSynthesis.cancel(); }catch(e){}
  let stream;
  try{ stream = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true, noiseSuppression:true, autoGainControl:true}}); }
  catch(e){ REC = null; it.recErr = 'The microphone is blocked. Ask a grown-up to allow it, or tap "I told a grown-up".'; render(); return; }
  if(!REC || REC.it !== it || !document.getElementById('work').classList.contains('on')){ try{ stream.getTracks().forEach(t => t.stop()); }catch(e){} if(REC && REC.pending) REC = null; return; }
  let mr;
  try{ mr = new MediaRecorder(stream, {audioBitsPerSecond:24000}); }
  catch(e){ try{ mr = new MediaRecorder(stream); }catch(e2){ try{ stream.getTracks().forEach(t => t.stop()); }catch(e3){} REC = null; it.recErr = 'Recording does not work on this device. Tap "I told a grown-up".'; render(); return; } }
  const chunks = [];
  REC = {it, mr, stream, t0:Date.now(), keep:false, timer:null};
  const finish = async () => {
    const r = REC; if(!r || r.mr !== mr) return; REC = null;
    clearInterval(r.timer);
    try{ stream.getTracks().forEach(t => t.stop()); }catch(e){}
    if(!r.keep){ render(); return; }
    const secs = Math.round((Date.now() - r.t0) / 1000);
    if(secs < 2 || !chunks.length){ it.recErr = 'That was very short. Try again and tell the whole story.'; render(); return; }
    const blob = new Blob(chunks, {type: mr.mimeType || 'audio/webm'});
    it.recSecs = secs; it.recErr = '';
    it.recUrl && URL.revokeObjectURL(it.recUrl);
    it.recUrl = URL.createObjectURL(blob);
    it.given = 'rec';
    try{
      await keepRetell({id:'rt' + Date.now(), sid:me.id, name:me.name, d:sheet.assignedFor || dayKey(), t:Date.now(), title:it.title, secs, type:blob.type, blob});
      it.saved = true;
    }catch(e){ console.warn('v89 retell save', e); it.saved = false; }
    next(i);
  };
  REC.finish = finish;
  mr.ondataavailable = e => { if(e.data && e.data.size) chunks.push(e.data); };
  mr.onstop = finish;
  mr.start(1000);
  REC.timer = setInterval(() => {
    if(!REC || !REC.t0) return;
    const t = document.getElementById('v89recT');
    const s = Math.round((Date.now() - REC.t0) / 1000);
    if(t) t.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    if(s >= 90) stopRec(true);
  }, 300);
  render();
}
function retellCell(it, i, single, n){
  const d = shell(it, i, single, n);
  const locked = lockedNow(it);
  const live = REC && REC.it === it && !REC.pending;
  d.insertAdjacentHTML('beforeend',
    '<div class="v89q">🎤 Tell the story in your own words</div>' +
    '<div class="v89retell"><div class="v89rtitle">' + H(it.title) + '</div>' +
    '<ol class="v89steps"><li>Who was in it?</li><li>What happened?</li><li>How did it end?</li></ol></div>');
  const row = document.createElement('div'); row.className = 'v89recrow';
  const btn = (label, cls, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'v89btn ' + (cls || ''); b.textContent = label; b.disabled = locked && !/play/.test(cls || ''); b.onclick = e => { e.stopPropagation(); fn(); }; row.appendChild(b); return b; };
  if(live){
    row.insertAdjacentHTML('beforeend', '<div class="v89live"><i></i> Recording <b id="v89recT">0:00</b></div>');
    btn('■ Stop', 'stop', () => stopRec(true));
  } else if(it.given === 'rec'){
    row.insertAdjacentHTML('beforeend', '<div class="v89ok">✓ ' + (it.saved === false ? 'Recorded' : 'Saved for your grown-up') + (it.recSecs ? ' · ' + it.recSecs + ' sec' : '') + '</div>');
    if(it.recUrl) btn('▶ Listen', 'play', () => { try{ new Audio(it.recUrl).play(); }catch(e){} });
    if(!locked) btn('↺ Record again', '', () => startRec(it, i));
  } else if(it.given === 'told'){
    row.insertAdjacentHTML('beforeend', '<div class="v89ok">✓ Told a grown-up</div>');
    if(!locked && canRecord()) btn('🎙 Record it instead', '', () => startRec(it, i));
  } else {
    if(canRecord()) btn(REC && REC.pending ? 'Starting the microphone…' : '🎙 Record my retelling', 'go', () => startRec(it, i));
    btn('🗣 I told a grown-up', '', () => { it.given = 'told'; next(i); });
  }
  d.appendChild(row);
  if(it.recErr) d.insertAdjacentHTML('beforeend', '<div class="v89hint warn">' + H(it.recErr) + '</div>');
  d.insertAdjacentHTML('beforeend', markHTML(it));
  return d;
}

/* ---------------- hooks into the worksheet engine ---------------- */
const cell9 = cell;
window.cell = cell = function(it, i, single, n){
  if(it && it.kind === 'read') return readCell(it, i, single, n);
  if(it && it.kind === 'order') return orderCell(it, i, single, n);
  if(it && it.kind === 'retell') return retellCell(it, i, single, n);
  const d = cell9(it, i, single, n);
  /* dictation in Write together: hear the sentence again */
  if(it && it.v89dict && d){
    const q = d.querySelector('.q');
    if(q){
      const b = speakBtn('Hear the sentence', it.answer, 0.75);
      const w = document.createElement('div'); w.style.margin = '6px 0'; w.appendChild(b);
      q.insertAdjacentElement('afterend', w);
    }
  }
  return d;
};
const usable9 = usable;
window.usable = usable = function(it){ return (it && KINDS.has(it.kind)) ? false : usable9(it); };
const isRight9 = isRight;
window.isRight = isRight = function(it){
  if(it && it.kind === 'read') return it.pick === it.a && (!it.ev.length || it.ev.includes(it.evPick));
  if(it && it.kind === 'order') return it.placed.length === it.units.length && it.placed.map(x => it.units[x]).join('\u0001') === it.units.join('\u0001');
  if(it && it.kind === 'retell') return it.given === 'rec' || it.given === 'told';
  return isRight9(it);
};
/* wrong answers start fresh for the fix round */
const afterMark9 = afterMark;
window.afterMark = afterMark = function(){
  try{
    (sheet.items || []).forEach(it => {
      if(!it || !it.wrong) return;
      if(it.kind === 'read'){ it.pick = null; it.evPick = null; }
      if(it.kind === 'order') it.placed = [];
    });
  }catch(e){}
  return afterMark9();
};
const markFix9 = markFix;
window.markFix = markFix = function(){
  const r = markFix9();
  /* a still-wrong tile answer is cleared so she builds it again */
  setTimeout(() => { try{ if(phase === 'fix'){ let ch = false; sheet.items.forEach(it => { if(it.kind === 'order' && it.wrong && !isRight(it)){ it.placed = []; it.given = ''; ch = true; } }); if(ch) render(); } }catch(e){} }, 760);
  return r;
};
/* reading misses are not carried into other sheets */
const recordMisses9 = recordMisses;
window.recordMisses = recordMisses = function(l){ if(isV89(sheet)) return; return recordMisses9((l || []).filter(it => !KINDS.has(it.kind))); };

const EXTRA = ['sents','ev','pick','evPick','units','bank','unit','placed','src','hear','say','v89dict','recSecs','saved'];
const snap9 = snapshotSheet;
window.snapshotSheet = snapshotSheet = function(){
  const s = snap9();
  try{ s.items.forEach((o, k) => { const it = sheet.items[k]; if(it) EXTRA.forEach(f => { if(it[f] !== undefined) o[f] = Array.isArray(it[f]) ? it[f].slice() : it[f]; }); }); }catch(e){}
  if(sheet && sheet.v89) s.v89 = sheet.v89;
  return s;
};
const asked9 = askedText;
window.askedText = askedText = function(it){
  if(it && it.kind === 'read') return (it.title ? it.title + ': ' : '') + it.q;
  if(it && it.kind === 'order') return it.unit === 'sentence' ? 'Put the sentences in order' : 'Build the sentence';
  if(it && it.kind === 'retell') return 'Retell "' + (it.title || 'the story') + '" out loud';
  return asked9(it);
};
const proofOf = (it, k) => (k !== null && k !== undefined && it.sents && it.sents[k]) ? ' · proof: “' + it.sents[k] + '”' : '';
const right9 = rightText;
window.rightText = rightText = function(it){
  if(it && it.kind === 'read') return (it.opts ? it.opts[it.a] : '') + (it.ev && it.ev.length ? proofOf(it, it.ev[0]) : '');
  if(it && it.kind === 'order') return (it.units || []).join(it.unit === 'sentence' ? ' / ' : ' ');
  if(it && it.kind === 'retell') return '(her own words)';
  if(it && it.v89dict) return it.answer;
  return right9(it);
};
const her9 = herText;
window.herText = herText = function(it){
  if(it && it.kind === 'read') return ((it.pick === null || it.pick === undefined) ? '—' : it.opts[it.pick]) + proofOf(it, it.evPick);
  if(it && it.kind === 'order') return (it.placed && it.placed.length) ? it.placed.map(x => it.units[x]).join(it.unit === 'sentence' ? ' / ' : ' ') : '—';
  if(it && it.kind === 'retell') return it.given === 'rec' ? 'Recorded (' + (it.recSecs || '?') + ' sec) — listen in Settings › Reading & writing' : it.given === 'told' ? 'Told a grown-up' : '—';
  return her9(it);
};

/* =====================================================================
   OPENING THE NEW SHEETS
   ===================================================================== */
function goSheet(){
  phase = 'work'; sel = 0;
  $('sheetId').textContent = sheet.v89 === 'read' ? 'Read & prove' : 'Write together';
  const aDay = sheet.assignedFor || dayKey();
  $('sheetSkill').textContent = sheet.skill + (aDay === tomorrowKey() ? ' · TOMORROW’S WORK'
    : aDay < dayKey() ? ' · CATCH-UP · ' + dayName(aDay).toUpperCase() : '');
  $('clock').textContent = '0:00'; $('clock').style.color = '';
  $('bar').style.width = '0%';
  show('work'); render(); startClock(false);
}
const INTRO = {
  read:{tag:'NEW — READ & PROVE', title:'Read it. Answer it. Prove it.', sub:'A short story, a few questions, and you show where the answer is',
    demo:'<div class="v89demo"><span>Tip got in the mud.</span> <span class="pick">Then Tip ran at Ben.</span></div><div class="cap">What did Tip do? <b>ran at Ben</b> — and that sentence is the proof.</div>',
    steps:['Read the whole story first.','Tap your answer.','Tap the sentence that proves it.','Build sentences with the word tiles.','Once a day, tell the story in your own words.'],
    tip:'Going back to the text is the habit that carries a reader through school. When she gets one wrong, ask "show me where it says that" and read the sentence together. The retelling is saved for you under Settings › Reading & writing — listen for who, what happened, and how it ended.'},
  together:{tag:'WRITE TOGETHER', title:'Writing, with you next to her', sub:'A few words and one sentence, written by hand',
    demo:'<div class="v89demo">c · a · t</div><div class="cap">Say each sound, write a letter for each one.</div>',
    steps:['Listen to the word, say it slowly.','Write one letter for each sound.','Write the sentence you hear, with a capital and a period.','The grown-up checks each one at the end.'],
    tip:'Sit with her for these. Let her say the sounds out loud before she writes. Mark a word right if every letter is readable and in the right order. For the sentence, look for the capital letter, spaces between words, and the period.'}
};
function intro(kind, gate){
  const c = INTRO[kind];
  $('lessonTag').textContent = c.tag;
  $('lessonTitle').textContent = c.title;
  $('lessonSub').textContent = c.sub;
  $('lessonDemo').innerHTML = c.demo;
  $('lessonSteps').innerHTML = c.steps.map(s => '<li>' + H(s) + '</li>').join('');
  $('lessonTip').textContent = ' ' + c.tip;
  $('lessonGo').textContent = gate ? 'I’m ready — start' : 'Back to the sheet';
  $('lessonBack').style.display = gate ? 'block' : 'none';
  $('lessonGo').onclick = () => {
    const tag = kind === 'read' ? 'e:RD' : 'e:WT';
    if(!me.seen.includes(tag)){ me.seen.push(tag); save(); }
    if(gate) goSheet(); else show('work');
  };
  say(c.title + ' ' + c.steps.join(' '), 0.85);
  show('lesson');
}
function openReading(){
  const k = workAheadDay || dayKey();
  sheet = buildReading(k);
  workAheadDay = null;
  save();
  if(!me.seen.includes('e:RD')) return intro('read', true);
  goSheet();
}
function openTogether(){
  workAheadDay = null;
  sheet = buildTogether();
  if(!me.seen.includes('e:WT')) return intro('together', true);
  goSheet();
}
window.v89openReading = openReading;
window.v89openTogether = openTogether;
const openLesson9 = openLesson;
window.openLesson = openLesson = function(subject, gate){
  if(!gate && sheet && sheet.v89) return intro(sheet.v89, false);
  return openLesson9(subject, gate);
};
const start9 = startSubject;
window.startSubject = startSubject = function(subject){
  try{
    if(subject === 'english' && me && !(me.testDue && me.testDue.english)){
      const k = workAheadDay || dayKey();
      const ck = !workAheadDay && typeof window.v85checkupDue === 'function' && window.v85checkupDue('english');
      if(!ck && readingDue(k)) return openReading();
    }
  }catch(e){ console.error('v89 start', e); }
  return start9(subject);
};
/* leaving a sheet stops any recording */
const show9 = show;
window.show = show = function(id){
  if(REC && id !== 'work') stopRec(false);
  return show9(id);
};

/* =====================================================================
   FINISHING A READING OR WRITE-TOGETHER SHEET
   ===================================================================== */
const isV89 = s => !!s && (!!s.v89 || /^(RD-|WT)/.test(String(s.level || '')));
function v89finish(){
  clearInterval(ticker);
  if(REC) stopRec(false);
  try{ sheet.items.forEach(it => { if(it.recUrl){ URL.revokeObjectURL(it.recUrl); delete it.recUrl; } }); }catch(e){}
  const score = sheet.firstScore || 0, total = sheet.total || 0, secs = Math.round(sheet.firstTime || elapsed);
  const pct = total ? score / total : 1;
  const kind = sheet.v89 || (/^WT/.test(sheet.level) ? 'together' : 'read');
  me.sheets = me.sheets || [];
  me.sheets.unshift(snapshotSheet());
  me.sheets = me.sheets.slice(0, KEEP_SHEETS);
  const stars = sheet.redo ? 1 : kind === 'read' ? (pct >= 0.9 ? 3 : 2) : 2;
  me.stars = (me.stars || 0) + stars;
  if(!sheet.redo){
    if(kind === 'read'){
      me.history.unshift({d:dayKey(), assignedFor:sheet.assignedFor || dayKey(), subject:'english', level:sheet.level, score, total, secs,
        mastered:false, accuracyMastered:false, onTime:true, reading:true, story:sheet.story});
      me.history = me.history.slice(0, 150);
    } else {
      me.v89together = (me.v89together || []).concat([{d:dayKey(), score, total}]).slice(-60);
    }
  }
  save();
  $('stamp').textContent = Math.round(pct * 100);
  $('stamp').classList.toggle('pass', pct >= 0.9);
  $('rScore').textContent = score + '/' + total;
  $('rTime').textContent = mmss(secs);
  let msg;
  if(kind === 'read'){
    const reads = live().filter(it => it.kind === 'read');
    const proved = reads.filter(it => it.ev.length && !it.firstWrong).length, withProof = reads.filter(it => it.ev.length).length;
    const rt = live().find(it => it.kind === 'retell');
    msg = 'You read “' + (sheet.story || 'the story') + '”' + (withProof ? ' and proved ' + proved + ' of ' + withProof + ' answers on the first try.' : '.');
    if(rt && rt.given === 'rec') msg += ' Your retelling is saved for your grown-up.';
    else if(rt && rt.given === 'told') msg += ' Great job telling the story.';
    if(sheet.redo){ msg += ' (Practice copy — not counted as a new sheet.)'; }
    else {
      const aDay = sheet.assignedFor || dayKey(), ahead = aDay === tomorrowKey(), behind = aDay < dayKey();
      const left = perDay('english') - sheetsForDay('english', aDay);
      if(left > 0) msg += ' ' + left + ' more reading ' + (left === 1 ? 'sheet' : 'sheets') + (ahead ? ' for tomorrow.' : behind ? ' to finish ' + dayName(aDay) + '.' : ' today.');
      if(left > 0){
        $('rDone').textContent = ahead ? 'Next tomorrow sheet →' : behind ? 'Next catch-up sheet →' : 'Next sheet →';
        $('rDone').onclick = () => { workAheadDay = ahead ? tomorrowKey() : behind ? aDay : null; startSubject('english'); };
      } else if(behind){
        const more = nextCatchUp();
        $('rDone').textContent = more ? 'Next catch-up sheet →' : 'On to today →';
        $('rDone').onclick = () => { workAheadDay = null; if(more) startCatchUp(); else show('home'); };
      } else {
        $('rDone').textContent = 'Back to today';
        $('rDone').onclick = () => { workAheadDay = null; show('home'); };
      }
    }
  } else {
    const n = togetherThisWeek();
    msg = 'Writing together done — ' + n + ' this week. Two or three times a week is plenty.';
  }
  if(sheet.redo || kind !== 'read'){
    $('rDone').textContent = 'Back to today';
    $('rDone').onclick = () => { workAheadDay = null; show('home'); };
  }
  $('rMsg').textContent = msg;
  $('rStars').textContent = '+' + stars + ' ⭐';
  SOUND.done();
  say(pct >= 0.9 ? 'Great reading!' : 'Good work. All finished.');
  show('result');
}
const finish9 = finish;
window.finish = finish = function(){
  if(isV89(sheet)) return v89finish();
  return finish9();
};
/* "do it again" from a saved reading sheet */
const redo9 = redoSaved;
const fresh9 = () => { (sheet.items || []).forEach(it => {
  if(it.kind === 'read'){ it.pick = null; it.evPick = null; it.given = ''; }
  if(it.kind === 'order'){ it.placed = []; it.given = ''; }
}); };
window.redoSaved = redoSaved = function(){
  const lv = viewing && viewing.level;
  if(!/^(RD-|WT)/.test(String(lv || ''))){ redo9(); fresh9(); render(); return; }
  redo9();
  sheet.single = true;
  sheet.v89 = /^WT/.test(lv) ? 'together' : 'read';
  sheet.story = (sheet.items.find(i => i.title) || {}).title;
  sheet.items = sheet.items.filter(it => it.kind !== 'retell').map(it => {
    if(it.kind === 'read'){ it.pick = null; it.evPick = null; it.given = ''; }
    if(it.kind === 'order'){ it.placed = []; it.given = ''; }
    return it;
  });
  sel = 0; render();
};
try{ const b = document.getElementById('svRedo'); if(b) b.onclick = () => redoSaved(); }catch(e){}

/* =====================================================================
   HOME SCREEN
   ===================================================================== */
function ensureCard(){
  let c = document.getElementById('cardTogether');
  if(c) return c;
  const eng = document.getElementById('cardEng'); if(!eng) return null;
  c = document.createElement('button');
  c.className = 'sheet-card v89together'; c.id = 'cardTogether';
  c.innerHTML = '<span class="lv">✍️</span><span><h3>Write together <span class="badge v89badge">WITH A GROWN-UP</span></h3><p id="descTogether"></p></span><span class="pips" id="doneTogether"></span><span class="tick"></span>';
  eng.insertAdjacentElement('afterend', c);
  c.onclick = () => openTogether();
  return c;
}
const home9 = paintHome;
window.paintHome = paintHome = function(){
  home9();
  try{
    const c = ensureCard();
    if(c){
      const on = together() && canWrite();
      c.style.display = on ? '' : 'none';
      if(on){
        const n = togetherThisWeek();
        document.getElementById('descTogether').textContent = 'Handwriting with you next to her · ' + n + ' of 3 this week';
        document.getElementById('doneTogether').innerHTML = dots(Math.min(n, 3), 3);
      }
    }
    const k = dayKey();
    const de = sheetsToday('english') >= perDay('english');
    const ckE = typeof window.v85checkupDue === 'function' && window.v85checkupDue('english');
    if(!de && !ckE && !(me.testDue && me.testDue.english) && readingDue(k)){
      const p = document.getElementById('descEng');
      if(p) p.textContent = '📖 Next: a Read & prove story · sheet ' + (sheetsToday('english') + 1) + ' of ' + perDay('english');
    }
  }catch(e){ console.error('v89 home', e); }
};

/* =====================================================================
   PARENT SETTINGS — Reading & writing
   ===================================================================== */
function panelHTML(){
  return '<h4>Reading &amp; writing</h4>' +
    '<label class="hint v89lab">Daily Read &amp; prove sheet</label><div class="ages v89seg" id="v89ReadRow"></div>' +
    '<label class="hint v89lab">Handwriting</label><div class="ages v89seg" id="v89TogRow"></div>' +
    '<label class="hint v89lab">Reading pace</label><div class="ages v89seg" id="v89PaceRow"></div>' +
    '<div class="hint v89note" id="v89Note"></div>' +
    '<h4 style="margin-top:16px">Her retellings</h4><div id="v89Retells" class="v89rlist"></div>';
}
function seg(id, opts, cur, set){
  const r = document.getElementById(id); if(!r) return;
  r.innerHTML = '';
  opts.forEach(([v, label]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label; b.setAttribute('aria-pressed', String(cur === v));
    b.onclick = () => { set(v); save(); paintV89Parent(); try{ paintHome(); }catch(e){} };
    r.appendChild(b);
  });
}
let urls = [];
async function paintRetells(){
  const box = document.getElementById('v89Retells'); if(!box) return;
  urls.forEach(u => URL.revokeObjectURL(u)); urls = [];
  let list = [];
  try{ list = await IDB.list(me.id); }catch(e){ box.innerHTML = '<p class="hint">Recordings are not available on this device.</p>'; return; }
  if(!list.length){ box.innerHTML = '<p class="hint" style="text-align:left">None yet. After her first Read &amp; prove sheet each day, she can record the story in her own words. The last 10 are kept on this tablet.</p>'; return; }
  box.innerHTML = '';
  list.forEach(r => {
    const row = document.createElement('div'); row.className = 'v89rrow';
    const when = new Date(r.t).toLocaleDateString(undefined, {weekday:'short', month:'short', day:'numeric'});
    row.innerHTML = '<span><b>' + H(r.title) + '</b><small>' + H(when) + ' · ' + (r.secs || '?') + ' sec</small></span>';
    const b = document.createElement('button'); b.type = 'button'; b.className = 'v89btn play'; b.textContent = '▶ Play';
    let a = null;
    b.onclick = () => {
      try{
        if(a && !a.paused){ a.pause(); b.textContent = '▶ Play'; return; }
        if(!a){ const u = URL.createObjectURL(r.blob); urls.push(u); a = new Audio(u); a.onended = () => { b.textContent = '▶ Play'; }; }
        a.currentTime = 0; a.play(); b.textContent = '❚❚ Pause';
      }catch(e){}
    };
    row.appendChild(b);
    box.appendChild(row);
  });
}
function paintV89Parent(){
  if(!me) return;
  let p = document.getElementById('v89Panel');
  if(!p){
    const anchor = document.getElementById('v86SndGo');
    const host = anchor ? anchor.closest('.panel') : null;
    p = document.createElement('div'); p.className = 'panel'; p.id = 'v89Panel';
    if(host) host.insertAdjacentElement('beforebegin', p);
    else { const w = document.querySelector('#parent .wrap'); if(!w) return; w.appendChild(p); }
    p.innerHTML = panelHTML();
  }
  seg('v89ReadRow', [[true, 'On'], [false, 'Off']], readOn(), v => { me.v89read = v; });
  seg('v89TogRow', [[true, 'Only with me'], [false, 'On her own too']], together(), v => { me.writeTogether = v; });
  seg('v89PaceRow', [['steady', 'Steady · 4 good days'], ['standard', 'Standard · 3']], steady() ? 'steady' : 'standard', v => { me.engPace = v; });
  const b = readBand();
  const slots = readingSlots().length;
  const note = [];
  if(!readOn()) note.push('Reading sheets are off.');
  else if(!b) note.push('Read & prove starts once she reaches 5A-6 (reading short stories). Until then, her listening-story levels build the same skill.');
  else note.push(slots ? (slots === 1 ? 'The 2nd reading sheet each day is a Read & prove story' : 'The 2nd and 4th reading sheets each day are Read & prove stories') + ' (' + ({R1:'short-vowel stories', R2:'first-grade phonics stories', R3:'second-grade stories'})[b] + ', about half true-fact texts). They count toward her daily total and never change her level.' : 'With 1 reading sheet a day there is no room for Read & prove. Set Reading sheets a day to 2 or more.');
  note.push(together() ? 'Handwriting: her own sheets use tapping and word tiles, so she never waits on you. Handwriting happens in Write together, on the home screen, 2–3 times a week.' : 'Handwriting: her sheets follow the Writing setting below, and handwritten answers wait for your check.');
  note.push(steady() ? 'Pace: a Reading & Writing level moves up after 4 good days spread over at least 4 calendar days.' : 'Pace: a Reading & Writing level moves up after 3 good days.');
  const n = document.getElementById('v89Note'); if(n) n.innerHTML = note.map(x => '<span>' + H(x) + '</span>').join('');
  paintRetells();
}
window.paintV89Parent = paintV89Parent;
const label9 = t => String(t).replace(/Reading RD-\d/g, 'Read & prove').replace(/Reading WT/g, 'Write together');
function relabel(root){
  if(!root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n; while((n = w.nextNode())){ if(/Reading (RD-\d|WT)/.test(n.nodeValue)) n.nodeValue = label9(n.nodeValue); }
}
const parent9 = paintParent;
window.paintParent = paintParent = function(){ parent9(); try{ relabel(document.getElementById('parent')); paintV89Parent(); }catch(e){ console.error('v89 parent', e); } };
const review9 = openSheetReview;
window.openSheetReview = openSheetReview = function(snap){ const r = review9(snap); try{ relabel(document.getElementById('svTitle')); }catch(e){} return r; };
const hw9 = paintHw;
window.paintHw = paintHw = function(){
  hw9();
  try{ if(together()){ const h = document.getElementById('hwHint'); if(h) h.textContent = 'Handwriting is set to "Only with me" (Reading & writing, above), so her own sheets use tapping and tiles and this setting applies to Write together only.'; } }catch(e){}
};

/* one-time: tell the old progress report and history about reading sheets — nothing else changes */
const migrate9 = migrate;
window.migrate = migrate = function(){
  migrate9();
  DB.students.forEach(s => { if(!s.v89){ s.v89 = dayKey(); } s.misses = (s.misses || []).filter(m => !(m.level === 'WT' || /^RD-/.test(String(m.level || '')))); });
};
})();

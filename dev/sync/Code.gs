/* Daily Practice — progress sync (Google Apps Script web app, runs in the parent's own Google account).

   FIRST TIME
   1. Paste this whole file into a new Apps Script project (script.google.com → New project) and save.
   2. Choose the function "setup" and press Run. Approve the permissions (it needs your Sheets and Drive).
   3. Deploy → New deployment → type "Web app" → Execute as: Me → Who has access: Anyone → Deploy.
   4. Copy the Web app link (ends in /exec) into the app: Parent → Progress sync → Save link.

   UPDATING THIS SCRIPT LATER: Deploy → Manage deployments → pencil (Edit) → Version: New version → Deploy.
   (Do NOT make a "New deployment" — that creates a different link and the app would keep sending to the old one.)

   What it does: appends each record the app sends to the sheet "Daily Practice Progress" in your Drive
   (tabs "sheets" and "levels"). It never sends data back, except level notes for one child: the weekly review
   keeps those in the Drive file "daily-practice-overrides.json", and the app asks only for its own child's notes. */
const SHEET_NAME = 'Daily Practice Progress';
const NOTES_FILE = 'daily-practice-overrides.json';
const HEAD = {
  sheets: ['received', 'date', 'kid', 'child', 'age', 'subject', 'level', 'skill', 'kind', 'score', 'total', 'seconds', 'mastered', 'missed', 'version', 'uid'],
  levels: ['received', 'date', 'kid', 'child', 'age', 'math', 'reading', 'stars', 'streak', 'version', 'uid']
};
function book_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SHEET_ID');
  if (id) { try { return SpreadsheetApp.openById(id); } catch (e) {} }
  const ss = SpreadsheetApp.create(SHEET_NAME);
  props.setProperty('SHEET_ID', ss.getId());
  tab_(ss, 'sheets'); tab_(ss, 'levels');
  const first = ss.getSheetByName('Sheet1'); if (first) ss.deleteSheet(first);
  return ss;
}
function tab_(ss, name) {
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(HEAD[name]); sh.setFrozenRows(1); }
  return sh;
}
/* Sheets treats text starting with = + - @ as a formula; keep it as plain text */
function cell_(v) {
  const s = v === undefined || v === null ? '' : String(v).slice(0, 300);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function setup() {
  const ss = book_();
  DriveApp.getRootFolder();
  Logger.log('Sheet ready: ' + ss.getUrl());
}
function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(25000)) return ContentService.createTextOutput('busy');
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const recs = (data.records || []).slice(0, 200);
    if (!recs.length) return ContentService.createTextOutput('ok');
    const ss = book_();
    ['sheets', 'levels'].forEach(function (name) {
      const mine = recs.filter(function (r) { return (r.type === 'levels' ? 'levels' : 'sheets') === name; });
      if (!mine.length) return;
      const sh = tab_(ss, name), uidCol = HEAD[name].indexOf('uid') + 1, last = sh.getLastRow();
      /* drop records already written (a resend after a lost reply) */
      const seen = {};
      if (last > 1) {
        const from = Math.max(2, last - 1500);
        sh.getRange(from, uidCol, last - from + 1, 1).getValues().forEach(function (r) { seen[r[0]] = 1; });
      }
      const rows = mine.filter(function (r) { return r.uid && !seen[r.uid] && (seen[r.uid] = 1); })
        .map(function (r) { return HEAD[name].map(function (h) { return h === 'received' ? new Date() : cell_(r[h]); }); });
      if (rows.length) sh.getRange(last + 1, 1, rows.length, HEAD[name].length).setValues(rows);
    });
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error');
  } finally { lock.releaseLock(); }
}
/* GET ?child=<id>: that child's level notes only (ids and level codes, no names or scores) */
function doGet(e) {
  const child = e && e.parameter && e.parameter.child;
  if (!child) return ContentService.createTextOutput('Daily Practice sync is running.');
  let list = [];
  try {
    const it = DriveApp.getFilesByName(NOTES_FILE);
    if (it.hasNext()) {
      const all = JSON.parse(it.next().getBlob().getDataAsString() || '[]');
      list = (Array.isArray(all) ? all : []).filter(function (o) { return o && o.child === child; })
        .map(function (o) { return {id: String(o.id), sub: o.sub, level: String(o.level), onlyIf: o.onlyIf ? String(o.onlyIf) : '', note: String(o.note || '').slice(0, 200)}; });
    }
  } catch (err) {}
  return ContentService.createTextOutput(JSON.stringify(list)).setMimeType(ContentService.MimeType.JSON);
}

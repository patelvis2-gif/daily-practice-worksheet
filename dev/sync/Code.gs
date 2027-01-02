/* Daily Practice — progress sync (Google Apps Script web app).
   Paste this whole file into a new Apps Script project, run setup once to approve it,
   then Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone) and copy the /exec link
   into the app: Parent → Progress sync. The sheet "Daily Practice Progress" is created in your Google Drive. */
const SHEET_NAME = 'Daily Practice Progress';
const HEAD = {
  sheets: ['received', 'date', 'kid', 'age', 'subject', 'level', 'skill', 'kind', 'score', 'total', 'seconds', 'mastered', 'missed', 'version'],
  levels: ['received', 'date', 'kid', 'age', 'math', 'reading', 'stars', 'streak', 'version']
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
function setup() { const ss = book_(); Logger.log('Sheet ready: ' + ss.getUrl()); }
function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    const ss = book_();
    (data.records || []).slice(0, 200).forEach(function (r) {
      const name = r.type === 'levels' ? 'levels' : 'sheets';
      const sh = tab_(ss, name);
      sh.appendRow(HEAD[name].map(function (h) { return h === 'received' ? new Date() : (r[h] === undefined ? '' : String(r[h]).slice(0, 300)); }));
    });
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error');
  } finally { lock.releaseLock(); }
}
function doGet() { return ContentService.createTextOutput('Daily Practice sync is running.'); }

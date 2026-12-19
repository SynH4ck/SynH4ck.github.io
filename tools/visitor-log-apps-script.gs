/**
 * Receiver for site-api (the Cloudflare Worker in /worker).
 *
 * Saves contact form messages (with the sender's IP) in the "Messaggi" sheet and
 * emails them to the owner of this script; saves visitor-log events in "Visite".
 * It accepts only requests that carry SECRET, which only the Worker knows.
 *
 * Setup, in the Google Sheet: Extensions > Apps Script, paste this file, save,
 * run setup() once and allow it; then Deploy > New deployment > Web app,
 * "Execute as: Me", "Who has access: Anyone". setup() prints the secret to copy
 * into the Worker (SHEET_SECRET). The web app URL goes into the Worker (SHEET_URL).
 */
const RETENTION_DAYS = 365;
const SHEETS = {
  contact: { name: 'Messaggi', cols: ['time', 'ip', 'org', 'asn', 'city', 'region', 'country', 'lang', 'name', 'email', 'message', 'user_agent'] },
  visit: { name: 'Visite', cols: ['time', 'event', 'page', 'lang', 'ip', 'org', 'asn', 'city', 'region', 'country', 'colo', 'ip_timezone', 'timezone', 'fingerprint', 'visits', 'visit_id', 'referrer', 'user_agent', 'platform', 'languages', 'screen', 'viewport', 'pixel_ratio', 'extra'] }
};

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '';
    if (raw.length > 20000) return reply('denied');
    const data = JSON.parse(raw);
    if (!data || !sameSecret(data.secret)) return reply('denied');
    const spec = SHEETS[data.type];
    if (!spec || typeof data.row !== 'object' || !data.row) return reply('denied');

    const row = spec.cols.map(function (k) { return clean(data.row[k]); });
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try { sheet(spec).appendRow(row); } finally { lock.releaseLock(); }

    if (data.type === 'contact') notify(data.row);
    return reply('ok');
  } catch (err) {
    return reply('error');
  }
}

function doGet() { return reply('denied'); }

function notify(r) {
  const email = String(r.email || '');
  const validReply = email.length <= 254 && /^[^\s@<>()",;:\\]+@[^\s@<>()",;:\\]+\.[^\s@<>()",;:\\]+$/.test(email);
  const name = String(r.name || '').replace(/[\r\n]+/g, ' ').slice(0, 100);
  const body =
    'Nuovo messaggio dal sito\n\n' +
    'Nome: ' + name + '\n' +
    'Email: ' + email + '\n' +
    'IP: ' + r.ip + ' (' + [r.org, r.city, r.country].filter(String).join(', ') + ')\n' +
    'Lingua: ' + (r.lang || '') + '\n' +
    'Ora: ' + r.time + '\n\n' +
    String(r.message || '');
  const opts = { name: 'Sito synh4ck.github.io', noReply: false };
  if (validReply) opts.replyTo = email;
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Messaggio dal sito: ' + name, body, opts);
}

// Constant-time comparison with the stored secret
function sameSecret(given) {
  const secret = PropertiesService.getScriptProperties().getProperty('SECRET') || '';
  if (typeof given !== 'string' || !secret || given.length !== secret.length) return false;
  let diff = 0;
  for (let i = 0; i < secret.length; i++) diff |= secret.charCodeAt(i) ^ given.charCodeAt(i);
  return diff === 0;
}

// Text only, at most 5000 characters, and never something the spreadsheet would run as a formula
function clean(v) {
  if (v === undefined || v === null) return '';
  let s = String(v).slice(0, 5000);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function sheet(spec) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(spec.name);
  if (!sh) {
    sh = ss.insertSheet(spec.name);
    sh.appendRow(spec.cols);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, spec.cols.length).setFontWeight('bold');
  }
  return sh;
}

function reply(text) {
  return ContentService.createTextOutput(text).setMimeType(ContentService.MimeType.TEXT);
}

// Deletes rows older than RETENTION_DAYS (runs every day, see setup)
function purgeOld() {
  const limit = Date.now() - RETENTION_DAYS * 24 * 3600 * 1000;
  Object.keys(SHEETS).forEach(function (k) {
    const sh = sheet(SHEETS[k]);
    const last = sh.getLastRow();
    if (last < 2) return;
    const times = sh.getRange(2, 1, last - 1, 1).getValues();
    let n = 0;
    while (n < times.length && new Date(times[n][0]).getTime() < limit) n++;
    if (n > 0) sh.deleteRows(2, n);
  });
}

// Run once by hand: sheets, daily clean-up, and the secret to copy into the Worker
function setup() {
  Object.keys(SHEETS).forEach(function (k) { sheet(SHEETS[k]); });
  const first = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Sheet1') || SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Foglio1');
  if (first && first.getLastRow() === 0 && SpreadsheetApp.getActiveSpreadsheet().getSheets().length > 1) SpreadsheetApp.getActiveSpreadsheet().deleteSheet(first);

  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'purgeOld') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('purgeOld').timeBased().everyDays(1).atHour(3).create();

  const props = PropertiesService.getScriptProperties();
  let secret = props.getProperty('SECRET');
  if (!secret) {
    secret = Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,
      Utilities.getUuid() + Utilities.getUuid() + Date.now())).replace(/=+$/, '');
    props.setProperty('SECRET', secret);
  }
  Logger.log('SHEET_SECRET da copiare nel Worker: ' + secret);
}

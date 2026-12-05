/**
 * කණ්ඩලම අලි Alert — Google Apps Script backend (v2)
 * SWAG Solutions
 *
 * Setup:
 *  1. New Google Sheet → Extensions → Apps Script.
 *  2. Paste this as Code.gs. Add HTML file named exactly "Index" and paste Index.html.
 *  3. Project Settings → Script properties:
 *       TG_TOKEN    = bot token from @BotFather
 *       TG_CHAT_ID  = channel id (e.g. @kandalama_ali_alert  or  -100xxxxxxxxxx)
 *       APP_URL     = https://swagsolutions.lk/ali/  (the "Map" button in Telegram)
 *     Add the bot to the channel as an Admin (with "Post messages").
 *  4. Run testTelegram() once from the editor (approve permissions) → check the channel.
 *  5. Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone.
 *
 * Admin: to hide a fake report, change its Status cell in the sheet to "hidden".
 */

const CFG = {
  SHEET: 'Reports',
  EXPIRE_H: 1.5,        // hours after last "seen" before a report disappears (keep in sync with EXPIRE_MS in the app)
  SCAN: 500,            // only scan latest N rows
  RATE_SEC: 120,        // one new report per device per 2 minutes
  CACHE_SEC: 20,        // active list cache — keeps it fast with many users
  BOUNDS: { latMin: 5.8, latMax: 10.0, lngMin: 79.4, lngMax: 82.0 },
  // Geofence: reports only allowed within RADIUS_KM of the village centre
  CENTER: { lat: 7.8735, lng: 80.6950 },   // කණ්ඩලම — same as HOME_CENTER in the app
  RADIUS_KM: 10
};

function distKm_(lat1, lng1, lat2, lng2) {
  const r = Math.PI / 180;
  const dLat = (lat2 - lat1) * r, dLng = (lng2 - lng1) * r;
  const h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

const COLS = ['ID', 'Time', 'LastSeen', 'Lat', 'Lng', 'Accuracy', 'Count', 'Type',
              'Note', 'Name', 'Device', 'Status', 'Confirms', 'TgMsgId', 'ClosedBy'];
const C = {};
COLS.forEach(function (c, i) { C[c] = i; });

const TYPES = {
  road:   '🛣️ පාර හරස් කරනවා',
  crop:   '🌾 වගාවට ඇවිත්',
  home:   '🏠 ගෙදරක් ළඟ',
  forest: '🌳 කැලේ අද්දර',
  other:  ''
};

// ---------------------------------------------------------------- web app

/** JSON API for the app at swagsolutions.lk/ali (GET = read). Without ?action it still serves the old Index page. */
function doGet(e) {
  const action = e && e.parameter && e.parameter.action;
  if (action === 'list') {
    return json_(function () { return getActiveReports(e.parameter.token); });
  }
  if (action) return json_(function () { throw new Error('Unknown action'); });
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('කණ්ඩලම අලි Alert')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** JSON API writes. Body is text/plain JSON: { action: 'submit'|'remove'|'confirm', data: {...} } */
function doPost(e) {
  return json_(function () {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const d = body.data || {};
    switch (body.action) {
      case 'submit':  return submitReport(d);
      case 'remove':  return removeReport(d.id, d.token);
      case 'confirm': return confirmReport(d.id, d.token, d.name);
      default: throw new Error('Unknown action');
    }
  });
}

function json_(fn) {
  let out;
  try { out = { ok: true, data: fn() }; }
  catch (err) { out = { ok: false, error: String(err && err.message || err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

// ---------------------------------------------------------------- helpers

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(CFG.SHEET);
  if (!sh) {
    sh = ss.insertSheet(CFG.SHEET);
    sh.appendRow(COLS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function hash_(token) {
  const d = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(token));
  return Utilities.base64EncodeWebSafe(d).slice(0, 22);
}

// trim, limit length, and stop "=FORMULA" injection into the sheet
function clean_(s, max) {
  s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function unq_(s) { return String(s == null ? '' : s).replace(/^'/, ''); }

function checkToken_(token) {
  token = String(token || '');
  if (token.length < 10 || token.length > 64) throw new Error('Device token වැරදියි. Page එක refresh කරන්න.');
  return token;
}

function countLabel_(n) {
  n = Number(n) || 1;
  return n >= 10 ? '🐘🐘🐘 අලි රංචුවක්' : n > 1 ? '🐘🐘 අලි 2–5ක්' : '🐘 තනි අලියෙක්';
}

function findRow_(id) {
  const sh = sheet_();
  const cell = sh.getRange(1, 1, sh.getLastRow(), 1)
    .createTextFinder(String(id)).matchEntireCell(true).findNext();
  if (!cell) throw new Error('Report එක හොයාගන්න බැහැ (දැනටමත් ඉවත් කරලා වෙන්න ඇති).');
  return cell.getRow();
}

function invalidate_() { CacheService.getScriptCache().remove('active'); }

// ---------------------------------------------------------------- reads

function readActive_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('active');
  if (hit) return JSON.parse(hit);

  const sh = sheet_();
  const last = sh.getLastRow();
  const list = [];
  if (last >= 2) {
    const start = Math.max(2, last - CFG.SCAN + 1);
    const rows = sh.getRange(start, 1, last - start + 1, COLS.length).getValues();
    const cutoff = Date.now() - CFG.EXPIRE_H * 3600 * 1000;
    rows.forEach(function (r) {
      const status = String(r[C.Status] || 'active').toLowerCase().trim();
      if (status !== 'active') return;
      const t = r[C.Time] instanceof Date ? r[C.Time].getTime() : 0;
      const seen = r[C.LastSeen] instanceof Date ? r[C.LastSeen].getTime() : t;
      if (!t || seen < cutoff) return;
      list.push({
        id: String(r[C.ID]), t: t, seen: seen,
        lat: Number(r[C.Lat]), lng: Number(r[C.Lng]),
        count: Number(r[C.Count]) || 1, type: String(r[C.Type] || 'other'),
        note: unq_(r[C.Note]), name: unq_(r[C.Name]),
        dev: String(r[C.Device]), confirms: Number(r[C.Confirms]) || 0
      });
    });
  }
  try { cache.put('active', JSON.stringify(list), CFG.CACHE_SEC); } catch (e) { /* too big — skip cache */ }
  return list;
}

/** Public list for the page. Device hashes never leave the server; only a "mine" flag. */
function getActiveReports(token) {
  const h = token ? hash_(token) : '';
  return readActive_()
    .map(function (r) {
      return { id: r.id, t: r.t, seen: r.seen, lat: r.lat, lng: r.lng, count: r.count,
               type: r.type, note: r.note, name: r.name, confirms: r.confirms,
               mine: !!h && r.dev === h };
    })
    .sort(function (a, b) { return b.t - a.t; });
}

// ---------------------------------------------------------------- writes

function submitReport(r) {
  r = r || {};
  const token = checkToken_(r.token);
  const lat = Number(r.lat), lng = Number(r.lng);
  const B = CFG.BOUNDS;
  if (!isFinite(lat) || !isFinite(lng) || lat < B.latMin || lat > B.latMax || lng < B.lngMin || lng > B.lngMax) {
    throw new Error('Location එක වැරදියි.');
  }
  if (distKm_(CFG.CENTER.lat, CFG.CENTER.lng, lat, lng) > CFG.RADIUS_KM) {
    throw new Error('මේ සේවාව කණ්ඩලම ප්‍රදේශයට විතරයි (කි.මී. ' + CFG.RADIUS_KM + ' ඇතුළත). Pin එක ගම ඇතුළට දාන්න.');
  }
  const name = clean_(r.name, 40);
  if (!name) throw new Error('ඔයාගේ නම දාන්න.');
  const count = [1, 3, 10].indexOf(Number(r.count)) >= 0 ? Number(r.count) : 1;
  const type = TYPES.hasOwnProperty(r.type) ? r.type : 'other';
  const note = clean_(r.note, 200);
  const acc = Math.round(Number(r.accuracy) || 0);
  const dev = hash_(token);

  const cache = CacheService.getScriptCache();
  if (cache.get('rl_' + dev)) throw new Error('විනාඩි 2කට එක report එකයි. පොඩ්ඩක් ඉඳලා ආයෙ try කරන්න.');

  const id = Utilities.getUuid();
  const now = new Date();
  const sh = sheet_();
  let row;
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sh.appendRow([id, now, now, lat, lng, acc, count, type, note, name, dev, 'active', 0, '', '']);
    row = sh.getLastRow();
  } finally {
    lock.releaseLock();
  }
  cache.put('rl_' + dev, '1', CFG.RATE_SEC);
  invalidate_();

  const msgId = tgVenue_(lat, lng, count, type, note, name, now);
  if (msgId) sh.getRange(row, C.TgMsgId + 1).setValue(msgId);

  return getActiveReports(token);
}

/** Reporter removes their own report early ("elephant has gone"). */
function removeReport(id, token) {
  token = checkToken_(token);
  const sh = sheet_();
  const row = findRow_(id);
  const v = sh.getRange(row, 1, 1, COLS.length).getValues()[0];
  if (String(v[C.Device]) !== hash_(token)) throw new Error('ඔයා දාපු report එක විතරයි ඉවත් කරන්න පුළුවන්.');
  if (String(v[C.Status]) !== 'active') return getActiveReports(token);

  sh.getRange(row, C.Status + 1).setValue('removed');
  sh.getRange(row, C.ClosedBy + 1).setValue(new Date());
  invalidate_();
  tgReply_(v[C.TgMsgId], '✅ අලියා දැන් එතන නැහැ — report එක ඉවත් කළා (' + unq_(v[C.Name]) + ')');
  return getActiveReports(token);
}

/** Anyone can confirm the elephant is still there — refreshes the 3h timer. */
function confirmReport(id, token, name) {
  token = checkToken_(token);
  name = clean_(name, 40);
  const cache = CacheService.getScriptCache();
  const key = 'cf_' + hash_(token) + '_' + String(id).slice(0, 36);
  if (cache.get(key)) throw new Error('මේක ඔයා දැනටමත් තහවුරු කළා.');

  const sh = sheet_();
  const row = findRow_(id);
  const v = sh.getRange(row, 1, 1, COLS.length).getValues()[0];
  if (String(v[C.Status]) !== 'active') throw new Error('මේ report එක දැනටමත් ඉවත් කරලා.');

  sh.getRange(row, C.LastSeen + 1).setValue(new Date());
  sh.getRange(row, C.Confirms + 1).setValue((Number(v[C.Confirms]) || 0) + 1);
  cache.put(key, '1', 600);
  invalidate_();
  tgReply_(v[C.TgMsgId], '👀 තවම එතන ඉන්නවා' + (name ? ' — ' + unq_(name) + ' තහවුරු කළා' : ''));
  return getActiveReports(token);
}

// ---------------------------------------------------------------- Telegram

function tg_(method, payload) {
  const p = PropertiesService.getScriptProperties();
  const token = p.getProperty('TG_TOKEN');
  if (!token || !p.getProperty('TG_CHAT_ID')) return null;
  try {
    const res = UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/' + method, {
      method: 'post', contentType: 'application/json',
      payload: JSON.stringify(payload), muteHttpExceptions: true
    });
    const json = JSON.parse(res.getContentText());
    if (!json.ok) console.error('Telegram ' + method + ': ' + res.getContentText());
    return json.ok ? json.result : null;
  } catch (e) {
    console.error('Telegram ' + method + ' failed: ' + e);
    return null;
  }
}

function appUrl_() {
  const p = PropertiesService.getScriptProperties().getProperty('APP_URL');
  if (p) return p;
  try { return ScriptApp.getService().getUrl() || ''; } catch (e) { return ''; }
}

/** Sends a map pin (venue) with title + reporter name. Returns message_id. */
function tgVenue_(lat, lng, count, type, note, name, when) {
  const chat = PropertiesService.getScriptProperties().getProperty('TG_CHAT_ID');
  const time = Utilities.formatDate(when, 'Asia/Colombo', 'hh:mm a');
  const title = countLabel_(count) + (TYPES[type] ? ' — ' + TYPES[type] : '');
  const address = '👤 ' + unq_(name) + '  •  🕒 ' + time + (note ? '  •  ' + unq_(note) : '');
  const payload = { chat_id: chat, latitude: lat, longitude: lng, title: title, address: address };
  const url = appUrl_();
  if (/^https:\/\//.test(url)) {
    payload.reply_markup = { inline_keyboard: [[{ text: '🗺️ App එකේ map එක බලන්න', url: url }]] };
  }
  const res = tg_('sendVenue', payload);
  return res ? res.message_id : null;
}

function tgReply_(msgId, text) {
  if (!msgId) return;
  const chat = PropertiesService.getScriptProperties().getProperty('TG_CHAT_ID');
  tg_('sendMessage', {
    chat_id: chat, text: text,
    reply_parameters: { message_id: Number(msgId), allow_sending_without_reply: true }
  });
}

/** Run once from the editor to check the bot can post to the channel. */
function testTelegram() {
  const res = tgVenue_(7.8735, 80.6950, 1, 'other', 'Test message — system එක වැඩ', 'SWAG Solutions', new Date());
  Logger.log(res ? '✅ Telegram OK, message_id ' + res : '❌ Failed — check TG_TOKEN, TG_CHAT_ID and that the bot is a channel admin');
}

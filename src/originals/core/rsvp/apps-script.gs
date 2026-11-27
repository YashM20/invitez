/**
 * RSVP sink for the original templates: a Google Apps Script web app bound to the couple's own
 * Google Sheet. Setup steps are in ./README.md.
 *
 * The invite POSTs a JSON body as `text/plain` (a CORS "simple request", so no preflight) and reads
 * the JSON answer `{ ok: true }` or `{ ok: false, error }` after Apps Script's 302 redirect.
 *
 * Sheets (created on first use):
 *   Responses  one row per (guest, event), upserted: a guest who answers again replaces their rows
 *   History    every submission, append-only, raw JSON
 *   Summary    per-event totals (attending headcount and meals), rebuilt on every submission
 */

var SLUG = ""; // optional: set to the couple's slug to reject posts for any other invite
var MIN_ELAPSED_MS = 2000; // time trap: bots submit instantly
var MAX_PARTY = 12;
var MEALS = ["veg", "jain", "halal", "vegan", "none"];

var RESPONSE_HEADERS = [
  "key",
  "updatedAtUtc",
  "guestId",
  "name",
  "phone",
  "eventId",
  "attending",
  "count",
  "meal",
  "note",
  "lang",
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var sub = parseSubmission_(e);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    sheet_(ss, "History", ["receivedAtUtc", "json"]).appendRow([
      new Date().toISOString(),
      JSON.stringify(sub),
    ]);
    upsertResponses_(sheet_(ss, "Responses", RESPONSE_HEADERS), sub);
    rebuildSummary_(ss);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    lock.releaseLock();
  }
}

/** Health check: open the web-app URL in a browser. */
function doGet() {
  return json_({ ok: true, service: "invite-rsvp" });
}

function parseSubmission_(e) {
  if (!e || !e.postData || !e.postData.contents) throw new Error("empty body");
  var sub = JSON.parse(e.postData.contents);
  if (sub.hp) throw new Error("rejected");
  if (typeof sub.elapsedMs !== "number" || sub.elapsedMs < MIN_ELAPSED_MS)
    throw new Error("too fast");
  if (SLUG && sub.slug !== SLUG) throw new Error("wrong invite");
  if (typeof sub.name !== "string" || sub.name.trim().length < 2 || sub.name.length > 80) {
    throw new Error("bad name");
  }
  if (!Array.isArray(sub.responses) || sub.responses.length === 0 || sub.responses.length > 20) {
    throw new Error("no responses");
  }
  sub.responses.forEach(function (r) {
    if (typeof r.eventId !== "string" || !/^[a-z0-9-]{1,40}$/.test(r.eventId))
      throw new Error("bad event");
    if (typeof r.attending !== "boolean") throw new Error("bad attending");
    if (typeof r.count !== "number" || r.count < 0 || r.count > MAX_PARTY)
      throw new Error("bad count");
    if (MEALS.indexOf(r.meal) === -1) throw new Error("bad meal");
  });
  return sub;
}

function upsertResponses_(sheet, sub) {
  var guestKey = sub.guestId ? "g:" + sub.guestId : "n:" + sub.name.trim().toLowerCase();
  var data = sheet.getDataRange().getValues();
  // Delete this guest's previous rows (bottom-up so indices stay valid).
  for (var i = data.length - 1; i >= 1; i--) {
    if (String(data[i][0]).indexOf(guestKey + "|") === 0) sheet.deleteRow(i + 1);
  }
  var now = new Date().toISOString();
  var rows = sub.responses.map(function (r) {
    return [
      guestKey + "|" + r.eventId,
      now,
      sub.guestId || "",
      safe_(sub.name),
      safe_(sub.phone || ""),
      r.eventId,
      r.attending ? "yes" : "no",
      r.count,
      r.meal,
      safe_(sub.note || ""),
      sub.lang || "",
    ];
  });
  sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, RESPONSE_HEADERS.length).setValues(rows);
}

function rebuildSummary_(ss) {
  var responses = sheet_(ss, "Responses", RESPONSE_HEADERS).getDataRange().getValues();
  var totals = {};
  for (var i = 1; i < responses.length; i++) {
    var row = responses[i];
    var id = row[5];
    if (!totals[id])
      totals[id] = { yes: 0, no: 0, heads: 0, veg: 0, jain: 0, halal: 0, vegan: 0, none: 0 };
    var t = totals[id];
    if (row[6] === "yes") {
      t.yes += 1;
      t.heads += Number(row[7]) || 0;
      t[row[8]] = (t[row[8]] || 0) + (Number(row[7]) || 0);
    } else {
      t.no += 1;
    }
  }
  var summary = sheet_(ss, "Summary", [
    "eventId",
    "households yes",
    "households no",
    "headcount",
    "veg",
    "jain",
    "halal",
    "vegan",
    "none",
  ]);
  summary.getRange(2, 1, Math.max(summary.getLastRow(), 2), 9).clearContent();
  var out = Object.keys(totals).map(function (id) {
    var t = totals[id];
    return [id, t.yes, t.no, t.heads, t.veg, t.jain, t.halal, t.vegan, t.none];
  });
  if (out.length) summary.getRange(2, 1, out.length, 9).setValues(out);
}

function sheet_(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Stops spreadsheet formula injection (=, +, -, @ at the start of a cell). */
function safe_(value) {
  var s = String(value).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

/**
 * Zel Auto Rescue: saves every website request as a row in a Google Sheet.
 *
 * SETUP (one time, about 5 minutes):
 *  1. Create a new Google Sheet (e.g. "Zel Requests").
 *  2. In the Sheet: Extensions > Apps Script. Delete what's there, paste this whole file, click Save.
 *  3. Click Deploy > New deployment > gear icon > Web app.
 *       Execute as: Me      Who has access: Anyone
 *     Click Deploy, allow access, and copy the Web app URL (ends in /exec).
 *  4. Paste that URL into REQUEST_LOG_URL in index.html.
 *
 * After editing this script later: Deploy > Manage deployments > edit (pencil) > Version: New version > Deploy.
 * The URL stays the same.
 *
 * The website sends:
 *   event "request"  -> a new row
 *   event "sent"     -> customer tapped Send via WhatsApp/Text (fills "Send tapped")
 * "Came from" says "Google ad" when the customer arrived by clicking an ad (blank = not from an ad, or unknown).
 * Fill in "Status" yourself (e.g. Approved, Paid, Dispatched, Done, Declined).
 * Always check Square for the reservation payment before dispatching.
 *
 * @OnlyCurrentDoc  (limits this script to this one spreadsheet)
 */

const HEADERS = ["Received", "Ref", "Name", "Phone", "Service", "Vehicle", "Location", "Map",
                 "Details", "Send tapped", "Status", "Came from"];
const MAX = 2000; // longest text kept per field

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const sheet = getSheet_();
    const ref = clean_(d.ref);
    if (!/^ZEL-\d{6}$/.test(ref)) return reply_("bad ref");
    const now = new Date();

    if (d.event === "request") {
      sheet.appendRow([now, ref, clean_(d.name), clean_(d.phone), clean_(d.service), clean_(d.vehicle),
                       clean_(d.location), clean_(d.map), clean_(d.details), "", "New",
                       d.source === "Google ad" ? "Google ad" : ""]);
      return reply_("ok");
    }
    const row = findRow_(sheet, ref);
    if (!row) return reply_("unknown ref");
    if (d.event === "sent") sheet.getRange(row, 10).setValue(now + " (" + clean_(d.via) + ")");
    return reply_("ok");
  } catch (err) {
    return reply_("error");
  } finally {
    lock.releaseLock();
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("Requests") || ss.insertSheet("Requests");
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

function findRow_(sheet, ref) {
  const last = sheet.getLastRow();
  if (last < 2) return 0;
  const refs = sheet.getRange(2, 2, last - 1, 1).getValues();
  for (let i = refs.length - 1; i >= 0; i--) if (refs[i][0] === ref) return i + 2;
  return 0;
}

// Plain text only; a leading = + - @ is neutralised so nothing typed into the form runs as a formula.
function clean_(v) {
  let s = String(v == null ? "" : v).slice(0, MAX);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function reply_(msg) {
  return ContentService.createTextOutput(msg);
}

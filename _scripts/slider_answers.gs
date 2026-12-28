// Saves the answers from the cat/dog slider (_includes/research/morph.liquid) in a Google Sheet.
// This runs on Google, not on the site. Setup:
//   1. Make a new Google Sheet, open Extensions > Apps Script, and paste this file in.
//   2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
//   3. Copy the web app URL (it ends in /exec) into "answers_url" at the top of morph.liquid.
// Each row is the time and the point, 1 to 99. Delete a row to remove that answer.
// ponytail: anyone who finds the URL can post fake answers; add a rate limit if that happens.

const sheet = () => SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

function doPost(e) {
  const point = Number(e.postData.contents);
  if (Number.isInteger(point) && point >= 1 && point <= 99) sheet().appendRow([new Date(), point]);
  return doGet();
}

// All points so far, without the times
function doGet() {
  const rows = sheet().getLastRow();
  const points = rows ? sheet().getRange(1, 2, rows, 1).getValues().flat().filter(Number.isInteger) : [];
  return ContentService.createTextOutput(JSON.stringify(points)).setMimeType(ContentService.MimeType.JSON);
}

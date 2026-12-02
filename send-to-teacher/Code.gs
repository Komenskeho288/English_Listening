/* =====================================================================
   SEND TO TEACHER: one script for BOTH websites, English Reading and
   English Listening. It receives students' results and written work
   and saves them in this Google Sheet, in Drive and/or by email.
   Every email and file says which website the work came from.

   Reading:   writing → one tab per class (7.A, 8.B …); scores → "Scores"
              tab, with a "Summary" tab.
   Listening: dictations → one tab per class ("Listening 7.A" …);
              scores → "Listening scores" tab, with a "Listening summary".

   Paste this whole file into Extensions → Apps Script of your Sheet,
   replacing what is there. Then Deploy → Manage deployments → ✏️ →
   Version: New version → Deploy. The web app address stays the same.
   ===================================================================== */

// YOUR teacher code: the same code as in teachers.js on the websites.
// Work sent with another code is ignored, so you only get your own students' work.
const TEACHER_CODE = "VAN";

// WHAT HAPPENS TO EACH PIECE OF WORK (for you and for the colleagues below):
// SAVE_TO_DRIVE: a Google Doc (you can write comments in it) and a PDF are saved in a Drive folder,
//   "English Reading – student work (CODE)" or "English Listening – student work (CODE)",
//   with one subfolder per class.
// SEND_EMAIL: the same work also arrives by email, as a PDF and a Word file.
const SAVE_TO_DRIVE = true;
const SEND_EMAIL = true;          // emails to you
const EMAIL_COLLEAGUES = true;    // colleagues get a PDF and a Word file by email
const COLLEAGUE_FOLDERS = false;  // true = also a Drive folder shared with each colleague

// true = one tab per class (7.A, 8.B ...). false = everything in one tab.
const ONE_TAB_PER_CLASS = true;

// COLLEAGUES (optional): their students' work arrives in their inbox as a PDF and a Word file.
// They need no Sheet, no script and no shared folder.
// Add one line per colleague: "CODE": "their school email". Give them a line in teachers.js
// (on each website) with the same code and YOUR web app address as sendTo. Their email address
// stays here, never on the websites. Emails are sent from your account.
const EMAIL_TEACHERS = {
  // "NOV": "novakova@example.cz",
};

// true = you also keep a copy of everything sent to these colleagues (tab "Sent to colleagues").
const KEEP_COPY = true;

/* ---------- The two websites ---------- */
// Each website sends site=reading or site=listening (older reading pages send nothing = reading).
const SITES = {
  reading: {
    label: "English Reading",
    parts: [["quiz", "Reading questions"], ["vocab", "Vocabulary matching"], ["gaps", "Gap fill"]],
    scoresTab: "Scores", summaryTab: "Summary", colleaguesTab: "Sent to colleagues",
    scoreHead: ["Questions", "Words", "Gaps"], writingHead: "Student's writing", writingWord: "writing",
    classTab: cls => cls, folderKey: code => "folder_" + code,
  },
  listening: {
    label: "English Listening",
    parts: [["quiz", "Quiz"], ["finish", "Finish the sentence"], ["dict", "Full dictation (words)"]],
    scoresTab: "Listening scores", summaryTab: "Listening summary", colleaguesTab: "Listening – sent to colleagues",
    scoreHead: ["Quiz", "Sentences", "Dictation"], writingHead: "Student's dictation", writingWord: "written work",
    classTab: cls => "Listening " + cls, folderKey: code => "folder_listening_" + code,
  },
};
const siteOf = p => SITES[String((p && p.site) || "").toLowerCase()] || SITES.reading;

function doPost(e) {
  const p = (e && e.parameter) || {};
  const S = siteOf(p);
  const clean = (s, max) => {
    let t = String(s || "").trim().slice(0, max);
    if (/^[=+\-@]/.test(t)) t = "'" + t; // stops text being read as a formula
    return t;
  };
  const name = clean(p.name, 60), cls = clean(p.cls, 20).toUpperCase();
  const title = clean(p.title, 120), level = clean(p.level, 5), text = clean(p.text, 10000);
  const code = String(p.code || "").trim().toUpperCase();
  let account = "";
  try { account = Session.getActiveUser().getEmail(); } catch (err) {}
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const colleague = Object.keys(EMAIL_TEACHERS).find(k => k.toUpperCase() === code);
  if (colleague) return sendPdf(ss, S, p, EMAIL_TEACHERS[colleague], colleague.toUpperCase(), name, cls, title, level, text, account);
  if (code !== TEACHER_CODE.toUpperCase())
    return page("Wrong teacher code", "Check the teacher code with your teacher and try again.");

  if (p.kind === "scores") return saveScores(ss, S, p, name, cls, title, level, account);

  if (!text) return page("Nothing was sent", "Your text was empty. Go back, write your text and try again.");

  const tabName = ONE_TAB_PER_CLASS && cls ? S.classTab(cls).replace(/[\[\]\*\?\/\\:]/g, "-") : (S === SITES.reading ? "Writing" : "Listening");
  let sh = ss.getSheetByName(tabName);
  if (!sh) {
    sh = ss.insertSheet(tabName);
    sh.appendRow(["Date", "Name", "Class", "School account", "Text", "Level", "Words", S.writingHead, "Mark / comment"]);
    sh.setFrozenRows(1);
    sh.getRange("A1:I1").setFontWeight("bold");
    sh.setColumnWidth(8, 500);
  }
  const words = (text.match(/[A-Za-zÀ-ž0-9'’-]+/g) || []).length;
  sh.appendRow([new Date(), name, cls, account, title, level, words, text, ""]);
  sh.getRange(sh.getLastRow(), 8).setWrap(true);

  if (SAVE_TO_DRIVE || SEND_EMAIL) { try { mailFiles(S, Session.getEffectiveUser().getEmail(), "", TEACHER_CODE, p, name, cls, title, level, text, account, ""); } catch (err) {} }
  return page("Thank you, " + (name || "student") + "!", "Your " + (S === SITES.reading ? "text" : "work") + " was sent to your teacher. You can close this tab now.");
}

// Scores: one row per send. "Try" counts how often this student has sent this text and level.
function saveScores(ss, S, p, name, cls, title, level, account) {
  const r = results(S, p);
  if (!r.parts.some(Boolean)) return page("Nothing was sent", "Do at least one task first, then send your results.");
  let sh = ss.getSheetByName(S.scoresTab);
  if (!sh) {
    sh = ss.insertSheet(S.scoresTab, 0);
    sh.appendRow(["Date", "Name", "Class", "School account", "Text", "Level", "Try"].concat(S.scoreHead, ["Total", "Total %", S === SITES.reading ? "Writing (words)" : "Dictation (words typed)"]));
    sh.setFrozenRows(1); sh.getRange("A1:M1").setFontWeight("bold");
    makeSummary(ss, S);
  }
  const key = (name + "|" + cls + "|" + title + "|" + level).toLowerCase();
  const rows = sh.getLastRow() > 1 ? sh.getRange(2, 2, sh.getLastRow() - 1, 5).getValues() : [];
  const tries = rows.filter(x => (x[0] + "|" + x[1] + "|" + x[3] + "|" + x[4]).toLowerCase() === key).length + 1;
  sh.appendRow([new Date(), name, cls, account, title, level, tries].concat(r.parts.map(show), [r.sheetTotal, r.pct === "" ? "" : r.pct, Number(p.writingWords) || ""]));
  if (SAVE_TO_DRIVE || SEND_EMAIL) { try { mailFiles(S, Session.getEffectiveUser().getEmail(), "", TEACHER_CODE, p, name, cls, title, level, "", account, tries); } catch (err) {} }
  return page("Thank you, " + (name || "student") + "!", "Your results (" + r.totalText + ") were sent to your teacher. You can close this tab now.");
}

const show = x => x ? x[0] + "/" + x[1] : "";

// For colleagues: their students' work arrives as a PDF and a Word file by email. Nothing to set up on their side.
function sendPdf(ss, S, p, email, code, name, cls, title, level, text, account) {
  const writing = p.kind === "writing";
  const r = results(S, p);
  if (writing && !text) return page("Nothing was sent", "Your text was empty. Go back, write your text and try again.");
  if (!writing && !r.parts.some(Boolean)) return page("Nothing was sent", "Do at least one task first, then send your results.");
  let tries = "";
  if (KEEP_COPY) {
    let sh = ss.getSheetByName(S.colleaguesTab);
    if (!sh) {
      sh = ss.insertSheet(S.colleaguesTab);
      sh.appendRow(["Date", "Teacher", "Name", "Class", "School account", "Text", "Level", "Sent"].concat(S.scoreHead, ["Total", S.writingHead]));
      sh.setFrozenRows(1); sh.getRange("A1:M1").setFontWeight("bold");
    }
    const kind = writing ? S.writingWord : "results";
    const key = [code, name, cls, title, level, kind].join("|").toLowerCase();
    const rows = sh.getLastRow() > 1 ? sh.getRange(2, 2, sh.getLastRow() - 1, 7).getValues() : [];
    tries = rows.filter(x => [x[0], x[1], x[2], x[4], x[5], x[6]].join("|").toLowerCase() === key).length + 1;
    sh.appendRow([new Date(), code, name, cls, account, title, level, kind].concat(r.parts.map(show), [r.sheetTotal, writing ? text : ""]));
  }
  try {
    mailFiles(S, email, email, code, p, name, cls, title, level, text, account, tries);
  } catch (err) {
    return page("Not sent", "Something went wrong. Please tell your teacher, and try again later.");
  }
  return page("Thank you, " + (name || "student") + "!", (writing ? "Your " + S.writingWord + " and results were" : "Your results (" + r.totalText + ") were") + " sent to your teacher. You can close this tab now.");
}

// Reading: total = all points added up. Listening: total % = the average of the tasks' %,
// so a long dictation doesn't outweigh the quiz.
function results(S, p) {
  const part = s => { const m = /^(\d+)\/(\d+)$/.exec(String(s || "").trim()); return m && +m[2] ? [+m[1], +m[2]] : null; };
  const parts = S.parts.map(x => part(p[x[0]]));
  const got = parts.reduce((a, x) => a + (x ? x[0] : 0), 0), max = parts.reduce((a, x) => a + (x ? x[1] : 0), 0);
  const done = parts.filter(Boolean);
  let pct = "", totalText = "", sheetTotal = "";
  if (S === SITES.reading) { pct = max ? Math.round(got / max * 100) : ""; totalText = max ? got + " of " + max : ""; sheetTotal = max ? got + "/" + max : ""; }
  else if (done.length) { pct = Math.round(done.reduce((a, x) => a + x[0] / x[1], 0) / done.length * 100); totalText = pct + " %"; sheetTotal = pct + " %"; }
  return { parts, got, max, pct, totalText, sheetTotal };
}

// Makes a short Google Doc with the work, then saves it (plus a PDF) in Drive and/or emails it as PDF + Word.
// shareWith: a colleague's email; their Drive folder is shared with them the first time.
function mailFiles(S, email, shareWith, code, p, name, cls, title, level, text, account, tries) {
  const writing = p.kind === "writing", r = results(S, p);
  const words = (text.match(/[A-Za-zÀ-ž0-9'’-]+/g) || []).length;
  const when = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "d. M. yyyy, H:mm");
  const file = ((name || "Student") + ", " + cls + ", " + title + " " + level + (writing ? " (" + S.writingWord + ")" : " (results)")).replace(/[\\/:*?"<>|]/g, "-");

  const doc = DocumentApp.create(file), body = doc.getBody();
  const first = body.getParagraphs()[0];
  first.setText((name || "Student") + " (" + cls + ")");
  first.setHeading(DocumentApp.ParagraphHeading.HEADING1);
  body.appendParagraph(S.label + "  ·  " + title + " " + level + "  ·  " + when);
  const rows = [];
  if (account) rows.push(["School account", account]);
  r.parts.forEach((x, i) => { if (x) rows.push([S.parts[i][1], x[0] + " / " + x[1] + (S === SITES.listening ? "  (" + Math.round(x[0] / x[1] * 100) + " %)" : "")]); });
  if (r.totalText) rows.push(["Total", S === SITES.reading ? r.got + " / " + r.max + " (" + r.pct + " %)" : r.pct + " % (average of the tasks)"]);
  if (tries) rows.push([writing ? "Sent with " + S.writingWord : "Results sent", tries === 1 ? "1st time" : tries + ". time"]);
  if (rows.length) {
    const t = body.appendTable(rows);
    for (let i = 0; i < rows.length; i++) t.getCell(i, 1).editAsText().setBold(true);
  }
  // The student's first-try answers, with mistakes in red.
  let d = {};
  try { d = JSON.parse(String(p.detail || "{}").slice(0, 60000)) || {}; } catch (err) { d = {}; }
  const GREEN = "#1e7b34", RED = "#c62828";
  const line = (label, ok, extra) => {
    const para = body.appendParagraph(""), t = para.editAsText();
    t.appendText(label);
    const start = t.getText().length;
    t.appendText(extra);
    if (extra) t.setForegroundColor(start, t.getText().length - 1, ok ? GREEN : RED);
    return para;
  };
  const qs = d.q ? Object.keys(d.q).sort((a, b) => a - b).map(k => d.q[k]) : [];
  if (qs.length) {
    body.appendParagraph((S === SITES.reading ? "Reading questions" : "Quiz") + ": first answers").setHeading(DocumentApp.ParagraphHeading.HEADING2);
    qs.forEach((x, i) => {
      body.appendParagraph((i + 1) + ". " + x[0]).editAsText().setBold(true);
      const ok = !x[2] || x[1] === x[2];
      line("    Answer: ", ok, x[1] + (ok ? "  ✓" : "  ✗   (right: " + x[2] + ")"));
    });
  }
  if (Array.isArray(d.v) && d.v.length) {
    body.appendParagraph("Vocabulary matching: first try").setHeading(DocumentApp.ParagraphHeading.HEADING2);
    d.v.forEach((x, i) => { const ok = x[1] === x[2];
      line((i + 1) + ". " + x[0] + "  →  ", ok, (x[1] || "(nothing)") + (ok ? "  ✓" : "  ✗   (right: " + x[2] + ")")); });
  }
  if (Array.isArray(d.g) && d.g.length) {
    body.appendParagraph("Gap fill: first try").setHeading(DocumentApp.ParagraphHeading.HEADING2);
    d.g.forEach((x, i) => {
      body.appendParagraph((i + 1) + ". " + x[0]);
      (x[1] || []).forEach(it => line("    ", it[2], (it[0] || "(empty)") + (it[2] ? "  ✓" : "  ✗   (right: " + it[1] + ")")));
    });
  }
  // Listening: finish the sentence, first try. f = [[start of sentence, typed end, right end, ok]]
  if (Array.isArray(d.f) && d.f.length) {
    body.appendParagraph("Finish the sentence: first try").setHeading(DocumentApp.ParagraphHeading.HEADING2);
    d.f.forEach((x, i) => {
      body.appendParagraph((i + 1) + ". " + x[0] + " …").editAsText().setBold(true);
      line("    ", !!x[3], (x[1] || "(empty)") + (x[3] ? "  ✓" : "  ✗   (right: " + x[2] + ")"));
    });
  }
  // Listening: the full dictation as first checked. w = [[word, "ok" | "bad" | "miss"]]:
  // wrong or extra words in red and crossed out, missing words in red in [brackets].
  if (writing && d.w && Array.isArray(d.w.t)) {
    body.appendParagraph("Full dictation (" + words + " words typed" + (d.w.c != null ? ", " + d.w.c + " of " + d.w.n + " right" : "") + ")").setHeading(DocumentApp.ParagraphHeading.HEADING2);
    const para = body.appendParagraph(""), t = para.editAsText();
    para.setLineSpacing(1.6);
    d.w.t.slice(0, 3000).forEach((x, i) => {
      const w = String(x[0] || ""), k = x[1];
      if (i) t.appendText(" ");
      const start = t.getText().length;
      t.appendText(k === "miss" ? "[" + w + "]" : w);
      const end = t.getText().length - 1;
      if (end >= start && k !== "ok") { t.setForegroundColor(start, end, RED); if (k === "bad") t.setStrikethrough(start, end, true); else t.setBold(start, end, true); }
    });
    body.appendParagraph("Red crossed-out words are wrong or extra. Red words in [brackets] are missing or were spelt wrongly: they show the right word.").editAsText().setItalic(true).setFontSize(9);
  }
  if (writing && S === SITES.reading) {
    body.appendParagraph("Writing (" + words + " words)").setHeading(DocumentApp.ParagraphHeading.HEADING2);
    text.split(/\r?\n/).forEach(line => body.appendParagraph(line).setLineSpacing(1.5));
  }
  body.appendParagraph("Teacher's comment").setHeading(DocumentApp.ParagraphHeading.HEADING2);
  body.appendParagraph("");
  doc.saveAndClose();

  const id = doc.getId();
  const pdf = DriveApp.getFileById(id).getAs("application/pdf").setName(file + ".pdf");
  const docx = UrlFetchApp.fetch("https://docs.google.com/document/d/" + id + "/export?format=docx",
    { headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken() } }).getBlob().setName(file + ".docx");
  if (shareWith ? COLLEAGUE_FOLDERS : SAVE_TO_DRIVE) {
    const folder = classFolder(S, String(code).toUpperCase(), cls, shareWith);
    DriveApp.getFileById(id).moveTo(folder);
    folder.createFile(pdf);
  } else {
    DriveApp.getFileById(id).setTrashed(true);
  }
  if (shareWith ? !EMAIL_COLLEAGUES : !SEND_EMAIL) return;
  const year = (/\d/.exec(cls) || [""])[0];
  MailApp.sendEmail({ to: email, subject: "[" + S.label + (year ? " " + year : "") + "] " + file, name: S.label + " – " + (name || "student"), replyTo: account || undefined,
    body: (name || "A student") + " (" + cls + ") sent " + (writing ? "their " + S.writingWord + " and results" : "their results") + " for " + title + " " + level + " on the " + S.label + " website." +
      (r.totalText ? "\nScore: " + r.totalText + "." : "") + "\n\nThe same work is attached twice: as a PDF and as a Word file you can write comments in.",
    attachments: [pdf, docx] });
}

// The summary tabs update themselves: one line per student and class.
function makeSummary(ss, S) {
  S = S || SITES.reading;
  if (ss.getSheetByName(S.summaryTab)) return;
  const sum = ss.insertSheet(S.summaryTab, 1);
  sum.getRange("A1").setFormula("=QUERY('" + S.scoresTab + "'!B:L, \"select C, B, count(E), avg(L), max(L) where B is not null group by C, B order by C, B label C 'Class', B 'Name', count(E) 'Results sent', avg(L) 'Average %', max(L) 'Best %'\", 1)");
  sum.getRange("A1:E1").setFontWeight("bold"); sum.setFrozenRows(1);
}

// Shown when someone opens the address directly: the teacher testing it, or a student whom
// Google asked to sign in first (after signing in, Google opens this page instead of sending).
function doGet() {
  return page("You're signed in", "Students: go back to the website and press Send again. Your work is still there. Teachers: this address works, so you can add it to teachers.js.");
}

function page(title, msg) {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  return HtmlService.createHtmlOutput(
    '<div style="font-family:Arial,sans-serif;max-width:520px;margin:60px auto;padding:24px;text-align:center">' +
    '<h1 style="color:#2346c4">' + esc(title) + '</h1><p style="font-size:18px">' + esc(msg) + '</p></div>'
  ).setTitle(title).addMetaTag("viewport", "width=device-width, initial-scale=1");
}

// One folder per website and teacher code (remembered, so it is made only once), one subfolder per class.
function classFolder(S, code, cls, shareWith) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const props = PropertiesService.getScriptProperties(), key = S.folderKey(code);
    let root = null;
    try { const id = props.getProperty(key); if (id) { root = DriveApp.getFolderById(id); if (root.isTrashed()) root = null; } } catch (err) { root = null; }
    if (!root) {
      root = DriveApp.createFolder(S.label + " – student work (" + code + ")");
      if (shareWith) root.addEditor(shareWith);
      props.setProperty(key, root.getId());
    }
    const sub = (cls || "No class").replace(/[\\/]/g, "-");
    const it = root.getFoldersByName(sub);
    return it.hasNext() ? it.next() : root.createFolder(sub);
  } finally { lock.releaseLock(); }
}

// TEST: choose "testEmail" (reading) or "testListening" at the top of the Apps Script editor and click Run.
// Google asks for permission the first time; then a sample arrives in your Drive folder and your inbox.
function testEmail() {
  mailFiles(SITES.reading, Session.getEffectiveUser().getEmail(), "", TEACHER_CODE,
    { kind: "writing", quiz: "1/2", vocab: "1/2", gaps: "1/2",
      detail: JSON.stringify({ q: { 0: ["Where did Halloween start?", "In Ireland and Britain", "In Ireland and Britain"], 1: ["What is Samhain?", "A Celtic god", "A Celtic festival"] },
        v: [["the time when crops are gathered", "harvest", "harvest"], ["a big fire outside", "costume", "bonfire"]],
        g: [["Long ago, the Celts ___ (celebrate) Samhain.", [["celebrated", "celebrated", true]]], ["Children ___ (go) from house to house.", [["goes", "go", false]]]] }) },
    "Test Student", "8.A", "Halloween", "B1",
    "This is a test.\nMy favourite part of Halloween is carving pumpkins with my little brother.", "", 1);
}
function testListening() {
  mailFiles(SITES.listening, Session.getEffectiveUser().getEmail(), "", TEACHER_CODE,
    { kind: "writing", site: "listening", quiz: "1/2", finish: "1/2", dict: "7/9",
      detail: JSON.stringify({ q: { 0: ["What does Marco cook?", "Quesadillas", "Quesadillas"], 1: ["What does he put in first?", "Beans", "Cheese"] },
        f: [["I love cooking because", "it's fun", "it's fun", true], ["My sister doesn't like", "bins", "beans", false]],
        w: { c: 7, n: 9, t: [["Hi", "ok"], ["I'm", "ok"], ["Marco", "ok"], ["and", "ok"], ["I", "ok"], ["love", "ok"], ["cookin", "bad"], ["cooking", "miss"], ["quesadillas", "ok"], ["food", "miss"]] } }) },
    "Test Student", "8.A", "A Dish I Can Cook", "A2", "Hi I'm Marco and I love cookin quesadillas", "", 1);
}

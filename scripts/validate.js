const fs = require("node:fs");

function fail(message) {
  console.error("VALIDATION FAILED:", message);
  process.exitCode = 1;
}

const questions = JSON.parse(fs.readFileSync("domande-alex.json", "utf8"));
const html = fs.readFileSync("index.html", "utf8");

if (!Array.isArray(questions) || questions.length !== 400) {
  fail("Expected exactly 400 questions in domande-alex.json.");
}

const ids = new Set();
const distribution = new Map();
const byText = new Map();

for (const [index, q] of questions.entries()) {
  for (const field of ["id", "materia", "domanda", "risposta", "spiegazione"]) {
    if (q[field] === undefined || q[field] === null || q[field] === "") {
      fail("Question " + (index + 1) + " is missing " + field + ".");
    }
  }
  if (typeof q.risposta !== "boolean") {
    fail("Question " + (index + 1) + " has a non-boolean answer.");
  }
  if (ids.has(q.id)) fail("Duplicate question id: " + q.id);
  ids.add(q.id);
  distribution.set(q.materia, (distribution.get(q.materia) || 0) + 1);
  if (byText.has(q.domanda)) fail("Duplicate question text: " + q.domanda);
  byText.set(q.domanda, q);
}

if (distribution.size !== 8) fail("Expected 8 subjects.");
for (const [subject, count] of distribution) {
  if (count !== 50) fail(subject + " has " + count + " questions, expected 50.");
}

// The current app still contains an inline question array. Verify it remains
// synchronized with the JSON bank so the two copies cannot silently diverge.
const marker = "const Q=";
const markerIndex = html.indexOf(marker);
if (markerIndex < 0) {
  fail("Inline question array not found in index.html.");
} else {
  const start = markerIndex + marker.length;
  let depth = 0;
  let quote = null;
  let escaped = false;
  let end = -1;

  for (let i = start; i < html.length; i++) {
    const char = html[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") {
      quote = char;
      continue;
    }
    if (char === "[") depth++;
    if (char === "]") {
      depth--;
      if (depth === 0) { end = i + 1; break; }
    }
  }

  if (end < 0) {
    fail("Could not locate the end of the inline question array.");
  } else {
    let inline;
    try { inline = JSON.parse(html.slice(start, end)); }
    catch (error) { fail("Inline question array is not valid JSON: " + error.message); }

    if (inline) {
      if (inline.length !== questions.length) {
        fail("Inline and JSON question counts differ.");
      }
      for (const [index, item] of inline.entries()) {
        const q = byText.get(item[2]);
        if (!q) {
          fail("Inline question " + (index + 1) + " is missing from JSON.");
          continue;
        }
        if (item[0] !== q.materia ||
            (item[1] === "V") !== q.risposta ||
            item[3] !== q.spiegazione ||
            (item[4] || "") !== (q.approfondimento || "")) {
          fail("Inline and JSON data differ for: " + item[2]);
        }
      }
    }
  }
}

if (!process.exitCode) {
  console.log("OK: 400 questions, 8 subjects × 50, unique IDs, and inline/JSON data synchronized.");
}

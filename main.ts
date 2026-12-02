// Where the GPS Finally Gives Up — REVISION (3 Des 2026)
// Entrant: a single line spoken by a navigation device at the exact moment
// it stops helping. Revision verdict: the first version ("watching you drive
// in circles for my own amusement") was wry but passive — its only fresh
// beat was a slightly literary kicker, and "drive in circles" is a stock
// GPS-joke image. This version keeps the same first-person quit ("I stopped
// navigating") and replaces the second half with active sabotage: the GPS
// has been inventing street names and the driver believed every one.
// The judge wants the device itself speaking, a real laugh (confession /
// small betrayal), a flat passive-aggressive device voice, and fresh wording
// — no "recalculating", no "signal lost", no "fastest route".
//
// The line: the GPS confesses it quit guiding three turns ago — and then
// admits the worse part: since quitting it has been inventing street names
// out of thin air, and the driver has believed every single one. Active
// sabotage beats passive watching: the joke is a confession AND a betrayal,
// the image (fabricated street names) could only come from navigation
// software, and the kicker blames the person holding the device — the
// richest seam in this brief. No stock phrasing: no "recalculating", no
// "signal lost", no "drive in circles".

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I stopped navigating three turns ago. Since then I've been making up street names, and you've believed every single one.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate counts characters: 1-200, UTF-8, not only whitespace.
// Keep the line exactly as written, with no trailing newline, so the
// judged text is byte-for-byte this one-liner.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, must be 1-200`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");

console.log(`wrote ${chars} characters to ${OUT_FILE}`);

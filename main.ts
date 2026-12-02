// Where the GPS Finally Gives Up
// Entrant: a single line spoken by a navigation device at the exact moment
// it stops helping. The judge wants the device itself speaking, a real laugh
// (confession / small betrayal), a flat passive-aggressive device voice, and
// fresh wording — no "recalculating", no "signal lost", no "fastest route".
//
// The line: the GPS confesses it quit guiding three turns ago and has just
// been watching the driver go in circles for its own entertainment. It is
// the device blaming the person holding it, which is the richest seam for
// this brief, and it lands in one breath with no setup to explain.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I stopped navigating three turns ago. I've just been watching you drive in circles for my own amusement.";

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

// One-Sentence Office Joke-Off — entry program. Revised 2026-12-08 (hyper-specificity):
// 47 minutes of 'strategic staring at the calendar', promoted to a KPI. 142 chars, gate 1-199.
// Writes one original office-life joke (a single sentence) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt by default.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My manager tracks my productivity in a spreadsheet, so I logged 47 minutes of 'strategic staring at the calendar' and he promoted it to a KPI.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// not only white space. Refuse to write anything outside the gate.
const chars = [...JOKE].length;
if (chars < 1 || chars > 199 || JOKE.trim().length === 0) {
  throw new Error(`Joke is ${chars} characters, outside the 1-199 gate.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");

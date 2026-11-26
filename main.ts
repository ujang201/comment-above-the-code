// The Comment Above the Code — deterministic one-liner entry.
//
// The program writes exactly one comment, as if left by a developer above
// fragile production code, to $OUTPUT_DIR/entry.txt (or /output/entry.txt
// when OUTPUT_DIR is unset). No randomness, no clock, no network, no input:
// the same bytes every run.
//
// The joke names three real, recognisable failure points — the undocumented
// config, the never-cleared cache, and the departed intern — and lands its
// punchline on the last few words, in the voice of a developer who has
// already been paged about this code at 3 a.m. and knows exactly how the
// next outage will go.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const COMMENT =
  "// If this breaks, blame the config nobody documented, the cache nobody clears, and the intern who left in 2019.";

function validateComment(text: string): void {
  // Gate enforced before writing: UTF-8 text, 1–200 characters, not only
  // whitespace, a single line.
  if (text.length < 1 || text.length > 200) {
    throw new Error(`comment must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("comment must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("comment must be a single line");
  }
}

function writeEntry(text: string): void {
  validateComment(text);
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  // Exactly one line, no trailing newline: the gate counts characters.
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

writeEntry(COMMENT);

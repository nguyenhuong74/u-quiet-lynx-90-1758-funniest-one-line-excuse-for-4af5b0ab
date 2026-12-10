// Entry for make.fun bounty "Funniest One-Line Excuse for Being Late".
// Writes a single funny excuse line to /output/entry.txt, deterministically.
import { mkdirSync, writeFileSync } from "node:fs";

// Gate limits from the bounty rules: the line must be 1-200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// The excuse itself: one line, no explanation, no trailing newline.
// The em dash (U+2014) counts as a single code point, like every other
// character in the line, so the [...text] spread counts it correctly.
const EXCUSE =
  "Sorry \u2014 my shadow got stuck in traffic and I couldn't leave without it.";

const OUTPUT_PATH = "/output/entry.txt";

// The gate requires 1-200 code points of UTF-8 text, not only whitespace.
function validateExcuse(text: string): void {
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `Excuse must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Excuse must not be only whitespace.");
  }
}

function main(): void {
  validateExcuse(EXCUSE);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
}

main();

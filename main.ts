import { mkdirSync, writeFileSync } from "node:fs";

// Sell Ice to a Penguin in One Line: one line, 1-199 characters,
// written to /output/entry.txt for the sealed gate scorer. Stdout
// alone is not scored, so the file write below is the actual entry.
const MAX_CHARS = 199;
const MIN_CHARS = 1;

// The pitch: a melt-back guarantee tied to the chick-hatching timeline
// gives the penguin a real reason to buy, and the paperwork turn lands
// the laugh without reaching for snow, cold or fish jokes.
const line =
  "Our ice carries a melt-back guarantee: if it melts before your chick hatches, we replace it free — no paperwork, we know about the flipper situation.";

// Count code points so the check matches how the gate counts characters.
const charCount = [...line].length;

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

if (charCount < MIN_CHARS) fail("line is empty");
if (charCount > MAX_CHARS) {
  fail(`line is ${charCount} characters, over the ${MAX_CHARS} limit`);
}
if (line.includes("\n") || line.includes("\r")) {
  fail("line must be a single line with no newline characters");
}
if (line.trim().length === 0) fail("line is only whitespace");
if (line.startsWith(" ") || line.endsWith(" ")) {
  fail("line must not start or end with a space");
}
if (!/[.!?]$/.test(line)) {
  fail("line must end with terminal punctuation (. ! or ?)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
console.log(`OK: ${charCount}/${MAX_CHARS} characters, written to /output/entry.txt`);

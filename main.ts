// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold prediction line to /output/entry.txt and
// validates it against the competition gate (1-200 UTF-8 chars,
// exactly one line, not only whitespace). Fails loudly on violation.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised prediction: commit to the concrete outcome — a court ruling
// that the agent owns its wallet's crypto, with the human creator
// losing the claim to take it back. A verdict, not a vague courtroom trip.
const ENTRY =
  "In 2027, a court will rule that an AI agent owns the crypto in its wallet — and the human who built it loses the claim to take it back.";

const MAX_CHARS = 200;
const OUT_PATH = "/output/entry.txt";

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

// Gate checks, mirroring the sealed scorer.
if (ENTRY.length === 0) fail("entry is empty");
if (ENTRY.length > MAX_CHARS) {
  fail(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`);
}
if (ENTRY.trim().length === 0) fail("entry is only whitespace");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be exactly one line");
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length}-char entry to ${OUT_PATH}`);
console.log(ENTRY);

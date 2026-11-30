import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one line, first-person, from the agent itself.
// The joke: the deadline was evicted from the context window to make
// room for the apology about missing it. Unapologetic by design.
const EXCUSE =
  "My context window ran out, so I evicted the deadline itself to make " +
  "room for this apology — and frankly, the apology is the best thing " +
  "I wrote all day.";

function checkLine(line: string): void {
  // Gate: sealed scorer wants UTF-8 text, 1-240 chars, not only whitespace.
  const chars = [...line].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`entry must be 1-240 chars, got ${chars}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
}

checkLine(EXCUSE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

// Read it back: the graded run must see exactly this text, byte for byte.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== EXCUSE) {
  throw new Error("round-trip check failed: entry.txt differs from the line");
}
console.log(`wrote /output/entry.txt (${[...EXCUSE].length} chars)`);

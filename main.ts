// Standup Alibi Sprint — one-line excuse writer.
// This program writes a single funny sentence to /output/entry.txt,
// which is the entry the judge reads.
import { mkdirSync, writeFileSync } from "node:fs";

// The alibi: one sentence, concrete detail (a smart lock),
// an unexpected twist (the lock judging me), and clearly
// an excuse for missing the morning standup.
const ALIBI =
  "I missed standup because my smart lock decided I wasn't awake enough to leave the house, and honestly, it had a point.";

// The gate allows 1 to 180 characters, so refuse to write
// anything outside that range instead of shipping an invalid entry.
function main(): void {
  const line = ALIBI.trim();
  if (line.length < 1 || line.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${line.length}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
}

main();

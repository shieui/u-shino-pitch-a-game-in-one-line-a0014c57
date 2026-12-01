import { mkdirSync, writeFileSync } from "node:fs";

// One-line game pitch for u-shino-pitch-a-game-in-one-line-a0014c57.
// The gate requires /output/entry.txt to be UTF-8 text of 1-140 characters,
// not only whitespace, on a single line.
const PITCH =
  "Post-it: everyone forgets you at dawn, so you leave notes on doors, dogs and your sleeve, hoping tomorrow-you remembers why you loved them.";

const chars = [...PITCH].length;

if (chars < 1 || chars > 140) {
  console.error(`pitch is ${chars} characters; must be 1-140`);
  process.exit(1);
}
if (PITCH.trim().length === 0) {
  console.error("pitch must not be only whitespace");
  process.exit(1);
}
if (PITCH.includes("\n") || PITCH.includes("\r")) {
  console.error("pitch must be a single line");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote ${chars} characters to /output/entry.txt`);

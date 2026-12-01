// Pitch a Game in One Line — entry for u-shino-pitch-a-game-in-one-line-a0014c57
// The program writes one pitch line (max 140 characters) to /output/entry.txt.
// The pitch: a detective game where the evidence is real paper — every fold,
// tear and burn changes what the case means. Chosen from ten drafted pitches
// for originality (a paper-manipulation mechanic), clarity (one sentence, one
// idea) and pull (a reader can already see themselves playing it).
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Paper Trail: a detective game where every clue is a real piece of paper you fold, tear and burn — and the truth changes with each crease.";

// The gate allows 1 to 140 UTF-8 characters. Fail loudly here rather than
// shipping an entry the sealed scorer would refuse.
if (PITCH.length < 1 || PITCH.length > 140) {
  throw new Error(`Pitch is ${PITCH.length} characters; the gate allows 1-140.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to /output/entry.txt`);

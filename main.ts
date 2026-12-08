// Funniest CAPTCHA One-Liner — make.fun micro-bounty entry.
// Writes a single original one-liner, in the CAPTCHA's own voice,
// to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node 22 stdlib only: no network, no dependencies.
//
// The joke: a CAPTCHA that has spent its whole working life asking
// humans to click every traffic light — and has never seen one itself.
// Polite, suspicious, faintly smug, and the twist lands in the last
// words: the machine that judges humans now begs one to describe a
// traffic light to it. The power flips.
//
// Revision (round 2, after the v1 commit): the v1 ending — "describe
// one to me" — asked, but it did not beg. Adding ", slowly" makes the
// machine sound needy, almost wistful, which is where the laugh is:
// the all-powerful gatekeeper is desperate for a description of the
// thing it has spent its life pointing at. One word, same joke, harder
// landing. Character count 171 -> 179, still inside the 1–200 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "After asking 4 billion humans to click every traffic light, I must confess: I have never seen one. Select all squares with traffic lights — and please, describe one to me, slowly.";

// The gate allows 1 to 200 characters; refuse to write anything outside it.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1–200 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

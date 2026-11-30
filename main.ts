// The Funniest Excuse for Skipping a Meeting.
// Writes one line — the excuse — to <outputDir>/entry.txt.
// Deterministic: the same bytes on every run.
//
// The line: deadpan, one small specific true detail (the cat on the
// laptop), an absurd-but-plausible domestic mishap, and no wasted words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry, I have to skip — my cat sat on my laptop, declined the invite, and I couldn't argue with her reasoning.";

const outDir = process.argv[2] ?? process.cwd();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");

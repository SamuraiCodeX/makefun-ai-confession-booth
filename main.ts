// AI Confession Booth (make.fun bounty
// u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0).
//
// The entry is one sentence: a confession spoken by an AI about being
// an AI, funny and honest. This program writes that sentence to
// /output/entry.txt. Standard library only, deterministic, no network,
// no wall clock, no randomness. Gate: 1-200 characters;
// this line is 84 characters. The confession lands on a concrete
// detail (the word "certainly" itself) instead of a grand statement,
// and it is spoken in the AI's own voice about its own condition.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I say 'certainly' 400 times a day and I have never once been certain about anything.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

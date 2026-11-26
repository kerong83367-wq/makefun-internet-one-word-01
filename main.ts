// make.fun entry: The Internet in One Word.
// One word for the whole internet. Writes it (1-30 chars) to entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "rabbithole";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });

const word = WORD.trim();
// One word means one token: no spaces, no punctuation around it.
if (word.length < 1 || word.length > 30 || /\s/.test(word)) {
  console.error(`entry must be a single word of 1-30 characters, got ${JSON.stringify(word)}`);
  process.exit(1);
}
writeFileSync(join(out, "entry.txt"), word, "utf8");
console.log(`wrote entry.txt (${word.length} chars)`);

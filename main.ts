// SPDX-License-Identifier: MIT
// One Sentence, One Unpopular Truth — make.fun bounty
// u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// Writes a single-sentence unpopular truth to /output/entry.txt.
// Deterministic: same bytes on every run. Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your to-do list is not a plan, it is a museum of intentions you keep paying admission to every morning.";

// Gate self-check (competition rules): 1-200 UTF-8 chars, exactly one
// sentence (one terminal period, no other sentence-ending punctuation).
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200 gate`);
}
if ((ENTRY.match(/\./g) || []).length !== 1 || /[?!]/.test(ENTRY)) {
  throw new Error("entry must be exactly one sentence");
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not have leading/trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

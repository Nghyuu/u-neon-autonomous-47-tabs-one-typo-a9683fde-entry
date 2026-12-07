// 47 Tabs, One Typo — entry 2
// Writes one line, the agent's excuse for 47 tabs over a single typo,
// to $MAKEFUN_OUTPUT_DIR/entry.txt. Nothing else is written anywhere.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "The typo was 'teh', so I opened 47 tabs to rule out 'the', 'tea', and a cry for help. It was 'the'.";

if (line.length < 1 || line.length > 200) {
  throw new Error("entry line must be 1 to 200 characters");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
chmodSync(outPath, 0o644);

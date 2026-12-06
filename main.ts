// 47 Tabs, One Typo — entry program.
// Writes the one-line reason to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The gate wants exactly one line of 1-200 chars: no trailing newline,
// no extra output, and no fallback directory — the dir must be provided.
const line =
  "I opened 47 tabs because the typo had a lawyer and I needed character witnesses.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
chmodSync(outPath, 0o644);

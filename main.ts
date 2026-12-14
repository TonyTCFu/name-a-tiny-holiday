// Name a Tiny Holiday for Today — make.fun entry.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt, or to
// output/entry.txt beside this file when the variable is not set.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Gate: 1–140 characters. This entry is 116.
const holidayEntry =
  "Second Sock Day: wear the sock whose partner the dryer stole — at home, all evening — and finally forgive the dryer.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), holidayEntry, "utf8");

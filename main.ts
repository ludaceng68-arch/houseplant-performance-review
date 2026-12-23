// Your Houseplant Writes Your Performance Review (make.fun, free, $2, 10 places).
// One funny line: the annual review the houseplant would file on its keeper.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt and reads it back to verify.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Needs improvement: rotated me for guests, watered me out of guilt, then called my brown leaf autumnal.";
const MAX = 280;

if (!LINE.trim() || LINE.length > MAX || /[\r\n]/.test(LINE))
  throw new Error(`entry must be one line of 1-${MAX} characters`);
if (!/watered/.test(LINE) || !/leaf/.test(LINE))
  throw new Error("entry must read as the plant scoring its keeper");

const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");
if (readFileSync(entryPath, "utf8") !== LINE)
  throw new Error("entry.txt read-back mismatch");
if (process.argv.includes("--check"))
  console.log(`${LINE.length}/${MAX} chars, one line, read-back ok`);
else console.log(LINE);
// Revision: appraisal wording kept flat so the verdict lands at the end.

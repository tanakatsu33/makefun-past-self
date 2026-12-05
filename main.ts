// One Line to Your Past Self Before That Trade
// Writes a single-line warning to <MAKEFUN_OUTPUT_DIR or /output>/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 280;
const ENTRY_FILE = "entry.txt";

// The line, clause by clause: the order, the reframe, the price of ignoring it.
const ORDER = "Step away from the leverage slider";
const REFRAME = "50x doesn't make you early, it makes you a donor";
const PRICE =
  "the wick you're about to chase liquidates you at $61,204, three cents before it reverses without you.";

const LINE = `${ORDER} — ${REFRAME}: ${PRICE}`;

// Anything a reader might render as a break: C0/C1 controls (incl. \r \n \v \f, NEL)
// and the Unicode line/paragraph separators.
const BREAKS = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/u;

function validate(line: string): number {
  if (BREAKS.test(line)) {
    throw new Error("entry must be a single line with no control characters");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  // Count both code points and UTF-16 units; guard on the larger so either
  // counting convention stays within the limit.
  const length = Math.max([...line].length, line.length);
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`);
  }
  return length;
}

const length = validate(LINE);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, ENTRY_FILE);
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${length} chars to ${outPath}`);

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, No Mercy: Roast Your Codebase.
// One line, 125 characters: the isAdmin check lives in the frontend,
// so security is a display:none div and DevTools is a promotion.
const LINE =
  "Our isAdmin check lives in the frontend: security is one display:none div, and deleting it in DevTools promotes you to staff.";

// The gate allows 1..180 characters of non-whitespace UTF-8 text, and
// the entry must be a single line. Refuse to write anything outside
// that range rather than ship an entry the gate would score 0.
if (
  LINE.length < 1 ||
  LINE.length > 180 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`entry line must be one line of 1-180 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back what was written: the grade is decided by the file on disk,
// so refuse to finish silently if the write did not land byte for byte.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the entry line after writing");
}

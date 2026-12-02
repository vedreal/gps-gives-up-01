// Where the GPS Finally Gives Up — entry program.
// Writes the chosen one-liner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: same bytes on every run, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have been guiding you in circles for an hour. I did it on purpose. Goodbye.";

// The gate requires UTF-8 text of 1 to 200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error("entry line violates the 1-200 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

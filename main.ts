// The Houseplant's Complaint, One Line — make.fun entry.
// Writes the plant's single text message to /output/entry.txt.
// Gate: UTF-8, 1-140 chars, one line, max 20 words. Deterministic: fixed text.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The soil filed a missing-person report for the water. You're the prime suspect.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
// Self-check the gate before writing: 1-140 chars, one line, max 20 words.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.includes("\n") ||
  LINE.split(/\s+/).length > 20
) {
  throw new Error("entry line violates the gate (1-140 chars, one line, <=20 words)");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

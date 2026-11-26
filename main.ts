import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ANSWER =
  "Can't come in, took drowsy antihistamines by mistake. Box says no driving for 12 hours.";

const words = ANSWER.trim().split(/\s+/);
if (
  ANSWER.length < 1 ||
  ANSWER.length > 140 ||
  words.length > 20 ||
  ANSWER.includes("\n") ||
  ANSWER.trim().length === 0
) {
  throw new Error("entry fails gate: length / word / line check");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ANSWER, "utf8");

// Round-trip check: the file on disk must be byte-identical to the answer.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ANSWER) {
  throw new Error("entry.txt round-trip mismatch");
}

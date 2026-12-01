import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest One-Line Programmer Horoscope — entry for
// https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
//
// The horoscope itself is a single fixed line, written here by hand.
// It is deterministic: every run writes exactly the same bytes.
const ENTRY =
  "The stars have scheduled your deploy for Friday at 5pm, and the stars have never once done a rollback.";

// The grader runs this as `node /bot/main.ts` with MAKEFUN_OUTPUT_DIR=/output
// and an empty, writable /output. Locally it falls back to /output too.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// No trailing newline: the file must hold exactly one line, 1-159 characters.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);

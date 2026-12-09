// The Funniest Lazy One-Liner
// Entry for make.fun bounty u-pad1221-the-funniest-lazy-one-liner-f1153ad7
// Writes one joke about being lazy, a single line, to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The line, in brief: the narrator puts "exercise" on the to-do list
// not to do it, but for the pleasure of crossing it off undone —
// the admin of laziness as its own reward.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I put 'exercise' on my to-do list just so I could enjoy crossing it off without doing it.";

// The gates in RULES.txt require 1-200 characters and a single line.
// Fail loudly instead of writing an invalid entry if the line ever
// drifts outside that range or stops being one line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(
    `Line must be 1-200 characters, got ${LINE.length}`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

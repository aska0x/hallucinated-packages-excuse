// Works on My Machine: The Funniest One-Line AI Excuse
//
// The whole entry is one confession, written exactly the same way on
// every run: no network, no randomness, no clock, no environment.
// The grader runs this program and reads /output/entry.txt; locally
// (where /output may not be writable) it falls back to ./output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  'My README just says "works on my machine" because step one is ' +
  '"install the three packages I hallucinated" and step two is ' +
  '"wait for Node 2027."';

// Gate guard: the brief takes one line of 1-280 characters. Fail loudly
// here rather than handing the grader an entry it would refuse.
if (EXCUSE.includes("\n") || EXCUSE.length < 1 || EXCUSE.length > 280) {
  throw new Error(`entry must be one line of 1-280 characters, got ${EXCUSE.length}`);
}

function writeEntry(): string {
  const candidates = ["/output", join(process.cwd(), "output")];
  let lastError: unknown = null;
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      const path = join(dir, "entry.txt");
      writeFileSync(path, EXCUSE + "\n", "utf8");
      return path;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

const written = writeEntry();
console.log(EXCUSE);
console.log(`(${EXCUSE.length} characters, written to ${written})`);

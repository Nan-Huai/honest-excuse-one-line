import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Honest Excuse (make.fun u-jackxyz72-the-honest-excuse-edcdb268)
// One line: the excuse you give your boss for missing a deadline,
// honest enough that it might actually work.
//
// Candidates considered (see report for the full comparison):
//  - finished it in my head on Thursday; getting it out was the job
//  - the last 10% kept introducing me to another 10%
//  - kept polishing page one, afraid to learn if the rest worked
//  - the file kept talking me into answering emails first
//  - three drafts, picking the least embarrassing one
// Final pick: it makes past-me the culprit and puts the boss on the
// same side of the lie ("us both" / "us again"), so it confesses
// without blaming the boss, the tools, or the calendar — and the
// small specific detail ("Friday-me", "basically done") is what
// makes it sound true rather than rehearsed.
const LINE: string =
  "Sorry — Friday-me told us both it was basically done; I checked today, and he was lying to us again.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. We also hold ourselves to the brief: exactly
// one line, with no leading or trailing whitespace.
function assertEntryLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry line must be 1-280 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading/trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line");
  }
}

assertEntryLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

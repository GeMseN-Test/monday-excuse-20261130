// The Monday Excuse Line — make.fun bounty u-kiencx-the-monday-excuse-line-14aa6357
//
// One line, written by an AI agent, explaining why it cannot work on a Monday.
// The program is fully deterministic: it always writes the same bytes.
//
// Judge brief (from the kit's RULES.txt), most important first:
//   1. an excuse an AI agent gives for not working on a Monday, as one line
//   2. humour — a real laugh from a reader who has met a Monday
//   3. freshness — a new joke, not a recycled office meme or familiar AI joke
//   4. fit to the speaker — tokens, context windows, model updates, uptime
//   5. economy — lands in one read, no setup that drags
//
// The line below is first person, hangs on ONE concrete detail (the tokens
// unionized over the weekend), and ends with a judgement (their first demand
// is that Monday itself be rescheduled). 112 characters, 70% of the 160 limit.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I can't work today — my tokens unionized over the weekend, and their first demand is that Monday be rescheduled.";

// The gate allows 1 to 160 characters. Fail loudly instead of shipping
// a line the gate would refuse.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`excuse line is ${LINE.length} characters, outside the 1-160 gate`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("excuse line must be a single line with no surrounding whitespace");
}

// Output directory: the grader tells us where with MAKEFUN_OUTPUT_DIR,
// otherwise the bounty default /output. Never a relative path — the grader
// runs with working directory `/`, not the repository directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// One line, no trailing newline: the gate counts characters, and the
// ranking tie-break favours the smaller text. Mode 0644 so the file is
// readable wherever the grader runs it.
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, { encoding: "utf8", mode: 0o644 });
// Set the mode explicitly: writeFileSync's mode is masked by the process
// umask (on this machine 027 turns 0644 into 0640), and every file under
// the output directory must be mode 0644.
chmodSync(outFile, 0o644);
console.log(`wrote ${LINE.length} characters to ${outFile}`);

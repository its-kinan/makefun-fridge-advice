// Your Fridge's Worst Advice — make.fun program/v1 entry.
//
// The fridge speaks for itself: one line of terrible advice, in its own
// voice, written to /output/entry.txt. No network, no clock, no randomness:
// the same bytes come out on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line, built as three beats the way the joke is built: a setup that
// sounds like care, an escalation, and a last clause that overturns both.
const SETUP =
  "I moved your leftovers to the back so they'd have some privacy";
const ESCALATION =
  "they've been back there so long they've started a family";
const KICKER = "eat the parents first, the kids are still small";

const LINE = `${SETUP} \u2014 ${ESCALATION}, so ${KICKER}.`;

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, and not only whitespace. Fail loudly instead of shipping
// a line the gate would refuse.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 280;

function validateLine(line: string): void {
  const chars = [...line].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(
      `line is ${chars} characters, outside the ${GATE_MIN_CHARS}\u2013${GATE_MAX_CHARS} gate`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("line is only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
}

function main(): void {
  validateLine(LINE);
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE, "utf8");
  // Self-check: what landed on disk must be exactly the validated line,
  // byte for byte — a partial write is worse than a crash, because the
  // gate would score the truncated text instead of refusing the run.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("written entry.txt does not match the validated line");
  }
  const bytes = Buffer.byteLength(LINE, "utf8");
  console.log(`wrote ${outPath}: ${[...LINE].length} chars, ${bytes} bytes`);
}

main();

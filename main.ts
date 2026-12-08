// The Office One-Liner Open — entry program.
//
// Writes one office joke to /output/entry.txt (or $OUTPUT_DIR/entry.txt
// when the harness points somewhere else). The joke is a single scene:
// a calendar block of focus time, killed five minutes in by a meeting
// about the focus time itself. The clock is the joke's engine — without
// "2 to 4 p.m." and "2:05" there is no twist, only a complaint.
//
// The line follows the brief: squarely about office life, a twist the
// setup earns, no stock lines ("per my last email", "circle back",
// "could have been an email"), and a voice that sounds like a real
// coworker recounting it in the break room.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One scene, one voice, one quoted meeting title as the punchline.
// Specifics that cannot be swapped out: 2–4 p.m., 2:05.
const JOKE =
  "I blocked 2 to 4 p.m. as focus time, and my manager booked a meeting at 2:05 called 'quick chat about your focus time.'";

// The gate: entry.txt must be UTF-8 text of 1–280 characters,
// and not only whitespace. Check before writing so a bad line
// fails loudly here instead of silently at the gate.
function validate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry is ${length} characters, must be 1-280`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
}

function main(): void {
  validate(JOKE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, JOKE, "utf8");
  // Read back what landed on disk: the gate reads the file, not the
  // string in memory, so the file itself must match byte for byte.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== JOKE) {
    throw new Error("entry.txt on disk does not match the joke");
  }
  console.error(`wrote ${[...JOKE].length} characters to ${outPath}`);
}

main();

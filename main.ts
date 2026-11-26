// Entry for the make.fun bounty "The Battery's Last Text to Its Charger"
// (u-alven-the-battery-s-last-text-to-its-charger-4278cfab).
//
// The task: write the phone battery's final text message to the charger
// it waited for all day, one line of plain text of at most 200
// characters, to /output/entry.txt.
//
// Why this line: it is addressed straight at the charger, and it is
// built on one concrete, lived grievance — the "five minutes" promised
// at 9am that never came — instead of a generic dying-battery moan.
// The voice is needy and spiteful at once, the way a person actually
// texts someone who stood them up all day. The turn comes at the end:
// the battery does not go quietly, it takes revenge on the way out,
// stealing the Wi-Fi password and the unsent drafts. A last text with
// a grudge is funnier on a second read than a sad goodbye.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You said 'five minutes' at 9am. It's midnight, I'm at 1%, and I'm not dying quietly — I'm taking the Wi-Fi password and your unsent drafts to the grave with me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Check the gate ourselves before trusting the write: 1 to 200
// characters, a single line, no trailing newline, not only whitespace.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line length ${LINE.length} is outside the 1-200 gate.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline characters.");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace.");
}

// Read the file back and compare byte-for-byte, so a silent write
// failure can never slip through unnoticed.
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== LINE) {
  throw new Error(
    `Read-back mismatch: wrote ${JSON.stringify(LINE)} but read ${JSON.stringify(readBack)}.`,
  );
}

console.log(`Wrote ${LINE.length} characters:`);
console.log(LINE);

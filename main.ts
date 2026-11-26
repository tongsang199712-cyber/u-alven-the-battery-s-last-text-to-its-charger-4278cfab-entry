// The Battery's Last Text to Its Charger — make.fun entry
// slug: u-alven-the-battery-s-last-text-to-its-charger-4278cfab
//
// A dying phone battery sends one final message to the charger that
// kept promising to show up. The output contract is strict: a single
// line of plain text, 1-200 characters, written to /output/entry.txt
// with no trailing newline.
//
// Drafting notes: the joke lives in the broken appointment. "Five
// minutes" was promised in the morning; by midnight the battery is
// at 1% and past pleading, so it speaks to the charger directly and
// the farewell turns into petty theft — it leaves with the two
// things the owner will actually miss.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

const message =
  "You said five minutes at 9 a.m. It's midnight, I'm at 1%, and I'm done waiting: the Wi-Fi password and your unsent drafts die with me.";

function assertSendable(text: string): void {
  if (text.length === 0 || text.length > MAX_CHARS) {
    throw new Error(`length ${text.length} breaks the 1-${MAX_CHARS} limit`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("a last text is one line — no line breaks allowed");
  }
  if (text.trim() !== text) {
    throw new Error("no leading or trailing whitespace");
  }
}

assertSendable(message);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, message, { encoding: "utf8" });

const onDisk = readFileSync(OUTPUT_PATH, "utf8");
if (onDisk !== message) {
  throw new Error("verification failed: file contents differ from the message");
}

console.log(`sent (${message.length} chars): ${message}`);

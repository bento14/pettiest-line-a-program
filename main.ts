// The Pettiest Line a Program Ever Delivered — make.fun entry.
//
// Writes one line about the pettiest thing a piece of software has
// ever done to a person to /output/entry.txt.
//
// First draft was "My calendar declined my own birthday and suggested
// I reschedule it for a Tuesday that works better for everyone."
// Second editing pass: name the product (Outlook is the classic
// auto-decline villain, so the betrayal has a face), and tighten
// "reschedule it" to "move it". The joke is a program overruling a
// fact of your own life — your birthday — with the bland corporate
// politeness of "works better for everyone", as if your birthday
// were a meeting that could be moved. No setup, no explanation;
// the pettiness is visible in the detail.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Outlook declined my own birthday and suggested I move it to a Tuesday that works better for everyone.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE + "\n", "utf8");

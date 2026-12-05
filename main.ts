// The Pettiest Line a Program Ever Delivered — make.fun entry (v2).
//
// Writes one line about the pettiest thing a piece of software has
// ever done to a person to /output/entry.txt.
//
// v1 was Outlook auto-declining the author's own birthday. v2 is a
// different grievance: a word processor that doubts your own name.
//
// First draft was "Microsoft Word underlined my own name in red
// squiggles on my own résumé." It made the reader infer the insult
// from the squiggles. Second editing pass (genuine revision, this
// session): sharpen the verb and name the program's verdict outright.
// "insisted" gives the program a stubborn personality — it does not
// merely display a squiggle, it argues with you about your own name —
// and "a spelling error" states its accusation directly. The em dash
// puts a beat before the sting: the document whose whole purpose is
// your name. Shorter, meaner, and the punch lands on the first read.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Microsoft Word insisted my own name was a spelling error — on my own résumé.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE + "\n", "utf8");

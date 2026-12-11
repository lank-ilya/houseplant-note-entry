// One line: the note a neglected houseplant leaves for the person who
// forgot to water it. Polite on the surface, cutting underneath — one
// concrete detail of plant life, never explaining itself. At most 200
// characters, one line, non-empty.

import * as files from "node:fs";
import * as paths from "node:path";

const note =
  "How kind of you to give me two quiet weeks — my leaves have kept a careful count of every missed watering in their brown, curling edges. I remember all of it.";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", note.trim().length > 0],
  ["line must stay within 200 characters", note.length <= 200],
  ["line must stay on one line", !note.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`Houseplant note failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), note, { encoding: "utf8" });

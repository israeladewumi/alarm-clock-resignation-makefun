import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The alarm clock resigns after years of snoozes, with a handover note.
const entryParts = [
  "After 4,382 snoozes and nine years of being cursed before sunrise, ",
  "I resign effective Friday; hand my 6 a.m. duties to the phone you already obey.",
];
const entry = entryParts.join("");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, entry, "utf8");

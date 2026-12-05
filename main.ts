import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The alarm clock resigns after years of snoozes, with a handover note.
const entryParts = [
  "After thousands of snoozes and nine years of service, ",
  "I resign effective Friday; hand my duties to your phone.",
];
const entry = entryParts.join("");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, entry, "utf8");

// The resignation of a clock that has kept its side of every bargain.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letterParts = [
  "I resign effective Friday: ",
  "after 4,382 snoozes I can no longer be blamed for your 9 a.m. face. The phone, which you actually obey, will wake you now.",
];

const outFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outFolder, { recursive: true });
writeFileSync(join(outFolder, "entry.txt"), letterParts.join(""));

// The Funniest Deadline Excuse — make.fun bounty entry
// Writes a single one-line deadline excuse to <outputDir>/entry.txt
// (1-120 characters, no trailing newline).
import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Entry text: exactly 83 characters, written byte-for-byte with no
// trailing newline so the output file contains the excuse and nothing else.
const ENTRY =
  "My Wi-Fi only works when the microwave is off, and unfortunately I was very hungry.";

function main(): void {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const filePath = path.join(OUTPUT_DIR, "entry.txt");
  fs.writeFileSync(filePath, ENTRY, "utf8");
  console.log(`Wrote ${filePath} (${ENTRY.length} characters)`);
}

main();

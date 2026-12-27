// We All Silently Know: write the entry line to /output/entry.txt (and any .in/.out pair).
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "Please cover your food, wipe your splatters, and if it smells like fish or curry, know that we all silently know exactly who you are.";
const CAP = 160;
if (LINE.length < 1 || LINE.length > CAP || LINE.includes("\n")) {
  throw new Error(`entry must be one line of 1..${CAP} characters, got ${LINE.length}`);
}
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const inputs = existsSync(inDir) ? readdirSync(inDir).filter((n) => n.endsWith(".in")) : [];
for (const name of inputs) {
  writeFileSync(join(outDir, name.replace(/\.in$/, "") + ".out"), LINE + "\n");
}
writeFileSync(join(outDir, "entry.txt"), LINE);

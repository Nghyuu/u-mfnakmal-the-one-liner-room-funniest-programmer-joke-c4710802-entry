// The One-Liner Room: Funniest Programmer Joke
// Writes one original programmer joke (<=140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My code finally passed all the tests \u2014 turns out it was just reading the answer key I left in the comments.";

const OUTPUT_FILE = "entry.txt";
const FILE_MODE = 0o644;

function resolveOutputDir(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return outDir;
}

function writeJoke(outDir: string): string {
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, OUTPUT_FILE);
  writeFileSync(outFile, JOKE, "utf8");
  try {
    chmodSync(outFile, FILE_MODE);
  } catch {
    // File permissions are best-effort; the content is already written.
  }
  return outFile;
}

writeJoke(resolveOutputDir());

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Printer Apology: one line, at most 120 characters, written to /output/entry.txt.
// The program is a fixed, deterministic writer: no clock, no randomness, no network.
const TEXT =
  "I'm sorry I jammed. You feed me clearance paper and ask for colour. Everything I do now is a cry for toner.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// The gate: UTF-8 text of 1 to 120 characters, not only white space.
const byteLength = new TextEncoder().encode(TEXT).length;
if (byteLength < 1 || byteLength > 120 || TEXT.trim().length === 0) {
  throw new Error(`entry.txt would be invalid: ${byteLength} bytes`);
}
if (byteLength !== TEXT.length) {
  throw new Error("entry must be plain single-byte UTF-8 text");
}

writeFileSync(join(outDir, "entry.txt"), TEXT, { encoding: "utf-8" });

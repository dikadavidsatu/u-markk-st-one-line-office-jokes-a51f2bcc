// One-Line Office Jokes
// make.fun entry — writes a single one-line office joke to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt) and prints
// the same line to stdout.
//
// The joke:
//
//   The office printer has flashed "low toner" since March — it
//   isn't broken, it's just the only one here that gives months
//   of notice before it quits.
//
// Why this line, beat by beat:
//   * It turns on a real, specific detail of office life: the
//     printer's low-toner warning that everyone has watched blink
//     for months while the printer keeps printing anyway. It is
//     not generic talk about work being hard.
//   * The setup is a plain, true-sounding observation — the
//     warning has been on since March — so the line reads clearly
//     in one pass and needs no explaining.
//   * The turn is held back to the final beat: "gives months of
//     notice before it quits". "Notice" does double duty — the
//     toner warning is literally a notice, and handing in your
//     notice is what an employee does before quitting — so the
//     printer becomes the office's most considerate leaver, the
//     only one polite enough to announce its resignation a whole
//     quarter ahead. The laugh lands on the last word: "quits".
//   * The wording is fresh: the low-toner light reframed as a
//     resignation letter is not a joke already going round the
//     internet.
//
// Entry layout:
//   * JOKE — the single-line joke text (exported, so the gate can
//     be checked without running main()).
//   * MAX_CHARS / MIN_CHARS — the competition's gate limits: the
//     sealed scorer accepts UTF-8 text of 1 to 199 characters.
//   * countChars — counts Unicode code points, not UTF-16 code
//     units, so the em dash counts as one character, matching how
//     a character limit is naturally read.
//   * isSingleLine — the joke must sit on one line: no line breaks
//     anywhere in the text.
//   * isValidEntry — the full gate, checked before writing and
//     again on the file read back afterwards.
//   * outputPath — where the graded entry is written: the
//     MAKEFUN_OUTPUT_DIR the grader sets, else /output.
//   * describeGate — a one-line gate report for error messages.
//   * verifyWritten — reads the written file back and proves it
//     is the joke, unchanged and still inside the gate.
//   * main — validates, writes, reads back, verifies, prints.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

export const JOKE =
  "The office printer has flashed 'low toner' since March — it isn't broken, it's just the only one here that gives months of notice before it quits.";

export const MAX_CHARS = 199;
export const MIN_CHARS = 1;

/** Counts Unicode code points, so an em dash counts as one character. */
export function countChars(text: string): number {
  return [...text].length;
}

/** True when the text holds no line break of either flavour. */
export function isSingleLine(text: string): boolean {
  return !text.includes("\n") && !text.includes("\r");
}

/**
 * The competition gate: UTF-8 text of 1 to 199 characters, not
 * only white space, on a single line. (UTF-8-ness is a property
 * of how main() writes the file; everything else is checked here.)
 */
export function isValidEntry(text: string): boolean {
  if (typeof text !== "string") return false;
  const chars = countChars(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) return false;
  if (text.trim().length === 0) return false;
  if (!isSingleLine(text)) return false;
  return true;
}

/**
 * The file the grader reads: entry.txt inside the output
 * directory the harness names (MAKEFUN_OUTPUT_DIR), falling back
 * to /output, the path the competition's rules publish.
 */
export function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

/**
 * A one-line report of how a text stands against the gate, used
 * in error messages so a failure says exactly which limit broke
 * instead of just refusing.
 */
export function describeGate(text: string): string {
  const chars = countChars(text);
  const parts = [
    `${chars}/${MAX_CHARS} chars`,
    isSingleLine(text) ? "single line" : "HAS LINE BREAKS",
    text.trim().length > 0 ? "non-blank" : "BLANK",
  ];
  return parts.join(", ");
}

/**
 * Reads the entry file back and proves it is byte-for-byte the
 * joke and still inside the gate, so a partial write or an
 * encoding slip fails loudly here rather than silently shipping
 * an invalid entry to the judge.
 */
export function verifyWritten(path: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== JOKE) {
    throw new Error(`Read-back mismatch at ${path}: file is not the joke`);
  }
  if (!isValidEntry(written)) {
    throw new Error(`Read-back fails the gate: ${describeGate(written)}`);
  }
}

function main(): void {
  if (!isValidEntry(JOKE)) {
    throw new Error(`Joke fails the gate: ${describeGate(JOKE)}`);
  }
  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JOKE, "utf8");
  verifyWritten(path);
  // The graded text is the file; the same line is also printed,
  // so a human running the program sees the entry itself.
  console.log(JOKE);
}

main();

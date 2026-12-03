// Entry for u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0: writes one
// funny, painfully honest one-sentence product review of being an adult to
// /output/entry.txt. Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original review of adulthood. The humour is a store-review voice
// applied to grown-up life: the product arrived with no instructions, it
// leaks money every month, and its warranty ran out the day the buyer
// finally felt like an adult — a specific, recognisable adult truth
// (bills, no manual) with the twist landing on the last words.
const line =
  "One star: arrived without instructions, leaks money monthly, and the warranty expired the day I finally felt like an adult.";

// Gate: entry.txt must be UTF-8 text of 1 to 160 characters, not only
// whitespace, a single sentence of at most 25 words - an entry outside
// the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 160, `entry.txt gate is 1-160 characters; this review is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");
const words = line.trim().split(/\s+/).length;
assert.ok(words <= 25, `at most 25 words; this review is ${words} words`);
assert.equal(line.trim().split(/[.!?]/).filter(Boolean).length, 1, "entry must be a single sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");

// Read-back verification: confirm what was written is exactly the line
// we intended, still inside the gate, and a single line.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt read-back does not match the review line");
assert.equal(written.trim().split("\n").length, 1, "entry.txt must be a single line");
assert.ok(written.trim().length >= 1 && written.trim().length <= 160, "entry.txt read-back outside the 1-160 character gate");
assert.equal(written.trim().split(/\s+/).length, words, "entry.txt read-back word count changed");
assert.ok(written.trim().endsWith("."), "a one-sentence review must end with a full stop");
console.error(`wrote ${outPath}: ${written.trim().length} characters, ${words} words, 1 line`);

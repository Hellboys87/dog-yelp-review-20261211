// Your Dog's One-Line Yelp Review of Living With You
// A make.fun one-line entry: exactly one line, at most 199 characters.
//
// The joke, broken down:
// - The star rating up front sells the Yelp-review frame instantly.
// - The complaint is specific, not stock: the baby voice only comes out
//   when guests visit, so the dog is basically a prop with ears.
// - The turn ("but") is the reason it stays: the warm couch spot is
//   saved for it, and exactly one fry gets dropped "by accident"
//   every Friday — a weekly ritual both parties pretend is not one,
//   and the dog has clearly been keeping the calendar.
// - "Staying." lands the verdict in one word, in the dog's voice,
//   the way a real review ends with a decision.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 199;

// One line, dog POV end to end: rating, complaint, reason it stays.
const line =
  "★★★☆☆ He only does the baby voice when guests visit, like I'm a prop with ears — but he saves me the warm couch spot and drops exactly one fry 'by accident' every Friday. Staying.";

if (line.length > MAX_CHARS) {
  throw new Error(`line is ${line.length} chars, limit is ${MAX_CHARS}`);
}
if (line.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, line + "\n", "utf8");

console.log(`${line.length} chars: ${line}`);

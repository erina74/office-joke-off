// Office Joke-Off entry: writes one original one-sentence office joke
// to /output/entry.txt (the file the judge reads).
// The gate requires UTF-8 text of 1 to 199 characters, not only
// whitespace, so validate before writing and fail loudly otherwise.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My boss said to think outside the box, so I took the box home and called it remote work.";

// One sentence: exactly one period, closing the line.
if (
  JOKE.length < 1 ||
  JOKE.length > 199 ||
  JOKE.trim().length === 0 ||
  JOKE.split(".").length !== 2 ||
  !JOKE.endsWith(".")
) {
  throw new Error(`Joke fails the gate: ${JOKE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to /output/entry.txt`);

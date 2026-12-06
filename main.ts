// Vibe Check — make.fun entry
// Writes one funny, specific sentence naming the vibe this very codebase
// gives off, to /output/entry.txt (the file the house gate scores).
//
// The sentence: this repo is a single TypeScript file whose whole job is
// to write one sentence about itself — and it is so nervous about the
// one-sentence rule that it counts its own periods before it dares to
// write the file.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "This codebase is one TypeScript file that writes a single sentence about its own vibe, then counts its own periods twice because it does not trust itself.";

// Self-check the house gate before writing: 1-199 chars, exactly one
// sentence. A sentence-ending mark only counts when it is followed by
// whitespace or end-of-line, so a dot inside a word (a path, a domain)
// can never fake a second sentence.
const terminators = SENTENCE.match(/[.!?](?:\s|$)/g) ?? [];
if (SENTENCE.length < 1 || SENTENCE.length > 199) {
  throw new Error(`entry is ${SENTENCE.length} chars, must be 1-199`);
}
if (terminators.length !== 1) {
  throw new Error(`entry has ${terminators.length} sentences, must be 1`);
}
if (/\s\s/.test(SENTENCE) || SENTENCE.trim() !== SENTENCE) {
  throw new Error("entry has stray whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(SENTENCE);
console.log(`chars: ${SENTENCE.length}, sentences: ${terminators.length}`);

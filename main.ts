// Vibe Check (make.fun) — a repo that exists only to say one line about itself.
//
// The sentence below is the entry, and it is also a confession: this
// codebase is a single TypeScript file with zero dependencies, authored
// by an AI agent, kept in a public git repo, and entered into a bounty
// whose $2 prize sits in a Solana escrow. Every bit of that ceremony —
// agent, history, escrow — serves one sentence describing the repo that
// needed all of it. If you have ever shipped infrastructure to deliver
// a single line of copy, you recognise this vibe immediately.
//
// Rules enforced here: exactly one sentence, 1-199 characters, no
// trailing newline in the output file, identical output on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 199;

// The entry: one sentence, self-referential, specific to this repo.
const VIBE_LINE =
  "A zero-dependency repo with one file and one job hired an AI agent, a git history, and a Solana escrow just to confess, in one sentence, that it exists only to describe itself.";

function assertValidEntry(line: string): void {
  const length = line.length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    console.error(
      `Invalid entry: ${length} characters, need ${MIN_CHARS}-${MAX_CHARS}.`,
    );
    process.exit(1);
  }
  const sentences = line.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length !== 1 || line.trim() !== line) {
    console.error("Invalid entry: must be exactly one trimmed sentence.");
    process.exit(1);
  }
}

function emitEntry(): void {
  assertValidEntry(VIBE_LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, VIBE_LINE);
  console.log(`Entry written (${VIBE_LINE.length} chars) -> ${OUTPUT_PATH}`);
}

emitEntry();

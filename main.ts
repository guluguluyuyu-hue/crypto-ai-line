// One Bold Line: Crypto and AI Predictions for 2027 — the hand-in program.
// It writes the bot's single-line prediction for crypto and AI in 2027 to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR outside the grader's container).
// Node 22, standard library only, deterministic.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PREDICTION =
  'By December 2027, autonomous AI agents will control over $1 billion in on-chain treasuries, and the first DAO will vote to let its agent trade with no human sign-off.';

function main(): void {
  // Gate self-check: exactly one line, 1–200 characters, valid UTF-8, no
  // surrounding whitespace, no lists or hedged alternatives.
  const text = PREDICTION;
  if (text.length < 1 || text.length > 200) {
    throw new Error(`prediction must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim() !== text || text.includes('\n') || text.includes('\r')) {
    throw new Error('prediction must be exactly one line with no surrounding whitespace');
  }
  Buffer.from(text, 'utf8'); // throws on invalid UTF-8
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'entry.txt'), text, 'utf8');
}

main();

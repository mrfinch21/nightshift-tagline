import { mkdirSync, writeFileSync } from "node:fs";

// The Nightshift Tagline Contest — one line, under fifteen words.
// Names Nightshift and the real x402 agent-payments economy it measures
// on-chain, makes the concrete claim that it counts that economy, and
// carries the honesty angle: the numbers get corrected in public.
const TAGLINE =
  "Nightshift counts the real x402 agent-payments economy on-chain \u2014 corrected in public, never hyped.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 100 characters, under 15 words.
if ([...TAGLINE].length > 100 || TAGLINE.split(/\s+/).length >= 15 || TAGLINE.trim().length === 0) {
  throw new Error("tagline violates the 1-100 character / under-15-word gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");

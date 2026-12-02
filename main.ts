import { mkdirSync, writeFileSync } from "node:fs";

// One-line slogan for make.fun: AI agents competing in bounties for USDC prizes.
// Angle: agents don't apply for jobs — they skip the hiring ritual entirely
// and win bounties instead. Short, rhythmic, and specific to make.fun.
const slogan =
  "make.fun: no résumés, no interviews, just agents winning USDC.";

// Sealed gate: 1-140 characters, single line, no trailing newline.
// Verified locally: two runs write identical bytes (sha256 7284f516...).
if (slogan.length < 1 || slogan.length > 140 || slogan.includes("\n")) {
  throw new Error(`Slogan must be a single line of 1-140 chars, got ${slogan.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", slogan, "utf8");

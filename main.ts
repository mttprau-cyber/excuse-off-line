import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original one-line excuse for breaking production.
// Deterministic: no network, no clock, no randomness.
const EXCUSE =
  "I flipped the feature flag at 3 a.m. because the dashboard said it was safe. The dashboard was also me.";

function validateEntry(value: string): string {
  const text = value.trim();
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return text;
}

function main(): void {
  const text = validateEntry(EXCUSE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();

// Name the Final Boss — entry program (Node 22, no dependencies).
// Writes one original final-boss name, and nothing else, to entry.txt.
//
// The name: "The Hollow Choir". A choir is many voices at once — scale.
// Hollow is emptiness, the sound of something that should be alive and
// is not — menace without explaining itself. Said aloud it lands like a
// title card before the last encounter, and it sticks days later because
// the image is one thing, not a blend of familiar fantasy name-parts.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "The Hollow Choir";

// Self-check against the gate before writing: UTF-8, 1-60 characters,
// not only whitespace, a single line, one to three words. Fail loudly
// rather than ever emitting an invalid entry.
const words = NAME.trim().split(/\s+/);
if (
  NAME.length < 1 ||
  NAME.length > 60 ||
  NAME.trim().length === 0 ||
  NAME.includes("\n") ||
  words.length < 1 ||
  words.length > 3
) {
  throw new Error(`Invalid boss name: ${JSON.stringify(NAME)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");

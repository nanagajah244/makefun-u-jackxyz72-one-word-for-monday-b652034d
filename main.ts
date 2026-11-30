// One Word for Monday — entry program.
//
// Writes a single word proposed as the new name for Monday to
// <output dir>/entry.txt. The word is a constant: the program is fully
// deterministic and uses only the Node standard library.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Zestday — "zest" (lively energy, brisk) + "day" (weekday-name shape).
// Reads as a proper name on a calendar, is easy to say and remember after
// hearing it once, and slides into any sentence Monday fits:
// "See you on Zestday", "Zestday morning", "next Zestday".
const WORD = "Zestday";

// Gate check, mirrored from the competition rules: the entry must be UTF-8
// text of 1–20 characters, not whitespace-only, a single word with no
// spaces. Fail loudly instead of ever writing an invalid entry.
if (
  WORD.length < 1 ||
  WORD.length > 20 ||
  WORD.trim().length === 0 ||
  /\s/.test(WORD)
) {
  throw new Error(`Invalid entry word: ${JSON.stringify(WORD)}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// Exactly the word, no trailing newline: 7 bytes, the smallest form of it.
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");

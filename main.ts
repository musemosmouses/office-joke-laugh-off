import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line joke about office life. Chosen angle: the office plants are the
// only things thriving, because they are never told to "do more with less".
// It dodges the banned recycled material (no printer, no Monday, no generic
// meeting punchline) and turns a piece of corporate jargon back on itself,
// so the twist lands fresh for a reader who has heard a thousand office jokes.
// The other drafts lost for a reason: the commute/camera line leans on a
// familiar meeting trope, "per my last email" is already a meme, and the
// always-open door is a decades-old manager cliche. Plants had the freshest
// angle, and every word of the line earns its place.
const entry =
  "The office plants are the only ones thriving here — probably because nobody's ever asked them to do more with less.";

// Gate: the entry must be UTF-8, 1-200 characters, a single line, and not
// only whitespace. This line is 115 characters (117 bytes: the em dash is
// two bytes in UTF-8), one line, no trailing newline. Write it out.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

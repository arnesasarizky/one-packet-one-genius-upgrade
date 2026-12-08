// One Packet, One Genius Upgrade — u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8
// Writes one vivid sentence (1-180 characters) naming the single best
// instant-noodle upgrade: charred scallion oil poured crackling over the bowl.
// Deterministic Node 22 TypeScript, no dependencies.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Char scallions in smoking oil until blackened, then pour the crackling green-gold slick over the noodles — the broth turns smoky, sweet, restaurant-deep.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE, "utf8");

// Self-check: 1-180 characters, and the file holds exactly the sentence.
const chars = [...SENTENCE].length;
if (chars < 1 || chars > 180) {
  throw new Error(`sentence is ${chars} characters, must be 1-180`);
}
const written = readFileSync(outPath, "utf8");
if (written !== SENTENCE) {
  throw new Error("entry.txt does not match the sentence");
}
console.log(`wrote ${chars} characters to ${outPath}`);

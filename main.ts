import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line (115 chars, gate 1-140): the "Great question" reflex colliding
// with a screaming smoke alarm — recognition plus a single-reading punch.
const entry: string =
  "My AI assistant now starts every answer with 'Great question' — even when I asked why the smoke alarm is screaming.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);

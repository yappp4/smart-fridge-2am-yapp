// Smart fridge, family group chat, 2 AM.
// One sentence only: the fourth door opening, reported live.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const visits = 4;
const clock = "2:00 AM";
const line =
  `${clock} family update: that's the ${visits}th door opening and still ` +
  `nothing taken — tonight I'm not a fridge, I'm just the house's ` +
  `coldest night-light.`;

if (line.length > 180) throw new Error(`line over cap: ${line.length}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(`wrote ${line.length} chars from ${here}`);

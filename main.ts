import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Added: Ctrl+Z support for things said out loud.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

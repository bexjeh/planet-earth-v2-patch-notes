import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Spoken words get an undo at last: the whole entry is this one string.
const spokenUndo = "Added: Ctrl+Z support for things said out loud.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), spokenUndo, "utf8");

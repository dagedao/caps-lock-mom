// Caps Lock Mom: deliver the text exactly as typed, shouting and all.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const momsText = join(repoRoot, "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(momsText, join(outDir, "entry.txt"));
console.log("TEXT SENT. YOUR BROTHER STILL OWES ME $40. LOVE, MOM");

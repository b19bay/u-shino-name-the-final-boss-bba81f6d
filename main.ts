// u-shino-name-the-final-boss-bba81f6d
// Writes the final boss's name, one line, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Vexmar the Unwritten`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!ENTRY.trim()) throw new Error("entry text must not be empty");
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const text = "Dad, I still have your voicemail about the porch light, and I wish I'd called back that Sunday instead of assuming there'd be another one.";

const outDir = process.env.OUTPUT_DIR || "/output";
const outFile = outDir + "/entry.txt";

process.umask(0o022);
mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(outFile, text + "\n", "utf8");
chmodSync(outFile, 0o644);

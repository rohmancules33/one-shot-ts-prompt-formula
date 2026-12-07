import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Program ini hanya menyalin formula.txt ke <out>/entry.txt tanpa mengubah isi,
// karena gate menilai tepat isi entry.txt (1–1000 karakter).
const formula = readFileSync(join(here, "formula.txt"), "utf8");
writeFileSync(join(outDir, "entry.txt"), formula, "utf8");

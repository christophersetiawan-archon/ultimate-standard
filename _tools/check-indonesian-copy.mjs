#!/usr/bin/env node
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const SKIP_DIRS = new Set([
  "node_modules",
  ".next",
  ".astro",
  ".wrangler",
  "dist",
  "build",
  ".git",
  "tests",
  "__tests__",
  "scripts",
  "e2e",
]);

const EXTS = [".ts", ".tsx", ".astro", ".mdx"];

const RULES = [
  { id: "calque-pratinjau", re: /\bpratinjau\b|\bmempratinjau\b/i, hint: "use lihat/cek/tampilan/preview" },
  { id: "calque-dasbor", re: /\bdasbor\b/i, hint: "use dashboard (B2B) or beranda (consumer)" },
  { id: "calque-kueri", re: /\bkueri\b/i, hint: "use pencarian/kata kunci/tanya AI" },
  { id: "calque-galat", re: /\bgalat\b/i, hint: "state the real error and next step" },
  { id: "calque-perangkat-lunak", re: /\bperangkat lunak\b|\bperanti lunak\b/i, hint: "use software or aplikasi" },
  { id: "calque-basis-data", re: /\bbasis data\b|\bpangkalan data\b/i, hint: "use database" },
  { id: "calque-dwibahasa", re: /\bdwibahasa\b/i, hint: "use dua bahasa or bilingual" },
  { id: "calque-berbantuan", re: /\bberbantuan\b/i, hint: "use berbasis AI or dibantu AI" },
  { id: "calque-lugas", re: /\blugas\b/i, hint: "use jelas/simpel/mudah dipahami" },
  { id: "calque-segarkan", re: /\bsegarkan\b/i, hint: "use muat ulang or refresh" },
  { id: "calque-sunting", re: /\bsunting\b|\bmenyunting\b/i, hint: "use ubah or edit" },
  { id: "calque-menyerahkan", re: /\bmenyerahkan\b/i, hint: "use kirim or simpan" },
  { id: "calque-perutean", re: /\bperutean\b/i, hint: "use routing" },
  { id: "calque-peladen", re: /\bpeladen\b/i, hint: "use server" },
  { id: "calque-tembolok", re: /\btembolok\b/i, hint: "use cache" },
  { id: "calque-menginisialisasi", re: /\bmenginisialisasi\b/i, hint: "use memulai or menyiapkan" },
  { id: "calque-memungkinkan-anda", re: /\bmemungkinkan anda untuk\b/i, hint: "rewrite active or memudahkan tim" },
  { id: "calque-oleh-karena-itu", re: /\boleh karena itu\b/i, hint: "use sehingga/jadi/period" },
  { id: "calque-dengan-demikian", re: /\bdengan demikian\b/i, hint: "use hasilnya/jadi/period" },
  { id: "calque-kaca-pastel", re: /\bkaca pastel\b/i, hint: "keep Pastel Glass" },
  { id: "calque-cocok-3-arah", re: /\bcocok 3-arah\b/i, hint: "use cek silang PO vs Invoice" },
  { id: "calque-antrean-pengecualian", re: /\bantrean pengecualian\b/i, hint: "use antrean dokumen/verifikasi" },
  { id: "calque-tidak-boleh-kosong", re: /\btidak boleh kosong\b/i, hint: "use <Field> wajib diisi" },
];

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      walk(full, out);
    } else if (EXTS.some((ext) => entry.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const targetArg = args.find((a) => !a.startsWith("--"));

if (!targetArg) {
  console.error("Usage: node check-indonesian-copy.mjs <targetDir> [--strict]");
  process.exit(2);
}

const targetDir = resolve(targetArg);
const files = walk(targetDir);
const hits = [];

for (const file of files) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (line.trim().startsWith("//") || line.trim().startsWith("*")) continue;
    for (const rule of RULES) {
      if (rule.re.test(line)) {
        hits.push({
          file: relative(targetDir, file),
          line: i + 1,
          rule: rule.id,
          hint: rule.hint,
          text: line.trim().slice(0, 140),
        });
      }
    }
  }
}

for (const h of hits) {
  console.log(`${h.file}:${h.line} [${h.rule}] (${h.hint}) -> ${h.text}`);
}
console.log(`INDONESIAN_COPY_HITS=${hits.length} (scanned ${files.length} files in ${targetDir})`);

if (strict && hits.length > 0) {
  process.exit(1);
}

#!/usr/bin/env node
/**
 * Zero-dependency deterministic P0 UI/UX auditor for the Ultimate Standard.
 * Checks 6 core/DONT.md hard bans and optionally chains check-origin-motion.mjs
 * and check-indonesian-copy.mjs.
 *
 * Usage:
 *   node _tools/audit-p0.mjs <target-dir> [--strict] [--json] [--id-copy] [--no-origin-motion]
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const strict = args.includes("--strict");
const asJson = args.includes("--json");
const checkIdCopy = args.includes("--id-copy");
const skipOriginMotion = args.includes("--no-origin-motion");
const targetArg = args.find((a) => !a.startsWith("--")) || ".";
const targetDir = path.resolve(targetArg);

if (!fs.existsSync(targetDir)) {
  console.error(`Target directory not found: ${targetDir}`);
  process.exit(2);
}

const SKIP_DIRS = new Set([
  "node_modules",
  ".next",
  ".astro",
  ".git",
  ".open-next",
  ".wrangler",
  "dist",
  "build",
  "coverage",
  "tests",
  "__tests__",
  "e2e",
  "scripts",
  "graphify-out",
]);
const SCAN_EXT = new Set([".tsx", ".jsx", ".astro", ".html", ".vue", ".svelte", ".css", ".ts", ".js"]);
const MARKUP_EXT = new Set([".tsx", ".jsx", ".astro", ".html", ".vue", ".svelte"]);

const DOT_TAG_RE = /<(?:span|div|i)\b[^>]*class(?:Name)?=(["'{`])([^"'}`]*\brounded-full\b[^"'}`]*)\1[^>]*>/gi;
const DOT_SIZE_RE = /\b(?:w-(?:1|1\.5|2|\[[4-9]px\]|\[10px\])|h-(?:1|1\.5|2|\[[4-9]px\]|\[10px\])|size-(?:1|1\.5|2))\b/;
const DOT_COLOR_RE = /\bbg-(?:emerald|green|lime|blue|sky|cyan|indigo|violet|purple|pink|rose|red|orange|amber|yellow|teal|primary|accent)-\d{2,3}\b/;
const INLINE_STYLE_HTML_RE = /\bstyle\s*=\s*(?:"[^"]*"|'[^']*'|\{\{)/i;
const OUTLINE_NONE_RE = /\boutline-none\b|\boutline\s*:\s*none\b/i;
const FOCUS_VISIBLE_RE = /\bfocus-visible(?::|-)|\bfocus-ring-ignore\b|\b:focus-visible\b/;
const SELECT_TAG_RE = /<select\b[^>]*>/gi;
const SELECT_BAD_CLASS_RE = /\b(?:h-(?:\d+|\[[^\]]+\])|py-0|p-0|leading-none)\b/;
const ROLE_BUTTON_RE = /\brole\s*=\s*["']button["']/i;
const NESTED_INTERACTIVE_RE = /<(?:button|a)\b/i;
const SVG_ROLE_IMG_RE = /<svg\b[^>]*\brole\s*=\s*["']img["'][^>]*>([\s\S]*?)<\/svg>/gi;
const SVG_INTERACTIVE_RE = /\brole\s*=\s*["']button["']|\btabIndex\s*=/i;

function walk(dir, out = []) {
  const stat = fs.statSync(dir);
  if (stat.isFile()) return [dir];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (SCAN_EXT.has(path.extname(entry.name).toLowerCase())) out.push(full);
  }
  return out;
}

function lineNumberAt(text, index) {
  let line = 1;
  for (let i = 0; i < index; i++) {
    if (text.charCodeAt(i) === 10) line++;
  }
  return line;
}

function hasIgnore(lines, lineIdx, token) {
  const cur = lines[lineIdx] || "";
  const prev = lineIdx > 0 ? lines[lineIdx - 1] : "";
  return cur.includes(token) || prev.includes(token);
}

function stripCommentsPreserveLines(text) {
  return text
    .replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
}

function findEnclosingSelector(lines, lineIdx) {
  for (let i = lineIdx; i >= 0 && i >= lineIdx - 15; i--) {
    const line = lines[i];
    const brace = line.indexOf("{");
    if (brace !== -1) {
      const sel = line.slice(0, brace).trim();
      const first = sel.split(",")[0].trim();
      const clsMatch = first.match(/(\.[A-Za-z0-9_-]+)/);
      return clsMatch ? clsMatch[1] : first;
    }
  }
  return "";
}

function hasFileFocusVisible(content, selector) {
  if (!selector) return false;
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`${escaped}(?:\\[[^\\]]*\\])?:focus-visible\\b`);
  return re.test(content);
}

const files = walk(targetDir);
const findings = [];

for (const file of files) {
  const ext = path.extname(file).toLowerCase();
  const rel = path.relative(process.cwd(), file) || file;
  const rawContent = fs.readFileSync(file, "utf8");
  const content = stripCommentsPreserveLines(rawContent);
  const rawLines = rawContent.split(/\r?\n/);
  const lines = content.split(/\r?\n/);

  if (MARKUP_EXT.has(ext)) {
    // 1. p0-decorative-dot
    for (const m of content.matchAll(DOT_TAG_RE)) {
      const tag = m[0];
      const cls = m[2];
      if (!DOT_SIZE_RE.test(cls) || !DOT_COLOR_RE.test(cls)) continue;
      const ln = lineNumberAt(content, m.index ?? 0);
      if (tag.includes("data-live-telemetry") || hasIgnore(lines, ln - 1, "telemetry-dot-ignore")) continue;
      findings.push({
        rule: "p0-decorative-dot",
        severity: "error",
        file: rel,
        line: ln,
        message: "Decorative colored status dot detected. Bind to data-live-telemetry or remove.",
      });
    }

    // 2. p0-inline-style
    for (let i = 0; i < lines.length; i++) {
      if (!INLINE_STYLE_HTML_RE.test(lines[i])) continue;
      if (hasIgnore(rawLines, i, "csp-style-ignore")) continue;
      findings.push({
        rule: "p0-inline-style",
        severity: "error",
        file: rel,
        line: i + 1,
        message: "Inline style attribute detected (violates strict CSP style-src-attr 'none').",
      });
    }

    // 4. p0-select-centering
    for (const m of content.matchAll(SELECT_TAG_RE)) {
      const tag = m[0];
      if (!SELECT_BAD_CLASS_RE.test(tag)) continue;
      const ln = lineNumberAt(content, m.index ?? 0);
      if (hasIgnore(lines, ln - 1, "select-center-ignore")) continue;
      findings.push({
        rule: "p0-select-centering",
        severity: "error",
        file: rel,
        line: ln,
        message: "Native <select> uses fixed h-*, py-0/p-0, or leading-none; use symmetric py-* + leading-*.",
      });
    }

    // 5. p0-nested-interactive-card
    for (let i = 0; i < lines.length; i++) {
      if (!ROLE_BUTTON_RE.test(lines[i])) continue;
      if (hasIgnore(lines, i, "card-isolation-ignore")) continue;
      if (/<\/(?:div|article|section|li|a)>\s*$/i.test(lines[i])) continue;
      const end = Math.min(lines.length, i + 20);
      for (let j = i + 1; j < end; j++) {
        if (NESTED_INTERACTIVE_RE.test(lines[j])) {
          findings.push({
            rule: "p0-nested-interactive-card",
            severity: "warning",
            file: rel,
            line: j + 1,
            message: `Interactive element near role="button" container at line ${i + 1}; split .card-main from .card-actions.`,
          });
          break;
        }
        if (lines[j].includes("</div>") || lines[j].includes("</article>") || lines[j].includes("</section>")) {
          break;
        }
      }
    }

    // 6. p0-svg-role-img-interactive
    for (const m of content.matchAll(SVG_ROLE_IMG_RE)) {
      const body = m[1];
      if (!SVG_INTERACTIVE_RE.test(body)) continue;
      const ln = lineNumberAt(content, m.index ?? 0);
      findings.push({
        rule: "p0-svg-role-img-interactive",
        severity: "error",
        file: rel,
        line: ln,
        message: '<svg role="img"> contains focusable/button children, hiding them from assistive tech.',
      });
    }
  }

  // 3. p0-outline-none-no-focus (markup + CSS)
  for (let i = 0; i < lines.length; i++) {
    if (!OUTLINE_NONE_RE.test(lines[i])) continue;
    const windowText = lines.slice(Math.max(0, i - 1), Math.min(lines.length, i + 3)).join(" ");
    if (FOCUS_VISIBLE_RE.test(windowText) || hasIgnore(rawLines, i, "focus-ring-ignore")) continue;
    if (ext === ".css" || ext === ".html" || ext === ".astro" || ext === ".vue" || ext === ".svelte") {
      const sel = findEnclosingSelector(lines, i);
      if (hasFileFocusVisible(content, sel)) continue;
    }
    findings.push({
      rule: "p0-outline-none-no-focus",
      severity: "error",
      file: rel,
      line: i + 1,
      message: "outline-none without a replacement focus-visible ring (>= 3:1 contrast).",
    });
  }
}

const subAudits = [];

function runSubAuditor(name, scriptFile, extraArgs = []) {
  const scriptPath = path.join(__dirname, scriptFile);
  if (!fs.existsSync(scriptPath)) return;
  const res = spawnSync(process.execPath, [scriptPath, targetDir, ...extraArgs], { encoding: "utf8" });
  const combined = ((res.stdout || "") + (res.stderr || "")).trim();
  subAudits.push({
    auditor: name,
    exitCode: res.status ?? 0,
    output: combined,
  });
}

if (!skipOriginMotion) {
  runSubAuditor("check-origin-motion", "check-origin-motion.mjs");
}
if (checkIdCopy) {
  runSubAuditor("check-indonesian-copy", "check-indonesian-copy.mjs");
}

const errors = findings.filter((f) => f.severity === "error");
const warnings = findings.filter((f) => f.severity === "warning");

if (asJson) {
  console.log(
    JSON.stringify(
      {
        target: targetDir,
        filesScanned: files.length,
        errors: errors.length,
        warnings: warnings.length,
        findings,
        subAudits,
      },
      null,
      2
    )
  );
} else {
  console.log(`audit-p0: scanned ${files.length} file(s) in ${targetDir}`);
  for (const f of findings) {
    console.log(`  [${f.severity.toUpperCase()}] ${f.rule} ${f.file}:${f.line} - ${f.message}`);
  }
  for (const sa of subAudits) {
    if (sa.output) {
      console.log(`\n--- ${sa.auditor} (exit ${sa.exitCode}) ---`);
      console.log(sa.output);
    }
  }
  console.log(`\nSummary: ${errors.length} P0 error(s), ${warnings.length} warning(s).`);
}

const subFailed = subAudits.some((s) => s.exitCode !== 0 && strict);
if (errors.length > 0 || (strict && warnings.length > 0) || subFailed) {
  process.exit(1);
}
process.exit(0);

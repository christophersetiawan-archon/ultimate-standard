#!/usr/bin/env node
/**
 * Zero-dependency static auditor for origin-aware open/close UI motion.
 * Usage:
 *   node check-origin-motion.mjs <target-dir> [--strict]
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const targetArg = args.find((a) => !a.startsWith("--")) || ".";
const targetDir = path.resolve(targetArg);

if (!fs.existsSync(targetDir)) {
	console.error(`Target directory not found: ${targetDir}`);
	process.exit(2);
}

const SKIP_DIRS = new Set(["node_modules", ".next", ".git", ".open-next", ".wrangler", "dist", "build"]);
const CODE_EXT = new Set([".tsx", ".jsx", ".astro", ".ts", ".js"]);
const CSS_EXT = new Set([".css"]);
const OVERLAY_FILE_RE = /(modal|drawer|sheet|popover|menu|shell|dialog|collapse|dropdown)/i;
const PRESENCE_HINT_RE = /(data-state|data-open|usePresence|@starting-style|allow-discrete|isClosing|unmountSuspended)/;
const ABRUPT_UNMOUNT_RE = /if\s*\(\s*!\s*(?:open|isOpen|visible|isVisible)\b[^)]*\)\s*return\s+null/;
const LAYOUT_TRANSITION_RE = /\b(transition-all|transition-\[(?:height|width|left|top|right|bottom|max-height)\])/g;
const INLINE_ORIGIN_STYLE_RE = /style=\{\{[^}]*\b(transformOrigin|transform|left|top|height)\s*:/;
const COMMIT_STYLES_RE = /\.commitStyles\s*\(/;
const CSS_KEYFRAMES_RE = /@keyframes\s+([\w-]+)/g;

function walk(dir, out = []) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		if (SKIP_DIRS.has(entry.name)) continue;
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) walk(full, out);
		else out.push(full);
	}
	return out;
}

const findings = [];
const files = walk(targetDir);

for (const file of files) {
	const ext = path.extname(file).toLowerCase();
	if (!CODE_EXT.has(ext) && !CSS_EXT.has(ext)) continue;

	const rel = path.relative(targetDir, file).replace(/\\/g, "/");
	const content = fs.readFileSync(file, "utf8");
	const lines = content.split(/\r?\n/);

	if (CODE_EXT.has(ext)) {
		const isOverlayFile = OVERLAY_FILE_RE.test(path.basename(file));
		const hasPresence = PRESENCE_HINT_RE.test(content);

		lines.forEach((line, idx) => {
			const lineNo = idx + 1;

			if (isOverlayFile && !hasPresence && ABRUPT_UNMOUNT_RE.test(line)) {
				findings.push({
					rule: "abrupt-unmount-overlay",
					file: rel,
					line: lineNo,
					snippet: line.trim(),
				});
			}

			for (const match of line.matchAll(LAYOUT_TRANSITION_RE)) {
				findings.push({
					rule: "layout-thrash-transition",
					file: rel,
					line: lineNo,
					snippet: match[1],
				});
			}

			if (INLINE_ORIGIN_STYLE_RE.test(line)) {
				findings.push({
					rule: "csp-inline-origin-style",
					file: rel,
					line: lineNo,
					snippet: line.trim(),
				});
			}

			if (COMMIT_STYLES_RE.test(line)) {
				findings.push({
					rule: "csp-commit-styles",
					file: rel,
					line: lineNo,
					snippet: line.trim(),
				});
			}
		});
	}

	if (CSS_EXT.has(ext)) {
		const hasReducedMotion = /prefers-reduced-motion/.test(content);
		for (const match of content.matchAll(CSS_KEYFRAMES_RE)) {
			if (!hasReducedMotion) {
				const lineNo = content.slice(0, match.index).split(/\r?\n/).length;
				findings.push({
					rule: "missing-reduced-motion",
					file: rel,
					line: lineNo,
					snippet: `@keyframes ${match[1]}`,
				});
			}
		}
	}
}

const counts = {};
for (const f of findings) {
	counts[f.rule] = (counts[f.rule] || 0) + 1;
}

console.log(`Scanned ${files.length} files under ${targetDir}`);
console.log(`Findings: ${findings.length}`);
for (const [rule, count] of Object.entries(counts).sort()) {
	console.log(`  ${rule}: ${count}`);
}
for (const f of findings) {
	console.log(`[${f.rule}] ${f.file}:${f.line} -> ${f.snippet}`);
}

if (strict && findings.length > 0) {
	process.exit(1);
}

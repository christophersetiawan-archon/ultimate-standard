#!/usr/bin/env node
/**
 * Zero-dependency Sanzo Wada OKLCH contrast & schema verifier.
 * Recomputes exact floored WCAG 2.1 contrast ratios and APCA-W3 (0.0.98G-4g) Lc scores
 * for every curated palette theme in ../data/sanzo-wada-web-tokens.json.
 *
 * Usage:
 *   node _tools/verify-wada-contrast.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.resolve(__dirname, '../pillars/01-ui-ux-craft/data/sanzo-wada-web-tokens.json');

function hexToRgb01(hex) {
  const clean = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    throw new Error(`Invalid hex color: ${hex}`);
  }
  return [
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255,
  ];
}

function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb01(hex).map(srgbToLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function wcagContrastFloored(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  const ratio = (lighter + 0.05) / (darker + 0.05);
  return Math.floor(ratio * 100) / 100;
}

// APCA-W3 0.0.98G-4g simplified reference calculation
function apcaLc(textHex, bgHex) {
  const [tr, tg, tb] = hexToRgb01(textHex);
  const [br, bg, bb] = hexToRgb01(bgHex);
  let txtY = 0.2126729 * Math.pow(tr, 2.4) + 0.7151522 * Math.pow(tg, 2.4) + 0.0721750 * Math.pow(tb, 2.4);
  let bgY = 0.2126729 * Math.pow(br, 2.4) + 0.7151522 * Math.pow(bg, 2.4) + 0.0721750 * Math.pow(bb, 2.4);

  const blkThrs = 0.022;
  const blkClmp = 1.414;
  if (txtY < blkThrs) txtY += Math.pow(blkThrs - txtY, blkClmp);
  if (bgY < blkThrs) bgY += Math.pow(blkThrs - bgY, blkClmp);

  if (Math.abs(bgY - txtY) < 0.0005) return 0;

  const normBG = 0.56, normTXT = 0.57;
  const revBG = 0.65, revTXT = 0.62;
  const scaleBoW = 1.14, scaleWoB = 1.14;
  const loBoWoffset = 0.027, loWoBoffset = 0.027;
  const loClip = 0.1;

  let sapc = 0;
  let out = 0;
  if (bgY > txtY) {
    sapc = (Math.pow(bgY, normBG) - Math.pow(txtY, normTXT)) * scaleBoW;
    out = sapc < loClip ? 0 : sapc - loBoWoffset;
  } else {
    sapc = (Math.pow(bgY, revBG) - Math.pow(txtY, revTXT)) * scaleWoB;
    out = sapc > -loClip ? 0 : sapc + loWoBoffset;
  }
  return Math.round(out * 1000) / 10;
}

const CHECK_SPECS = [
  { key: 'textPrimaryOnCanvas', fg: 'text-primary', bg: 'bg-canvas', minWcag: 10.0, minAbsLc: 88 },
  { key: 'textPrimaryOnSurface', fg: 'text-primary', bg: 'bg-surface', minWcag: 10.0, minAbsLc: 85 },
  { key: 'textMutedOnCanvas', fg: 'text-muted', bg: 'bg-canvas', minWcag: 4.5, minAbsLc: 60 },
  { key: 'textMutedOnSurface', fg: 'text-muted', bg: 'bg-surface', minWcag: 4.5, minAbsLc: 58 },
  { key: 'accentInkOnAccent', fg: 'accent-primary-ink', bg: 'accent-primary', minWcag: 4.5, minAbsLc: 60 },
  { key: 'accentOnCanvas', fg: 'accent-primary', bg: 'bg-canvas', minWcag: 4.5, minAbsLc: 58 },
  { key: 'accentOnSurface', fg: 'accent-primary', bg: 'bg-surface', minWcag: 4.5, minAbsLc: 56 },
  { key: 'accentSecondaryOnSurface', fg: 'accent-secondary', bg: 'bg-surface', minWcag: 3.0, minAbsLc: 0 },
  { key: 'borderControlOnSurface', fg: 'border-control', bg: 'bg-surface', minWcag: 3.0, minAbsLc: 0 },
  { key: 'focusRingOnCanvas', fg: 'focus-ring', bg: 'bg-canvas', minWcag: 3.0, minAbsLc: 0 },
];

const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
const errors = [];
let checksPassed = 0;

if (!Array.isArray(data.curatedPalettes) || data.curatedPalettes.length !== 30) {
  errors.push(`Expected 30 curatedPalettes, got ${data.curatedPalettes?.length}`);
}
if (!Array.isArray(data.vol1ReferenceIndex) || data.vol1ReferenceIndex.length !== 348) {
  errors.push(`Expected 348 vol1ReferenceIndex entries, got ${data.vol1ReferenceIndex?.length}`);
}

for (const pal of data.curatedPalettes || []) {
  for (const polarity of ['light', 'dark']) {
    const theme = pal.themes?.[polarity];
    if (!theme) {
      errors.push(`${pal.id} missing ${polarity} theme`);
      continue;
    }
    const roles = theme.roles;
    const stored = theme.contrastChecks;
    for (const spec of CHECK_SPECS) {
      const fgHex = roles?.[spec.fg]?.hex;
      const bgHex = roles?.[spec.bg]?.hex;
      if (!fgHex || !bgHex) {
        errors.push(`${pal.id}.${polarity}.${spec.key}: missing hex for ${spec.fg} or ${spec.bg}`);
        continue;
      }
      const cr = wcagContrastFloored(fgHex, bgHex);
      const lc = apcaLc(fgHex, bgHex);
      const storedCr = stored?.[spec.key]?.wcag;
      if (typeof storedCr !== 'number' || Math.abs(storedCr - cr) > 0.02) {
        errors.push(`${pal.id}.${polarity}.${spec.key}: stored WCAG ${storedCr} != recomputed ${cr}`);
      }
      if (cr < spec.minWcag) {
        errors.push(`${pal.id}.${polarity}.${spec.key}: WCAG ${cr} < min ${spec.minWcag} (${fgHex} on ${bgHex})`);
      }
      if (spec.minAbsLc > 0 && Math.abs(lc) < spec.minAbsLc) {
        errors.push(`${pal.id}.${polarity}.${spec.key}: |APCA Lc| ${Math.abs(lc)} < min ${spec.minAbsLc} (${fgHex} on ${bgHex})`);
      }
      checksPassed++;
    }
  }
}

if (errors.length > 0) {
  console.error(`FAIL: ${errors.length} error(s) found:`);
  for (const e of errors.slice(0, 40)) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `OK: ${data.curatedPalettes.length} curated palettes x 2 themes (60 themes), ` +
  `${checksPassed} contrast pairs verified (exact floored WCAG 2.1 + APCA Lc), ` +
  `${data.vol1ReferenceIndex.length} Vol. 1 reference combinations present.`
);

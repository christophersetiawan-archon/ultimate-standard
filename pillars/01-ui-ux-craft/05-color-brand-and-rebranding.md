# 05. Color, Brand and Rebranding

Distilled from Tracks 2, 4, and 5 of `web-design-brand-color-systems` and **Refactoring UI** (`ref01`).

## 1. Perceptual Color Engineering (`oklch()`)

Use `oklch(L C H)` (`L: 0-1`, `C: 0-0.4`, `H: 0-360deg`) so equal `L` reads equally bright across hues. Always declare an sRGB hex fallback before `@supports (color: oklch(0 0 0))`.

| Parameter | Spec / Threshold | Notes |
|---|---|---|
| Neutral tint chroma | `C: 0.004-0.015` (locked to anchor hue `H`) | Avoid dead flat `#808080` gray |
| Light surfaces | Canvas `L=0.985`, Surface `L=0.962`, Elevated `L=0.998` | Crisp light-mode depth |
| Dark surfaces | Canvas `L=0.155`, Surface `L=0.200`, Elevated `L=0.245` | Replaces drop shadows |
| Accent chroma ceiling | `C <= 0.16` light; `C <= 0.14` dark | Prevents eye fatigue and clipping |
| 60-30-10 UI split | `60-70%` canvas/neutral, `20-30%` secondary/ink, `5-10%` accent/CTAs | Viewport area budget |

**12-step functional scale (Radix pattern):**
- `1-2`: app canvas & subtle backgrounds
- `3-5`: interactive backgrounds (`default`, `hover`, `active`)
- `6-8`: borders (`subtle`, `interactive`, `focus`; interactive `>= 3.0:1`)
- `9-10`: solid brand fills (`default`, `hover`; paired text `>= 4.5:1`)
- `11-12`: muted text (`11`, `>= 4.5:1`) and high-contrast primary text (`12`, `>= 10:1` preferred)

**Semantic colors:** Blue (trust/info), red (danger/urgency), yellow/amber (warning), green (success). Always pair hue with text labels, signs (`+`/`-`), or icons. On colored backgrounds, tint muted foreground text from the background hue (or use tested light/dark tokens), never neutral grey.

## 2. DTCG 3-Tier Design Tokens & Tailwind v4

Structure tokens in 3 W3C DTCG tiers (`$value`, `$type`): `primitive` -> `semantic` -> `component`. Expose semantic roles inside Tailwind v4 `@theme inline` so CSS custom properties and utility classes share one source of truth. Name tokens by **role** (`--wada-accent-primary`), never by hue (`--brand-blue`).

```css
@import "tailwindcss";

@theme inline {
  --color-canvas: var(--wada-bg-canvas);
  --color-surface: var(--wada-bg-surface);
  --color-elevated: var(--wada-bg-elevated);
  --color-ink: var(--wada-text-primary);
  --color-ink-muted: var(--wada-text-muted);
  --color-accent: var(--wada-accent-primary);
  --color-accent-ink: var(--wada-accent-primary-ink);
  --color-border-control: var(--wada-border-control);
  --color-focus: var(--wada-focus-ring);
}
```

## 3. Sanzo Wada Vol. 1 Web-Ready Palettes

30 curated light/dark palettes adapted via minimal-delta OKLCH hue-preserving tuning from the verified `mattdesl/dictionary-of-colour-combinations` dataset (159 unique colors, **348 numbered combinations** in Vol. 1).

- **Machine-readable tokens & full 348-combo `vol1ReferenceIndex`:** [data/sanzo-wada-web-tokens.json](data/sanzo-wada-web-tokens.json)
- **Drop-in CSP-safe stylesheet:** [data/sanzo-wada-starter.css](data/sanzo-wada-starter.css)
- **Usage:** `<html lang="en" data-wada-palette="wada-v1-139" data-theme="light">` (zero inline `style=`).
- **Verification floors:** `text-primary` WCAG `>= 10.0:1` (`|Lc| >= 88` canvas / `85` surface); `text-muted` & `accent-primary` `>= 4.5:1` (`|Lc| >= 60`/`58`); `accent-secondary`, `border-control`, `focus-ring` `>= 3.0:1`. Run `node ../../_tools/verify-wada-contrast.mjs` after any change.
- **Honest dataset gaps:** Vol. 2 (72 seasonal combinations) and Japanese color names lack verified open-source JSON mappings. Do not fabricate HEX values or Japanese names.

| Industry Fit | Curated Palette IDs |
|---|---|
| SaaS & Developer Tools | `wada-v1-139`, `wada-v1-151`, `wada-v1-168`, `wada-v1-192`, `wada-v1-229` |
| B2B / ERP & Operations | `wada-v1-207`, `wada-v1-202`, `wada-v1-216`, `wada-v1-303`, `wada-v1-340` |
| Editorial & Digital Agency | `wada-v1-084`, `wada-v1-113`, `wada-v1-112`, `wada-v1-046`, `wada-v1-018` |
| E-Commerce & Craft Retail | `wada-v1-266`, `wada-v1-301`, `wada-v1-313`, `wada-v1-264`, `wada-v1-219` |
| Hospitality, Coffee & F&B | `wada-v1-126`, `wada-v1-140`, `wada-v1-141`, `wada-v1-144`, `wada-v1-145` |
| Portfolio & Creative Studio | `wada-v1-298`, `wada-v1-295`, `wada-v1-289`, `wada-v1-265`, `wada-v1-276` |

## 4. Brand-to-UI Translation Matrix

Map 3-5 brand trait pairs to concrete UI parameters before editing stylesheets:

| Brand Trait | Radius | Typography | Neutral Hue / Chroma | Motion | Copy Register |
|---|---|---|---|---|---|
| **Clinical / Technical** | `2-6px` | Neo-Grotesque + mono `tabular-nums` | Cool (`H: 230-255deg`, `C: 0.006`) | `100-160 ms` | Direct, terse |
| **Editorial / Architectural** | `0-4px` | High-contrast serif + clean sans | Warm stone (`H: 60-90deg`, `C: 0.008`) | `180-280 ms` | Measured, authoritative |
| **Warm / Craft / Hospitality** | `8-14px` | Humanist sans / soft serif | Cream/sienna (`H: 35-75deg`, `C: 0.012`) | `200-300 ms` | Friendly, sensory |
| **Enterprise / Finance / ERP** | `4-8px` | Fixed `14px` sans + `tabular-nums` | Neutral slate (`H: 210-240deg`, `C: 0.005`) | `80-150 ms` | Clear, formal |
| **Playful / Consumer / Creator** | `12-20px` | Geometric / humanist sans | Light canvas + bold Wada trio | `150-250 ms` | Warm, active |

## 5. Live-Product Rebranding Migration

Never run a big-bang rewrite or change IA and visual identity on the same day. Follow the staged workflow in [playbooks/rebranding-refresh-sop.md](playbooks/rebranding-refresh-sop.md): audit hardcoded hex/font/radius sprawl -> semantic token shim -> dual-theme flag -> component sweep -> contrast/CSP/visual diff -> staging cutover.

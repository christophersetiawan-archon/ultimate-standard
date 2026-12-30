# 02. Typography and Copy

Distilled from **On Web Typography** (`ref02`), **Refactoring UI** (`ref01`), **Don't Make Me Think** (`ref03`), Track 1 of `web-design-brand-color-systems`, and `general-ui-ux.md`. For Indonesian register and bilingual SEO rules, see [overlays/indonesian-copy-and-bilingual-seo.md](overlays/indonesian-copy-and-bilingual-seo.md).

## 1. Core Principles (`ref02`)

1. **Good typography is invisible:** Type serves comprehension, not decoration. Readers jump via saccades and fixations; open counters and generous x-height keep glyphs distinct at `14-16px`.
2. **Pair for contrast, never conflict:** One sans-serif family is often enough. When pairing two families, use clear structural contrast (serif display + sans body), never two nearly identical faces.
3. **Resilient systems:** Use proportional scales, fluid measures, unitless leading, and readable fallback stacks that survive `200%` browser zoom.

## 2. Type Scales & Budgets

| Context | Base | Ratio | Scale Mode | Max Heading / Rules |
|---|---|---|---|---|
| Marketing / Editorial | `16px` | `1.25-1.333` | Fluid `clamp(min, preferred, max)` | `<= 6` active sizes per page |
| SaaS / ERP / Dashboards | `14px` | `1.20` (Minor Third) | Fixed productive scale | No text larger than `24px` in dense UI |
| Mobile App (iOS HIG `ref05`) | `17pt` | Dynamic Type | System semantic styles | Hard floor `11pt` iOS (`12px` web kickers) |

- **Font budget:** Max `2` typeface families (+ optional monospace for code/IDs), `2-3` active weights (`400/500` normal, `600/700` bold), `<= 6` active sizes per surface.
- **Role colors:** Limit interface text hierarchy to `2-3` tested color levels (`primary`, `muted`, `accent/inverse`).

## 3. Measure, Leading, Tracking & Numerals

- **Measure:** `45-75ch` (`~65-66ch` target, `60-72ch` ideal desktop prose; `35-50ch` mobile). Never let paragraphs stretch across `1200px+`.
- **Unitless `line-height` (scales inversely with size):**
  - Body copy: `1.5-1.65` (`1.45` minimum for dense tables). Slightly increase near `75ch`.
  - Display headings (`>= 32px`): `1.1-1.2` (`110-120%`).
- **Tracking:** Tighten large display headings by `-0.02em` to `-0.03em` (`2-3%`).
- **Numerals:** Enable `font-variant-numeric: tabular-nums lining-nums` on every KPI, price, table column, axis tick, countdown, and timestamp (add `slashed-zero` on alphanumeric unit IDs when supported).
- **Avoid:** Multi-line ALL CAPS descriptions, `font-light (300)` on body/captions/form labels, and hairline display faces at small sizes on low-DPI screens.

## 4. Webfont Loading & Fallbacks (`ref02`, `ref07`)

- Preload critical hero fonts only.
- Use `font-display: swap` (or `fallback`) with metric-matched fallback stacks (`size-adjust`) to avoid FOIT and CLS jumps.
- Inspect rags, widows, and orphans across `375px` and `1440px` viewports and verify reflow at `200%` zoom.

## 5. UX Copy & Ruthless Brevity (`ref03`)

- **Cut filler:** Omit happy talk, bloated intros, and instructions for standard controls.
- **Plain, scannable labels:** Preserve information scent on nav links, buttons, and menus. Avoid clever naming or generic `Click here` / `Learn more` / `Submit`.
- **Outcome-named CTAs:** Name the exact action or artifact (`Reserve a Table`, `Export CSV`, `Jadwalkan Demo`).
- **Sentence case chrome:** Use sentence case for navigation, buttons, and UI headings.
- **Actionable errors:** State what went wrong and how to fix it in plain language, preserving user input.
- **Bilingual expansion budget:** Allow `+15-30%` (up to `+50%` on short buttons/pills) using `min-w-fit` and `flex-wrap` so Indonesian translations never clip or wrap awkwardly.

## 6. Reference CSS

```css
.prose-block {
  max-inline-size: 65ch;
  font-size: 1rem;
  line-height: 1.6;
}

.hero-display {
  font-size: clamp(2.25rem, 1.5rem + 3vw, 4rem);
  line-height: 1.12;
  letter-spacing: -0.025em;
  font-weight: 600;
}

.numeric-cell {
  font-variant-numeric: tabular-nums lining-nums;
  white-space: nowrap;
}
```

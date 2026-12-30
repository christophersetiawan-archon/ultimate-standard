# 01. Visual Systems and Layout

Distilled from **Refactoring UI** (`ref01`), Track 1 of `web-design-brand-color-systems`, and `general-ui-ux.md`. Baseline 4/8px rule lives in [../../core/DO.md](../../core/DO.md).

## 1. Workflow & Hierarchy (`ref01`)

1. **Feature-first workflow:** Build one core functional flow before designing navbars, sidebars, or global shells.
2. **Grayscale before color:** Solve layout, spacing, contrast, and grouping in grayscale first so color clarifies state rather than masking weak structure.
3. **Multi-channel hierarchy:** Combine font weight, color contrast, and de-emphasis ("emphasize by de-emphasizing") instead of inflating font sizes alone.
4. **3-tier action weight:** Solid fill for primary (one dominant CTA per cluster), outline/ghost for secondary, text link for tertiary.
5. **Icons stay native:** Keep `16-24px` UI icons at their native size; place them inside a padded styled container when larger visual weight is needed. Match inline icon size to the font's line-height.
6. **Button padding guideline:** Horizontal padding roughly doubles vertical height for balanced pill/rect proportions.
7. **Empty states:** Hide dead tabs, filters, and secondary controls until data exists. Surface one clear CTA.

## 2. Spacing Scale & Gestalt Proximity

- Discrete 4px base / 8px macro scale: `4, 8, 12, 16, 24, 32, 48, 64, 96px`.
- Roughly `32px` between distinct items in simple marketing sections.
- Start with generous whitespace and tighten only until related items group cleanly.
- Enforce `inner-padding < sibling-gap < section-gap` (for example `p-4` inside, `gap-6` between sibling cards, `py-16` between sections).
- Avoid redundant `Label: Value` pairs outside dense forms when clear formatting speaks for itself (`Rp 1.500.000`, `17 Agu 2026`).

## 3. Intrinsic Grids, Containers & Breakpoints

- Prefer `display: grid` with `repeat(auto-fit, minmax(min(100%, 18rem), 1fr))` and `subgrid` over stacked media-query overrides.
- Use the 12-column grid for structured repeating content (galleries, blogs), not rigid custom landing pages.
- Declare `container-type: inline-size` on reusable cards and dashboard slots so layout adapts to parent slot width via `@container`.
- App shell desktop max-width: `1200-1440px` (`1200-1280px` content), `24px` gutters, `32-40px` outer margins.

| Band | Width | Primary Layout |
|---|---|---|
| Mobile portrait | `360-480px` | Single column, shallow IA, primary actions outside hamburger |
| Mobile landscape | `481-767px` | Expanded single/compact 2-column cards |
| Tablet | `768-1023px` | Hybrid (mobile-like portrait, desktop-like landscape) |
| Small desktop | `1024-1279px` | Full multi-column grid, horizontal nav, sidebar rail |
| Desktop | `1280px+` | Full workspace, max `1200-1440px` shell |

Test at real widths: `375-390px`, `768-834px`, and `1280-1440px`. Verify keyboard tab order survives visual rearrangement.

## 4. Depth, Shadows, Borders & Overlays

Avoid "borderitis" (wrapping every card, section, and row in heavy `1px` borders). Separate surfaces with whitespace, subtle tonal shifts, or a **5-level shadow system**:

| Level | Role | Construction |
|---|---|---|
| 1 | Resting cards | Tight subtle edge shadow + soft downward ambient |
| 2 | Hover / raised | Slightly taller offset and blur |
| 3 | Dropdowns / popovers | Clear separation above sibling content |
| 4 | Modals / drawers | Deep ambient shadow separating overlay layer |
| 5 | Toasts / dragged | Highest elevation |

Compose each shadow with **two layers** (one tight dark edge layer, one larger soft ambient layer) offset vertically downward. If the shadow is the first thing you notice, reduce opacity and increase blur.

- **Accent borders:** Add brand color to neutral layouts via subtle top card edges, active tab underlines, or left notification stripes.
- **Image overlays:** Use a linear gradient (optionally with progressive blur) converging into a readable surface rather than a flat full-screen scrim.

## 5. Dark Mode Elevation

- Drop shadows vanish on dark canvases. Build depth with **stepped surface lightness**:
  - Canvas: OKLCH `L=0.155` (for example `#0E100F`)
  - Surface / card: OKLCH `L=0.200` (for example `#161817`)
  - Elevated control: OKLCH `L=0.245` (for example `#1E211F` / `#222523`)
- Declare `color-scheme: light` or `color-scheme: dark` explicitly on `:root`.
- Lower border contrast on dark cards, dim chip saturation/brightness, and flip text contrast cleanly (deep purples, reds, and greens work alongside slate/navy).
- Avoid pure `#000000` canvas with `#FFFFFF` ink (halation causes eye strain); use off-white ink (`L=0.92-0.95`, e.g., `#F4F5F2`).

## 6. Reference CSS (CSP-Safe)

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  gap: 1.5rem;
}

.card-slot {
  container-type: inline-size;
}

@container (min-width: 28rem) {
  .card-inner {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 1rem;
  }
}
```

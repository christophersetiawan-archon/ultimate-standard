# Pillar 01: UI/UX Craft DO Rules (Deltas)

Mandatory rules extending [../../core/DO.md](../../core/DO.md). Universal laws (4/8px scale, `45-75ch` measure, `44px` touch targets, `4.5:1` / `3:1` contrast, `<select>` centering, CSP safety) live in `core/DO.md` and are not repeated here. A ban in [../../core/DONT.md](../../core/DONT.md) or [DONT.md](DONT.md) always overrides these rules.

## Visual systems & layout

- Solve hierarchy in grayscale before applying brand color, starting with a core feature instead of the navigation shell. (`ref01`)
- Use intrinsic CSS Grid (`repeat(auto-fit, minmax())`, `subgrid`) and `@container` queries (`container-type: inline-size`) on reusable cards before adding viewport breakpoint overrides.
- Keep Gestalt proximity ordered: `inner-padding < sibling-gap < section-gap`.
- Build a 5-level two-layer downward-offset shadow system in light mode; step OKLCH surface lightness (`0.155 -> 0.200 -> 0.245`) instead of shadows in dark mode. (`ref01`)
- Treat empty states as primary views with one clear CTA and hide unused tabs and filters until data exists. (`ref01`)

## Typography & copy

- Separate productive scales (`14px` base, `1.20` ratio, fixed headings for SaaS/ERP) from expressive scales (`16px` base, `1.25-1.333`, fluid `clamp()` for marketing/editorial).
- Tighten display heading tracking to `-0.02em` to `-0.03em` (`1.1-1.2` unitless line-height) and set body copy to `1.5-1.65` unitless line-height. (`ref01`, `ref02`)
- Pair at most 2 typefaces with clear structural contrast (plus optional monospace) and limit interface hierarchy to 2-3 weights and `<= 6` active sizes. (`ref01`, `ref02`)
- Use `font-variant-numeric: tabular-nums` (`lining-nums`) on KPIs, prices, table columns, timestamps, and chart axes.
- Match custom webfonts with tuned fallback stacks and `font-display: swap` (or `fallback`) plus `size-adjust` to prevent FOIT and CLS. (`ref02`, `ref07`)
- Cut filler and happy talk aggressively; keep copy scannable with sentence-case chrome and bare imperative verbs on CTAs. (`ref03`)

## Usability, HCI & accessibility

- Pass the Krug Trunk Test on deep interior pages and test prototypes with 3-5 real users early. (`ref03`)
- Map controls spatially to the objects they affect (natural mapping) and use forcing functions (interlocks, lock-ins, lock-outs) to prevent high-cost slips. (`ref04`)
- Keep safe area insets (`env(safe-area-inset-*)`), Dynamic Type / 200% zoom reflow, and just-in-time permission prompts with clear purpose strings. (`ref05`)
- Structure interactive cards as sibling `.card-main` and `.card-actions` regions with an explicit focusable `Open` / `Trace` button; guard detail refreshes with `if (activeDrawerId === itemId)`.
- Use `scroll-padding-top` / `scroll-padding-bottom` matching sticky bars (WCAG 2.2 SC 2.4.11) and re-scope `--focus-ring` inside light paper panels nested on dark canvases.
- Pair color-coded status, deltas, and errors with text labels, signs (`+`/`-`), or geometric icons, and verify APCA `Lc` (`|Lc| >= 75` body preferred, `>= 60` UI/muted minimum) alongside floored WCAG 2.2 ratios.
- Keep forms single-column with persistent `<label>` elements, `7-8` essential checkout fields max (`12-14` total elements), `blur`/submit validation, and preserved inputs on failure.
- Format numbers and currency via `Intl.NumberFormat('id-ID' | 'en-US')` or tenant `CurrencyConfig`.
- Gate single-character shortcuts (`j`/`k`, `N`, `E`) outside form inputs with a visible toggle or modifier binding (WCAG 2.2 SC 2.1.4).

## Interaction, motion & craft

- Scope every microinteraction to one use case with explicit Trigger, Rules, Feedback, and Loops & Modes; surface state data on triggers and pre-populate smart defaults. (`ref06`)
- Use `overflow: clip` (never `overflow: hidden`) on ancestors of `position: sticky` panels, and complete scroll-entry reveals by `animation-range: entry 0% cover 40%`.
- Drive continuous hover/scrub readouts in `< 100 ms` (`16.6 ms` frame budget); isolate `hoveredKey` and `pinnedKey` in a chart-and-readout island and clear only `hoveredKey` on non-bubbling `pointerleave`.
- Keep interactive transitions crisp: `70-120 ms` hover dimming, `150-250 ms` open (`cubic-bezier(0.05, 0.7, 0.1, 1)`), `100-180 ms` close (`cubic-bezier(0.3, 0, 0.8, 0.15)`), `grid-template-rows: 0fr -> 1fr` collapsibles, and `inert` plus trigger focus restoration on close.
- Use `<picture>` (`image/avif`, `image/webp`, fallback `<img>`) with explicit `width`/`height` or `aspect-ratio`, setting `fetchpriority="high"` only on the LCP hero image. (`ref07`)
- Set `touch-action: manipulation` on rapid-tap controls and `touch-action: pan-y` on scrubbable charts.
- Pass every decorative effect through the 4-part Craft ROI Gate (Frequency, Purpose, INP/GPU, CSP/A11y).

## Color, brand & rebranding

- Author tonal ramps in `oklch(L C H)` with sRGB hex fallbacks inside `@supports (color: oklch(0 0 0))` and tint neutral scales toward the anchor hue (`C: 0.004-0.015`).
- Structure tokens in 3 W3C DTCG tiers (`primitive` -> `semantic` -> `component`) exposed through Tailwind v4 `@theme` using role-based names (never `--brand-blue`).
- Apply the UI-adapted 60-30-10 split (`60-70%` canvas/neutral, `20-30%` secondary/ink, `5-10%` accent/CTAs) and cap accent chroma (`C <= 0.16` light, `C <= 0.14` dark).
- Run live rebrands via staged token swaps ([playbooks/rebranding-refresh-sop.md](playbooks/rebranding-refresh-sop.md)) and verify every Wada palette adjustment with `verify-wada-contrast.mjs`.

## Critique & Lean UX

- Define one measurable outcome, single-feature hypothesis, and smallest valid experiment before building speculative UX scope. (`ref08`)
- Run the 4-part Jobs Design Review Gate (Subtraction, Clarity, End-to-end feel, Back of the fence) and assign one named DRI to every open issue. (`ref09`)

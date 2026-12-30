# 04. Interaction, Motion and Craft

Distilled from **Microinteractions** (`ref06`), **Awwwards SOTD/Developer Award** (`ref07`), `high-craft-web-interaction-details`, `origin-aware-motion`, and `mobile-analytics-bento/standards/interactive-hover-and-motion.md`.

## 1. Dan Saffer's 4-Part Microinteraction Model (`ref06`)

Every microinteraction serves **one clear use case**:
1. **Triggers:** Manual (semantic `<button>`, `<input>`, `<select>`) or system (threshold, timeout). Surface state data on triggers ("bring the data forward") and avoid blank starting states.
2. **Rules:** Invisible logic for one job. Supply smart defaults, eliminate unnecessary choices, and auto-fix recoverable errors before showing alerts.
3. **Feedback:** Immediate (`< 100 ms`), proportional, anchored to the trigger. Driven via CSS classes or `data-*` attributes (zero inline `style=`). Non-motion fallbacks under `prefers-reduced-motion: reduce`.
4. **Loops & Modes:** Prefer open loops and spring-loaded/one-off modes over persistent hidden modes. Use long-loop progressive reduction to retire onboarding hints after repeated success. Concentrate polish into 1-2 signature moments.

## 2. Timing, Easing & Origin-Aware Motion

Anchor overlays, menus, popovers, drawers, and sheets to their triggering control or viewport edge using cardinal `data-side` / `data-align` CSS `transform-origin` maps (zero inline `style=`). Return closing elements along the reverse path.

| Interaction | Open / Enter Timing | Close / Exit Timing | Curve / Mechanics |
|---|---|---|---|
| Hover highlight & dimming | `70-120 ms` | `70-120 ms` | `cubic-bezier(0, 0, 0.38, 0.9)` (`damping: 1.0`) |
| Crosshair scrub / KPI digits | `0 ms` continuous rAF (`80-140 ms` discrete) | instant | `cubic-bezier(0.23, 1, 0.32, 1)` |
| Popover / dropdown menu | `150-250 ms` | `100-180 ms` | Open `(0.05, 0.7, 0.1, 1)` / Close `(0.3, 0, 0.8, 0.15)` |
| Collapsible list / nav group | `200-300 ms` | `150-250 ms` | `grid-template-rows: 0fr -> 1fr` + `min-block-size: 0` |
| Left/right drawer / sheet | `250-350 ms` | `200-250 ms` | `translateX(-100% -> 0)` + scrim fade |
| Timeframe / filter chart morph | `250-450 ms` (`<= 800 ms` multi-stage) | - | `cubic-bezier(0.2, 0, 0.38, 0.9)` |
| Horizontal route slide (MPA) | `280-450 ms` (`450-650 ms` dark wipe) | - | `@view-transition { navigation: auto; }` |

- **Deferred unmount:** Use `@starting-style` (declared *after* open selector) + `transition-behavior: allow-discrete`, always-mounted `data-open` drawers, or a 4-state presence hook (`closed`, `opening`, `open`, `closing`) awaiting `Element.getAnimations({ subtree: false })`.
- **Focus & `inert`:** Apply `inert` to closed drawers/collapsed panels and background roots behind modals. Store a separate focus-restore ref per overlay type; if the source trigger was deleted, restore to next sibling, previous sibling, or list heading (`tabindex="-1"`).
- **Reduced motion:** Gate spatial motion (`translate`, `scale`, zoom) inside `@media (prefers-reduced-motion: no-preference)`. Under `reduce`, degrade to `100-150 ms` opacity crossfade or instant swap.

## 3. Seven High-Craft Web Interaction Details

Apply only after passing the **Craft ROI Gate**: Frequency (`0 ms` on 100+/day actions), Purpose (clarifies state/continuity), INP/GPU (`<= 200 ms`, compositor-only), CSP/A11y (`style-src-attr 'none'`, reduced motion, single accessible name).

1. **Section transitions:** Percentage `clip-path` (`ellipse()`, `polygon()`, CSS `shape()`) + `transform` with explicit `z-index`. Mosaic wipes capped at `<= 48-64` pre-declared stylesheet elements. Unenhanced baseline `clip-path: none; opacity: 1`.
2. **Page transitions:** Native MPA `@view-transition { navigation: auto; }` inside `prefers-reduced-motion: no-preference`. Feature-detect `navigation.activation` in `pagereveal`. Unique `<title>` and `<h1>` on Astro `<ClientRouter />`. Keep TTFB well under Chrome's `4 s` timeout.
3. **Parallax:** Subtle `<= 16-32 px` vertical shift via `animation-timeline: view()` declared *after* `animation` shorthand inside `@supports`. Desktop (`>= 48rem`) decorative media only. Keep text contrast `>= 4.5:1` across travel.
4. **Scroll animations:** `overflow: clip` (never `overflow: hidden`) on sticky split-panel ancestors + `align-items: start`. Complete reveals by `animation-range: entry 0% cover 40%`.
5. **Cursor interactions:** Gate behind `@media (hover: hover) and (pointer: fine)` with `:focus-visible` / `:focus-within` parity and `Escape` dismissal (WCAG 2.2 SC 1.4.13). Reuse one WAAPI `Animation` via `effect.setKeyframes(...)` in rAF (cancel at rest); clamp travel `<= 24 px` X/Y and `<= 6 deg`.
6. **Media showcase:** `<picture>` (`avif`, `webp`, fallback `<img>`) with `srcset`, `sizes`, explicit `width`/`height` or `aspect-ratio`. `fetchpriority="high"` only on LCP hero. Ambient `<video>`: `muted loop playsinline preload="none"`, `poster`, `IntersectionObserver` gating, keyboard Pause button (`aria-pressed`) if `> 5 s` (SC 2.2.2).
7. **Micro-interactions:** Dual-layer hover slide buttons put `aria-hidden="true"` on the duplicate `<span>`. Flex accordions cap at `<= 7` cards with `contain: layout style`. Sliding nav indicators use CSS Anchor Positioning (`anchor-scope: all`) with static bottom-border fallback.

## 4. Interactive Chart Hover & 120Hz Isolation

- **4-state model:** Independent `hoveredKey` and `pinnedKey` (`idle`, `hovered`, `pinned`, `pinnedAndHovered`). Readout formula: `hoveredKey ?? pinnedKey ?? aggregate`. Clear only `hoveredKey` on non-bubbling container `pointerleave` (never `pointerout`).
- **Hit testing:** `d3.bisectCenter` (`O(log n)`) for 1D charts; `d3-delaunay` (`O(sqrt(N))`) for 2D scatter. Full-height invisible SVG hit columns clearing `24x24` CSS px.
- **Hover-intent:** Crosshair/header readout `< 100 ms`; floating tooltips wait `300-500 ms` with `300 ms` warm-up and `500 ms` leave grace or `safePolygon()` (SC 1.4.13). Prefer a fixed-header `tabular-nums` scrub readout.
- **Bidirectional sync:** Share `hoveredKey`/`pinnedKey` across chart marks, headline KPI scrubbers, legends, and table rows. Dimmed context marks stay `>= 3:1` with `>= 2 px` active outline.
- **Performance:** Keep `hoveredKey`/`pinnedKey` inside an isolated chart island (memoize axes, move crosshair via DOM ref in rAF). Roving `tabindex` (`ArrowLeft`/`Right`, `Home`, `End`, `Enter`, `Space`, `Escape`); zero `aria-live` on rapid scrubbers.
- **Touch & SVG:** `touch-action: pan-y` + `setPointerCapture` + tap-to-pin fallback. Never wrap scrubbable charts in wide `min-w` + `overflow-x-auto`. Use `overflow-visible`, `>= 4 px` `viewBox` padding, and a dedicated `2 px` inset `<rect>` for `:focus-visible`.

## 5. Strict CSP `style-src-attr 'none'` Summary

- **Blocked:** inline `style=""`, React `style={{}}`, `setAttribute("style", ...)`, `style.cssText`, `element.style.setProperty(...)`, WAAPI `animation.commitStyles()`.
- **Allowed:** external CSS `transform`/`opacity`/`fill`/`stroke` (`transform-box: fill-box`), `data-*` attribute selectors, SVG DOM presentation attributes via rAF `setAttribute`, WAAPI `element.animate()` settled via class/attribute then `cancel()`, CSS `linear()` springs, `@starting-style`.
- **Cross-browser caveat:** CSS `d: path(...)` and inner SVG CSS `x`/`y`/`width`/`height` are inconsistent in Safari; CSS Anchor Positioning Level 1 does not target internal SVG children.

## 6. Awwwards Evaluation Benchmarks (`ref07`)

Full scoring rubric lives in [../../core/REVIEW-RUBRIC.md](../../core/REVIEW-RUBRIC.md).
- **SOTD:** Design 40%, Usability 30%, Creativity 20%, Content 10% (`>= 6.5` HM, `>= 7.0` Dev Award).
- **Developer Award:** WPO 20%, RWD/Mobile 20%, Semantics/SEO 20%, Markup/Metadata 15%, Animations/Transitions 15%, Accessibility 10%.

Static auditor: `../../_tools/check-origin-motion.mjs`.

# Overlay: Fluid Modern Landing Pages & Editorial Flagships

Surface-specific deltas from `fluid-modern-landing` and `editorial-agency-flagship`. Universal rules live in [../../../core/DO.md](../../../core/DO.md), [../DO.md](../DO.md), and [../04-interaction-motion-and-craft.md](../04-interaction-motion-and-craft.md).

## 1. Scroll Choreography & LCP Protection

- Declare `animation-timeline` and `animation-range` **after** the `animation` shorthand (omit timed durations) inside `@supports` and `@media (prefers-reduced-motion: no-preference)`.
- Keep scroll-linked displacement restrained: `<= 32px` foreground frames, `<= 48px` ambient background layers (`aria-hidden="true"`, `pointer-events: none`), stopping immediately when scrolling stops.
- Verify WCAG 2.2 contrast (`>= 4.5:1` text, `>= 3:1` large text and borders) at both `0%` and `100%` keyframes of any moving background layer.
- Keep hero headline, tagline, CTAs, and hero visual immediately visible at `opacity: 1` with `fetchpriority="high"` and `<link rel="preload" as="image">`.
- Drive sticky split-screen scrollytelling via `position: sticky` (`overflow: clip` on ancestors, never `overflow: hidden`) plus `IntersectionObserver` toggling `data-*`/classes (zero JS `scroll` listeners). Provide a normal document-flow mobile stack (`lg:hidden`).
- If using Astro `<ClientRouter />`, re-bind menu, filter, and form listeners inside `astro:page-load` and sanitize URL params before navigation.
- Place a visually hidden skip-to-main-content link as the first focusable element in `BaseLayout.astro`, and enable `scroll-behavior: smooth` only inside `@media (prefers-reduced-motion: no-preference)`.

## 2. Gallery-Plate Framing & Visual Rhythm

- **Two-Section Text Ceiling:** Introduce a framed product visual or interactive stage within 2 consecutive text-only editorial sections.
- **Real UI first:** Lead with real UI screenshots or studio hardware mockups (fresh `2x` captures once live demos exist), never abstract blobs or garbled AI-mocked micro-text.
- **Warm-on-cool containment:** Frame warm-stone/taupe studio renders placed on cool-white/slate UI inside a `1px` hairline bezel and tonal matte (`#FAFAF8` / `#EFEFEB`).
- **Single-Surface Thumbnail Discipline:** When a page has both Packages and Services grids, apply thumbnails to only one row.
- ES-import pre-optimized WebP assets from `src/assets/` under edge passthrough adapters to emit hashed immutable URLs with explicit `width`/`height`.

## 3. Borders, Comparison Matrices & Mini-Demos

- Use `--border-control` (`>= 3:1`) on every interactive control boundary (buttons, tabs, mobile menu triggers, inputs); reserve `--border-hairline` (`#D8D8D2`, `1.43:1` on `#FFFFFF`) strictly for decorative dividers.
- Enforce `12px` minimum font size on uppercase tracked kickers and tags; never apply `font-light (300)` to body, captions, or form labels.
- Keep primary package summaries, timelines, and comparison matrices visible on desktop (never hidden inside collapsed accordions).
- Allow multiple accordion panels to stay open simultaneously for side-by-side scope comparison; wrap header `<button>` in semantic headings with `aria-expanded` and `aria-controls` (omit `role="region"` if `> 6` panels can expand together).
- Embed a lightweight WAI-ARIA `tablist` mini-demo teaser on `/` before routing visitors to full `/demo` workspaces.
- Distinguish active language in `EN | ID` switchers visually via weight/underline plus `aria-label`. Use `min-w-fit flex-wrap` on bilingual chips (`+15-30%` Indonesian expansion).

## 4. Low-Friction B2B Conversion & Bilingual Inquiry Forms

- Keep step-1 conversion minimal (progressive disclosure + 1-tap WhatsApp fast-path). Break prose with verified `tabular-nums` provenance facts (zero invented ROI %).
- Link package/service CTAs to `/#contact?interest=<id>` so `#inq-interest` auto-selects on arrival.
- Rebuild the WhatsApp deep link dynamically whenever `#inq-interest` or brief chips change.
- On `novalidate` forms: validate on `blur`/submit (never mid-keystroke), place bilingual inline errors below fields via `aria-describedby` and `aria-invalid="true"`, move focus to an accessible error summary banner (`#inq-status`) with field anchor links on failure, strip harmless spaces/dashes/parens in phone inputs, preserve all entered values (never `form.reset()` on error), and enforce server-side validation plus anti-spam checks.
- Keep mobile inputs at `16px` (`text-base`) minimum to prevent iOS Safari auto-zoom.

## Overlay Hard Bans

- Never run infinite time-based background animations `> 5 s` behind B2B copy without a pause/stop control (WCAG 2.2 SC 2.2.2).
- Never animate `background-position` or continuous `filter: blur()` on scroll-driven layers, or scatter global `will-change` on static cards.
- Never hide desktop package headlines inside auto-collapsing accordions or ship static hardcoded WhatsApp links that discard selected interest.

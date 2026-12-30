# Overlay: Mobile Analytics Bento & Spatial Digital-Twin Dashboards

Surface-specific deltas from `mobile-analytics-bento` and `visual-spatial-dashboard-ui`. Universal rules live in [../../../core/DO.md](../../../core/DO.md), [../DO.md](../DO.md), and [../04-interaction-motion-and-craft.md](../04-interaction-motion-and-craft.md).

## 1. Bento Hierarchy & Mobile Navigation

- Separate time-sensitive operational views from slower analytical trend views across distinct tabs.
- Enclose each KPI headline figure, trend delta, and mini-chart inside its own bounded bento card (never group unrelated KPIs inside one bordered container).
- Cap dense dashboard card typography at `24px` max. Reserve hero marketing sizes for landing pages.
- Mobile views show top KPIs and primary filters first; defer raw tables and secondary controls to drill-down sheets.
- Mobile bottom nav dock: `3-5` equal-importance destinations, zero horizontal scrolling, padded with `env(safe-area-inset-bottom)`, visible across top-level views (hide only beneath modals). Promote to left icon rail/sidebar at `>= 1024px`.
- Consolidate stacked mobile `<select>` filters into a thumb-zone bottom sheet (`44px+` targets).

## 2. Dark Surfaces, Polarity & Chart Grammar

- Target `7:1` contrast for small secondary labels on dark bento surfaces (`#0E100F` canvas, `#161817` card, `#1E211F` / `#222523` elevated) and cap large `> 24px` KPI contrast near APCA `Lc 90` (`#F4F5F2` off-white ink).
- Pair vivid accent fills (`#D4F542`, `#FFD600`, `#FF7A00`, `#FF5C4D`) and pastel glass (`#E6DDF5`, `#DDF3EA`, `#E8EEF7`) with dark charcoal/black ink (`>= 4.5:1`). Add `1px` edge border (e.g., `rgba(18, 22, 25, 0.16)`) around frosted/pastel cards and a progressive dark gradient scrim over bright photos.
- Invert sequential intensity polarity by theme: darkest = largest on light Pastel Glass; lightest/brightest = largest on dark Obsidian + Lime / Neo-Bento.
- **Chart caps:** Prefer bar length and 2D position over radial gauges. Cap pie/donut rings at `<= 5` slices (group tail into `Other`, sum to `100%`, focal slice only in accent, `2px` card-surface separators). Replace 2-value donuts with a single percentage + segmented bar. Never import a `50+ KB` chart library for simple KPI bars or 3-5 slice donuts.
- Wire chart clicks to bidirectional cross-filtering with removable active-filter chips, `role="status"` result count, and one-tap `Reset Filters` empty state. Cancel stale async queries on rapid filter changes.
- **Interactive hover/scrub:** Follow [../04-interaction-motion-and-craft.md](../04-interaction-motion-and-craft.md) (`hoveredKey`/`pinnedKey` island, `touch-action: pan-y`, roving `tabindex`, zero `aria-live` on scrub readout).

## 3. Conversational AI Query UX

- Pair AI business query inputs with live-context EN/ID starter chips, calm `role="status"` staged progress with Cancel, `2-3` post-answer follow-up chips, and one-tap Pin-to-KPI actions with labeled icons.

## 4. Spatial Digital Twins & Visual-First Consoles

- **Reality Gate (20-pt score before building 3D/spatial):** Task Speed `3x`, Frequency Fit `2x`, Data Density `2x`, Maintenance Cost `2x`, Perf/A11y `1x`. `14-20`: primary view; `9-13`: progressive enhancement; `0-8`: keep table.
- **3-tier cutaway stack:** Default to **Tier 1** (layered 2.5D WebP/SVG + `<clipPath>` / CSS cutaway, LCP `<= 2.5 s`). Step to **Tier 2** (Rive / Canvas 2D) for articulated transitions. Reserve **Tier 3** (Three.js / R3F) for user-requested orbit inspection behind a Tier 1 poster.
- **Tier 3 budgets:** `frameloop="demand"`, `invalidate()` on mutations, `InstancedMesh` batching, `<= 200` draw calls optimal (`1,000` hard cap), DPR `[1, 2]` under `4,096 x 4,096 px`, Draco + KTX2 (`ETC1S` albedo, `UASTC` normals), initial payload `<= 1.5 MB`, `webglcontextlost`/`webglcontextrestored` fallback to Tier 1 poster.
- **Master-detail rails:** Put unique ID first (`Orion Z5`). Dual-coded thumbnails for heterogeneous fleets `<= 50` rows; require Visual/Compact toggle + virtualization (`aria-setsize`, `aria-posinset`) above `50` items. Use `role="listbox"`/`role="option"`/`aria-selected` (zero nested buttons) for single-select rails; use `<ul>`/`<li>` or `role="grid"` for contextual right rails with steppers. Collapse `3-col (>= 1280px)` -> `2-col (768-1279px)` drawer -> single-pane tabs (`< 768px`).
- **Live tracking maps:** Dark map island (`#0F172A` / `#141B24`) in `1px` border + light contextual card below. Self-host Protomaps `.pmtiles` in Cloudflare R2 behind a Worker on a **custom domain** (never `workers.dev`), `Cache-Control: public, max-age=86400`. Keep `Map` in `useRef`, push throttled GPS (`<= 1` per `1-2 s`) via `setData()` / `updateData(diff)`. Same-origin `maplibre-gl-worker.mjs` via `setWorkerUrl()` (no `worker-src blob:`). Pair with accessible non-map summary header and `+/-` zoom `<button>`s (`>= 3:1`).
- **Barcode load & telemetry strips:** Linear bullet bars (`Normal <75%`, `Caution 75-89%`, `Overload >=90%`). Segmented barcode ticks only for real discrete slots (`>= 3px` wide, `2px` hard floor, `>= 2px` gap). Encode alerts with 3 channels (color + icon/shape + text). Pair every SVG/Canvas/WebGL cutaway with a semantic DOM summary or `sr-only` `<table>`.
- **Frequency gating:** Gate entrance choreography behind `data-entrance="first-load"` cleared after mount; repeat switches `0-150 ms` (`<= 250 ms` drawers), keyboard steppers `0 ms`. Use zero-shift `outline`/`box-shadow` rings (never toggle `border-width`).

## Overlay Hard Bans

- Never drop `border-width` shifts on hover/selection, nest interactive buttons inside `role="option"`, or substitute `aria-current` for `aria-selected`.
- Never instantiate `new Map()` inside a re-rendering React component, render high-frequency markers as DOM nodes, or run idle 60 fps WebGL loops.
- Never route production PMTiles Workers through `workers.dev`, draw `1px` barcode ticks with `1px` gaps, or replay hero entrance animations on repeat switches.

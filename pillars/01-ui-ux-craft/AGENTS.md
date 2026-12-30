# Pillar 01: UI/UX Craft Router

Consolidated design, interaction, color, usability, copy, and critique standard. Merges all 14 legacy `domains/ui-ux/` bundles and the 9 UI/UX frameworks (`ref01` to `ref09`).

## Decision order (stop at first hit)

1. Universal hard bans: [../../core/DONT.md](../../core/DONT.md)
2. Universal baseline rules: [../../core/DO.md](../../core/DO.md)
3. Pillar delta bans: [DONT.md](DONT.md)
4. Pillar delta rules: [DO.md](DO.md)
5. Active topic file or surface overlay (use [../../core/REVIEW-RUBRIC.md](../../core/REVIEW-RUBRIC.md) during audits)

## Deep-dive chapters (read only what matches your task)

| Task / Domain | File | Covers |
|---|---|---|
| Grids, spacing, depth, dark mode, breakpoints | [01-visual-systems-and-layout.md](01-visual-systems-and-layout.md) | Refactoring UI (`ref01`), intrinsic Grid, `@container`, 5-level shadows |
| Type scales, measure, loading, UX copy cutting | [02-typography-and-copy.md](02-typography-and-copy.md) | On Web Typography (`ref02`), fluid `clamp()`, font budgets, microcopy |
| Usability, HCI, UX psychology, WCAG 2.2 / APCA | [03-usability-and-human-factors.md](03-usability-and-human-factors.md) | Krug (`ref03`), Norman (`ref04`), Apple HIG (`ref05`), card isolation |
| Microinteractions, motion, high-craft details | [04-interaction-motion-and-craft.md](04-interaction-motion-and-craft.md) | Saffer (`ref06`), Awwwards (`ref07`), 7 craft details, origin-aware motion |
| OKLCH, Sanzo Wada 30 palettes, rebranding | [05-color-brand-and-rebranding.md](05-color-brand-and-rebranding.md) | 12-step scales, 60-30-10 UI, Wada Vol. 1, token-swap migration |
| Lean UX experiments & Jobs critique gate | [06-critique-and-lean-ux.md](06-critique-and-lean-ux.md) | Lean UX (`ref08`) canvas/hypotheses, Jobs 4-part gate (`ref09`), DRI |

## Surface overlays (load only when building that surface)

| Surface | Overlay |
|---|---|
| Marketing landing pages & editorial agency flagships | [overlays/landing-and-editorial.md](overlays/landing-and-editorial.md) |
| Mobile-first bento analytics & spatial digital-twin dashboards | [overlays/dashboards-bento-spatial.md](overlays/dashboards-bento-spatial.md) |
| Enterprise ERP portals, omnichannel POS & OCR HITL workstations | [overlays/erp-pos-ocr-workstations.md](overlays/erp-pos-ocr-workstations.md) |
| Restaurants, cafes, menus & hospitality sites | [overlays/hospitality.md](overlays/hospitality.md) |
| Indonesian UI copy, bilingual SEO, JSON-LD & demo UX | [overlays/indonesian-copy-and-bilingual-seo.md](overlays/indonesian-copy-and-bilingual-seo.md) |

## Assets, playbooks & citations

- Rebrand SOP: [playbooks/rebranding-refresh-sop.md](playbooks/rebranding-refresh-sop.md)
- Sanzo Wada tokens & CSS: [data/sanzo-wada-web-tokens.json](data/sanzo-wada-web-tokens.json) | [data/sanzo-wada-starter.css](data/sanzo-wada-starter.css)
- Sources & legacy research bundles: [references/sources.md](references/sources.md)
- Automated auditors (shared under `../../_tools/`):
  - `../../_tools/check-origin-motion.mjs`
  - `../../_tools/check-indonesian-copy.mjs`
  - `../../_tools/verify-wada-contrast.mjs`

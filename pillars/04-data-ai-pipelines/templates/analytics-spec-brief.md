# Analytics spec brief (pre-build checklist)

Copy this brief into your project or PR before writing SQL rollups, API endpoints, or chart components.

## 1. Context and audience

- Project and route: `[repo / path]`
- Audience segment: `[ ] B2B Executive` `[ ] B2B Operational` `[ ] B2B Analytical` `[ ] B2B Tactical` `[ ] Personal`
- One-sentence decision this view supports: `[who decides what when they look at this]`
- Primary theme choice (from `b2b-and-personal-themes-templates.md`): `[theme name]`
- Layout template: `[B2B-1 / B2B-2 / B2B-3 / Personal-1 / Personal-2 / Personal-3]`

## 2. Metrics and data procurement

- Governed metric definitions location (single source of truth): `[SQL view / dbt model / semantic module]`
- Data source tier: `[ ] Indexed OLTP query` `[ ] Postgres materialized view` `[ ] Incremental rollup table` `[ ] DuckDB-Wasm Parquet` `[ ] Warehouse/BI`
- Grain and refresh cadence: `[e.g. daily rollup, hourly refresh]`
- Reporting timezone and currency rule: `[e.g. Asia/Jakarta, IDR single currency]`
- Partial current period handling: `[ ] Dashed forecast/open marker` `[ ] Exclude open period` `[ ] Elapsed-vs-elapsed comparison`
- RLS/tenant scoping verified: `[ ] Yes`
- Expected max points per series and downsampling: `[e.g. 365 daily points; LTTB above 500]`

## 3. Chart picks

| Panel | Question to answer | Relationship (FT) | Chart type | Baseline / comparison | Non-color cue |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |

## 4. Engineering, CSP, and export checks

- Renderer: `[ ] Bespoke semantic SVG` `[ ] shadcn/Recharts v3` `[ ] ECharts Canvas` `[ ] ECharts SVG` `[ ] Observable Plot` `[ ] Vega-Lite` `[ ] Metabase Embed`
- Headless grid paired with sparklines: `[ ] TanStack Table v8` `[ ] Not needed`
- CSP check (`style-src-attr 'none'`): `[ ] Tested in headless browser`
- Keyboard and screen-reader parity (`accessibilityLayer` or `sr-only` table): `[ ] Verified`
- Greyscale print test passed: `[ ] Verified`
- Exports required: `[ ] None` `[ ] Formula-safe CSV` `[ ] SVG/PNG` `[ ] Print PDF`
- Decorative status dots audit (zero static/pulsing dots): `[ ] Verified`

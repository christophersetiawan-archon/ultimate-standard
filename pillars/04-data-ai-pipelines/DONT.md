# Pillar 04 DONT Bans (Delta)

Hard bans beyond [../../core/DONT.md](../../core/DONT.md). No rule in [DO.md](DO.md) overrides a ban here. (Universal bans on decorative status dots, inline `style=` attributes, and hover-only touch UI live in `core/DONT.md`.)

## Data procurement and query traps

- Never run unindexed full-table OLTP aggregations on hot ERP or CRM dashboard endpoints without rollups, indexes, or query timeouts. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Never pass unsorted timestamps or arrays containing null gaps directly into LTTB downsampling. (`2026-12-26-data-analytics-visualization`, `practitioner`)
- Never sum amounts across mixed currencies or mixed reporting timezones without explicit normalization. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Never duplicate KPI business definitions separately across React components, SQL scripts, CSV exports, and AI prompt templates. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Never silently drop outliers or treat missing/null observations as zero without labeling the imputation. (`2026-12-26-data-analytics-visualization`, `official-docs`)

## Chart distortion, palette, and dashboard traps

- Never truncate the y-axis baseline on bar, column, or filled area magnitude charts. (`2026-12-26-data-analytics-visualization`, `standard`)
- Never use dual-axis charts with arbitrary independent scales for general B2B or personal reporting. (`2026-12-26-data-analytics-visualization`, `practitioner`)
- Never use rainbow or `jet` colormaps for continuous quantitative data. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Never use decorative gradients in place of a stepped sequential or diverging color palette. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Never rely on bare red/yellow/green traffic-light colors or hue alone to encode KPI status, category, or trend direction. (`2026-12-26-data-analytics-visualization`, `practitioner`)
- Never plot raw totals on a choropleth map where region size or population drives visual area. (`2026-12-26-data-analytics-visualization`, `standard`)
- Never use 3D charts, exploded pies, or pie/donut charts with more than 5 slices. (`2026-12-26-data-analytics-visualization`, `standard`)
- Never use pure RGB colors at 100% saturation and 100% lightness for data series fills. (`2026-12-26-data-analytics-visualization`, `practitioner`)
- Never build a single god-dashboard serving executives, operators, analysts, and individual users simultaneously, and never clone per-customer dashboards instead of using parameterized template variables. (`2026-12-26-data-analytics-visualization`, `practitioner`)
- Never ship print views or tooltips that omit axis units, period labels, and exact values. (`2026-12-26-data-analytics-visualization`, `research`)

## Rendering, embedded BI, and export traps

- Never ship more than ~1,000 to 5,000 raw data points into DOM SVG nodes without LTTB downsampling, binning, or switching to Canvas. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Never deploy deprecated static iframe embeds in Metabase when modular web components are available. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Never mix SSO and signed-JWT guest embedded BI authentication on the same page. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Never use `eval` or unsanitized formulas when exporting CSV cells (`=`, `+`, `-`, `@` prefixes). (`2026-12-26-data-analytics-visualization`, `official-docs`)

## Applied AI, NL2SQL, and eval traps

- Never rely on prompt delimiters, system prompt wording, or deny lists alone as the security boundary against prompt injection. (`2026-12-26-flagship-projects-expansion`, `standard`)
- Never pass a bare `user_confirmed` boolean from inside an agent loop as authorization for state-changing actions. (`2026-12-26-flagship-projects-expansion`, `standard`)
- Never execute LLM-generated SQL under a superuser, table owner (without `FORCE ROW LEVEL SECURITY`), or `BYPASSRLS` role. (`2026-12-26-flagship-projects-expansion`, `official-docs`)
- Never trust syntactically valid structured JSON outputs without application-level value and cross-field validation. (`2026-12-26-flagship-projects-expansion`, `official-docs`)
- Never fail open when an LLM guardrail, policy lookup, caliper model, or VLM judge times out or errors. (`2026-12-26-flagship-projects-expansion`, `standard`)
- Never ship an LLM-as-judge or VLM judge without an `Unknown` abstention path and human calibration dataset. (`2026-12-26-flagship-projects-expansion`, `research`)

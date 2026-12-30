# Pillar 04 DO Rules (Delta)

Adds domain rules beyond [../../core/DO.md](../../core/DO.md). Hard bans in [../../core/DONT.md](../../core/DONT.md) and [DONT.md](DONT.md) always override rules here.

## Data procurement and query safety

- Define every KPI formula once in the SQL or semantic modeling layer and reuse it across dashboards, exports, and AI queries. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Cache repeated executive and dashboard queries with result caching or materialized rollups before hitting raw OLTP tables. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Add a plain full-table `UNIQUE` index (no expressions, no `WHERE` clause) on every PostgreSQL materialized view refreshed with `CONCURRENTLY`. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Serialize `REFRESH MATERIALIZED VIEW` jobs per view using a scheduler lock or queue because PostgreSQL allows only one concurrent refresh per view. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Apply an explicit `ORDER BY` when reading a materialized view or analytical query because refresh does not preserve sort order. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Compute rolling averages, running totals, and rankings with SQL window functions and filter window outputs inside an outer query or CTE. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Downsample dense time series server-side with LTTB after sorting timestamps strictly ascending and splitting or filling null gaps. (`2026-12-26-data-analytics-visualization`, `practitioner`)
- Bound browser-side DuckDB-Wasm workloads to memory-safe Parquet, Arrow, or CSV extracts over HTTPS with CORS; keep multi-gigabyte joins server-side. (`2026-12-26-data-analytics-visualization`, `official-docs`)

## Statistical and metric rigor

- Store timestamps in UTC, bucket dates in the explicit reporting timezone, and normalize currency amounts before aggregating across records. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Include `asOf` freshness, reporting timezone, currency, grain, and `isPartialBucket` flags in every analytics API payload. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Flag anomalies on small or skewed KPI series with Iglewicz and Hoaglin's Modified Z-score using median and MAD (`|M_i| > 3.5`), or log-transform skewed distributions first. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Separate outlier labeling (flagging extreme points for review) from outlier accommodation (reporting medians or robust bounds) without deleting valid events. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Add an explicit note on correlation scatterplots stating that correlation does not prove causation. (`2026-12-26-data-analytics-visualization`, `standard`)

## Chart selection, palettes, and themes

- Choose chart types from the 9 FT analytical relationships (Deviation, Correlation, Ranking, Distribution, Change over time, Part-to-whole, Magnitude, Spatial, or Flow) before picking a widget. (`2026-12-26-data-analytics-visualization`, `standard`)
- Start every bar and column chart baseline at zero. (`2026-12-26-data-analytics-visualization`, `standard`)
- Replace dual-axis charts with side-by-side small multiples, indexed percent-change charts, or single-axis charts with direct annotations. (`2026-12-26-data-analytics-visualization`, `practitioner`)
- Encode choropleth maps strictly with rates or ratios, and use proportional symbols for raw totals or counts. (`2026-12-26-data-analytics-visualization`, `standard`)
- Pair every hue encoding with a non-color cue (lightness step, shape, hatch, icon, or direct label) and verify greyscale readability. (`2026-12-26-data-analytics-visualization`, `practitioner`)
- Use perceptually uniform sequential palettes (`viridis`, `cividis`, `plasma`, `inferno`, `magma`) or single-hue ramps for ordered data, and invert polarity by theme (darkest = largest on light; lightest = largest on dark). (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Use blue paired with warm hues, `okabe_ito`, or Paul Tol `bright`/`high-contrast`/`dark` palettes in fixed categorical order. (`2026-12-26-data-analytics-visualization`, `research`)
- Apply `font-variant-numeric: tabular-nums` on every KPI headline, axis tick, table cell, delta badge, and tooltip value. (`2026-12-26-data-analytics-visualization`, `research`)
- Build separate views for Executive/Strategic, Operational, Analytical/Exploration, and Tactical audiences on one governed metric layer, using template variables in multi-tenant portals and F-pattern top-left priority on presentation dashboards. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Link filters and zoom across charts on analytical exploration dashboards so selecting one segment updates related panels. (`2026-12-26-data-analytics-visualization`, `official-docs`)

## Web rendering, CSP, and embedded BI

- Use SVG rendering under ~1,000 points per chart (and for many small mobile charts); switch to Canvas above ~1,000 points per chart. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Apply `bin` or `density` transforms before plotting dense scatterplots to prevent overplotting. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Set an explicit `height`, `min-h-*`, or `aspect-*` class on responsive chart containers so `ResponsiveContainer` measures cleanly on first render. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Keep `ChartConfig` metadata decoupled from raw data rows and enable `accessibilityLayer` or an `sr-only` table. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Prefer headless `@tanstack/react-table` when pairing ERP/CRM ledgers with inline sparklines, data bars, and strict CSP classes. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Use modular web components with server-signed JWT locked parameters for view-only embedded BI, and require identity-bearing SSO for self-service query or drill-through access. (`2026-12-26-data-analytics-visualization`, `official-docs`)
- Test every chart library and tooltip plugin against production CSP headers (`style-src-attr 'none'`) in a headless browser before shipping. (`2026-12-26-data-analytics-visualization`, `official-docs`)

## Applied AI, safe NL2SQL, and evals

- Treat all external text (customer chat, OCR invoices, uploaded PDFs) and all model outputs as untrusted data at every downstream boundary. (`2026-12-26-flagship-projects-expansion`, `standard`)
- Separate LLM decision-making from deterministic execution using an independent policy service that verifies scope, privilege, and single-use approval outside the agent loop. (`2026-12-26-flagship-projects-expansion`, `standard`)
- Fail closed whenever risk classification, approval validation, policy lookup, or audit logging errors or times out. (`2026-12-26-flagship-projects-expansion`, `standard`)
- Use input keyword or regex screening strictly for telemetry, logging, and rate limiting, never as the primary security boundary. (`2026-12-26-flagship-projects-expansion`, `standard`)
- Validate every grammar-constrained JSON response in application code (for example Zod) to enforce domain bounds, `minLength`/`maxLength`, `uniqueItems`, and cross-field math; escalate semantically wrong outputs to human review. (`2026-12-26-flagship-projects-expansion`, `official-docs`)
- Execute NL2SQL queries under a dedicated read-only PostgreSQL role without `BYPASSRLS` or table ownership, backed by `ENABLE ROW LEVEL SECURITY` (default-deny), `FORCE ROW LEVEL SECURITY` where owners query, AST allowlists, and statement timeouts. (`2026-12-26-flagship-projects-expansion`, `official-docs`)
- Seed deterministic eval suites with 20 to 50 real failure cases and graduate passing suites into permanent regression gates before model or prompt changes. (`2026-12-26-flagship-projects-expansion`, `research`)
- Give every LLM-as-judge or VLM identity judge an explicit `Unknown` abstention output and calibrate it periodically against human-labeled samples. (`2026-12-26-flagship-projects-expansion`, `research`)
- Track `pass^k` consistency (all `k` trials succeed) for customer-facing order parsing, OCR, and ERP query workflows rather than `pass@k` alone. (`2026-12-26-flagship-projects-expansion`, `research`)

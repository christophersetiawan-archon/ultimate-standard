# Analytics Pipeline, Practical Data Science, and Chart Grammar

Turns OLTP tables (ERP orders, CRM pipelines, personal app events) into fast, accurate, web-ready graph payloads with honest visual encoding. Supports [DO.md](DO.md) and [DONT.md](DONT.md).

## 1. Storage and query tier decision tree

Pick the lowest-complexity tier that keeps hot web endpoints fast and isolates transactional writes.

| Data shape and load | Recommended tier | Why | Trade-off |
|---|---|---|---|
| Small tables (`< 100k` rows), low concurrency | Indexed OLTP SQL + window functions | Zero sync lag, single database | Add composite `(tenant_id, created_at)` indexes and statement timeouts |
| Repeated ERP/CRM dashboards (`100k` to `50M` rows) | PostgreSQL materialized views | Pre-aggregates once, serves dashboards quickly | Requires plain full-table `UNIQUE` index for `CONCURRENTLY` refresh (`pipe-pg-matview`) |
| High-write event streams or instant dashboard freshness | Incremental rollup tables (hourly/daily buckets) | Append/upsert only touched buckets | Requires idempotent backfill job for late or edited rows |
| Personal/exported static datasets in browser | DuckDB-Wasm over Parquet/Arrow | Zero round-trips for slicing | Single-threaded by default; constrained memory/out-of-core (`pipe-duckdb-wasm`) |
| Multi-team BI with divergent tools | Semantic layer (dbt Semantic Layer or Cube) | One metric definition across BI, exports, AI | Extra modeling/infra layer (`pipe-dbt-semantic-layer`) |

### PostgreSQL materialized view rules

- `REFRESH MATERIALIZED VIEW CONCURRENTLY` avoids blocking dashboard `SELECT` queries (`pipe-pg-matview`).
- Requires at least one plain `UNIQUE` index covering all rows (no expressions, no partial `WHERE` clause).
- PostgreSQL permits only one concurrent `REFRESH` per materialized view at a time. Serialize refresh jobs with a cron lock or queue.
- Sort explicitly with `ORDER BY` at read time. Refresh does not guarantee output order.

### SQL window function rules

- Compute rolling averages, running totals, period-over-period deltas, and cohort rankings with `OVER (PARTITION BY ... ORDER BY ...)` while keeping row identities intact (`pipe-pg-window`).
- Window functions execute after `WHERE`, `GROUP BY`, and `HAVING`. Wrap window queries in a CTE or subquery before filtering on `row_number()`, `rank()`, or cumulative totals.

## 2. Canonical `AnalyticsChartResponse` contract

Standardize every chart API response so web components, CSV exports, and AI assistants read identical metadata and time semantics.

```ts
export type TimeGrain = "hour" | "day" | "week" | "month" | "quarter" | "year";

export interface ChartSeriesPoint {
  bucket: string;           // ISO-8601 date/timestamp in reporting timezone
  value: number | null;     // null = missing data, 0 = measured zero
  comparisonValue?: number | null;
  lowerBound?: number;      // e.g. MAD / IQR normal band
  upperBound?: number;
  isAnomaly?: boolean;      // labeled, never silently removed
  isPartialBucket?: boolean;
  annotation?: string;
}

export interface ChartSeries {
  id: string;
  label: string;
  unit: string;             // e.g. "IDR", "USD", "orders", "%"
  points: ChartSeriesPoint[];
}

export interface AnalyticsChartResponse {
  metricId: string;         // matches semantic layer definition
  grain: TimeGrain;
  timezone: string;         // IANA name, e.g. "Asia/Jakarta"
  currency?: string;        // ISO 4217 when monetary; never mixed
  asOf: string;             // ISO-8601 UTC freshness timestamp
  downsampledFrom?: number; // original point count if LTTB ran
  comparisonPeriodLabel?: string;
  series: ChartSeries[];
}
```

Contract rules:

- Distinguish `null` (missing/no event) from `0` (verified zero). Never impute missing intervals as zero silently.
- Store raw timestamps in UTC. Convert to the reporting `timezone` before date bucketing.
- Normalize multi-currency records using transaction-date or reporting-date FX rates before summing. Never aggregate mixed currencies.
- Scope every query through authenticated RBAC/RLS tenant filters before caching or downsampling. See [../02-backend-data-security/01-security-auth-and-edge.md](../02-backend-data-security/01-security-auth-and-edge.md).

## 3. Time-series downsampling (LTTB)

When a dense line series exceeds browser SVG budgets (roughly 500 to 1,000 points per series), downsample server-side using Largest-Triangle-Three-Buckets (`pipe-lttb-downsampling`).

Preconditions before calling LTTB:

1. Deduplicate and sort x-values (timestamps) in strictly increasing order.
2. Fill missing buckets or split the array at `null` gaps into contiguous segments. LTTB does not support `null` values in input arrays.
3. Preserve raw endpoints and record `downsampledFrom` in `AnalyticsChartResponse`.
4. For scatterplots rather than lines, use `bin` or `density` transforms instead of LTTB (`stack-observable-plot`).

## 4. Practical data science layers

| Method | Calculation | ERP / CRM use | Personal app use |
|---|---|---|---|
| Rolling average (7d / 28d) | `AVG(val) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)` | Smooth daily sales noise, spot demand shifts | Smooth weight, sleep, study minutes |
| Period-over-period delta | Current vs prior period or elapsed-days-to-date (`abs` and `%`) | Revenue MoM/YoY, pipeline velocity | Monthly savings rate vs last month |
| Partial-period guard | Flag open day/week/month with `isPartialBucket: true` | Prevent false end-of-month revenue cliffs | Prevent misleading "drop" on Monday morning |
| Robust anomaly labeling | Modified Z-score using median and MAD; flag `|M_i| > 3.5` (`pipe-nist-outliers`) | Sudden order spikes, stockout jumps, invoice errors | Unusual expense spike or missed habit cluster |
| Cohort retention matrix | Group users by first-action month; track `%` active in `M+1`, `M+2`, ... | Customer repeat orders, SaaS churn | LMS spaced-repetition retention |
| ABC / Pareto ranking | Sort SKUs or accounts descending by value; cumulative share (`80/15/5`) | Focus inventory counts on class A SKUs | Focus budget cuts on top spending categories |
| RFM segmentation | Score Recency, Frequency, Monetary via `ntile(5)` | CRM win-back lists, VIP tiering | Not usually needed for single-user tools |

Outlier handling: label anomalies with Modified Z-score (`|M_i| > 3.5`) for small or skewed samples instead of assuming Gaussian standard deviation (`pipe-nist-outliers`). For strongly skewed positive metrics (revenue, latency), apply a log transform before testing. Report medians or IQR bands for accommodation, and keep valid extreme transactions visible for audit.

For FEFO shelf-life aging, probabilistic safety stock (`ROP`), `ABC-XYZ` demand volatility (`CV`), phantom kit ATP, trade promo ROI, and rolling `DSO`, link to [../05-business-ops-erp/03-crm-erp-architecture-and-formulas.md](../05-business-ops-erp/03-crm-erp-architecture-and-formulas.md).

## 5. Question-to-chart decision matrix (FT Visual Vocabulary)

Mapped from the 9 analytical relationships in `viz-ft-visual-vocabulary`.

| Relationship | Analytical question | Preferred chart types | ERP / CRM example | Personal app example |
|---|---|---|---|---|
| **Deviation** | How far from zero, target, or average? | Diverging bar, spine chart, surplus/deficit line | Budget variance by department, SLA delta | Monthly budget over/under |
| **Correlation** | Do two variables move together? | Scatterplot (add non-causal note), bubble, XY heatmap | Deal size vs sales cycle days | Sleep hours vs focus score |
| **Ranking** | Which items sit at the top or bottom? | Ordered horizontal bar, lollipop, slope chart | Top 10 customers, rep leaderboard | Top spending categories |
| **Distribution** | How are values spread or skewed? | Histogram, boxplot, violin, dot strip | Order value distribution, payment delay days | Daily workout duration spread |
| **Change over time** | How does a metric trend? | Line (markers if irregular), single column, fan chart | Monthly recurring revenue, inventory turns | Net worth, 30-day rolling mood |
| **Part-to-whole** | What share makes up the total? | Stacked bar, waterfall, treemap, donut (`<= 5` slices) | Revenue mix by channel, P&L bridge | Asset allocation, time split |
| **Magnitude** | How big are counted quantities? | Column/bar (zero baseline), paired bar (`<= 2` series) | Quarterly PO count, open deals by stage | Books read, total distance |
| **Spatial** | Where is the pattern occurring? | Choropleth (**rates only**), proportional symbol (**totals**) | Fulfillment SLA rate by province | Travel cities visited |
| **Flow** | How does volume move between states? | Sankey, waterfall, chord | CRM lead-to-close funnel drop-off | Income-to-expense cashflow |

Always include a brief caption reminding readers that correlation charts do not prove causation (`viz-ft-visual-vocabulary`).

## 6. Perceptual encoding hierarchy and labeling

Ranking from highest to lowest human reading accuracy (`theme-nng-dashboards`, `viz-matplotlib-colormaps`):

1. **Position on a common scale** (scatterplots, line charts, aligned bars).
2. **Length on a common baseline** (bar and column charts starting at 0).
3. **Direction / slope** (slope charts, trend lines).
4. **Angle and area** (pie/donut slices, bubbles; reserve pies/donuts for `<= 5` slices summing to `100%`).
5. **Color lightness (`L*`)** (sequential heatmaps, choropleth rates).
6. **Color hue** (unordered categories only; weak for magnitude).

Visual integrity and labeling rules:

- **Zero baselines:** Start bar, column, and filled-area magnitude charts at `0` (`viz-ft-visual-vocabulary`). Line charts may use a non-zero baseline only when zoomed movement is explicitly contextualized and clearly labeled.
- **No arbitrary dual axes:** Dual-axis charts hurt reading accuracy and speed (`viz-datawrapper-dualaxis`). Replace them with side-by-side small multiples, indexed percent-change charts (both series start at `100`), single-series direct annotations, or a connected scatterplot.
- **Direct labeling over legends:** Label lines at their endpoint and bars inline when space allows to cut eye travel.
- **Gridline restraint:** Keep gridlines faint and thin. Omit vertical gridlines on horizontal categorical bars.
- **Explicit annotations:** Mark partial current periods (dashed stroke or open marker), target lines (labeled horizontal tick), and business events (vertical hairline with short caption).
- **Tabular numerals:** Apply `font-variant-numeric: tabular-nums` on KPI headlines, axis ticks, tooltips, and comparison tables.
- **Greyscale resilience:** Desaturate every chart to greyscale; if series or thresholds vanish, add lightness steps, hatching, shape markers, or direct labels (`viz-datawrapper-colorblind`).

## 7. Colorblind-safe palette standards

Never use rainbow or `jet` colormaps because uneven `L*` lightness creates false jumps (`viz-matplotlib-colormaps`).

- **Qualitative (unordered categories):**
  - Default blue + warm pairing (orange/red) (`viz-datawrapper-colors`).
  - Paul Tol `bright` (light canvas, max 7): `#4477AA`, `#EE6677`, `#228833`, `#CCBB44`, `#66CCEE`, `#AA3377`, `#BBBBBB`.
  - Paul Tol `high-contrast` (greyscale-safe, max 3): `#004488`, `#DDAA33`, `#BB5566`.
  - Okabe-Ito (`okabe_ito`): up to 8 series (`viz-matplotlib-colormaps`).
  - WCAG 4.5:1 lines/text on white: Paul Tol `dark` scheme or blue/green/purple from `bright` (`viz-paul-tol-schemes`).
  - Never combine 100% saturation with 100% lightness (`viz-datawrapper-colors`).
- **Sequential (ordered low to high):** Perceptually uniform ramps (`viridis`, `cividis`, `plasma`, `inferno`, `magma`) or single-hue lightness ramps. Darkest = largest on light themes; lightest = largest on dark themes (`theme-carbon-color-palettes`).
- **Diverging (ordered around zero or target):** `BrBG`, `RdBu`, or Paul Tol `sunset`/`BuRd`/`PRGn` centered on the midpoint, with a neutral grey or pale tone for missing data (`viz-paul-tol-schemes`).
- **Status indicators:** Red/yellow/green causes over 90% of colorblindness failures (`viz-datawrapper-colorblind`). Pair every status hue with `+`/`-`, explicit text (`On Track`, `Delayed`, `Over Budget`), or icon shape.

For interactive hover/pin states, roving tabindex parity, and `sr-only` table rules, follow [../01-ui-ux-craft/04-interaction-motion-and-craft.md](../01-ui-ux-craft/04-interaction-motion-and-craft.md).

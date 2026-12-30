# Visualization Themes, Templates, Charting Stack, and Embedded BI

Never ask one dashboard to serve every audience (`theme-thoughtspot-archetypes`). Share one governed metric layer underneath purpose-built views. Supports [DO.md](DO.md) and [DONT.md](DONT.md).

## 1. B2B (ERP/CRM) vs personal analytics

| Dimension | B2B (ERP, CRM, SaaS) | Personal / single-user |
|---|---|---|
| Audience and access | Multiple roles, RBAC/RLS tenant isolation | Single owner or member share card |
| Primary goal | Accountable decisions, exceptions, variance | Calm self-awareness, progress, habit cues |
| Density | Medium to high (tables + linked charts) | Low (1 focal metric, generous whitespace) |
| Time horizon | Live ops to quarterly/annual trends | Today, 7d/30d rolling, monthly check-in |
| Interactivity | Cross-filters, template variables, drill-through | Period toggle, tap-to-pin detail |
| Exports | Formula-safe CSV, board PDF, audit ledger | Optional PNG summary card |
| Default theme | Editorial Analytical Light or Slate Command Dark | Calm Clarity Light, Obsidian Focus, or Soft Bento |

Four B2B dashboard archetypes (`theme-thoughtspot-archetypes`, `theme-carbon-dashboards`, `theme-grafana-best-practices`):

- **Executive / Strategic:** 3 to 6 KPIs, 1 to 2 trend charts, F-pattern top-left priority, monthly/quarterly cadence, generous white space (nearly 20% comprehension lift cited in `theme-carbon-dashboards`).
- **Operational:** Live/5-min freshness, RED/USE health signals, exception queue first, low cognitive load for high-stress triage.
- **Analytical / Exploration:** Linked cross-filters across panels, filter rail, drill-through to raw rows, CSV/SQL export.
- **Tactical:** Team/department budget vs actual, weekly/sprint pacing bars, controllable levers.

## 2. Three B2B themes (WCAG 2.1 verified, zero rounding up)

All 43 unique verified contrast ratios below were computed by exact relative luminance and floored to 2 decimals.

### B2B-1: Editorial Analytical Light (default ERP/CRM web portal)

```css
:root[data-viz-theme="editorial-analytical-light"] {
  --viz-canvas: #F7F8FA;
  --viz-card: #FFFFFF;
  --viz-ink-primary: #14181F;    /* 16.74:1 on canvas | 17.79:1 on card */
  --viz-ink-secondary: #4B5563;  /* 7.55:1 on card */
  --viz-ink-subtle: #596370;     /* 6.09:1 on card (captions, axis ticks) */
  --viz-accent: #1D4ED8;         /* 6.70:1 on card | #FFFFFF on accent 6.70:1 */
  --viz-series-1: #1D4ED8;       /* 6.70:1 (blue) */
  --viz-series-2: #C2410C;       /* 5.17:1 (vermilion) */
  --viz-series-3: #0F766E;       /* 5.47:1 (teal) */
  --viz-series-4: #7E22CE;       /* 6.98:1 (plum) */
  --viz-border-control: #848D99; /* 3.35:1 on card (UI control floor >= 3.0:1) */
  --viz-gridline: #E5E7EB;       /* decorative hairline only */
  --viz-positive-ink: #166534;   /* 7.13:1 on card (pair with + or text) */
  --viz-negative-ink: #B91C1C;   /* 6.47:1 on card (pair with - or text) */
}
```

Sequential polarity: darkest blue equals largest value (`theme-carbon-color-palettes`).

### B2B-2: Slate Command Dark (ops monitoring and fulfillment walls)

```css
:root[data-viz-theme="slate-command-dark"] {
  --viz-canvas: #0B0F14;
  --viz-card: #131922;           /* stepped lightness, zero drop shadows */
  --viz-ink-primary: #F1F5F9;    /* 17.54:1 on canvas | 16.11:1 on card */
  --viz-ink-secondary: #A3B1C6;  /* 8.12:1 on card */
  --viz-ink-subtle: #8C9CB3;     /* 6.32:1 on card */
  --viz-series-1: #60A5FA;       /* 6.94:1 on card | #0B0F14 on fill 7.55:1 */
  --viz-series-2: #FBBF24;       /* 10.57:1 on card | #0B0F14 on fill 11.51:1 */
  --viz-series-3: #2DD4BF;       /* 9.48:1 on card */
  --viz-series-4: #FB7185;       /* 6.55:1 on card */
  --viz-border-control: #5B6A82; /* 3.21:1 on card */
  --viz-gridline: #232E3E;       /* decorative hairline only */
  --viz-positive-ink: #4ADE80;   /* 10.12:1 on card (pair with + or text) */
  --viz-negative-ink: #FCA5A5;   /* 9.29:1 on card (pair with - or text) */
}
```

Sequential polarity: lightest tint equals largest value (`theme-carbon-color-palettes`).

### B2B-3: Executive Print / Board Paper (PDF and quarterly packets)

```css
@media print, all {
  :root[data-viz-theme="executive-print-paper"] {
    --viz-canvas: #FFFFFF;
    --viz-warm-tint: #F7F5F2;
    --viz-ink-primary: #1C1917;    /* 17.48:1 on paper | 16.07:1 on warm tint */
    --viz-ink-secondary: #44403C;  /* 10.27:1 on paper */
    --viz-ink-subtle: #57534E;     /* 7.62:1 on paper */
    --viz-series-1: #1E3A5F;       /* 11.50:1 (navy) */
    --viz-series-2: #9A3412;       /* 7.30:1 (rust) */
    --viz-series-3: #3F6212;       /* 7.07:1 (sage) */
    --viz-series-4: #475569;       /* 7.57:1 (slate) */
    --viz-border-control: #78716C; /* 4.79:1 on paper */
    --viz-gridline: #D6D3D1;       /* decorative hairline only */
  }
}
```

Print rule: never hide exact values behind hover tooltips; print tables alongside summary charts (`theme-stripe-dashboard`).

## 3. Three personal themes

### Personal-1: Calm Clarity Light (health, finance, reflection)

```css
:root[data-viz-theme="calm-clarity-light"] {
  --viz-canvas: #F5F7F9;
  --viz-card: #FFFFFF;
  --viz-ink-primary: #171A1F;    /* 16.24:1 on canvas | 17.44:1 on card */
  --viz-ink-secondary: #4C5561;  /* 7.55:1 on card */
  --viz-ink-subtle: #5E6773;     /* 5.73:1 on card */
  --viz-accent: #0E7490;         /* 5.35:1 on card | #FFFFFF on accent 5.35:1 */
  --viz-series-2: #B45309;       /* 5.02:1 on card */
  --viz-series-3: #4338CA;       /* 7.90:1 on card */
  --viz-border-control: #828B96; /* 3.45:1 on card */
  --viz-gridline: #E6EAF0;       /* decorative hairline only */
}
```

### Personal-2: Obsidian Focus Dark

Reuse the verified `obsidian-lime` token block from [../01-ui-ux-craft/overlays/dashboards-bento-spatial.md](../01-ui-ux-craft/overlays/dashboards-bento-spatial.md). Always pair `#D4F542` with `#0E100F` dark ink (`15.40:1`), never white ink.

### Personal-3: Soft Bento Pastel

Reuse the verified pastel glass token table from [../01-ui-ux-craft/overlays/dashboards-bento-spatial.md](../01-ui-ux-craft/overlays/dashboards-bento-spatial.md) (`#F5F7FA`, `#E6DDF5`, `#DDF3EA`, `#E8EEF7` with `1px solid rgba(18, 22, 25, 0.16)` borders).

## 4. Six reusable layout templates

No decorative status dots appear anywhere in these layouts.

### B2B-1: Executive ERP Financial Overview

```text
[Header: Period selector | Currency | Freshness timestamp | Export PDF/CSV]
[KPI Row: Revenue | Gross Margin % | Cash Balance | AR Overdue]  (4 cards, delta +/- text)
[Main Row 65/35: Revenue vs Cashflow (small multiples) | P&L Waterfall bridge]
[Detail Row 50/50: AR Aging horizontal bar | Top 10 Customers ordered bar]
```

### B2B-2: CRM Sales Pipeline and Forecast

```text
[Header: Owner/Team variable | Quarter | Stage filter | Export CSV]
[KPI Row: Open Pipeline | Weighted Forecast | Win Rate % | Avg Cycle Days]
[Main Row 60/40: Stage Funnel / Conversion Waterfall | Rep Quota Bullet Charts]
[Detail Row 50/50: Deal Size vs Cycle Scatter (binned/non-causal note) | At-Risk Deals Table]
```

### B2B-3: ERP Inventory and Operations

```text
[Header: Warehouse variable | Category | Refresh timestamp]
[KPI Row: Stockout SKUs | Inventory Value | Turns | Supplier OTIF %]
[Main Row 55/45: ABC Pareto (bar + cumulative line, separate panels) | Anomaly Timeline (MAD > 3.5)]
[Bottom Full-Width: Exception Ledger (TanStack Table + inline SVG sparklines + stock bars)]
```

### Personal-1: Personal Finance and Cashflow

```text
[Header: Month picker | Currency]
[Hero Card: Net Worth (headline + 12-mo line, calm spacing)]
[Row 50/50: Monthly Cashflow Waterfall | Top Spending Categories horizontal bar]
[Bottom Card: Savings Goal segmented bar meter (30 segments + gap label)]
```

### Personal-2: Habits, Health, and Learning (LMS)

```text
[Header: This Week | Rolling 30 Days]
[Today Pulse: 2 to 3 simple count/target cards]
[Trend Card: 30-day rolling average with personal baseline band]
[Consistency Card: Calendar heatmap (single-hue sequential ramp, explicit legend)]
```

### Personal-3: Embeddable Client or Member Summary Card

```text
[Single mobile-first card (max 420px wide, Editorial Light or Obsidian Focus)]
[Title + Period + Verified as-of date]
[1 Hero Metric + Delta text]
[1 Simple SVG sparkline or 30-segment bar]
[Footer: Key takeaway sentence + Share PNG button]
```

## 5. Web charting stack and point-count thresholds

| Need | Recommended choice | Strengths | Caveats |
|---|---|---|---|
| Mobile KPI bars, segmented meters, `<= 5` slice donuts | Bespoke semantic SVG + CSS | `0 KB` runtime, SSR deterministic, full CSP control | Author axes/scales manually |
| Standard React/Tailwind B2B KPI cards, bar/line/area | shadcn Charts (Recharts v3) | Copy-paste ownership, `var(--chart-1)` tokens, `accessibilityLayer` (`stack-shadcn-charts`) | Set explicit `h-*`, `min-h-*`, or `aspect-*` on `ChartContainer` |
| Dense time series, heatmaps, geo, or `> 1,000` points | Apache ECharts (`canvas` renderer) | Handles large element counts and effects; tree-shakable `echarts/core` (`stack-echarts-renderer`) | Many simultaneous Canvas instances strain mobile RAM |
| Many small mobile charts or crisp zoomable vectors | Apache ECharts (`svg` renderer) | Lower mobile memory footprint; Virtual DOM SVG gains since v5.3.0+ (`stack-echarts-renderer`) | Avoid Canvas-only effects (trail effects, blended heatmaps) |
| Exploratory data analysis, small multiples, editorial posts | Observable Plot | Concise grammar of graphics, built-in `bin`/`density` transforms (`stack-observable-plot`) | Less opinionated app-widget chrome than ECharts |
| Saved JSON specs or LLM-generated charts | Vega-Lite | Serializable JSON grammar compiling to Vega (`stack-vega-lite`) | Larger runtime/compiler overhead than direct SVG |
| ERP/CRM ledgers with inline sparklines and data bars | TanStack Table v8 (headless) | Owns logic/state only; zero forced DOM or CSS (`stack-tanstack-table`) | Build your own markup, styles, and ARIA attributes |

Renderer thresholds:

- **Under ~1,000 points per chart:** Prefer SVG (`stack-echarts-renderer`). Sharp when zoomed and lower memory across many mobile cards.
- **Over ~1,000 points per chart:** Switch to Canvas or downsample server-side with LTTB (`pipe-lttb-downsampling`).
- **Overplotted scatterplots:** Apply `bin` or `density` transforms before plotting (`stack-observable-plot`).

## 6. Strict CSP (`style-src-attr 'none'`) audit

| Library / approach | Strict CSP readiness | Guidance |
|---|---|---|
| Bespoke semantic SVG + Tailwind classes | Clean | Use SVG attributes (`fill`, `stroke`, `opacity`) and external CSS classes. |
| TanStack Table v8 (headless) | Clean | Full markup ownership means zero inline styles required. |
| shadcn Charts (Recharts v3) | Audit required | Define colors via `var(--chart-1)` in CSS (`stack-shadcn-charts`); audit tooltip/wrapper inline positioning under production CSP headers. |
| Apache ECharts (`canvas`) | Audit required | Draws marks on `<canvas>`; audit DOM tooltip overlays for inline `style` mutations. |
| Observable Plot / Vega-Lite | Audit required | Verify generated SVG/tooltip DOM under `style-src-attr 'none'` before shipping. |

Run a headless browser check with the production CSP header enabled before deploying any new chart widget.

## 7. Embedded BI buy-vs-build and exports

Align with [../05-business-ops-erp/03-crm-erp-architecture-and-formulas.md](../05-business-ops-erp/03-crm-erp-architecture-and-formulas.md).

- **Build custom web charts** when analytics are core product UI, must match brand/theme tokens strictly, or run under tight CSP and bundle budgets.
- **Embed Metabase guest web components** for view-only customer dashboards filtered by server-signed JWT locked parameters (`resource`, `params`, `exp`). Static iframe embeds are deprecated in favor of modular web components (`stack-metabase-embedded`). Guest embeds carry no user identity, so they stay view-only.
- **Embed Metabase SSO** only when customers need self-service query builders, SQL editors, AI chat, or drill-through menus and pricing covers per-account Pro/Enterprise costs. Never mix SSO and guest auth on the same page (`stack-metabase-embedded`).

Export checklist:

- **CSV export:** Neutralize spreadsheet formula injection by prefixing cells beginning with `=`, `+`, `-`, or `@` (or tab/CR). Include units and timezone in the header or filename.
- **SVG / PNG export:** Use explicit white/card background fills so dark-mode transparent SVGs stay readable in slides and email.
- **Print / PDF board pack:** Switch to `executive-print-paper` tokens, render exact values in accompanying tables, and omit hover-only controls.

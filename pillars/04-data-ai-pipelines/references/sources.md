# Sources and Credibility Tiers (Pillar 04)

29 verified open sources merged from `data-analytics-viz` (24 sources) and `applied-ai-pipelines` (5 sources), all fetched 2026-12-26.

Evidence bundles:

- Data analytics and web visualization (24 sources, 62 verified quotes): `concept.md` (`research/web-backend-data/2026-12-26-data-analytics-visualization/concept.md`), `claim.md` (`research/web-backend-data/2026-12-26-data-analytics-visualization/claim.md`), `source.md` (`research/web-backend-data/2026-12-26-data-analytics-visualization/source.md`)
- Applied AI pipelines (`ai-*` keys, 5 sources): `concept.md` (`research/web-backend-data/2026-12-26-flagship-projects-expansion/concept.md`), `source.md` (`research/web-backend-data/2026-12-26-flagship-projects-expansion/source.md`)

## Analytics pipeline and practical data science

| Key | Source | Tier |
|---|---|---|
| `pipe-pg-matview` | PostgreSQL 19 `REFRESH MATERIALIZED VIEW` docs | `official-docs` |
| `pipe-pg-window` | PostgreSQL 19 Tutorial 3.5 Window Functions | `official-docs` |
| `pipe-duckdb-wasm` | DuckDB-Wasm GitHub README | `official-docs` |
| `pipe-dbt-semantic-layer` | dbt Developer Hub Semantic Layer docs | `official-docs` |
| `pipe-lttb-downsampling` | `flot-downsample` LTTB README (Sveinn Steinarsson) | `practitioner` |
| `pipe-nist-outliers` | NIST/SEMATECH Handbook 1.3.5.17 Detection of Outliers | `official-docs` |

## Chart selection, visual grammar, and palettes

| Key | Source | Tier |
|---|---|---|
| `viz-ft-visual-vocabulary` | Financial Times Visual Vocabulary (`chart-doctor`) | `standard` |
| `viz-datawrapper-dualaxis` | Datawrapper: Why not to use two axes (Lisa Charlotte Muth) | `practitioner` |
| `viz-datawrapper-colors` | Datawrapper: How to pick more beautiful colors | `practitioner` |
| `viz-datawrapper-colorblind` | Datawrapper: What's it like to be colorblind | `practitioner` |
| `viz-matplotlib-colormaps` | Matplotlib 3.11.2 Choosing Colormaps | `official-docs` |
| `viz-paul-tol-schemes` | Paul Tol Colour schemes and templates (SRON) | `research` |

## B2B vs personal themes and dashboard templates

| Key | Source | Tier |
|---|---|---|
| `theme-grafana-best-practices` | Grafana Dashboard Best Practices | `official-docs` |
| `theme-carbon-color-palettes` | IBM Carbon Data Visualization Color Palettes | `official-docs` |
| `theme-carbon-dashboards` | IBM Carbon Data Visualization Dashboards | `official-docs` |
| `theme-nng-dashboards` | NN/g Dashboards: Making Charts and Graphs Easier to Understand | `research` |
| `theme-stripe-dashboard` | Stripe Web Dashboard Docs | `official-docs` |
| `theme-thoughtspot-archetypes` | ThoughtSpot Types of Dashboards | `practitioner` |

## Web charting stack, strict CSP, and embedded BI

| Key | Source | Tier |
|---|---|---|
| `stack-echarts-renderer` | Apache ECharts Handbook: Canvas vs SVG | `official-docs` |
| `stack-observable-plot` | Observable Plot: What is Plot? | `official-docs` |
| `stack-shadcn-charts` | shadcn/ui Chart component docs (Recharts v3) | `official-docs` |
| `stack-vega-lite` | Vega-Lite Docs Overview | `official-docs` |
| `stack-tanstack-table` | TanStack Table v8 Introduction | `official-docs` |
| `stack-metabase-embedded` | Metabase Embedding Introduction (v65) | `official-docs` |

## Applied AI pipelines, safe NL2SQL, and evals

| Key | Source | Tier |
|---|---|---|
| `ai-owasp-prompt-injection` | OWASP LLM Prompt Injection Prevention Cheat Sheet | `standard` |
| `ai-owasp-agent-security` | OWASP AI Agent Security Cheat Sheet | `standard` |
| `ai-gemini-structured-output` | Google Gemini API: Structured outputs | `official-docs` |
| `ai-pg-rls` | PostgreSQL 19 Docs: 5.10 Row Security Policies | `official-docs` |
| `ai-anthropic-evals` | Anthropic Engineering: Demystifying evals for AI agents | `research` |

## Tier summary and known gaps

- Tier counts (29 total): 18 `official-docs`, 5 `practitioner`, 3 `research`, 3 `standard`.
- Apple HIG Swift Charts (`developer.apple.com`) and Material 3 color roles (`m3.material.io`) served JS-only shells and were skipped.
- Atlassian data visualization docs returned HTTP 404.
- Cube.dev pre-aggregations URL redirected to the intro page and was replaced with dbt Semantic Layer docs.
- Okabe-Ito origin page (`jfly.uni-koeln.de`) timed out; `okabe_ito` inclusion is confirmed via `viz-matplotlib-colormaps`.
- `openai/evals` README was replaced by Anthropic's engineering guide for primary-source coverage of judge calibration, `Unknown` abstention, and `pass^k`.
- Library-level CSP `style-src-attr 'none'` behavior depends on minor version and tooltip plugins; verify each widget in a headless browser before shipping.

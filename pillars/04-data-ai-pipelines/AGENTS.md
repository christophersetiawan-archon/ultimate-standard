# Pillar 04: Data Analytics, Visualization, and Applied AI Pipelines

Cross-project standard for turning ERP, CRM, and personal app data into accurate, fast, accessible charts and securing LLM/VLM, NL2SQL, and evaluation workflows.

## Decision order

1. [../../core/DONT.md](../../core/DONT.md) and [DONT.md](DONT.md) hard bans always override every `DO` rule.
2. [../../core/DO.md](../../core/DO.md) universal baseline applies first; [DO.md](DO.md) adds Pillar 04 deltas.
3. Fill [templates/analytics-spec-brief.md](templates/analytics-spec-brief.md) before writing SQL rollups, API payloads, or chart components.
4. Open only the topic guide needed for the current task:
   - OLTP-to-graph pipeline, metrics, FT chart grammar, palettes: [01-analytics-pipeline-and-chart-grammar.md](01-analytics-pipeline-and-chart-grammar.md)
   - 6 B2B/personal themes (WCAG verified), templates, charting stack, CSP, embedded BI: [02-viz-themes-and-charting-stack.md](02-viz-themes-and-charting-stack.md)
   - OWASP boundaries, RLS NL2SQL, structured outputs, `Unknown` abstention, `pass^k`: [03-applied-ai-nl2sql-and-evals.md](03-applied-ai-nl2sql-and-evals.md)
5. Check source tiers and known gaps in [references/sources.md](references/sources.md) before citing a benchmark.

## Tree

```text
AGENTS.md                                  this map
DO.md                                      delta mandatory checklist (beyond core/DO.md)
DONT.md                                    delta hard bans (beyond core/DONT.md)
01-analytics-pipeline-and-chart-grammar.md storage tiers, contract, LTTB, FT grammar, palettes
02-viz-themes-and-charting-stack.md        6 themes, 43 WCAG pairs, 6 templates, stack, CSP, BI
03-applied-ai-nl2sql-and-evals.md          OWASP, RLS NL2SQL, structured outputs, evals
templates/analytics-spec-brief.md          one-page pre-build checklist
references/sources.md                      29 verified sources, tiers, known gaps
```

## Companion cross-links

- Mobile bento shells, hover/pin state, `d3.bisectCenter`: [../01-ui-ux-craft/overlays/dashboards-bento-spatial.md](../01-ui-ux-craft/overlays/dashboards-bento-spatial.md)
- High-density ERP tables and multi-currency inputs: [../01-ui-ux-craft/overlays/erp-pos-ocr-workstations.md](../01-ui-ux-craft/overlays/erp-pos-ocr-workstations.md)
- OCR/IDP HITL review UI: [../01-ui-ux-craft/overlays/erp-pos-ocr-workstations.md](../01-ui-ux-craft/overlays/erp-pos-ocr-workstations.md)
- CRM/ERP schemas, buy-vs-build, and RLS: [../05-business-ops-erp/AGENTS.md](../05-business-ops-erp/AGENTS.md)
- Auth, API limits, CSP, and Postgres security: [../02-backend-data-security/AGENTS.md](../02-backend-data-security/AGENTS.md)

# Pillar 05: Business Ops, Compliance, Agency & ERP

Consolidated standard covering UU PDP, EU GDPR, Indonesian Coretax e-Faktur, agency pricing/SOW/SLAs/handover, CRM/ERP buy-vs-build, multi-tenant RLS SaaS, and supply-chain formulas. Technical reference only, not legal or tax advice.

## Decision order

1. [../../core/DONT.md](../../core/DONT.md) and [DONT.md](DONT.md) - hard bans (override everything).
2. [../../core/DO.md](../../core/DO.md) and [DO.md](DO.md) - universal baseline plus pillar delta rules.
3. Open only the topic file matching the task:
   - Privacy, breach clocks, cross-border transfers, Coretax e-Faktur: [01-compliance-and-legal.md](01-compliance-and-legal.md)
   - Proposals, pricing, SOWs, Change Orders, IP gates, SLAs, handover: [02-agency-operations.md](02-agency-operations.md)
   - Buy-vs-build, TCO, CRM/ERP models, custom SaaS RLS, FEFO/ROP/TPM/DSO: [03-crm-erp-architecture-and-formulas.md](03-crm-erp-architecture-and-formulas.md)
4. Verify source tiers, dates, and caveats in [references/sources.md](references/sources.md) before citing prices or stats.

## File tree

```text
AGENTS.md                                  this router
DO.md                                      delta DO rules beyond core/DO.md
DONT.md                                    delta hard bans beyond core/DONT.md
01-compliance-and-legal.md                 UU PDP, GDPR, breach clocks, Coretax schema
02-agency-operations.md                    pricing, SOW, 10-day CO, IP gate, SLA, handover
03-crm-erp-architecture-and-formulas.md    buy-vs-build, TCO, SaaS RLS, FEFO/ROP/TPM/DSO
references/sources.md                      verified sources and research bundle links
```

## Loading rules

- Load `core/DONT.md`, `core/DO.md`, this file, and one topic file per task.
- One home per fact: link across standards instead of duplicating rules.
- Sibling pillar references (plain text): Pillar 02 (observability, restore drills, payments/ledgers, offline sync) and Pillar 04 (analytics, chart grammar, applied AI).

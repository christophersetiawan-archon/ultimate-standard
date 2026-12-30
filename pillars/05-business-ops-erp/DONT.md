# Pillar 05 DONT Bans (Delta Beyond `core/DONT.md`)

Hard bans supplementing [../../core/DONT.md](../../core/DONT.md). No rule in [DO.md](DO.md) or [../../core/DO.md](../../core/DO.md) overrides any ban here.

## Compliance, privacy, and Coretax

- Never treat a SaaS or AI vendor as solely a Processor when it also stores first-party credentials, employee files, or analytics as a Controller. (`w3c`, practitioner)
- Never mirror backups or send PII to offshore cloud or LLM API regions without documented safeguards under UU PDP Article 56 or GDPR. (`w3c`, practitioner)
- Never delete legally mandated tax invoices or accounting ledgers during a user erasure request; purge or anonymize non-retained PII instead. (`w3c`, standard)
- Never fix a wrong buyer `NITKU` or `NPWP` using a Coretax replacement invoice (`faktur pengganti`); cancel and reissue instead. (`w3c`, practitioner)
- Never charge PPN or emit Faktur Pajak from a non-PKP entity, or flatten Coretax `12% x 11/12` calculations into a hardcoded `11%` statutory rate. (`w3c`, official-docs)
- Never store DJP signing passphrases or electronic certificate secrets in source code or plaintext database columns. (`w3c`, practitioner)

## Agency operations, SOWs, SLAs, and handover

- Never quote a fixed-fee build on unvalidated requirements without a prior paid discovery or scoping sprint. (`w3a`, practitioner)
- Never start out-of-scope verbal or chat requests before both parties sign a written Change Order detailing fee and schedule impact. (`w3a`, standard)
- Never ship GPL/LGPL/AGPL copyleft dependencies in client deliverables without explicit written SOW approval. (`w3a`, standard)
- Never assign custom deliverable IP unconditionally before cleared final payment without explicit Cover Page approval. (`w3a`, standard)
- Never promise 24/7 SLA response on a business-hours team or omit pause-clock rules for client delays. (`w3a`, official-docs)
- Never email or message plaintext passwords or API keys during handover, or close handover without testing backup restore procedures. (`w3a`, standard)

## CRM, ERP, custom SaaS, and supply chain

- Never build a custom CRM/ERP just for UI dislike, feeling unique, avoiding seat fees alone, or missing a single feature. (`crm-2026`, practitioner)
- Never calculate 36-month SaaS TCO from per-seat pricing alone while omitting AI/automation credits, overages, add-ons, and exit costs. (`crm-2026`, practitioner)
- Never cite an undated single CRM failure percentage (always quote the dated `2001-2013` range `18%-70%` and definition) or treat vendor/partner claims (HubSpot `129%`, Godlan) as independent benchmarks. (`crm-2026`, `erp-2026`, official-docs/practitioner)
- Never let two systems claim system-of-record ownership for the same customer, product, or ledger entity, or pick an MTO/ETO ERP partner without verified comparable references. (`crm-2026`, `erp-2026`, practitioner)
- Never leave core CRM categories as free text, gate late-stage fields globally at lead creation, allow unrestricted custom field sprawl (`>150` fields at `<20%` fill), or ship AI scoring/agents when duplicate rate exceeds `5%`. (`crm-2026`, practitioner)
- Never encode department/project/region into thick GL account numbers, add high-cardinality entities (Customer/Item/Vendor) as GL dimensions, renumber COA segments or change costing methods post-cutover without formal remediation, or create stocked Cartesian SKU variants past `~1,000` per template. (`erp-2026`, practitioner)
- Never conflate legal party identity with role in one flat record, assume single-entity/single-currency ERP forever, or start migration without a signed mapping contract and reject/quarantine rules. (`erp-2026`, practitioner)
- Never rely on `WHERE tenant_id = ?` alone, query pooled Postgres as table owner or `BYPASSRLS`, omit `FORCE ROW LEVEL SECURITY`, use session-level `SET` behind PgBouncer transaction pooling, or run tenant-supplied code inside a shared app process without hard compute isolation. (`erp-2026`, official-docs/practitioner)
- Never allow negative stock on lot/serial SKUs, dispatch FEFO lots by receipt date alone or without a `removal_date` buffer, post manual stock adjustments on phantom kit BOMs, substitute flat stock-days for probabilistic safety stock on volatile items, or judge credit risk from blended DSO alone. (`scm`, official-docs/practitioner)
- Never include baseline profit in trade promo ROI, double-count per-unit discounts in both deal margin and `T`, subtract both pantry loading and post-promo dip, or recognize bill-back promo costs only when short-pays arrive months later. (`w2t`, practitioner)

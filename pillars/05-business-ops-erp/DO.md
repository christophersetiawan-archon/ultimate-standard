# Pillar 05 DO Rules (Delta Beyond `core/DO.md`)

Mandatory domain rules supplementing [../../core/DO.md](../../core/DO.md). Hard bans in [../../core/DONT.md](../../core/DONT.md) and [DONT.md](DONT.md) always override rules here.

## Compliance, privacy, and Coretax

- Maintain a per-app Role and Sub-Processor Register separating first-party account data (Controller) from client-instructed datasets (Processor). (`w3c`, practitioner)
- Record `lawful_basis`, `purpose`, `consent_version`, `consented_at`, and `withdrawn_at` for personal data processing and consent-driven channels. (`w3c`, standard)
- Execute written GDPR Article 28 Data Processing Agreements with hosting, email, payment, and LLM sub-processors before handling EU personal data. (`w3c`, standard)
- Run one unified breach playbook: 24h triage, 48h notice draft, dispatch within 72h (GDPR Art. 33) and `3 x 24` hours to subjects and regulator (UU PDP Art. 46). (`w3c`, standard)
- Purge or anonymize profile and marketing PII on erasure while preserving statutory tax invoices and audit ledgers under legal retention obligations. (`w3c`, standard)
- Verify cloud, backup, email, and LLM API transfer regions against UU PDP Article 56 (equivalent law, binding safeguards, or explicit consent). (`w3c`, practitioner)
- Store nullable Coretax fields (`npwp_16`/`nik`, buyer `nitku`, seller `idtku`, `kode_transaksi`, line-level `diskon`, `dpp`, `tarif_ppn`, `ppn_amount`, `uang muka`/`pelunasan`). (`w3c`, practitioner)
- Compute non-luxury PPN (code `04`) as `DPP = 11/12 * (harga jual - diskon)` and `PPN = 12% * DPP`; lock buyer `NPWP`/`NIK`/`NITKU` before signing or XML export. (`w3c`, official-docs)
- Require a licensed Indonesian tax consultant (`konsultan pajak`) to confirm PKP status, transaction codes, signing, `PBJT` vs `PPN` scope, and `SPT Masa PPN` filings. (`w3c`, official-docs)

## Agency operations, SOWs, SLAs, and handover

- Pair one reusable Master Agreement with per-project SOWs naming a `Project Lead` and `Escalation Lead` for each party. (`w3a`, standard)
- Use paid discovery or scoping sprints for ambiguous builds before quoting fixed-fee implementation milestones. (`w3a`, practitioner)
- Gate milestone invoices on a 15-day Test Period (or deemed acceptance, `Net 30`, 15-day dispute window) and require written Change Orders signed after a 10-day Project Lead review. (`w3a`, standard)
- Override Bonterms PSA V1.2 Section 6.3(a) on the Cover Page so custom deliverable IP transfers only after cleared final payment; carve out agency boilerplate as licensed `Reserved Materials`. (`w3a`, standard)
- Disclose all open-source and third-party packages with license attributions; block GPL/LGPL/AGPL copyleft unless approved in writing in the SOW. (`w3a`, standard)
- Define a 30-day Claim Period and 30-day Fix Period for specification defects; route later work to a retainer or Change Order. (`w3a`, standard)
- Separate SLA response time from resolution time per priority tier, pause resolution clocks during client or third-party waits, and gate uptime credits on a 15-day post-month-end claim window. (`w3a`, official-docs)
- Agree written RPO and RTO targets, keep isolated offline backups protected from admin deletion, pass a live plus offline restore drill, and hand over secrets via a vault alongside architecture docs and `Buku Panduan` (for ID clients). (`w3a`, standard)

## CRM, ERP, custom SaaS, and supply chain

- Agree 3 to 5 measurable KPIs, name an executive sponsor with budget authority, redesign processes before configuration, cleanse legacy data with owners, and train champions pre-launch. (`crm-2026`, `erp-2026`, practitioner)
- Evaluate all four buy-vs-build positions (Configure, Extend, Compose, Build), score the four build triggers in writing, run a 2-week config-only trial, model 36-month TCO on three lines (Licence, Consumption, Labour/Ops), and run an exit-cost check. (`crm-2026`, practitioner)
- Maintain one system of record per entity, a named owner plus failure alert per cross-system workflow, and CRM AI-readiness targets (`<3%` duplicates, `>70%` required-field fill, 100% deal-contact-company links). (`crm-2026`, practitioner)
- Implement all 6 CRM schema elements, typed association labels, stage-gated required fields, a neutral Canonical Data Model (CDM), ERD, data dictionary, and declined-field change log. (`crm-2026`, practitioner)
- Build core ERP with thin GL block numbering (`1000-1999` through `5000-9999`), frozen COA segments, low-cardinality dimensions plus one balancing dimension, party model, centralized base UOM, locked costing method, dual-currency + FX rate, prefixed sequential IDs (`FG-`, `RM-`, `SV-`, `PARTY-`), and all 6 legacy mapping artefacts. (`erp-2026`, practitioner)
- For custom pooled SaaS: use leading `tenant_id` keys/indexes, `FORCE ROW LEVEL SECURITY` with non-owner/non-`BYPASSRLS` role, transaction-scoped `SET LOCAL`, CI cross-tenant tests, day-one `control.tenants`, per-tenant telemetry/`429` limits/`statement_timeout`/async exports, decoupled Stripe `Products`/`Prices` (+ Metronome for usage metering), and HMAC-verified idempotent webhooks. (`erp-2026`, `crm-2026`, official-docs/practitioner)
- Enforce FEFO (`expiration_date` + `removal_date`), disable negative stock on lot/serial SKUs, gate receipts behind QC inspections (`Stop` quarantine), model bundles as phantom kit BOMs, size replenishment with probabilistic ROP/SS + ABC-XYZ, track TPM ROI with `ESTIMATE` flags and shipping-time bill-back accruals, separate `BILL_BACK` vs `CHARGEBACK` deductions, and pair rolling DSO with AR aging plus order-entry credit holds. (`scm`, `w2t`, official-docs/practitioner)

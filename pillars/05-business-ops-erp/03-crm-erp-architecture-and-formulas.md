# 03. CRM/ERP Architecture, TCO, Multi-Tenant RLS, and Supply-Chain Formulas

Consolidated reference for evaluating, buying, implementing, and building SMB/mid-market CRM and ERP systems, plus supply-chain, TPM ROI, and AR credit math. Verify source tiers in [references/sources.md](references/sources.md).

## 1. Buy-vs-build 4-option spectrum

Evaluate all four positions before committing to greenfield code (`crm-buy-vs-build`, practitioner):

1. **Configure:** Native vendor settings (fields, layouts, pipelines, roles, validation, rules). Zero custom code.
2. **Extend:** Server-side functions, custom widgets, API hooks inside the vendor platform. Vendor owns schema and upgrade cycle.
3. **Compose (default SMB winner):** Commercial CRM/ERP as single system of record; cross-system logic, enrichment, documents, and messaging live in an external orchestration layer for portability.
4. **Build:** Own schema, auth, RBAC, audit trail, backups, patching, and roadmap. Approve only with written evidence for at least one genuine trigger below.

### Genuine build triggers vs false triggers

- **Genuine triggers:**
  - *Data model mismatch:* Primary record is structurally different (multi-leg shipment, rental asset calendar, parent-lot expiry batch), not renamed fields.
  - *External-user economics:* Non-employees (dealers, franchisees, contractors, patients, students) make per-seat pricing punitive even after checking vendor portals.
  - *Inverted per-record margin:* Very high volume with very low revenue per record makes platform storage/processing rival margin.
  - *Sovereignty, residency, or contract constraint:* Jurisdiction, licensing, or audit rules exclude SaaS tiers (prefer self-hosted OSS like ERPNext or Twenty before greenfield code).
- **False triggers (reject):** disliking vendor UI, feeling unique (usually 3-4 orchestration workflows), headline seat cost alone, or one missing feature.

## 2. 36-month TCO and 2-week validation sequence

Model three separate lines over 36 months:

- **Licence:** Seats x rate x months along a realistic hiring curve.
- **Consumption:** Metered AI/agent credits and automation actions at **future working volume** (unused credits expire monthly; overage bills extra). Examples: Salesforce Agentforce Flex Credits `$500 / 100,000 credits` (`$0.10/action` at 20 credits); HubSpot overage `$0.010/credit`.
- **Labour & Ops:** Implementation + weekly admin share; for Build add engineering, hosting, patching, dependency upgrades, tested backup/restore, and replacement developer risk.
- **Exit-cost test:** Data export is usually easy; workflow-logic export is the trap.

2-week validation sequence: (1) write primary entity + lifecycle states on one page; (2) list cross-system workflows; (3) score the 4 build triggers in writing; (4) run a 2-week config-only trial on real data in the cheapest viable SaaS; (5) escalate only on documented misfits.

## 3. Named SaaS shortlists (2026) and market frame

Currencies preserved verbatim from vendor pages. Normalize currency and tax before comparing quotes.

### CRM shortlist

| Vendor | Entry / Paid Tiers | Free / Trial | Strengths | Watch-outs |
|---|---|---|---|---|
| **Salesforce** | Starter `$25 USD` (`AU$35`)/user/mo; Pro `$100 USD` (`AU$140`)/user/mo; Ent/Unlim quote-only | 30-day trial | Canonical 19-feature suite, AppExchange, Data 360, RBAC | Pro+ billed annually upfront; MuleSoft/analytics extra; Flex Credits `$500/100k` |
| **HubSpot** | Smart CRM: Free, Starter `$10/$20`, Pro `$50`, Ent `$75`/seat/mo; Mktg Hub: Starter `A$11` promo (`A$31` std), Pro `A$1,241/mo` (3 seats), Ent `A$5,580/mo` (5 seats) | Free forever (2 users Mktg Hub) | Best SMB onboarding, `2,000+` apps, Ent custom objects/SSO | Sharp price cliff into Mktg Hub Pro/Ent; HubSpot Credits; `129%`/`36%` lifts self-reported |
| **Zoho CRM** | Std `A$22`, Pro `A$35.20`, Ent `A$60.50`, Ult `A$80.30`/user/mo (AUD tax-incl.) | Free forever (3 users); 15-day trial | Cheapest full-suite SMB CRM, Canvas, CRM4E, external Portals, Bigin | Suite sprawl; Zia AI caps scale by tier |
| **Pipedrive** | Lite `US$14` (`US$168`/yr), Growth `US$39` (`US$468`/yr), Premium `US$59` (`US$708`/yr), Ult `US$79` (`US$948`/yr) per seat/mo annual | No free tier; 14-day trial | Activity-based selling, `500+` apps, encrypted DB per company, Nova | Add-ons extra (LeadBooster, Smart Docs, Projects, Campaigns); sandbox on Ultimate only |

### ERP shortlist

| Vendor | Pricing / Licensing | Strengths | Watch-outs |
|---|---|---|---|
| **Odoo** | One App Free (unlimited users); Std `~AUD 43`/user/mo (`34.40`/`43.20` 12-mo promo, `54` monthly); Custom `~AUD 80`/user/mo (`100` monthly); Light User `AUD 12.90` | Broad modular suite, all apps in one fee, Odoo Online ops included | Studio, multi-company, External API, Odoo.sh/on-prem require Custom; IAP + custom code extra |
| **ERPNext (Frappe)** | 100% OSS (`$0` licence); Frappe Cloud Site `$10/mo+`, Server `$40/mo+` (`$5/mo` retired Dec 1, 2026) | Full GL/AR/AP/stock/mfg/HR/POS, zero paywalled features (`30,000+` claimed) | Self-hosting shifts DevOps, upgrades, backups, and downtime risk onto you |
| **NetSuite** | Annual licence = core + optional modules + users + implementation (no public rate card) | OneWorld multi-subsidiary, core GL/AP/AR/cash included | Opaque pricing; add-on modules separate; partner/implementation risk |
| **SAP Business One** | Partner-quoted (no public rate card) | Incumbent SMB all-in-one (`85,000+` claimed) | Confirm fit vs S/4HANA Cloud; quote opacity |

### Enterprise analyst frame

- **CRM Gartner 2024 CEC MQ** (service, not pure SFA): Leaders = Salesforce, Microsoft, Oracle, Pegasystems, ServiceNow; Challengers = none; Visionaries = Zendesk, eGain (top 20 `<70%` share). **Forrester Q4 2024:** 28 vendors (full report `$2,995`).
- **ERP Gartner 2024 Cloud ERP MQ (Product-Centric):** Leaders = Oracle Fusion Cloud ERP, Microsoft, Infor, SAP S/4HANA Cloud Public, Epicor. NetSuite = Challenger; SAP Business ByDesign = Niche Player.

## 4. CRM and ERP core requirements

### CRM data model and governance

- **6 schema elements:** objects, properties (enums, stage-gated required fields), associations (with typed labels like Decision Maker), pipelines/stages, activities, system-generated unique IDs.
- **Segment patterns:** B2B (company-centric, 6-10 stakeholders/deal), B2C (contact-centric), B2B2C (intermediary custom objects with bilateral consent/SLA).
- **CDM separation:** Keep team-facing CRM model separate from neutral Canonical Data Model (CDM) for CRM-to-ERP sync.
- **3 living artefacts:** ERD, data dictionary (with owners), change log + declined-field decision records.
- **Quarterly AI-readiness targets:** duplicate rate `<3%` (ban AI/agents above `5%`), required-field fill `>70%`, `100%` deals linked to `>=1` contact and `>=1` company, govern custom contact fields (avoid `>150` fields with `<20%` fill).
- **Failure context:** CRM studies across `2001-2013` report `18%-70%` failure (Forrester 2013 causes: processes `44%`, people `42%`, strategy `40%`, tech `35%`). Validity `2026` (`n=500`): `62%` lose revenue from poor data, `21%` AI-ready. Gartner `2020`: `$12.9M/yr` poor-data cost. Salesforce `2026` (`n=4,050`): `40%` selling time, `51%` slowed by disconnected systems. BCG `2020`: `~70%` digital transformations fall short (`30%` to `80%` odds with six core factors).

### ERP core modules and migration contract

- **Thin GL block numbering (freeze at cutover):** `1000-1999` Current assets, `1500-1999` Long-term assets, `2000-2999` Liabilities, `3000-3999` Equity, `4000-4999` Revenue, `5000-9999` Expenses.
- **Dimensions:** Low-cardinality axes only (department, cost centre, region, project family; up to 10 in D365) + one balancing dimension (legal entity). Never put Customer/Item/Vendor in GL dimensions.
- **Multi-currency:** Accounting currency per legal entity, transaction currency per counterparty; store **both** amounts + FX rate on every monetary record; create FX gain/loss accounts pre-go-live.
- **Item master:** Parent + variant only for 2-3 stocked saleable axes (Cartesian limit `~1,000`/template; e.g., `5^5 = 3,125`); switch to constraint-based configurator beyond that. Centralize base UOM conversions. Lock costing method (`standard`, `FIFO`, `average`, `specific`) per category pre-posting.
- **Party model:** One legal identity (tax ID, ISO-validated `bill-to`, `ship-to`, `remit-to` addresses) linked to `customer`, `vendor`, `contact`, `worker` roles.
- **Multi-company and numbering:** Shared COA/dimensions/item definition/reference lists; entity-local roles/bank/books + intercompany clearing accounts. Sequential prefixed IDs: `FG-100000+`, `RM-200000+`, `SV-300000+`, `PARTY-10000+` (`00001-00999` reserved legacy) + `external_id`.
- **6 mandatory migration artefacts:** target field dictionary, source-to-target map, match/survivor keys, external ID strategy, reference crosswalk, reject/quarantine rules (never invent codes on load).
- **Manufacturing/HR/PLM:** Complexity index: MTS `65/100`, MTO `78/100`, CTO `85/100`, ETO `92/100` (specialist partner required for MTO/CTO/ETO). Odoo counts active HR employees without linked users as Light Users (`AUD 12.90`).
- **ERP failure context (Panorama 2026 via Godlan, partner bias noted):** Industry `68%` fail / `189%` overrun / `25%` late / `32%` objectives; discrete mfg `73%` / `215%` / `30%` / `27%`. Top 8 causes: change mgmt `42%`, data migration `38%`, inexperienced teams `35%`, exec sponsorship `31%`, training `29%`, scope creep `26%`, over-customization `23%`, vendor selection `19%`.

## 5. Custom multi-tenant SaaS checklist (RLS, FinOps, billing)

| Model | Shape | Isolation | Cost/tenant | Best fit |
|---|---|---|---|---|
| **Pool** (default) | Shared tables, leading `tenant_id` + RLS | Logical | Lowest | Free, SMB, standard mid-market |
| **Bridge** | Schema per tenant or split silo/pool services | Service-level | Medium | Noisy/regulated split |
| **Silo** | Dedicated DB/stack per tenant | Physical | Highest | Enterprise residency/audit tiers |
| **Cells** | Full stack copy per tenant group behind router | Blast-radius | Near pool | Scale/incident isolation (orthogonal) |

- **Postgres pooled RLS:** Leading `tenant_id` in PK and every index; `ENABLE` + `FORCE ROW LEVEL SECURITY`; non-owner app role (`rolsuper = false`, `rolbypassrls = false`); transaction-scoped `SET LOCAL` (never session `SET` behind PgBouncer); CI test proving cross-tenant read/write fails.
- **Day-one `control.tenants`:** `tenant_id` (UUID PK), `slug` (UNIQUE), `tier`, `isolation` (`pool`/`silo`), `cell` (`cell-01`), `db_dsn_ref` (silo secret ref), `status` (`active`/`suspended`/`migrating`), `created_at`. Short-TTL edge router cache; explicit `migrating` write-freeze handling.
- **Noisy-neighbour & FinOps:** `tenant_id` on every log, trace, metric (exemplars), and LLM call; per-tenant rate limits (`429`); `statement_timeout` + result caps; async export queues; isolate tenant code/plugins in microVMs/containers; apportion compute/storage/LLM costs separately.
- **Billing & integrations:** Decouple Stripe `Products` vs `Prices` (flat, per-seat, tiered, usage-based); use **Metronome** for real-time usage metering/credit burndown. Pricing anchors: Pipedrive `US$14-79`, Zoho `A$22-80.30`, Twenty OSS free (`US$9-19` cloud), Odoo `~AUD 43-80` (`Light User AUD 12.90`), ERPNext `$0` + `$10-40/mo`. Ship accounting export, payment gateway, and email/calendar sync via CDM with HMAC-verified, idempotent webhooks.
- **Illustrative reference (MyChiz ERP):** Single-tenant Neon Postgres with Forced RLS across 60 tables (`mychiz_app` role, role-boundary `USING (true)` policies, not pooled `tenant_id` RLS), 5-stage `PurchaseOrder` workflow, RBAC-locked 8 master entities (`ADMIN`/`DIRECTOR`).

## 6. Supply-chain, inventory, trade promo ROI, and AR credit formulas

### FEFO, lots, and QC quarantine

- Store both `expiration_date` (hard spoilage) and `removal_date = expiration_date - min_shelf_life_buffer_days` per lot (`scm-odoo-fefo`).
- Auto-pick outgoing stock by earliest `removal_date` first (FEFO).
- Block negative stock on all serialized and batched SKUs (`scm-erpnext-batch`).
- Gate receipts/production behind Quality Inspection records: `Action on Rejected = Stop` (quarantine) for food safety/perishables, `Warn` only for tolerant non-food defects (`scm-erpnext-qc`).

### Probabilistic replenishment (ROP, safety stock, ABC-XYZ)

```text
ROP = (d_avg * L_avg) + SS
SS  = Z * sqrt(L_avg * sigma_d^2 + d_avg^2 * sigma_L^2)
CV  = (std_dev / mean) * 100
```

- `Z` = service-level z-score; `d_avg`/`sigma_d` = daily demand mean/std dev; `L_avg`/`sigma_L` = supplier lead-time mean/std dev (`scm-eazystock-rop`).
- **ABC-XYZ (`scm-eazystock-abc-xyz`):** Pair annual consumption Pareto (`A/B/C`) with stability (`X` steady, `Y` seasonal/variable, `Z` erratic). `AX` automate lean; `AZ` manual review with capped batches; `CZ` order-on-demand or minimal stock.

### Phantom kits vs manufactured BOMs

```text
Bundle ATP = min(floor(on_hand_i / qty_per_kit_i))
```

- **Phantom/kit BOM (`scm-odoo-kits`):** Commercial order shows one line; explodes to components on picking/delivery; zero kit-level stock adjustments.
- **Manufactured BOM:** Use when inputs physically transform into a new lot-tracked good with its own `expiration_date` and QC record.

### Trade promotions (TPM/TPO) ROI math

```text
NetIncUnits   = GrossLift - Cannibalization + Halo - PostPromoDip
ForwardBuy    = Q_shipped - Q_sell_through
ROI_ratio     = IGM_pre_trade / T            (break-even: 1.0x)
ROI_net       = (IGM_pre_trade - T) / T      (break-even: 0%)
ROI_net       = ROI_ratio - 1.0
```

- Exclude stockout and prior promo weeks from baseline. On POS sell-out data, never subtract both pantry loading and post-promo dip.
- Never include baseline profit in numerator; never double-count per-unit discounts inside both deal margin and `T` (total trade spend: OI, bill-backs, scan-backs, bonuses, free goods at cost, fixed fees).
- **Off-invoice vs bill-back accounting:** Off-invoice cuts price at invoice (cap with `max_promo_qty`). Bill-backs accrue at shipment (`Dr Rebate Expense`, `Cr Rebate Accrual Liability`), clear on credit note (`Dr Rebate Accrual Liability`, `Cr Customer AR`), and match short-pays inside a Deduction workbench separating `BILL_BACK` from compliance `CHARGEBACK` disputes.
- Carry one `promo_id` end-to-end, store every ROI component, and tag ROI as `ESTIMATE` until settlement closes.

### AR credit exposure and DSO

```text
DSO = (Average Accounts Receivable / Net Revenue) * 365
Credit Hold Trigger: open_ar + pending_order > credit_limit
```

- Pair rolling DSO (`scm-wsp-dso`, or period days) with account-level AR aging buckets (`Current`, `1-30`, `31-60`, `61-90`, `90+`) and audited credit-hold overrides.

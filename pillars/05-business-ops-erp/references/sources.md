# Sources for Pillar 05 (Business Ops, Compliance, Agency & ERP)

All citations trace back to four verified ICM research bundles under `_knowledge-base/research/web-backend-data/`.

## Research bundles

- Wave 3 (compliance & agency, `w3c-*` and `w3a-*` keys, fetched 2026-12-26):
  - `concept.md` (`research/web-backend-data/2026-12-26-company-standards-wave-3/concept.md`)
  - `source.md` (`research/web-backend-data/2026-12-26-company-standards-wave-3/source.md`)
- CRM systems (14 sources, 78 verified quotes, fetched 2026-12-22):
  - `concept.md` (`research/web-backend-data/2026-12-22-crm-systems/concept.md`)
- ERP systems (11 sources, 48 verified quotes, fetched 2026-12-22):
  - `concept.md` (`research/web-backend-data/2026-12-22-erp-systems/concept.md`)
- Flagship projects expansion (28 sources, 73 quotes; `scm-*` keys, fetched 2026-12-26):
  - `concept.md` (`research/web-backend-data/2026-12-26-flagship-projects-expansion/concept.md`)
  - `source.md` (`research/web-backend-data/2026-12-26-flagship-projects-expansion/source.md`)
- Flagship projects wave 2 (22 sources, 58 quotes; `w2t-*` keys, fetched 2026-12-26):
  - `concept.md` (`research/web-backend-data/2026-12-26-flagship-projects-wave-2/concept.md`)
  - `source.md` (`research/web-backend-data/2026-12-26-flagship-projects-wave-2/source.md`)

## Compliance & legal (`w3c-*`)

| Key | Source | Tier |
|---|---|---|
| `w3c-uupdp-multilaw` | Multilaw Indonesia Data Protection Guide (AYMP) | `practitioner` |
| `w3c-uupdp-cassandra` | Cassandra Indonesia Legal UU PDP Guide | `practitioner` |
| `w3c-gdpr-leguk` | Regulation (EU) 2016/679 UK-retained text (legislation.gov.uk) | `standard` |
| `w3c-coretax-djp` | Official DJP pajak.go.id release on PER-01/PJ/2025 and PMK 131/2024 | `official-docs` |
| `w3c-coretax-onlinepajak` | OnlinePajak (DJP PJAP) Coretax e-Faktur guide | `practitioner` |

## Agency operations (`w3a-*`)

| Key | Source | Tier |
|---|---|---|
| `w3a-bonterms-psa` | Bonterms Professional Services Agreement V1.2 (CC BY 4.0) | `standard` |
| `w3a-thoughtbot-fixed-bids` | thoughtbot: Why Fixed Bids Are Bad For Clients, Too | `practitioner` |
| `w3a-atlassian-itsm-sla` | Atlassian ITSM: What Is an SLA? | `official-docs` |
| `w3a-atlassian-sla` | Atlassian Legal: Cloud Service Level Agreement | `standard` |
| `w3a-gds-disaster-recovery` | UK GDS Way: Disaster Recovery | `standard` |

## CRM, ERP & supply chain (25 primary + `scm-*` / `w2t-*`)

- **CRM (`2026-12-22-crm-systems`):** `salesforce-crm-features`, `salesforce-pricing`, `hubspot-crm-features`, `hubspot-pricing`, `zoho-crm-features`, `zoho-pricing`, `pipedrive-features`, `pipedrive-pricing` (`official-docs`); `gartner-crm-magic-quadrant`, `forrester-crm-landscape` (`analyst`); `crm-implementation-failure-stats`, `crm-buy-vs-build`, `crm-core-data-model` (`practitioner`); `crm-saas-billing-patterns` (`official-docs`).
- **ERP (`2026-12-22-erp-systems`):** `odoo-erp-features`, `odoo-pricing`, `erpnext-features`, `erpnext-pricing`, `netsuite-features`, `netsuite-pricing`, `sap-business-one-features` (`official-docs`); `gartner-erp-magic-quadrant` (`analyst`); `erp-implementation-failure-stats`, `erp-core-data-model` (`practitioner`); `saas-multi-tenancy-patterns` (`official-docs` + `practitioner`).
- **Supply chain (`scm-*`):** `scm-odoo-fefo`, `scm-erpnext-batch`, `scm-erpnext-qc`, `scm-odoo-kits`, `scm-eazystock-rop`, `scm-eazystock-abc-xyz`, `scm-upclear-tpm`, `scm-wsp-dso`.
- **Trade promo ROI (`w2t-*`):** `w2t-upclear-roi`, `w2t-remanently-roi`, `w2t-solvoyo-cannib`, `w2t-ms-trade-allowance`, `w2t-commercecat-oi-bb`.

## Known caveats

- `w3c-gdpr-leguk` carries UK-retained statutory brackets (EUR-Lex returned HTTP 202); core EU GDPR article numbering matches. Final tax filings require a licensed Indonesian tax consultant (`konsultan pajak`).
- Bonterms PSA V1.2 Section 6.3(a) assigns custom deliverable IP immediately and must be overridden on the Cover Page to require cleared final payment. Value-based pricing formulas, credential vault steps, and Indonesian `Buku Panduan` checklists are synthesis items.
- Full Gartner MQs and Forrester Q4 2024 (`$2,995`) are paywalled; Gartner CRM MQ covers CEC (service), not pure SFA.
- Vendor/partner bias: HubSpot `129%`/`36%`/`37%` lifts are self-reported; Godlan is an Infor partner; Flectic sells Odoo/D365; Thought Logik is a Zoho/Odoo partner.
- CRM failure percentages (`18%-70%`) span `2001-2013` studies with incompatible definitions. Pricing mixes `USD` and `AUD` (Odoo includes a 12-month promo discount); normalize currency and tax before comparing quotes.

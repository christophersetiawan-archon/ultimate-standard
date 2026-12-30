# 01. Compliance and Legal (UU PDP, EU GDPR, Coretax e-Faktur)

Engineering reference for privacy governance, breach-response clocks, cross-border data transfers, erasure vs retention, and Indonesian Coretax e-Faktur billing readiness. Not legal or tax advice. Verify source tiers in [references/sources.md](references/sources.md).

## 1. UU PDP vs EU GDPR engineering matrix

| Control | Indonesia UU PDP (Law No. 27/2022) | EU GDPR (Reg. 2016/679) | Required implementation |
|---|---|---|---|
| Lawful basis | Consent withdrawal (Art. 5-13); consent fallback for transfers (Art. 56) | Art. 6(1)(a)-(f): contract, consent, legal obligation, etc. (`w3c-gdpr-leguk`) | Store `lawful_basis`, `purpose`, `consent_version`, `consented_at`, `withdrawn_at` |
| Controller vs Processor | Dual-role boundary under Art. 1, 51, 52 (`w3c-uupdp-cassandra`) | Art. 28 written DPA and sub-processor controls (`w3c-gdpr-leguk`) | Maintain per-app Role and Sub-Processor Register separating first-party data (Controller) from client-instructed datasets (Processor) |
| Breach clock | Written notice to subjects **and** regulator within `3 x 24` hours (Art. 46, `w3c-uupdp-multilaw`) | Supervisory authority within `72` hours (Art. 33, `w3c-gdpr-leguk`) | Unified playbook: `24h` triage, `48h` notice draft, `72h` dispatch |
| Erasure vs retention | Right to delete/destroy personal data (`w3c-uupdp-multilaw`) | Art. 17(1) erasure with Art. 17(3)(b) legal obligation carve-out | Tombstone/purge profile and marketing PII; retain statutory tax invoices and audit ledgers |
| Cross-border transfer | Art. 56 three-step test: adequate law, binding safeguards, or explicit consent (`w3c-uupdp-cassandra`) | Adequacy decision, SCCs, or documented Art. 28 instructions | Inventory cloud, backup, email, and LLM API transfer regions before launch |
| Penalties and governance | Up to `2%` annual revenue administrative fine (`w3c-uupdp-multilaw`) | Statutory GDPR penalty tiers | Track DPO assignment, child-data rules (`GR 17/2025`), and OSS/TDPSE renewals |

### Breach routing note

Verify the live status of Indonesia's independent PDP Agency Presidential Regulation before an active incident. Interim notices route through Komdigi/MOCD, plus BSSN for electronic-system cyber incidents.

### Operational gates

- Execute written GDPR Article 28 DPAs with hosting, email, payment, and LLM sub-processors before processing EU personal data.
- Never treat a SaaS or AI vendor as solely a Processor when it also stores first-party user credentials, employee files, or analytics as a Controller.
- Never mirror backups or send PII to offshore cloud or LLM API regions without documenting transfer safeguards under UU PDP Art. 56 or GDPR.

## 2. Erasure vs legal retention workflow

1. Identify non-retained PII (profile fields, marketing preferences, optional contact fields, session tokens).
2. Purge or anonymize non-retained PII so re-identification is infeasible.
3. Preserve immutable tax invoices, Faktur Pajak records, payment records, and accounting ledgers required under statutory retention law (GDPR Art. 17(3)(b) carve-out).
4. Record the erasure request timestamp, scope purged, and legal basis for retained rows in the audit log (without re-storing deleted PII).

## 3. Indonesian Coretax e-Faktur schema readiness

Applicable under `PMK 131/2024`, `PER-01/PJ/2025`, and `PER-11/PJ/2025` (`w3c-coretax-djp`, `w3c-coretax-onlinepajak`).

### Non-luxury PPN formula (transaction code `04`)

```text
DPP nilai lain = 11/12 * (harga jual - diskon)
PPN            = 12% * DPP
```

Effective PPN is `11%`, but you **must store both `dpp` and the `12%` statutory rate**. Do not flatten the stored tax rate to `11%`.

### Over-collection refund rule

Buyers over-charged `1%` (`12%` on full price after the Jan 1 to Mar 31, 2025 transition window) can claim a `1%` refund and a replacement Faktur Pajak (`w3c-coretax-djp`).

### Required invoice schema fields

Store these fields (nullable for pre-PKP apps so future PKP transition needs no destructive migration):

- Invoice type, `Masa Pajak`, `Tahun Pajak`, invoice date, transaction code (`01`-`08`)
- Seller `IDTKU`
- Buyer 16-digit `NPWP` (`npwp_16`) or `NIK` (or foreign ID details), buyer `NITKU`
- Item code, unit, price, quantity, line-level `diskon` (as price reduction)
- `dpp`, `tarif_ppn` (`12%`), `ppn_amount`
- `uang muka` / `pelunasan` markers

### Invoice lifecycle and buyer identity lock

- Track explicit states: `Draft` -> `Uploaded/Signed` -> `Approved` -> `Replaced` / `Cancelled`.
- Only `Approved` invoices are valid input tax credits.
- **Pre-export lock:** Lock buyer `NPWP`, `NIK`, and `NITKU` before signing or exporting XML.
- **Post-approval buyer ID error:** Cannot use replacement invoices (`faktur pengganti`). Cancel and reissue instead (`w3c-coretax-onlinepajak`).
- **Non-PKP rule:** Non-PKP entities must never charge PPN or emit Faktur Pajak.
- **Secret handling:** Never store DJP signing passphrases or electronic certificate secrets in source code or plaintext DB columns.
- **Consultant gate:** ERP XML exports prepare drafts only. A licensed Indonesian tax consultant (`konsultan pajak`) must confirm PKP status, transaction codes, signing, `PBJT` vs `PPN` scope, and monthly `SPT Masa PPN` submissions.

## 4. Product impact snapshot

| Product | Primary compliance obligations |
|---|---|
| MyChiz ERP | Full Coretax invoice schema, buyer `NITKU` pre-export lock, UU PDP Art. 34/53 DPIA and DPO review for payroll/financial data |
| CrayonsCraft | Nullable Coretax fields for future PKP transition, UU PDP consent/deletion on accounts, `GR 17/2025` safeguards for minor workshop attendee data |
| III AI | Dual Controller/Processor DPA boundary for client OCR/analytics datasets, offshore LLM API region inventory |
| ArcTech Studio (EU payers) | GDPR Art. 6 lawful basis map, Art. 28 sub-processor DPAs, Art. 17 erasure respecting tax retention, 72h breach template |
| Combat Hub | Minimal PII, officer/member account deletion, consent withdrawal for invites/emails, offshore region disclosure |

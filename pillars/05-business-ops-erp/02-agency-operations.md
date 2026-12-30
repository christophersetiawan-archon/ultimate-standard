# 02. Agency Operations (Pricing, SOW, Retainers, SLAs, Handover)

Commercial and delivery standard for ArcTech Studio, III AI (Boilinkroom), WheelsCoffee, and custom client builds (e.g., CrayonsCraft). Verify source tiers in [references/sources.md](references/sources.md).

## 1. Pricing models

| Model | Best fit | Guardrail |
|---|---|---|
| Paid discovery / audit sprint | Unknown specs, legacy rescues, custom ERPs | Short capped sprint before quoting build (`w3a-thoughtbot-fixed-bids`) |
| Time-based / iterative retainer | Evolving products, dashboards, applied AI | Compare rates by unit of time; reprioritize each cycle (`w3a-thoughtbot-fixed-bids`) |
| Fixed-fee milestone | Narrow post-discovery scopes | 15-day acceptance gates plus written Change Orders (`w3a-bonterms-psa`) |
| Value-based pricing | High-ROI automation or strategy engagements | Synthesis: tie to business outcome range with explicit deliverable cap |

Hard ban: never quote a fixed-fee build on unvalidated requirements without a prior paid discovery or scoping sprint.

## 2. Two-tier SOW and contract gates (`w3a-bonterms-psa`)

- **Two-tier structure:** One reusable Master Agreement plus per-project Statements of Work. Name a `Project Lead` and `Escalation Lead` for each party.
- **10-day Change-Order gate:**
  1. Written Change Request submitted.
  2. Project Lead meeting held within **10 days**.
  3. Written Change Order issued detailing schedule, fee, and expense impact.
  4. Both parties sign **before** out-of-scope work begins. (Never start verbal or chat requests.)
- **Acceptance billing:** **15-day Test Period** with deemed acceptance if no material nonconformance notice arrives. Milestone invoices fire after acceptance (`Net 30`, **15-day** dispute window).
- **IP payment gate:** Bonterms PSA V1.2 Section 6.3(a) assigns custom deliverable IP immediately. Override on the Cover Page so custom deliverable IP transfers **only after cleared final payment**, granting a temporary UAT evaluation license meanwhile. Keep reusable agency starter kits, CLIs, and templates licensed as `Reserved Materials`.
- **Open-source license hygiene:** Disclose all open-source and third-party packages with attributions. Block `GPL`, `LGPL`, and `AGPL` copyleft dependencies by default unless explicitly approved in writing in the SOW.
- **Warranty window:** **30-day Claim Period** plus **30-day Fix Period** for defects against SOW specifications. Route later work or net-new features to a retainer or Change Order.

## 3. Maintenance retainers and hosting SLAs

- Publish separate **response time** (first acknowledgement) and **resolution time** (final fix) per priority tier (`w3a-atlassian-itsm-sla`).
- Enable **pause-clock** states whenever waiting on client replies or third-party vendors (`w3a-atlassian-itsm-sla`).
- Never promise `24/7` SLA response on a business-hours team.
- Tie hosting uptime credits to provider monitoring as sole source of truth, with a **15-day post-month-end claim window**, applied only to future invoices on accounts with no overdue balance (`w3a-atlassian-sla`).
- Explicit SLA exclusions: customer misuse, force majeure, client infrastructure/data, third-party APIs, scheduled/emergency maintenance, staging environments, and beta features (`w3a-atlassian-sla`).
- Review retainer scope quarterly; route net-new features to Change Orders.

## 4. Restore-tested client handover pack (`w3a-gds-disaster-recovery` + synthesis)

Complete all five steps before closing final handover:

1. Agree written **RPO** and **RTO** targets with the client owner.
2. Confirm isolated offline/cold backups where production admins cannot alter or delete history, and log a passed **live plus offline restore drill**.
3. Transfer DNS, Cloudflare/hosting, Git, database, email, and payment admin ownership; re-enroll client MFA and drop agency access to least-privilege or revoke.
4. Move secrets through a password manager or secret vault. Never send plaintext passwords or API keys via email or WhatsApp.
5. Deliver architecture dependency map, open-source license ledger, warranty end date, and operator guide (`Buku Panduan` in Indonesian for ID clients, English otherwise).

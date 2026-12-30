# Ultimate Standard

One consolidated ICM Knowledge Bundle and agent plugin unifying 28+ cross-project engineering standards (`+ general-ui-ux.md`) and 9 classic UI/UX design frameworks. Load only what your task needs (`< 8,000` tokens per step).

## Always load first

1. [core/DONT.md](core/DONT.md): universal hard bans (override everything).
2. [core/DO.md](core/DO.md): universal cross-project engineering, UX, security, and craft rules.
3. [CONTEXT.md](CONTEXT.md): loading protocol, decision order, and how to add future improvements.

## Route by task

| Task | Load pillar | Key tools / commands |
|---|---|---|
| Designing, styling, auditing, or rebranding web UI, typography, color, motion, copy, or UX | [pillars/01-ui-ux-craft/AGENTS.md](pillars/01-ui-ux-craft/AGENTS.md) | `/ui-audit`, `/jobs-review`, `/lean-ux`, `/rebrand`, `_tools/audit-p0.mjs`, `_tools/verify-wada-contrast.mjs` |
| Backend APIs, auth, Postgres/Neon migrations, payments, bookings, email, offline sync, observability, CSP QA | [pillars/02-backend-data-security/AGENTS.md](pillars/02-backend-data-security/AGENTS.md) | `/ship-gate`, Pillar checklists & SQL/webhook patterns |
| iOS & Android companion apps (Expo SDK 58, Apple HIG, wearables, billing, EAS CI/CD) | [pillars/03-mobile-apps/AGENTS.md](pillars/03-mobile-apps/AGENTS.md) | `/mobile-gate`, Release SOP & architecture blueprint |
| Data analytics pipelines, FT chart grammar, B2B/personal themes, applied AI, RLS NL2SQL, evals | [pillars/04-data-ai-pipelines/AGENTS.md](pillars/04-data-ai-pipelines/AGENTS.md) | `/ship-gate`, `pillars/04-data-ai-pipelines/templates/` |
| Compliance (UU PDP, GDPR, Coretax), agency pricing/SOW/SLAs, CRM/ERP buy-vs-build & RLS | [pillars/05-business-ops-erp/AGENTS.md](pillars/05-business-ops-erp/AGENTS.md) | `/ship-gate`, TCO/FEFO/ROP/breach-clock specs |
| Auditing any shipped UI, flow, or PR before release | [core/REVIEW-RUBRIC.md](core/REVIEW-RUBRIC.md) | 100-pt rubric, Jobs Gate, Trunk Test, Lean UX, Awwwards |
| Adding a new standard, overlay, or researched rule | [CONTEXT.md](CONTEXT.md) | `/standard-add`, [_templates/rule-addition-checklist.md](_templates/rule-addition-checklist.md) |

## Maintenance commands (run from repo root)

- Run unified P0 auditor: `node _tools/audit-p0.mjs <target-dir>`
- Check internal links: `python -I _tools/links.py .`
- Verify Sanzo Wada palette contrast: `node _tools/verify-wada-contrast.mjs`
- Audit origin-aware motion: `node _tools/check-origin-motion.mjs <target-dir>`
- Audit Indonesian web copy: `node _tools/check-indonesian-copy.mjs <target-dir>`

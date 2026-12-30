# Ultimate Standard - Bundle Contract

Form: **ICM Knowledge Bundle** (one L0 router, one universal `core/`, five zero-overlap domain pillars, slash-only `skills/`, shared `_tools/` and `_templates/`).

Why not one giant markdown file: merging all 28+ standards plus 9 books into a single document would exceed 60,000 tokens and violate ICM Invariant #7 (load only what the current step needs, under ~8,000 tokens). This bundle gives one canonical home with zero duplication and bounded per-task loads.

## Loading protocol (5 layers)

1. **L0 (`AGENTS.md`)**: identify your task and pick one pillar (rarely two).
2. **L1 (`core/DONT.md` + `core/DO.md`)**: always-load universal rules and hard bans.
3. **L2 (`pillars/<NN>-<slug>/AGENTS.md`)**: pick only the topic files or surface overlay you need.
4. **L3 (topic specs / `overlays/` / `playbooks/` / `data/`)**: load specific rules for this run.
5. **L4 (provenance in `references/sources.md`)**: load only when auditing citations or updating a rule.

Do NOT load all 5 pillars at once. Target `< 8,000` tokens for L0 + L1 + active pillar `AGENTS.md`/`DO.md`/`DONT.md`.

## Decision order

When two rules conflict, higher priority wins:

1. `core/DONT.md` (universal hard bans)
2. `core/DO.md` (universal mandatory rules)
3. Active pillar `DONT.md`
4. Active pillar `DO.md`
5. Active topic file or surface `overlay` (adds domain-specific deltas only)

## Pillar map

| Pillar | Scope | Added UI/UX frameworks |
|---|---|---|
| `01-ui-ux-craft/` | Visual systems, typography, usability, motion, color (Sanzo Wada), copy, critique, surface overlays | All 9 (`ref01`-`ref09`) |
| `02-backend-data-security/` | Auth, RBAC, CSRF, CSP, Workers, Postgres/Neon, payments/ledgers, bookings, observability, email, offline sync, QA, LMS | None |
| `03-mobile-apps/` | Expo SDK 58 / RN 0.88, Apple HIG, wearables, store billing, Better Auth, offline sync, compliance, EAS CI/CD | Apple HIG (`ref05`) |
| `04-data-ai-pipelines/` | OLTP-to-graph analytics, FT chart grammar, 6 WCAG themes, web charting stack, OWASP LLM, RLS NL2SQL, evals | None |
| `05-business-ops-erp/` | UU PDP, EU GDPR, Coretax, agency pricing/SOW/SLAs, CRM/ERP buy-vs-build, TCO, FEFO/ROP/ABC-XYZ, RLS | None |

## Adding future improvements

1. Follow [_templates/rule-addition-checklist.md](_templates/rule-addition-checklist.md) (or run `/standard-add`).
2. Add rules to the single owning file (never duplicate across pillars).
3. Cite source, date, URL, and evidence tier in that pillar's `references/sources.md`.
4. Run from repo root:
   - `python -I _tools/links.py .` (`0 broken`)
   - `node _tools/verify-wada-contrast.mjs` (when palette data or tokens change)

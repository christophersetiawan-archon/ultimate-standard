# ultimate-standard

One **ICM-architected** engineering and UI/UX super-standard plugin that unifies 28+ cross-project standards and 9 classic UI/UX design frameworks into a single, progressive-load system (`< 8,000` tokens per task) with 7 slash-only audit/review commands and zero-dependency P0 auditors.

Most teams scatter design rules, security baselines, SQL migration guides, and legal checklists across dozens of stale docs or stuff 60,000 tokens into one giant system prompt. `ultimate-standard` uses [Interpretable Context Methodology (ICM)](https://arxiv.org/abs/2603.16021) so an agent reads only the thin routing catalog, the universal core, and the single pillar matching the current job.

Built to pair cleanly with [`pstack`](https://github.com/cursor/plugins/tree/main/pstack) (execution rigor), [`icm-architect`](https://github.com/RinDig/icm-architect) (workspace architecture), and `impeccable` (generative visual-world art direction).

## Why ICM instead of one giant file

Merging 28+ domain standards and 9 books into a single Markdown file would exceed 60,000 tokens and drown every prompt. This repository organizes them as an **ICM Knowledge Bundle**:

- **L0 (`AGENTS.md`):** tiny stable router (under 60 lines).
- **L1 (`core/DONT.md`, `core/DO.md`):** always-load universal hard bans and rules.
- **L2 (`pillars/<NN>-<slug>/AGENTS.md`):** pick only the pillar for the task (active loads stay around `3,970-5,706` tokens).
- **L3 (topic specs, `overlays/`, `playbooks/`, `data/`):** exact numeric thresholds, SQL patterns, and tokens.
- **L4 (`references/sources.md`):** provenance, evidence tiers, and citations.

### Decision order

When two rules conflict, higher priority wins:

1. `core/DONT.md` (universal hard bans)
2. `core/DO.md` (universal mandatory rules)
3. Active pillar `DONT.md`
4. Active pillar `DO.md`
5. Active topic file or surface `overlay`

## What's inside

### 5 zero-overlap domain pillars

| Pillar | Scope |
|---|---|
| [`pillars/01-ui-ux-craft/`](pillars/01-ui-ux-craft/AGENTS.md) | Visual systems, typography, usability, motion, OKLCH & Sanzo Wada 30 palettes (`600` verified contrast pairs), copy, critique, and 5 surface overlays (landing, bento/spatial dashboards, ERP/POS/OCR, hospitality, Indonesian copy & bilingual SEO) |
| [`pillars/02-backend-data-security/`](pillars/02-backend-data-security/AGENTS.md) | Auth, RBAC, CSRF, CSP `style-src-attr 'none'`, Cloudflare Workers, zero-downtime Postgres/Neon migrations (Prisma 7, Drizzle, Forced RLS), QRIS/Midtrans/two-phase ledgers, `FOR UPDATE` bookings, observability, Resend/DMARC/outbox, offline sync, WhatsApp 24h window, Playwright QA, FSRS-7 LMS |
| [`pillars/03-mobile-apps/`](pillars/03-mobile-apps/AGENTS.md) | Expo SDK 58 / React Native 0.88, Apple HIG, HealthKit/Health Connect, store billing split, Better Auth `>= 1.7.16`, offline sync, push/Wallet/smart doors, privacy compliance, EAS CI/CD |
| [`pillars/04-data-ai-pipelines/`](pillars/04-data-ai-pipelines/AGENTS.md) | OLTP-to-graph pipelines, FT chart grammar, 6 WCAG-verified themes (`43` pairs), web charting stack, OWASP prompt-injection boundaries, RLS NL2SQL, structured outputs, `pass^k` evals |
| [`pillars/05-business-ops-erp/`](pillars/05-business-ops-erp/AGENTS.md) | UU PDP, EU GDPR, breach clocks (`72h` / `3 x 24h`), Coretax e-Faktur code `04`, agency pricing/SOW/SLAs/IP gate/handover, CRM/ERP buy-vs-build, 36-month TCO, FEFO/ROP/ABC-XYZ, multi-tenant RLS |

### 9 UI/UX frameworks integrated

| # | Category | Framework / Book | Author / Origin |
|---|---|---|---|
| 1 | Visual design | Refactoring UI | Adam Wathan & Steve Schoger |
| 2 | Visual design | On Web Typography (A Book Apart #11) | Jason Santa Maria |
| 3 | Usability | Don't Make Me Think, Revisited | Steve Krug |
| 4 | Usability | The Design of Everyday Things | Don Norman |
| 5 | Usability | Apple Human Interface Guidelines (HIG) | Apple |
| 6 | Making it stand out | Microinteractions: Designing with Details | Dan Saffer |
| 7 | Making it stand out | Awwwards / Site of the Day & Dev Award | Awwwards |
| 8 | Knowing what to improve | Lean UX (3rd ed.) | Jeff Gothelf & Josh Seiden |
| 9 | Knowing what to improve | Steve Jobs Design Review | Steve Jobs / Apple |

### 7 slash-only commands (`disable-model-invocation: true`)

All commands are read-only by default (scored report + ranked P0/P1/P2 fixes). Pass `fix` (for example `/ui-audit fix`) to patch automatically. Because every skill sets `disable-model-invocation: true`, installing this plugin costs **0 chars** of Antigravity's 50 KiB always-loaded `<skills>` catalog budget.

| Command | Purpose |
|---|---|
| `/ui-audit` | 100-point rubric audit + all 9 frameworks + `audit-p0.mjs` + live `390px`/`1440px` browser check |
| `/jobs-review` | 4-part Steve Jobs Design Review Gate (Subtraction, Clarity, End-to-End Feel, Back of the Fence) |
| `/lean-ux` | Hypothesis statement, 8-box Lean UX Canvas check, and smallest valid experiment |
| `/rebrand` | 6-stage Sanzo Wada OKLCH semantic token refresh SOP with automated WCAG/APCA checks |
| `/ship-gate` | Full-stack pre-ship audit across Pillars 02-05 (security, DB/RLS, payments, reliability, AI, compliance) |
| `/mobile-gate` | Expo SDK 58 + Apple HIG + wearables/billing/auth/compliance/EAS release audit |
| `/standard-add` | Add new rules into the single owning file, verify links/contrast/token budget, and optionally run local delta backup sync |

### Deterministic CLI tools (`_tools/`)

Zero npm or pip installs required.

| Script | Runtime | What it checks |
|---|---|---|
| `_tools/audit-p0.mjs` | Node `>= 18` | Unified P0 auditor: decorative status dots, inline `style=`, `outline-none` without `focus-visible:`, `<select>` vertical centering, nested interactive cards, `<svg role="img">` with focusable children. Chains `check-origin-motion.mjs` (default) and `check-indonesian-copy.mjs` (`--id-copy`). |
| `_tools/verify-wada-contrast.mjs` | Node `>= 18` | Recomputes exact floored WCAG 2.1 + APCA-W3 `Lc` across all `30` curated Sanzo Wada palettes (`60` themes, `600` contrast pairs). |
| `_tools/check-origin-motion.mjs` | Node `>= 18` | Static auditor for CSP-safe origin-aware open/close motion and abrupt unmounts. |
| `_tools/check-indonesian-copy.mjs` | Node `>= 18` | Flags English-to-Indonesian UI calques and unnatural register terms. |
| `_tools/links.py` | Python `>= 3.10` | Verifies every relative Markdown link and contract input path resolves cleanly. |
| `_tools/index.py` | Python `>= 3.10` | Rebuilds generated `_index.md` catalogs from YAML frontmatter. |

```bash
# Run unified P0 audit on any repo
node _tools/audit-p0.mjs /path/to/your-app

# Strict mode + Indonesian copy check + JSON output
node _tools/audit-p0.mjs /path/to/your-app --id-copy --strict --json

# Verify Sanzo Wada contrast ratios
node _tools/verify-wada-contrast.mjs

# Verify all Markdown links in this repo
python -I _tools/links.py .
```

## Tech stack

- **Architecture:** [ICM (Interpretable Context Methodology)](https://arxiv.org/abs/2603.16021), plain Markdown + YAML frontmatter, open [Agent Skills](https://agentskills.io) format.
- **Auditors:** Pure Node.js ESM (`>= 18`, zero dependencies) and Python 3 stdlib (`>= 3.10`, zero dependencies).
- **Color tokens:** DTCG-aligned CSS custom properties + JSON (`pillars/01-ui-ux-craft/data/sanzo-wada-web-tokens.json`, `sanzo-wada-starter.css`).
- **Live visual checks (optional):** Browser subagent or Playwright for `390x844` / `1440x900` console, CSP, and overflow verification.

## Install

| Agent | How to install |
|---|---|
| **Antigravity** | `git clone https://github.com/christophersetiawan-archon/ultimate-standard.git ~/.gemini/config/plugins/ultimate-standard` (Windows: `%USERPROFILE%\.gemini\config\plugins\ultimate-standard`). Zero chars of `<skills>` catalog budget. |
| **Claude Code** | Clone into `~/.claude/plugins/ultimate-standard` or copy `skills/*` into `~/.claude/skills/`. Includes `CLAUDE.md` (`@AGENTS.md`). |
| **Gemini CLI** | Clone into `~/.gemini/skills/ultimate-standard` or copy `skills/*` into `~/.gemini/skills/`. Includes `GEMINI.md` (`@./AGENTS.md`). |
| **Codex / Hermes Agent** | Clone or copy `skills/*` into `~/.agents/skills/` (or `~/.hermes/skills/`). Reads `AGENTS.md` natively. |
| **Cursor / GitHub Copilot** | Copy `skills/*` into your project's `.cursor/skills/` (or reference `AGENTS.md` from workspace rules). |

Verify your clone immediately:

```bash
cd ultimate-standard
python -I _tools/links.py .
node _tools/verify-wada-contrast.mjs
```

## Works alongside other skills

| Skill / Plugin | Role | How it pairs with `ultimate-standard` |
|---|---|---|
| [`pstack`](https://github.com/cursor/plugins/tree/main/pstack) | Rigorous engineering playbooks (`poteto-mode`, `architect`, `interrogate`, `show-me-your-work`) | `pstack` owns *how* you investigate, architect, and verify code. `ultimate-standard` owns *what* rules, thresholds, and rubrics your product must pass. |
| [`icm-architect`](https://github.com/RinDig/icm-architect) | Workspace & knowledge-bundle architecture (`arXiv:2603.16021`) | `icm-architect` built the folder structure and invariants (`AGENTS.md`, `CONTEXT.md`, `< 8k` token loading, `_tools/links.py`). |
| `impeccable` | Generative visual-world art direction for brand-new aesthetics | Use `impeccable` to invent a visual direction; use `ultimate-standard` to enforce rubrics, Sanzo Wada tokens, Indonesian copy, and Pillars 02-05. `core/DONT.md` hard bans always win. |

## Extending

1. Read [`_templates/rule-addition-checklist.md`](_templates/rule-addition-checklist.md) or run `/standard-add`.
2. Add rules to the single owning file (never duplicate across pillars).
3. Cite source, date, URL, and evidence tier in that pillar's `references/sources.md`.
4. Confirm `python -I _tools/links.py .` exits `0` and active loads stay under `8,000` tokens.

## License

[MIT](LICENSE)

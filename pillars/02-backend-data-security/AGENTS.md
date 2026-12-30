# Backend, Data, Security & Reliability

Consolidated standard for auth, RBAC, CSRF, CSP, edge Workers, zero-downtime Postgres/Neon migrations, payments/QRIS/ledgers, bookings, observability, email/outbox, offline sync, WhatsApp messaging, browser QA, and personal LMS builds.

## When to apply

- Apply to web apps, APIs, Cloudflare Workers/Pages, Postgres/Neon (Prisma 7, Drizzle), payment webhooks, booking engines, offline PWAs, notification pipelines, and Playwright/Vitest suites.
- Route visual layout, typography, and motion to [../01-ui-ux-craft/AGENTS.md](../01-ui-ux-craft/AGENTS.md).
- Route multi-tenant SaaS Pool/Bridge/Silo/Cells isolation and ERP GL/AR charts of accounts to [../05-business-ops-erp/AGENTS.md](../05-business-ops-erp/AGENTS.md).
- Route applied AI pipelines and LLM evals to [../04-data-ai-pipelines/AGENTS.md](../04-data-ai-pipelines/AGENTS.md).

## Tree

```text
AGENTS.md                                  this map (< 50 lines)
DO.md                                      delta mandatory rules beyond core/DO.md
DONT.md                                    delta hard bans beyond core/DONT.md
01-security-auth-and-edge.md               auth, RBAC, CSRF, CSP, rate limits, Workers, LLM/webhooks
02-database-migrations-and-neon.md         zero-downtime DDL, CONCURRENTLY, NOT VALID, Neon, Prisma 7, Drizzle, Forced RLS
03-payments-bookings-and-ledgers.md        QRIS MPM, Midtrans/Xendit, two-phase ledgers, dated bookings, FOR UPDATE
04-observability-email-and-offline-sync.md golden signals, SLOs, Workers Logs, restore drills, DMARC, outbox, SKIP LOCKED, WA 24h
05-browser-qa-and-personal-lms.md          Playwright CSP audits, snapshots, Workers Vitest, FSRS-7 LMS PWA
references/sources.md                      all 9 legacy standards, research bundles, evidence tiers, and gaps
templates/                                 pr-security-gate.md and security-smoke.test.ts
```

## Decision order

1. [../../core/DONT.md](../../core/DONT.md) and [../../core/DO.md](../../core/DO.md)
2. [DONT.md](DONT.md) (hard bans override every `DO` rule)
3. [DO.md](DO.md) (mandatory deltas unless the project brief omits that surface)
4. Topic file matching the task (`01-*` through `05-*`)
5. [references/sources.md](references/sources.md) for provenance, dates, and caveats

## Enforcement templates

- PR security gate: [templates/pr-security-gate.md](templates/pr-security-gate.md)
- Vitest smoke suite: [templates/security-smoke.test.ts](templates/security-smoke.test.ts)

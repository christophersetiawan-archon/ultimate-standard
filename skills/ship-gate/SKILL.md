---
name: ship-gate
description: "Run the full-stack pre-ship audit across Pillars 02-05 (security/CSP, Postgres/Neon/RLS, payments/bookings, observability/email, analytics/AI evals, UU PDP/GDPR/Coretax) plus audit-p0.mjs. Read-only by default; pass `fix` to patch."
disable-model-invocation: true
---

# Full-Stack Ship Gate (`/ship-gate`)

Verify a backend, full-stack app, ERP, data pipeline, or AI workflow before staging/production release.

## Load only matching pillars

1. Always load: `../../core/DONT.md`, `../../core/DO.md`.
2. Load only the pillars matching the target repo:
   - APIs, auth, CSP, Workers, Postgres/Neon, payments, bookings, email, offline sync, QA: `../../pillars/02-backend-data-security/AGENTS.md`
   - Analytics pipelines, charts, AI prompts, NL2SQL, evals: `../../pillars/04-data-ai-pipelines/AGENTS.md`
   - Compliance (UU PDP, GDPR, Coretax), SOW/SLAs, CRM/ERP formulas, multi-tenant RLS: `../../pillars/05-business-ops-erp/AGENTS.md`

## Steps

1. Run `node <plugin-root>/_tools/audit-p0.mjs <target-dir>` (add `--id-copy` if Indonesian UI).
2. Audit applicable gates from the loaded pillar `DO.md` and `DONT.md`:
   - **Security & Edge:** server-side RBAC/auth, CSRF, CSP `style-src-attr 'none'`, per-user rate limits, verified webhook signatures, zero hardcoded secrets.
   - **Database & Migrations:** zero-downtime DDL (`CONCURRENTLY`, `NOT VALID`), Neon/Prisma 7/Drizzle hygiene, Forced RLS where multi-tenant.
   - **Payments & Bookings:** idempotency keys, append-only two-phase ledgers, QRIS/Midtrans TLS 1.2 + SHA-512 verification, `FOR UPDATE` seat holds + TTL expiry.
   - **Reliability & Messaging:** structured PII-redacted logs, restore drills (`ON_ERROR_STOP=on`), SPF/DKIM/DMARC, transactional outbox, `SKIP LOCKED`.
   - **Data & AI:** OWASP prompt-injection boundaries, RLS-scoped NL2SQL, structured output validation, `Unknown` abstention, `pass^k` eval coverage.
   - **Compliance & Ops:** breach clocks (`72h` / `3 x 24h`), cross-border transfers, Coretax code `04`, erasure vs legal retention.
3. Run or confirm repo checks (`typecheck`, `lint`, `test`, `build`) and live health check if a URL is supplied.
4. **Mode check:**
   - **Default (read-only):** report `PASS` / `HOLD`, P0 blockers with `file:line`, and ranked fixes.
   - **`fix` mode (`/ship-gate fix`):** fix P0 blockers, re-run verification commands, and report before/after status.

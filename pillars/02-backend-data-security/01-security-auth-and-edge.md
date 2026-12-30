# 01. Security, Auth, Edge Workers, Webhooks & LLM Boundaries

Merged from `web-security-backend` (`2026-12-22-web-security-backend`, 15 sources, 57 verified quotes). Apply alongside [../../core/DO.md](../../core/DO.md), [../../core/DONT.md](../../core/DONT.md), [DO.md](DO.md), and [DONT.md](DONT.md).

For multi-tenant SaaS Pool/Bridge/Silo/Cells isolation, day-one `control.tenants` catalogs, and FinOps cost attribution, see [../05-business-ops-erp/03-crm-erp-architecture-and-formulas.md](../05-business-ops-erp/03-crm-erp-architecture-and-formulas.md).

## 1. Auth, sessions, and RBAC

- **Rotation and dual invalidation:** Rotate the session ID on every login and privilege-level change. On logout, expiry, or revocation, destroy the server session record AND clear the client cookie.
- **Cookie flags:** Default to `__Host-` prefix when feasible with `Secure; HttpOnly; SameSite=Strict` (or `SameSite=Lax` when cross-site top-level GET navigations must keep the user signed in).
- **Forced session revocation:** Password resets and admin overrides (`admin.setUserPassword` in Better Auth) do not always revoke existing multi-day sessions automatically. Explicitly call session revocation for that user ID and verify in a test. Require re-authentication for sensitive actions.
- **Server-enforced secondary gates:** Verify staff PIN gates or MFA step-up checks inside the auth route handler (`POST /api/auth/sign-in/*`) via signed HttpOnly step-up tokens, never only in React modals or hidden UI.
- **Rotated JWT client recovery:** Short-lived JWTs (e.g., Supabase Auth) can rotate before `expires_at` is within `60s`. Support explicit `forceRefresh` that checks for a real `refresh_token`, retries once after `401`, and fails closed (forces re-login, never returns `true`) when expired without a `refresh_token`.
- **Deny-by-default authorization:** Every route handler declares explicit allowed roles or permissions. Unlisted routes return `401` (unauthenticated) or `403` (unauthorized).
- **Object-level checks (API1 BOLA):** Whenever a request passes an object ID (`orderId`, `documentId`, `invoiceId`), scope the SQL query or predicate by the authenticated actor's `userId` / `tenantId` / allowed scope.
- **Function-level checks (API5 BFLA):** Separate admin, finance, and manager endpoints and check role plus state transitions server-side (for example, blocking cashiers from reading aggregate POS cash totals that break blind cash counts).

## 2. CSRF and Fetch Metadata

Apply on every cookie-authenticated mutation (`POST`, `PUT`, `PATCH`, `DELETE`):

1. **Primary signal (`Sec-Fetch-Site`):** Allow `same-origin`. Reject `cross-site`. Reject `same-site` on unsafe methods unless sibling subdomains (`test.*`, `demo.*`) are explicitly trusted.
2. **Mandatory fallback (`Origin` / `Referer`):** When `Sec-Fetch-Site` is absent, require an exact `Origin` match against the allowed host list (fall back to `Referer` origin if `Origin` is absent). Reject headerless mutations on browser routes.
3. **Content-Type lock:** Require `application/json` on JSON mutation endpoints so simple HTML form posts cannot trigger the handler.
4. **Explicit exemptions:** Exempt webhooks and token-authenticated external APIs from browser Fetch Metadata blocking, authenticating them via raw-body HMAC or bearer tokens instead.
5. **Cache correctness:** Emit `Vary: Sec-Fetch-Site, Origin` (plus `Cookie` or `CF-IPCountry` where output varies).

## 3. Strict CSP, headers, and environment kill-switches

- **Script CSP:** Use per-request nonces or build-time SHA-256 hashes (such as Astro's native `security.csp`) plus `'strict-dynamic'` when dynamic script loading is needed. Omit `'unsafe-inline'` and `'unsafe-eval'` from `script-src`.
- **Clickjacking:** Send `frame-ancestors 'none'` (or `'self'`) in the HTTP `Content-Security-Policy` header; never rely on `<meta>` CSP tags.
- **Response hygiene:**
  - `Cache-Control: private, no-store` on private/authenticated JSON responses.
  - `X-Content-Type-Options: nosniff` on all responses.
  - `X-Robots-Tag: noindex` bound to the real deploy env var (e.g., `CLOUDFLARE_ENV === "staging"`), verified on live staging.
  - Static `_headers` verified on fallback assets like `/offline.html`.
  - Escape `<` as `\u003c` inside inline `<script type="application/ld+json">` JSON-LD.
- **Payload caps (API4):** Validate with `zod` at route entry and enforce byte limits (`256 B` for tiny preference toggles, strict MB caps for uploads), string lengths, and array item counts.
- **Environment kill-switches:**
  - Hard-gate destructive reset/seed endpoints (`/api/staff/reset-test-data`) to return `404` unless `APP_ENV === "staging"`.
  - Fail closed in webhook handlers when `APP_ENV === "production"` and `INTEGRATIONS_MODE !== "live"` (no sandbox fallback verify tokens).
  - Enforce `COMING_SOON_MODE` or maintenance guards across public APIs as well as pages.
  - Never interpolate untrusted user input (such as prospect `name`) directly into outbound auto-reply emails or leak internal routing metadata in production JSON.

## 4. Rate limiting and bot defense

| Traffic class | Partition key | Store / Enforcement | Failure mode |
|---|---|---|---|
| Authenticated staff/user APIs | `userId` (or `tenantId:userId`) | Workers Rate Limiting or SQL/DO | Return `429` with `Retry-After`; surface error in UI |
| Public high-risk mutations (checkout, inquiry, AI chat) | `cf-connecting-ip` (IPv6 masked to `/64`) + Turnstile | Workers RL + Durable Object for strict caps | Fail closed (`429`/`503`) |
| Login / PIN lockouts | `accountId` + `/64` IP | Durable Object or atomic SQL upsert | Strict global atomic counter; separate from AI budgets |

- Extract public client IP strictly from `cf-connecting-ip` outside `DEV` (never `X-Forwarded-For` or unverified `cf-ipcountry` overrides). Mask IPv6 to `/64` and bound in-memory fallback maps.
- Use Cloudflare Workers Rate Limiting Binding for fast per-PoP throttling and Durable Objects (or atomic SQL) for strict global lockouts or AI spend caps.
- **Turnstile Siteverify:** Validate tokens server-side, treat tokens as `300`-second single-use proofs, wrap upstream `fetch` in `try/catch`, and fail closed (`503`) if `TURNSTILE_SECRET_KEY` is unset outside `DEV`.

## 5. Cloudflare Workers runtime, Postgres baseline, backups, and privacy

- **128 MB per-isolate budget:** Keep requests stateless. Never store DB promises (`schemaEnsurePromise`), pools, or request-bound I/O objects in module globals. Never load unbounded tables (`SELECT * FROM orders`) into memory; push filtering, pagination, and privacy matching into indexed SQL `WHERE` clauses.
- **Hyperdrive bindings:** Set `caching_disabled = true` on transactional write bindings so reads-after-writes and stock/ledger mutations never see stale rows. Reserve cached bindings for public catalog reads.
- **Secret activation:** `wrangler secret put` on Workers takes effect immediately; Cloudflare Pages secrets only bind after a fresh deployment.
- **Split DDL and DML roles:** Run migrations out-of-band as `app_migrator` via `DIRECT_URL`; run app queries as `app_runtime` (`NOSUPERUSER NOBYPASSRLS`, DML-only). Zero runtime `CREATE TABLE` / `ALTER TABLE`. Apply `ENABLE` + `FORCE ROW LEVEL SECURITY` with explicit policies and CI `verify-rls.ts`. Deploy migrations before production Worker code.
- **Per-role timeouts:** Set `statement_timeout`, `lock_timeout`, and `idle_in_transaction_session_timeout` on the role or pool (not globally in `postgresql.conf`). Keep `lock_timeout` strictly shorter than `statement_timeout`.
- **Encrypted off-site backups:** Run daily GitHub Actions `pg_dump` against `DATABASE_URL_UNPOOLED`, encrypt (e.g., `age` / `BACKUP_ENCRYPTION_KEY`), upload to Cloudflare R2 with a `30`-day lifecycle rule (`code: 10061` = already exists), and pin/verify `postgresql-client` on `ubuntu-latest`.
- **Upload hygiene:** Strip EXIF and GPS metadata server-side before writing images to public S3/R2 buckets. Validate content type, byte cap, and URL scheme (`https://` only; reject `http://` and `//`).
- **Safe PII erasure vs statutory tax retention:** Store `null` (never `"Kasir ..."` or `"0812-XXXX"` placeholders) when contacts are absent. Require `AND` matching (`orderCode && handle`) plus an explicit preview confirmation list on indexed SQL queries. Anonymize personal identifiers across orders, chat logs, and webhook payloads while retaining statutory tax invoices (e.g., Indonesia UU PDP Art. 50 + UU KUP `10`-year retention).

## 6. Webhook baseline and LLM/streaming API boundaries

- **Webhook baseline:** Read untouched raw bytes (`await request.text()` or `arrayBuffer()`) before JSON parsing; verify HMAC with constant-time comparison; reject stale timestamps outside a non-zero replay window (default `300s`, never `0`); fail closed when `APP_ENV === "production"` and `INTEGRATIONS_MODE !== "live"`; deduplicate `(provider, event_id)` (or `(data.object.id, event.type)`) atomically in an inbox table; enforce body byte caps and redact PII in audit logs. Cross-verify gateways lacking signed timestamps (e.g., Midtrans `GET /v2/{order_id}/status`) with an explicit abort timeout (`5s`). Payment specifics live in [03-payments-bookings-and-ledgers.md](03-payments-bookings-and-ledgers.md).
- **Prompt injection (OWASP LLM01):** Treat user prompts, uploaded files, RAG chunks, and third-party API payloads as untrusted data. Keep secrets strictly in server code (never in system prompts). Sanitize model outputs before HTML rendering, SQL, or API calls.
- **Least-privilege tool agency (OWASP LLM06):** Expose only minimal allowlisted tools. Replace open-ended shell, arbitrary URL-fetch, or raw SQL tools with narrow `zod`/`pydantic` schemas. Re-check server-side RBAC/BOLA inside every tool handler. Require human-in-the-loop approval before destructive, financial, or outbound-communication actions.
- **Unbounded consumption (OWASP LLM10):** Require auth on internal/SaaS AI routes (or fail-closed Turnstile + strict caps on public widgets). Cap request bytes, message count, per-message chars, and `max_tokens`. Enforce per-user request/token budgets (DO or atomic SQL, separate from login lockouts) returning `429` with `Retry-After`. Wire `AbortSignal.timeout(...)` plus client-disconnect `request.signal` forwarding to every upstream LLM fetch.

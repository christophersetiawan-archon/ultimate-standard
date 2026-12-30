# PR Security Gate Checklist

Copy into any PR touching auth, APIs, database migrations, webhooks, uploads, or LLM routes. Governed by [DO.md](../DO.md) and [DONT.md](../DONT.md). Automate baseline regressions with [security-smoke.test.ts](security-smoke.test.ts).

## 1. Auth, sessions, and RBAC
- [ ] Session ID rotates on login and privilege changes; logout/expiry invalidates server state and cookie.
- [ ] Auth cookies set `Secure`, `HttpOnly`, and `SameSite=Strict` (or `Lax` where justified).
- [ ] Password resets and admin password overrides revoke all active user sessions.
- [ ] Every route enforces deny-by-default role checks (BFLA) and per-record ownership/tenant checks (BOLA) server-side.
- [ ] Secondary gates (PIN/MFA) and rotated JWT `forceRefresh` checks are enforced server-side, never UI-only.

## 2. Environment kill-switches and secrets
- [ ] Production config uses `INTEGRATIONS_MODE="live"` with zero sandbox fallback tokens; webhook routes fail closed if misconfigured.
- [ ] Destructive reset or seed endpoints return `404` outside `APP_ENV === "staging"`.
- [ ] Maintenance / `COMING_SOON_MODE` guards block public API routes, not only frontend pages.
- [ ] Staging `X-Robots-Tag: noindex` binds to the real deploy env var (e.g., `CLOUDFLARE_ENV`).
- [ ] No secrets in git, `wrangler.jsonc`, or `NEXT_PUBLIC_*` / `VITE_*` vars; Cloudflare Pages secrets followed by a fresh deploy.

## 3. Web API, CSRF, headers, and rate limits
- [ ] Cookie-authenticated mutations check `Sec-Fetch-Site` + `Origin`/`Referer` fallback (rejecting headerless requests) and require `Content-Type: application/json`.
- [ ] CSP omits `'unsafe-inline'` from `script-src` and sends `frame-ancestors 'none'` via HTTP header (plus static `_headers` on `/offline.html`).
- [ ] Private JSON endpoints return `Cache-Control: private, no-store`; inline JSON-LD escapes `<` as `\u003c`.
- [ ] All payloads validate with `zod` (or `pydantic`) with explicit byte, string, array, and upload limits.
- [ ] Authenticated rate limits key by `userId` (not shared IP); public high-risk mutations use `cf-connecting-ip` (IPv6 `/64`), fail closed, and verify Turnstile server-side.

## 4. Edge runtime, Postgres, uploads, and privacy
- [ ] Zero module-scoped DB promises or full-table in-memory scans in Cloudflare Workers (128 MB isolate budget).
- [ ] Zero runtime DDL; migrations run out-of-band before code deploy; runtime role has `NOSUPERUSER NOBYPASSRLS` with `FORCE ROW LEVEL SECURITY`.
- [ ] Per-role/pool `lock_timeout < statement_timeout` configured; transactional Hyperdrive sets `caching_disabled = true`.
- [ ] Public uploaded images strip EXIF/GPS metadata server-side and reject non-`https://` URLs.
- [ ] Privacy erasure uses indexed `AND` matching, anonymizes PII, and preserves statutory tax invoices.

## 5. Webhooks and LLM/streaming endpoints
- [ ] Webhooks verify HMAC over untouched raw request bytes, enforce non-zero replay tolerance, and deduplicate event IDs atomically.
- [ ] Payment webhooks without signed timestamps cross-verify live settlement status via gateway API with an abort timeout.
- [ ] LLM/streaming routes enforce auth (or Turnstile), input byte/turn caps, per-user token/request budgets, and `AbortSignal` timeouts.
- [ ] Agent tools are minimal, schema-validated, re-check server-side authorization per call, and require human confirmation for high-risk actions.

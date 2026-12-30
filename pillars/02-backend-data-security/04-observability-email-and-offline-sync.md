# 04. Observability, Email Outbox & Offline Sync / Messaging

Merged from `observability-and-reliability` (`w3o-*`), `email-and-notifications` (`w3e-*`), and `offline-sync-and-messaging` (`sync-*`, `w2q-*`).

## 1. Four golden signals and multiwindow burn-rate SLOs

- Measure **latency** (separate `ok` vs `error` histograms, never averaged together), **traffic**, **errors**, and **saturation** (`w3o-sre-monitoring`). Use black-box symptom probes for paging and white-box telemetry for debugging.
- Replace fixed `for:` durations with 30-day multiwindow burn-rate alerts (`w3o-sre-alerting-slos`):
  - Page fast burn: `14.4x` over `1h` and `5m` (`2%` budget).
  - Page slow burn: `6x` over `6h` and `30m` (`5%` budget).
  - Ticket drift: `1x` over `3d` and `6h` (`10%` budget).
- Low-traffic routes (`~10 req/hr`, where 1 failure burns `13.9%` of a `99.9%` budget): pair with synthetic `/api/health` + critical-path black-box probes, aggregate routes sharing a DB failure domain, and pick honest SLO tiers (`99%` for internal portals).

## 2. Cloudflare Workers Logs and OWASP PII redaction

- Configure `observability.redact_query_string = true`, `logs.enabled = true`, `invocation_logs = true`, `persist = true`, and `head_sampling_rate = 1` on staging and zero-miss production alert streams (`w3o-cf-workers-logs`).
- Emit structured JSON (`event`, `severity`, `service`, `version`, `outcome`, `interactionId`, correlation IDs) instead of concatenated strings.
- **Limits:** `7`-day max retention, `256 KB` max log entry size, `0.5 GB/day` Free / `5 TB/day` Paid account ingestion. Export compliance and security audit streams outside Workers Logs when retention past `7` days is required.
- Platform redaction is heuristic and keeps client IPs and unmatched params; never rely on it alone.
- **OWASP redaction (`w3o-owasp-logging`):** Never log passwords, tokens, session IDs, API keys, DB URLs, card/payment data, or raw request/response PII bodies. De-identify emails, phones, names, and IPs unless strictly required. Sanitize CR/LF and delimiters in untrusted fields to block log injection. Isolate logging failures so a log sink error never crashes user traffic or leaks stack internals.

## 3. PostgreSQL backup and restore verification (`w3o-pg-backup-dump`)

- `pg_dump` captures one database and omits roles and tablespaces. Back up cluster globals separately with `pg_dumpall --globals-only` alongside `pg_dump -Fc`.
- Drill quarterly (monthly for ERP/POS) by restoring into a fresh `template0` database with:
  ```bash
  psql -X --set ON_ERROR_STOP=on --single-transaction ...
  ```
- Run `ANALYZE` after restore and verify row counts, `relforcerowsecurity`, `pg_policies`, and smoke queries. Record measured RPO, RTO, and drill date. Never call a backup verified without restoring both globals and data cleanly.

## 4. Email deliverability and Resend subdomain isolation

- Configure SPF, `2048`-bit DKIM (`1024`-bit absolute floor), TLS, valid forward/reverse PTR/A alignment, and DMARC `From:` domain alignment on every sending domain (`w3e-google-sender`).
- Stage `_dmarc` TXT records (`w3e-resend-dmarc`): start `p=none; rua=mailto:...;`, confirm `dmarc=pass`, upgrade to `p=quarantine;`, then `p=reject;`. Set explicit `sp=` subdomain policy. Do not rely on `pct=` or `ruf=`.
- Isolate transactional email (auth/2FA, receipts, invites, approvals) on dedicated subdomains (`mail.arctech.cc`, `auth.`, `orders.`) with open and click tracking disabled (`w3e-resend-domains`). Never mix marketing promotions into transactional mail.
- Keep Google Postmaster Tools spam rate `< 0.10%` (hard ceiling `0.30%`). Pause `10+` minutes on SMTP `4.7.28` quota throttling before resuming slowly (`w3e-google-sender`).
- Add RFC 8058 one-click unsubscribe headers on marketing/subscribed mail (`5,000+` messages/day), never on required transactional messages (OTPs, order receipts).

## 5. Transactional notification outbox and idempotent dispatch

- Insert outbound notifications into `notification_outbox` inside the same database transaction as the business state change (`w3e-transactional-outbox`). Never call email, WhatsApp, or Telegram APIs inline before DB commit.
- Poll using `FOR UPDATE SKIP LOCKED` preserving per-aggregate ordering.
- **Resend email (`w3e-resend-idempotency`):** Send `Idempotency-Key: <event-type>/<entity-id>` (max `256` chars; retained `24` hours). Persist `provider_message_id` and `sent_at` locally so retries past `24` hours never resend. Retry `409 concurrent_idempotent_requests` and network timeouts; dead-letter and alert on `400 invalid_idempotency_key` and `409 invalid_idempotent_request` (never retry payload-drift loops).
- **Telegram and WhatsApp:** Share `notification_outbox` keyed on `(event_type, entity_id, channel, recipient_id)` with claim leases. Append a rotation counter if admins intentionally re-issue an invite with new expiry.

## 6. Concurrency locking and offline-first PWA sync

- **Explicit locking (`sync-pg-explicit-locking`):** Under default `Read Committed`, plain `SELECT` misses concurrent updates. Lock stock and quota rows with `SELECT ... FOR UPDATE` in deterministic ascending ID order (e.g., `sku_id ASC`) to prevent deadlocks.
- **Advisory locks:** Use PostgreSQL advisory locks for coarse coordination such as expired-hold sweeps instead of row-flag bloat.
- **Serializable retry (`sync-pg-transaction-iso`):** Wrap `Serializable` transactions in a bounded retry loop catching SQLSTATE `40001`.
- **Idempotent replay (`sync-stripe-idempotency`):** Attach a client-generated UUID idempotency key to every queued offline POS sale, reservation hold, or field PO submission. Persist the first status code, body, and parameter hash for at least `24` hours (`72` hours for weekend field offline queues). Replay saved responses on identical retries and reject reused keys with mismatched parameters.
- **Background Sync (`sync-mdn-pwa-offline`):** Make Service Worker Background Sync handlers restartable from line one because aborted `waitUntil()` runs replay from scratch. Submit individual idempotent records rather than relying on in-memory cursors. Register sync tags while the app is open and keep a manual retry button visible for extended store outages.

## 7. Worker queues, Web Crypto HMAC, and WhatsApp 24-hour window

- **Queue claims (`w2q-pg-select`):** Place `FOR UPDATE SKIP LOCKED` inside the claim `WITH` CTE itself (outer locking clauses do not apply to `WITH` queries). Never use `OFFSET` inside worker polling queries (skipped rows still get locked). Never use `SKIP LOCKED` for inventory counts or financial balances. Use `FOR UPDATE NOWAIT` on fail-fast interactive locks. Note `NOWAIT` and `SKIP LOCKED` apply only to row-level locks; conflicting table-level locks still wait on `ROW SHARE`.
- **Cloudflare Queues (`w2q-cf-queues-retries`):** Acknowledge messages individually (`msg.ack()`), attach a DLQ for exhausted `max_retries` (default `3`), and defer HTTP `429` backpressure with `delaySeconds` capped at `86400` seconds (`24` hours) plus jitter.
- **Web Crypto HMAC-SHA256 (`w2q-mdn-subtle-importkey`, `w2q-mdn-subtle-verify`, `w2q-github-webhooks-hmac`):**
  - Import secrets via `crypto.subtle.importKey("raw", secretBytes, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["verify"])` (`extractable: false`, verify-only).
  - Read unmodified raw UTF-8 request bytes, confirm `sha256=` prefix and `64` hex chars before decoding, call `await crypto.subtle.verify("HMAC", key, sigBytes, rawBodyBytes)`, check the boolean, and catch `InvalidAccessError`. Never compare MAC digests with `==`.
  - Test against GitHub's published vector: secret `It's a Secret to Everybody` over `Hello, World!` equals `sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17`.
- **WhatsApp Business 24-hour window (`sync-wa-twilio-concepts`):** Store `last_inbound_at` per thread. Allow free-form replies only inside the rolling `24`-hour customer service window; route outbound messages outside it through pre-approved templates (`Authentication`, `Utility`, or `Marketing`). Store Business-scoped User IDs (`BSUID`) alongside E.164 phone numbers so threads survive username privacy changes.

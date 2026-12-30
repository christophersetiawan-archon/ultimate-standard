# DO Rules (Pillar 02 Deltas)

Mandatory deltas beyond [../../core/DO.md](../../core/DO.md). Hard bans in [DONT.md](DONT.md) always override rules here. Full mechanics live in `01-*` through `05-*`.

## Auth, API, CSRF, CSP, edge, and LLM (`01-security-auth-and-edge.md`)

- Rotate session IDs on login and privilege change; revoke all user sessions on password reset or admin override; set `__Host-` + `Secure; HttpOnly; SameSite=Strict|Lax` cookies; enforce staff PIN gates server-side.
- Default authorization to deny-all; enforce BOLA ownership and BFLA role checks per request; support JWT `forceRefresh` once on `401` and fail closed without `refresh_token`.
- Validate CSRF with `Sec-Fetch-Site` first, exact `Origin`/`Referer` fallback, reject headerless mutations, require `Content-Type: application/json`, and emit `Vary: Sec-Fetch-Site, Origin`.
- Ship nonce or SHA-256 CSP (optional `strict-dynamic`), HTTP `frame-ancestors 'none'`, `Cache-Control: private, no-store`, `X-Content-Type-Options: nosniff`, staging `X-Robots-Tag: noindex`, and `\u003c` JSON-LD escaping.
- Key authenticated rate limits by `userId`, public limits by `cf-connecting-ip` (IPv6 `/64`), validate Turnstile server-side (`300s` single-use, `503` if secret unset outside `DEV`), and enforce `zod` byte/array/upload caps.
- Keep Worker requests stateless inside the `128 MB` isolate limit; split `app_migrator` (`DIRECT_URL`) and `app_runtime` (`NOSUPERUSER NOBYPASSRLS`); set `lock_timeout < statement_timeout`; set Hyperdrive `caching_disabled = true` on writes; strip EXIF/GPS on uploads.
- Guard LLM routes with auth or Turnstile, byte/turn/`max_tokens` caps, per-user quotas (separate from lockout counters), `AbortSignal.timeout` + `request.signal` forwarding, narrow allowlisted tools, and human approval for destructive actions.

## Database migrations and Neon (`02-database-migrations-and-neon.md`)

- Build live indexes with `CREATE INDEX CONCURRENTLY` outside transactions; drop `INVALID` indexes before retrying; split FK/`CHECK` into `NOT VALID` then `VALIDATE CONSTRAINT`.
- Separate lightweight metadata `ALTER TABLE` statements from lock-heavy ones; create new tables, RLS policies, and `FORCE ROW LEVEL SECURITY` in the same migration unit with parity checks.
- Rehearse migrations on copy-on-write Neon branches; run Prisma 7 via direct unpooled URLs with `--config prisma.config.prod.ts` and reconcile hotfixes via `prisma migrate resolve --applied`; run Drizzle `generate` + `migrate` once as a deploy step.

## Payments, bookings, and ledgers (`03-payments-bookings-and-ledgers.md`)

- Issue dynamic order-bound QRIS codes (IDR `1` to `10,000,000`, up to `48h` expiry, T+1) and deactivate immediately on pay/cancel; retain invoices and raw webhook logs `>= 120` days (`90d` dispute + `30d` buffer).
- Verify webhooks on untouched raw bytes with constant-time comparison, non-zero replay window (`300s`), Midtrans `SHA512(order_id+status_code+gross_amount+SignatureSecretKey)`, TLS `1.2` enabled, `(provider, event_id)` unique inbox, fast `2xx`, and `GET /v2/{order_id}/status` reconciliation.
- Model payments as immutable two-phase append-only rows referencing `pending_transfer_id` with terminal-once DB constraints; post partial settlements and keep residual balances as open AR.
- Store bookable occurrences as dated `TIMESTAMPTZ` rows unique on `(parent_id, starts_at)` with capacity `CHECK` invariants; lock in ascending `COLLATE "C"` order via `FOR UPDATE`; clamp hold TTL (`2h` bank transfer, `15-30m` QRIS) to `starts_at - 30 minutes`.
- Reclaim expired holds lazily and via `FOR UPDATE SKIP LOCKED`; re-check capacity on late payments for `expired` bookings; format `.ics` invites per RFC 5545 (`\r\n`, `75`-octet fold, `TZID`, `UID`, `SEQUENCE`).

## Observability, email, and offline sync (`04-observability-email-and-offline-sync.md`)

- Track the four golden signals with split `ok` vs `error` latency histograms; alert on 30-day multiwindow burn rates (`14.4x` `1h/5m` = `2%`, `6x` `6h/30m` = `5%`, `1x` `3d/6h` = `10%`); cover low-traffic (`~10 req/hr`) routes with synthetic probes.
- Emit structured JSON Workers Logs (`observability.redact_query_string = true`, `head_sampling_rate = 1` on staging/zero-miss alerts); export audit logs needing `> 7` days retention; sanitize CR/LF and isolate logging errors.
- Back up cluster roles with `pg_dumpall --globals-only` alongside `pg_dump -Fc`; drill restores into fresh `template0` using `psql -X --set ON_ERROR_STOP=on --single-transaction`, then run `ANALYZE`, row-count, and Forced-RLS checks.
- Configure SPF, `2048`-bit DKIM (`1024`-bit floor), TLS, PTR/A alignment, staged `_dmarc` (`p=none;` -> `p=quarantine;` -> `p=reject;` with `rua=` and `sp=`), transactional subdomains with tracking disabled, Postmaster spam `< 0.10%` (`< 0.30%` ceiling), and RFC 8058 one-click unsubscribe on marketing only.
- Write notifications to `notification_outbox` inside the business transaction; send Resend `Idempotency-Key: <event-type>/<entity-id>` (`<= 256` chars) and store `provider_message_id` + `sent_at` locally; key WA/Telegram rows on `(event_type, entity_id, channel, recipient_id)`.
- Lock stock/quotas with `SELECT ... FOR UPDATE` in ascending ID order; use advisory locks for sweeps and retry `Serializable` on SQLSTATE `40001`; persist offline UUID idempotency keys `>= 24h` (`72h` field sales); make Background Sync restartable from line one.
- Gate free-form WhatsApp replies inside the rolling `24h` window (`last_inbound_at`) and store `BSUID` alongside E.164 phone; use `FOR UPDATE SKIP LOCKED` inside claim `WITH` CTEs (no `OFFSET`), `FOR UPDATE NOWAIT` for fail-fast locks, Cloudflare Queues DLQs with `delaySeconds <= 86400`, and non-extractable Web Crypto `importKey`/`verify`.

## Browser QA and personal LMS (`05-browser-qa-and-personal-lms.md`)

- Attach `document.addEventListener("securitypolicyviolation", ...)` before scripts run, enforce `style-src-attr 'none'`, and fail on any violation; enable `@typescript-eslint/no-floating-promises`; pin visual snapshots to one Linux CI environment (`mouse.move(-1, -1)`, `stylePath`).
- Run Cloudflare Workers tests on `@cloudflare/vitest-plugin` with `remoteBindings: false`, mocked `fetch()`/remote bindings, and `createTestHarness()` for asset routing.
- Build personal LMS with FSRS-7 (`ts-fsrs` `DefaultScheduler()`), `90%` default desired retention, ascending retrievability order, single `users` table with `role`, 12-table core with UUID PKs and `CHECK` constraints, status-bearing enrollments, Better-Auth (`>= 32`-char secret), Drizzle 1-query Queries API, Neon free tier, and offline-capable PWA.

# DONT Bans (Pillar 02 Hard Bans)

Hard bans beyond [../../core/DONT.md](../../core/DONT.md). No rule in [DO.md](DO.md) overrides a ban here.

## Auth, API, CSP, edge, and LLM

- Never leave session IDs unrotated, leave sessions alive after password reset/override, or return `true` from JWT validation when expired without a `refresh_token`.
- Never trust client-side PIN modals/cookies for RBAC, query client-supplied IDs without BOLA checks, or allow headerless/`same-site` mutations through CSRF checks.
- Never ship `'unsafe-inline'` in `script-src`, `<meta>` `frame-ancestors`, `INTEGRATIONS_MODE="sandbox"` in production, unguarded reset endpoints, or raw user input interpolated into auto-reply emails.
- Never key authenticated rate limits solely by IP, trust `X-Forwarded-For`/unmasked IPv6, fail open on public mutations, skip Turnstile outside `DEV`, or mix lockout counters with AI budgets.
- Never store DB promises/pools in Worker module globals, run runtime DDL, connect app runtime as owner/`BYPASSRLS`, deploy code before migrations, assume Pages secrets activate without redeploy, or set `lock_timeout >= statement_timeout`.
- Never publish raw uploads with EXIF/GPS metadata, match PII erasure with `OR` logic/placeholders that delete tax rows, expose unauthenticated/quota-free LLM routes, or grant open-ended shell/URL-fetch tools.

## Database migrations and Neon

- Never run non-concurrent `CREATE INDEX` on hot production tables or wrap `CREATE INDEX CONCURRENTLY` inside a transaction block.
- Never add volatile `DEFAULT`s (like `clock_timestamp()`), stored generated columns, identity columns, or constrained domains directly on hot tables.
- Never merge Neon branch test rows into production by generated sequence/identity IDs alone.
- Never run Prisma Migrate through a PgBouncer transaction pooler, pass removed `--url` to Prisma v7 `db execute`, run `drizzle-kit push` against production, or run migrations on cold starts.

## Payments, bookings, and ledgers

- Never mark invoices paid from screenshots/redirect params alone, reuse static QRIS across concurrent orders without unique refs, or run heavy GL/PDF work synchronously before webhook `2xx`.
- Never parse/re-serialize webhook JSON before HMAC, compare signatures with `===`/`==`, set replay tolerance to `0`, trust unsigned headers, or force TLS `1.3`-only on Midtrans webhook routes.
- Never `UPDATE`/`DELETE` posted payment or journal rows, post a pending transfer twice, or post after void/expiry.
- Never store live seat counts in JSONB arrays, key bookings on recurring text labels, run unlocked check-then-act capacity math, let hold TTL exceed `starts_at`, drop customer notes, confirm `expired` bookings on late payment without re-checking capacity, move unconfirmed bookings straight to `attended`, or use `OFFSET`/unlocked scans in expiry sweeps.

## Observability, email, and offline sync

- Never average `ok` and HTTP `500` latencies together, page on fixed `for:` durations, put secrets/tokens/PII in query strings or logs, rely solely on heuristic Cloudflare redaction or sampled logs for zero-miss monitors, crash requests on logging errors, or mark backups verified without restoring globals + data (`ON_ERROR_STOP=on`).
- Never mix marketing into transactional mail, add one-click unsubscribe to OTPs/receipts, jump straight to DMARC `p=reject;`, trust `pct=`/`ruf=`, call mail/WA/Telegram APIs before DB commit, or retry `409 invalid_idempotent_request` loops.
- Never guard stock with plain `Read Committed` `SELECT`, lock SKUs in arbitrary cart order, run `Serializable` without SQLSTATE `40001` retry, assume Background Sync `waitUntil()` never restarts, or accept reused idempotency keys with mismatched params.
- Never send free-form WhatsApp outside the `24h` window, use `SKIP LOCKED` for inventory/ledger totals, put `OFFSET` in worker polling queries, run Cloudflare Queues without a DLQ, or import webhook HMAC secrets with `extractable: true`.

## Browser QA and personal LMS

- Never assign `document.onsecuritypolicyviolation = ...`, emit `style="..."` / `setAttribute("style", ...)` / `element.style.cssText` under `style-src-attr 'none'`, commit macOS/Windows snapshots to gate Linux CI, or loosen pixelmatch `threshold` (`0.2`) / `maxDiffPixels` instead of hiding volatile nodes with `stylePath`.
- Never put `remote: false` on Workers AI, Media Transformations, Vectorize, or mTLS bindings in Wrangler config, or use raw `exports.default.fetch()` to verify static asset routing.
- Never split students/instructors into separate identity tables, invent an ad-hoc LMS schema outside the 12-table core, set FSRS desired retention above `~97%`, hand-roll SM-2/FSRS instead of `ts-fsrs`, or buy Moodle/Canvas for a personal single-user LMS.

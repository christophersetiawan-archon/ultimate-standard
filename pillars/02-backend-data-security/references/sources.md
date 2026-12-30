# Sources & Provenance (Pillar 02: Backend, Data, Security & Reliability)

Consolidated from all 9 legacy `domains/web-backend-data/` standards and their underlying research bundles. Source bundle slugs below trace provenance back to the upstream research library.

## Legacy domain standards merged

| Legacy standard | Pillar file | Research bundle |
|---|---|---|
| `web-security-backend` (consolidated here) | `01-security-auth-and-edge.md` | `2026-12-22-web-security-backend` (`research/web-backend-data/2026-12-22-web-security-backend/concept.md`) (`source.md` (`research/web-backend-data/2026-12-22-web-security-backend/source.md`)) |
| `database-migrations-and-neon` (consolidated) | `02-database-migrations-and-neon.md` | `2026-12-26-company-standards-wave-3` (`research/web-backend-data/2026-12-26-company-standards-wave-3/concept.md`) (`source.md` (`research/web-backend-data/2026-12-26-company-standards-wave-3/source.md`)) |
| `payments-and-ledgers` (consolidated) | `03-payments-bookings-and-ledgers.md` | `2026-12-26-flagship-projects-expansion` (`research/web-backend-data/2026-12-26-flagship-projects-expansion/concept.md`) (`source.md` (`research/web-backend-data/2026-12-26-flagship-projects-expansion/source.md`)) |
| `booking-and-reservations` (consolidated) | `03-payments-bookings-and-ledgers.md` | Primary PostgreSQL, RFC 5545, Midtrans/Xendit docs + CrayonsCraft reference (`bookingEngine.ts`, `0015_workshop_booking_sessions.sql`) |
| `observability-and-reliability` (consolidated) | `04-observability-email-and-offline-sync.md` | `2026-12-26-company-standards-wave-3` (`research/web-backend-data/2026-12-26-company-standards-wave-3/source.md`) |
| `email-and-notifications` (consolidated) | `04-observability-email-and-offline-sync.md` | `2026-12-26-company-standards-wave-3` (`research/web-backend-data/2026-12-26-company-standards-wave-3/source.md`) |
| `offline-sync-and-messaging` (consolidated) | `04-observability-email-and-offline-sync.md` | `2026-12-26-flagship-projects-expansion` (`research/web-backend-data/2026-12-26-flagship-projects-expansion/source.md`), `2026-12-26-flagship-projects-wave-2` (`research/web-backend-data/2026-12-26-flagship-projects-wave-2/source.md`) |
| `browser-qa-and-csp-testing` (consolidated) | `05-browser-qa-and-personal-lms.md` | `2026-12-26-flagship-projects-wave-2` (`research/web-backend-data/2026-12-26-flagship-projects-wave-2/concept.md`) (`source.md` (`research/web-backend-data/2026-12-26-flagship-projects-wave-2/source.md`)) |
| `personal-lms` (consolidated) | `05-browser-qa-and-personal-lms.md` | `2026-12-22-personal-lms` (`research/web-backend-data/2026-12-22-personal-lms/concept.md`) (`source.md` (`research/web-backend-data/2026-12-22-personal-lms/source.md`)) |

## Key source tiers and IDs

- **`2026-12-22-web-security-backend` (15 sources, 57 quotes):** `official-docs` (OWASP Session/Auth/Authorization/CSRF/CSP/API Top 10 2023/LLM Top 10 2025, Cloudflare Workers/Turnstile, Postgres RLS/timeouts, Stripe webhooks) + `internal-audit` (CrayonsCraft, arctech-web, LLM Wiki lessons).
- **`2026-12-26-company-standards-wave-3` (`w3m-*`, `w3o-*`, `w3e-*`):** `official-docs` (PostgreSQL 19, Neon, Prisma v7, Drizzle, Cloudflare Workers Logs, Gmail sender, Resend domains/DMARC/idempotency), `research` (Google SRE Book Ch. 6 & Workbook Ch. 5), `standard` (OWASP Logging), `practitioner` (Microservices.io transactional outbox).
- **`2026-12-26-flagship-projects-expansion` (`pay-*`, `sync-*`):** `official-docs` (Xendit QRIS, Midtrans webhooks, Stripe webhooks/idempotency, TigerBeetle two-phase transfers, PostgreSQL 19 locking/isolation, MDN PWA offline, Twilio WhatsApp Business), `standard` (Standard Webhooks v1.0.0).
- **`2026-12-26-flagship-projects-wave-2` (`w2q-*`, `w2qa-*`):** `official-docs` (PostgreSQL 19 `SELECT`, MDN `SubtleCrypto.verify`/`importKey`, GitHub HMAC-SHA256, Cloudflare Queues/Vitest, Playwright snapshots/best-practices, MDN CSP `style-src-attr` & `securitypolicyviolation`).
- **`2026-12-22-personal-lms` (20 sources, 50 quotes):** `official-docs` (`ts-fsrs`, `fsrs-scheduler`, Anki manual, Better-Auth, Drizzle, Neon, web.dev PWA), `primary-source` (Woźniak 1990 SM-2), `community-wiki` (`awesome-fsrs`, Obsidian SR plugin), `practitioner-blog` (12-table Postgres LMS schema, `dataScope`), `vendor-page` (AnkiWeb, Moodle, Canvas).

## Known gaps and caveats

- **Security:** OWASP ASVS 5.0 line-by-line audit, Australian Privacy Act, and EU GDPR statutes are out of scope; UU PDP Art. 50 / UU KUP 10-year tax retention enters via internal audit. Re-verify Better Auth (`admin.setUserPassword`) and Supabase JWT rotation after major SDK upgrades.
- **Database migrations:** `w3m-prisma-hotfix` covers drift/hotfixes/v7 CLI rather than a dedicated expand-and-contract page; those rules derive from PostgreSQL 19 `ALTER TABLE` and `CREATE INDEX`.
- **Payments & messaging:** Midtrans `core-api-qris-integration` returned 404 (QRIS rules rely on `pay-xendit-qris`). Meta `developers.facebook.com` blocked automated fetch and WhatsApp Node SDK doc returned 404. Saved MDN pages do not state constant-time execution guarantees for `SubtleCrypto.verify()` or document Cloudflare Workers `crypto.subtle.timingSafeEqual`.
- **Email & browser QA:** Resend webhook bounce/complaint suppression ingestion is a follow-up gap. Playwright `class-pageassertions` (`maxDiffPixelRatio`, `animations: 'disabled'`), `class-page` (`console`, `pageerror`), and `SecurityPolicyViolationEvent` field schemas were outside the 5 archived pages.
- **Personal LMS:** FSRS `~20-30%` fewer-reviews and 2020 PWA engagement figures are directional. Open questions: per-card scheduler state vs recompute from review logs; Obsidian import in v1 or deferred.

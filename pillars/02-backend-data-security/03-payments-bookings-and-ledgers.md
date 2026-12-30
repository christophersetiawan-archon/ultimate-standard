# 03. Payments, Bookings & Append-Only Ledgers

Merged from `payments-and-ledgers` (`2026-12-26-flagship-projects-expansion`, `pay-*` keys) and `booking-and-reservations`. Cross-check webhook security baseline in [01-security-auth-and-edge.md](01-security-auth-and-edge.md).

## 1. Indonesian QRIS operational rules

- **Xendit QRIS MPM (`pay-xendit-qris`):** Issue dynamic order-bound QRIS codes (IDR `1` to `10,000,000`, up to `48`-hour expiry, T+1 settlement).
- **Deactivation:** Deactivate or expire unused QR codes immediately on payment completion or cancellation to prevent double-billing disputes.
- **No static reuse:** Never reuse static QRIS codes across concurrent orders without unique reconciliation references or immediate deactivation of expired codes.
- **Dispute retention:** Customers can initiate QR disputes within `90` days. Retain invoices, receipts, fulfillment proofs, and raw webhook logs for at least `120` days (`90`-day window plus `30`-day resubmission buffer).
- **Asymmetric issuer refunds:** Check issuer refund matrices before offering automated partial or immediate QRIS refunds (e.g., GoPay disallows partial QRIS refunds; CIMB disallows full refunds within `24` hours). Route unsupported cases to audited manual bank transfers.

## 2. PSP webhook verification and ingestion

1. **Raw bytes first:** Read unparsed raw request bytes before JSON decoding (`pay-stripe-webhooks`). Never parse and re-serialize JSON before computing signature hashes.
2. **Constant-time signature check:** Never use `===` or `==` (`pay-standard-webhooks-spec`).
   - Midtrans formula: `SHA512(order_id+status_code+gross_amount+SignatureSecretKey)` (`pay-midtrans-notifications`).
   - Verify `webhook-timestamp` replay tolerance window (`pay-standard-webhooks-spec`).
   - Keep **TLS 1.2 enabled** on public Midtrans webhook receiver endpoints; Midtrans supports up to TLS 1.2 (never force TLS 1.3-only) (`pay-midtrans-notifications`).
3. **Idempotent inbox:** Persist verified events with a unique constraint on `(provider, event_id)` so retries are no-ops (`pay-standard-webhooks-spec`).
4. **Fast acknowledge:** Return `2xx` (`200 OK`) immediately before slow fulfillment, GL posting, or PDF generation (`pay-stripe-webhooks`).
5. **Out-of-order protection:** Guard payment state machines against regressions (e.g., `settlement` reverting to `pending`) and reconcile via provider GET Status API (`GET /v2/{order_id}/status`) (`pay-midtrans-notifications`).
6. **Backend authority:** Release goods or mark orders paid only after verified backend PSP notification or authoritative status pull, never from client-side screenshots or redirect query parameters.

## 3. Two-phase append-only AR and payment journal

Mirror TigerBeetle's two-phase transfer pattern (`pay-tigerbeetle-two-phase`) inside PostgreSQL:

- Record open payment intents or invoices as `pending` rows linking receivable and clearing accounts.
- Never `UPDATE` or `DELETE` posted payment or journal rows. Record settlements, voids, expiries, and refunds as immutable new rows referencing `pending_transfer_id`.
- Enforce terminal-once database constraints so a pending transfer can only transition once to posted or voided (never posted twice or posted after void/expiry).
- Support partial transfers by posting only the settled amount and leaving or restoring the residual balance as open AR.

## 4. Dated booking and reservation engine

### Schema separation and DB invariants

Split templates from bookable occurrences and individual reservations:

- `workshops` holds catalog metadata (title, price, duration, recurring template slots, image, store scope).
- `workshop_sessions` holds dated occurrences (`id`, `workshop_id`, `store_id`, `starts_at`, `ends_at` as `TIMESTAMPTZ`, `label`, `capacity`, `held_seats`, `confirmed_seats`, `status`). Format display timestamps with explicit timezone (e.g., `Asia/Jakarta` / WIB).
- `workshop_bookings` holds customer allocations (`id`, `workshop_id`, `session_id`, `order_id`, `customer_id`, `participant_name`, `participant_phone`, `session_date`, `seats`, `status`, `notes`, `hold_expires_at`, `checked_in_at`, `checked_in_by_user_id`, `cancelled_at`, `cancel_reason`, `rescheduled_from_session_id`).
- Enforce a unique index on `(parent_id, starts_at)` (e.g., `(workshop_id, starts_at)`) so recurring session generators stay idempotent.
- Enable and force RLS (`ENABLE` and `FORCE ROW LEVEL SECURITY`) with least-privilege runtime grants on both session and booking tables.
- Enforce PostgreSQL invariants:

```sql
CHECK (capacity > 0)
CHECK (held_seats >= 0 AND confirmed_seats >= 0)
CHECK (held_seats + confirmed_seats <= capacity)
CHECK (ends_at > starts_at)
CHECK (status IN ('reserved', 'confirmed', 'attended', 'cancelled', 'expired'))
```

### Deadlock-free locking

1. Sort requested session IDs lexicographically using binary code units (`COLLATE "C"`).
2. Lock all affected rows in one query before checking remaining seats or mutating counters:
   ```sql
   SELECT ... FROM sessions WHERE id = ANY($1) ORDER BY id COLLATE "C" ASC FOR UPDATE;
   ```
3. Verify `status = 'open'`, `starts_at > NOW() + interval '30 minutes'`, and `capacity - held_seats - confirmed_seats >= seats`.
4. Increment `held_seats`, insert the parent `orders` row, then insert `workshop_bookings` rows with `status = 'reserved'` and `hold_expires_at` in the same transaction.
5. For reschedules, lock both source and target session rows in ascending `COLLATE "C"` order before shifting counts.

### State machine

| From | Event | To | Counter delta |
| --- | --- | --- | --- |
| none | Checkout | `reserved` | `held_seats += seats` |
| `reserved` | Proof approved or paid webhook | `confirmed` | `held_seats -= seats`, `confirmed_seats += seats` |
| `reserved` | Hold TTL elapsed | `expired` | `held_seats -= seats` |
| `reserved` | Order void or staff cancel | `cancelled` | `held_seats -= seats` |
| `expired` | Late payment (seats still free) | `confirmed` | `confirmed_seats += seats` |
| `confirmed` | Staff check-in | `attended` | unchanged |
| `attended` | Staff undo check-in | `confirmed` | unchanged |
| `confirmed` | Order void or staff cancel | `cancelled` | `confirmed_seats -= seats` |

- Treat confirmation, cancellation, and expiration as idempotent transitions that read the locked status and apply only the missing delta.
- If a late payment arrives for an `expired` booking and remaining capacity is insufficient, throw `WORKSHOP_CAPACITY_EXCEEDED` so staff can refund or reschedule instead of overbooking.
- Never allow non-checked-in or cancelled bookings to toggle straight into `attended` without verifying `confirmed` status.

### Hold TTL alignment and expiry sweeps

- **Manual Bank Transfer (Rp `0` gateway fee):** hold `2` hours, clamped to `starts_at - 30 minutes`. Require private R2/S3 receipt upload and manual staff verification.
- **Dynamic QRIS (Midtrans / Xendit):** hold `15` to `30` minutes, matching gateway expiry, clamped to `starts_at - 30 minutes`.
- **Virtual Account:** never set VA expiry past `starts_at - 30 minutes`.
- **Hybrid expiry:** reclaim expired holds lazily on checkout and availability reads, plus `FOR UPDATE SKIP LOCKED` sweep batches (never `OFFSET` pagination or unlocked table scans).

### Server pricing, staff alerts, roster check-in, and `.ics` invites

- Recompute prices, add-on kit fees, and session eligibility strictly on the server from DB records. Persist customer notes (allergies, participant age, accessibility, group requests) alongside the booking row and include them in staff alerts.
- Dispatch structured staff alerts (Telegram or email outbox) for new bookings (with hold expiry), payment proof uploads, and group/school RFQs containing workshop title, local WIB date/time, seat count, customer phone/WA link, and special notes. Log structured errors if alert secrets are unconfigured in production.
- Provide an Admin Hub roster view with per-session occupancy (`confirmed / held / available / capacity`), 1-click recurring session generation (`4` weeks ahead, idempotent on `(workshop_id, starts_at)`), check-in toggle, reschedule, and cancel actions with staff audit logging.
- Format Phase 2 `.ics` calendar invites per RFC 5545: `\r\n` CRLF line endings, `75`-octet line folding, explicit `TZID` (e.g., `Asia/Jakarta`) or UTC `Z` timestamps, stable `UID`, `METHOD:PUBLISH` for confirmations, and `METHOD:CANCEL` with incremented `SEQUENCE` for cancellations.

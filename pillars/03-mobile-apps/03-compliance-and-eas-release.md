# Privacy Compliance, Store Review & EAS Release SOP

Engineering compliance checklist (not legal or tax advice), `gym-booking` schema delta DDL, store review readiness, and EAS CI/CD release/rollback SOP. Reconciled `2026-12-29`.

## 1. Regulated Health-Data Compliance

Treat any gym/fitness app collecting injury notes, clearances, or wearable metrics as **regulated health software**:

- **Australia:** OAIC health service provider rules apply regardless of the `<$3M AUD` small business turnover exemption. Publish AU APP 1.7-1.9 ADM disclosures (eff. Dec 10, 2026) when automated logic materially impacts rights/access. Plan defaults for AU *Children's Online Privacy Code 2026* (enforceable Dec 10, 2027) if under-18s register.
- **EU / UK:** GDPR Art. 9 explicit consent, Art. 17 erasure, Art. 33 breach notice. Pin Neon region `eu-central-1` with Workers Regional Services `eu`.
- **US:** FTC HBNR, WA MHMDA (`RCW 19.373`), NV SB 370. Never geofence gyms/health facilities for tracking, ads, or inferred health profiling.
- **Indonesia:** UU PDP (`UU No. 27/2022`) Art. 4(2) *data pribadi spesifik*.
- **Region pinning:** `ap-southeast-2` (AU), `eu-central-1` (EU), `us-east-1` (US) with explicit regional pooler endpoints.

## 2. Append-Only `member_consents` DDL

```sql
CREATE TABLE member_consents (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id       uuid NOT NULL,
  user_id         uuid REFERENCES users(id) ON DELETE SET NULL,
  subject_hash    text NOT NULL,             -- salted HMAC-SHA256(user_id) for unlinkable audit
  purpose         text NOT NULL CHECK (purpose IN (
                    'booking_core','injury_notes','healthkit_sync',
                    'health_connect_sync','marketing_email','marketing_push',
                    'door_access','door_entry_biometrics'
                  )),
  lawful_basis    text NOT NULL,             -- 'contract' | 'explicit_consent' | 'consent' | 'legal_obligation'
  scope           jsonb NOT NULL DEFAULT '{}'::jsonb,
  policy_version  text NOT NULL,             -- e.g. 'privacy-v2026.12'
  status          text NOT NULL CHECK (status IN ('granted','revoked')),
  granted_at      timestamptz,
  revoked_at      timestamptz,
  source_surface  text NOT NULL CHECK (source_surface IN ('ios_app','android_app','web_portal','web_deletion_form','api_admin')),
  ip_hash         text,                      -- salted HMAC, never raw IP
  ua_hash         text,                      -- salted HMAC, never raw UA
  jurisdiction    text NOT NULL,             -- 'AU','DE','GB','US-WA','US-NV','US-CA','ID'
  created_at      timestamptz NOT NULL DEFAULT now()
);
-- Grant INSERT/SELECT only to runtime role (no UPDATE/DELETE); index latest state:
CREATE INDEX idx_member_consents_latest ON member_consents (tenant_id, user_id, purpose, created_at DESC);
```

- Default `OFF` for `injury_notes`, `healthkit_sync`, `health_connect_sync`, `marketing_email`, `marketing_push`, and `door_entry_biometrics`.
- Never bundle optional consents into Terms of Service or gate core class booking behind them.

## 3. Dual-Path Account Deletion (`POST /api/account/delete` + `/delete-account`)

Satisfies Apple Guideline `5.1.1(v)` and Google Play Account Deletion (`answer/13327111`):

1. **Pre-flight:** Display active Stripe/store subscriptions with one-tap "Cancel renewal & delete account".
2. **External revocations:** `POST https://appleid.apple.com/auth/revoke` (TN3194), Better Auth sessions/accounts, Stripe Customer PII detach/cancel, push tokens, smart-door grants, HealthKit/Health Connect sync flags.
3. **Hard-delete PII & sensitive rows:** Profiles, `injury_notes`, `wearable_samples_daily`, `wearable_connections`, `workout_logs`/`workout_sets`, `device_push_tokens`, and local SQLite/MMKV caches.
4. **Pseudonymize statutory ledgers (never delete):** Detach `payment_journal` + `credit_ledger` behind an opaque `anonymized_ledger_ref` (`7 yrs` AU ASIC / `5 yrs` ATO, `8-10 yrs` DE BEG IV, `6 yrs` UK HMRC). Retain non-PII execution receipt in `account_deletion_requests`.

## 4. `gym-booking` Mobile Schema Delta (8 New + 2 Extended Tables, Forced RLS)

All 26 tables apply `ENABLE` + `FORCE ROW LEVEL SECURITY` atomically inside their creation migration.

| Table | Change | Key Design / RLS | Retention / Deletion |
| --- | --- | --- | --- |
| `member_consents` | Extended (`PLAN.md` #18) | Append-only event log (`purpose`, `status`, `policy_version`, `ip_hash`); staff reads `injury_notes` only on active roster + `granted` | Unlink PII on erasure; audit receipt kept |
| `workout_logs` | Extended (`PLAN.md` #17) | Add `client_id` UUIDv7 PK, `updated_at`, `deleted_at` tombstone, `sync_version`; member R/W own | 90d tombstone GC; hard-delete on erasure |
| `workout_sets` | New | Client UUIDv7 PK, `weight_grams` int, `reps`, `rpe`, `deleted_at`, denormalized `member_id` for join-free RLS | 90d tombstone GC; hard-delete on erasure |
| `device_push_tokens` | New | Unique `(platform, token)`, `app_version`, `revoked_at`; member own + push worker reads active | Auto-revoke on `DeviceNotRegistered`/90d; hard-delete |
| `idempotency_keys` | New | PK `(user_id, route, key)`, SHA-256 `request_hash`, cached status/body, `expires_at` | 24h-72h batched Cron TTL purge |
| `wearable_connections` | New | `provider`, `status`, encrypted HC `changes_token` (30d refresh), `granted_scopes`; member-only | Clear token on revoke; hard-delete on purge/erasure |
| `wearable_samples_daily` | New | Daily summaries only (`local_date`, `studio_tz`, `dedup_key`); **zero coach RLS read** | One-tap purge + hard-delete on erasure |
| `door_access_grants` | New | State (`pending\|active\|suspended\|revoked`), encrypted TOTP seed / vendor ref | Revoke immediately on unpaid/expired/erasure |
| `door_access_events` | New | `provider_event_id` unique, `decision`, `deny_reason`; staff reads per `studio_id` | 12-24 mo WHS log; null `user_id` on erasure |
| `account_deletion_requests` | New | `user_id_hash`, `anonymized_ledger_ref`, `apple_token_revoked_at`, `status`; compliance role only | Non-PII execution receipt retained |

## 5. Store Review Readiness Checklist

- **Apple `PrivacyInfo.xcprivacy`:** Declare required-reason API codes (`CA92.1`, `C617.1`/`DDA9.1`, `35F9.1`, `E174.1`/`85F4.1`) and `ITSAppUsesNonExemptEncryption: false`.
- **Canonical data map:** Sync one Drizzle-to-store data map with Apple Nutrition Labels, Google Data Safety, Health Apps Declaration, and Privacy Policy on every release PR.
- **Review notes (`3.1.3(e)`):** Document physical studio fulfillment, physical address, Apple Pay merchant ID, check-in QR flow, and non-2FA demo credentials.
- **Platform SDK targets:** Xcode 26 / iOS 26 SDK (mandatory since Apr 28, 2026), Android API 36 (mandatory since Aug 31, 2026), and 16 KB page-size alignment for 64-bit `.so` libs before **Feb 1, 2027**.
- **CI auth & Play account:** App Store Connect API Key (`.p8` + Key ID + Issuer ID), Play Console service account JSON, Play App Signing + encrypted backup of upload keystore, and an **Organization** Play account (D-U-N-S) to bypass the 12-tester / 14-day closed-test gate.
- **Observability:** Auto-upload JS source maps, dSYMs, and ProGuard/R8 mappings to Sentry (`@sentry/react-native/expo`), targeting `>= 99.5%` crash-free sessions (inside Play Vitals `1.09%` crash / `0.47%` ANR thresholds).

## 6. EAS CI/CD Release & Emergency Rollback SOP

### Normal Release (Windows Host -> EAS)

1. **Pre-flight (local / GHA Linux, ~5 min):** Typecheck, lint, tests, `npx expo-doctor`, verify `"runtimeVersion": { "policy": "fingerprint" }`, `targetSdk 36`, 16 KB `.so` check, `PrivacyInfo.xcprivacy`, `ITSAppUsesNonExemptEncryption: false`.
2. **Build & auto-ship `preview` (~15-25 min):** `eas build --profile preview --platform all --auto-submit` -> TestFlight Internal + Play Internal Testing + Sentry symbols.
3. **Physical device smoke (~15 min):** Fresh install + upgrade from prior store binary, login, core flows, Dynamic Type AX5 / `200%`, VoiceOver/TalkBack, Release cold start.
4. **Approval gate (~5 min):** Non-2FA demo creds, 6.9-in screenshots, Data Safety / Health Apps / Deletion URL verified.
5. **Production build & submit (~20-30 min, approval required):** Apple **7-day Phased Release** (`1%->100%`) / Play **Staged Rollout** (`5%->20%->50%->100%`). Use canary OTAs (`--rollout-percentage=10`) for JS-only fixes. Hold if crash-free drops below `99.5%`.

### Emergency Rollback

- **Bad OTA canary (< 5 min):** `eas update:revert-update-rollout`
- **Bad OTA at 100% (< 5 min):** `eas update:republish --branch production` (last known-good group) or `eas update:roll-back-to-embedded --branch production --force-end-active-rollout`.
- **Bad native binary (< 10 min halt):** Apple: pause Phased Release (up to 30 days) + Expedited Review if critical. Play: halt rollout (no rollback button; fix forward with higher `versionCode`). Gate broken APIs with `HTTP 426` (`X-App-Version`) only after the patched binary is live in-store.

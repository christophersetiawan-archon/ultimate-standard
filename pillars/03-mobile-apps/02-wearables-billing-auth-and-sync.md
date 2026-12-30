# Wearables, Store Billing, Auth, Offline Sync & Access

Implementation seams for health bridges, dual-rail monetization, Better Auth security, local-first sync, push notifications, Wallet passes, and smart doors. Reconciled `2026-12-29`.

## 1. Wearables & OS Health Bridges

### Phase 1 Direct Bridges

- **iOS:** `@kingstinct/react-native-healthkit` (Nitro modules). Register `HKObserverQuery` at app launch, call `completionHandler()` inside `try/finally`, persist `HKQueryAnchor`, and defer reads until `isProtectedDataAvailable` / `UIApplicationProtectedDataDidBecomeAvailable`.
- **Android:** `react-native-health-connect` v4+ (`minSdkVersion: 26`). Request separate `getChangesToken()` cursors per record type, refresh before **30-day expiry** (timestamp fallback on `ChangesTokenExpiredException`), and store HC `record.id` locally to reconcile ID-only `DeletionChange` payloads.
- **Data normalization:** Store `TIMESTAMPTZ` (UTC) + `source_zone_offset` + `iana_timezone` + SI units (`seconds`, `meters`, `kcal`, `bpm`). Enforce `UNIQUE (user_id, source, external_id)` with overlap priority: native watch > direct app > aggregator.
- **Paid aggregators:** Defer Junction ($300/mo) and Terra ($499/mo) until multi-brand cloud wearable demand justifies fixed burn. Verify cloud webhooks on Workers via raw-body HMAC-SHA256 (`Svix` for Junction, `x-oura-signature`, `X-WHOOP-Signature`), respond `200` fast, and treat `401` on Oura/WHOOP as revoked.
- **Deprecated APIs (banned):** Fitbit Web API (`410 Gone` since Nov 2, 2026) and Google Fit APIs (sunset end of 2026).

### `HealthBridge` Interface (`packages/domain/src/health-bridge.ts`)

- `isAvailable(): Promise<boolean>`
- `requestConsentAndPermissions(scopes): Promise<{ outcome: 'requested' | 'unavailable' | 'denied_known' }>` *(never returns `'granted'` for iOS reads)*
- `syncChangesSince(cursor): Promise<{ samples: DailySummarySample[]; nextCursor: string | null }>`
- `disconnectAndPurge(): Promise<void>`
- Platform adapters: `health.ios.ts`, `health.android.ts`, `health.web.ts` (noop).

## 2. Store Billing Rail Split (2026 Verified)

| Surface / SKU | Rail | Fee | Key Rule |
| --- | --- | --- | --- |
| Physical gym memberships, class packs, drop-ins, in-person PT, merch | **Stripe PaymentSheet + Apple Pay / Google Pay** (`@stripe/stripe-react-native`, Dev Build) | 0% store fee | Apple `3.1.3(e)`, Play `answer/9858738` |
| Real-time 1:1 virtual PT | External Stripe allowed | 0% store fee | Apple `3.1.3(d)` |
| v2 Digital SKUs (on-demand video, AI plans, async coaching, live virtual group classes, premium analytics) | **StoreKit 2 / Play Billing** (or RevenueCat) | 15% tier (Apple Small Business `<$1M/yr` + Google 15% tier) | Separate `digital_credits` ledger; Restore Purchases (`3.1.1`) |

- Unify webhook settlement into immutable `payment_journal` + `credit_ledger` + materialized `entitlements` keyed idempotently on `(provider, event_id)`.
- Keep US/EU/JP/AU digital link-outs and alt-billing behind dynamic server-side storefront flags (SCOTUS No. 25-1311 & AU `[2026] FCA 1552` active).
- Never create mixed physical + digital carts or cross-redeemable credit pools.

## 3. Better Auth & Session Security

- **Pin lockstep versions:** `better-auth`, `@better-auth/expo`, and `@better-auth/passkey` `>= 1.7.16` (or `>= 1.8.0-beta.5`) to remediate `GHSA-4wq4-2ppv-q3hg` (CVSS 9.1) and `GHSA-gv75-j3v8-3crm`. Rotate `BETTER_AUTH_SECRET` if an older `expo()` plugin was exposed publicly.
- **Workers config:** `nodejs_compat`, Neon HTTP serverless driver, `advanced.ipAddress.ipAddressHeaders: ["cf-connecting-ip"]`, and exact non-wildcard `trustedOrigins` (e.g. `["kineta://", "https://..."]`). Smoke-test `POST /api/auth/*` on `wrangler dev` for `expo-origin` immutable `Request` header handling.
- **Token storage:** Compact opaque session cookies (`< 2048 B`) in `expo-secure-store` using `*ThisDeviceOnly` (`WHEN_UNLOCKED_THIS_DEVICE_ONLY` for staff; `AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY` only if background reads are required). Never use `AsyncStorage`, plaintext MMKV, or deprecated `androidx.security:security-crypto`.
- **Biometric unlock:** Gate staff/sensitive unlocks cryptographically via `requireAuthentication: true` (`CryptoObject` / `SecAccessControl`), `2-5 min` foreground re-lock, and key-invalidation fallback. Do not rely on boolean `authenticateAsync()` (`MASTG-TEST-0327`).
- **OAuth & Deep Links:** RFC 8252 system browser (`expo-web-browser` `openAuthSessionAsync`) with PKCE `S256`, `state`, and `nonce`. Serve extensionless HTTPS AASA (`applinks` + `webcredentials`, `application/json`, no redirects, `< 128 KB`) and `assetlinks.json` containing Play App Signing SHA-256 + upload/debug keys (`handle_all_urls` + `get_login_creds`).
- **Sign in with Apple:** Required alongside third-party social login (Guideline 4.8, `appBundleIdentifier` set); revoke via `POST https://appleid.apple.com/auth/revoke` on account deletion (TN3194).
- **RBAC & Rate Limits:** Query authoritative `users.role` from Neon Postgres on every staff/mutating endpoint. Key authenticated rate limits by `session.user.id`, not shared gym Wi-Fi IP.
- **TLS:** TLS 1.2+, **no** Cloudflare Universal/Advanced/custom-hostname SSL pinning.

## 4. Offline-First Sync & Real-Time Tiering

- **Lane A (Contended: bookings, holds, credits, waitlist):** Online-only, server-authoritative `COLLATE "C" FOR UPDATE` + `bookings_active_station_uidx`. Optimistic preview with instant rollback on `409`. Never queued offline.
- **Lane B (Non-contended: workouts, sets/reps, PRs, check-in scan queue, daily wearable summaries):**
  - **Tier 1 default ($0 sync infra, preserves Neon scale-to-zero):** TanStack Query v5 (`gcTime >= maxAge`, e.g. `24 h`) + **MMKV v4** (`createMMKV()`, AES-128 key `<= 16 B` in `expo-secure-store`) + **`expo-sqlite` WAL + SQLCipher** outbox. Run `PRAGMA key` strictly **before** `PRAGMA journal_mode = WAL;` and assert `PRAGMA cipher_version;` at startup in non-Go builds.
  - **Tier 2 (upgrade when needed):** **PowerSync** (Apache 2.0, Cloud Pro $49/mo) when offline relational queries outweigh always-on Neon compute cost.
- **Flush rules:** Write domain row and `outbox` row inside the same SQLite transaction with a client UUIDv4/v7 `Idempotency-Key`. Bind `onlineManager` to `Boolean(state.isConnected)` and `focusManager` to `AppState === 'active'`. Flush with single-flight token refresh, `user_id` scoping, **Full Jitter** exponential backoff, and UUIDv7 child-row merge + `deleted_at` tombstones. Stop retrying terminal `4xx` (`400`/`403`/`409`/`422`) and surface review UI.
- **Real-time transport:** Start with **ETag (`304`) foreground polling** + push. Escalate to SSE (`expo/fetch` + `: ping\n\n`) for unidirectional boards, or **Durable Objects WebSocket Hibernation** (20:1 inbound msg billing, $0 idle GB-s, `setWebSocketAutoResponse("ping", "pong")`) for high-fan-out bidirectional rooms.

## 5. Phased Push, Wallet Passes & Smart Doors

1. **Phase 1 ($0 infra):**
   - `notification_outbox` -> provider adapter (`expo` | `apns` | `fcm`), chunked `<= 100` Expo msgs (`< 600/s`), receipts polled `15 min-24 h`, prune `DeviceNotRegistered` / `UNREGISTERED`.
   - Separate transactional vs marketing Android Notification Channels; contextual `POST_NOTIFICATIONS` / iOS `.provisional` prompts; PII-free lock-screen payloads; route cold-start taps via `useLastNotificationResponse()`.
   - Rotating **30-60 s HMAC/TOTP QR** (`±1` skew) with `useFocusEffect` brightness boost (`expo-brightness`, restore on blur) + debounced `react-native-vision-camera` v4 kiosk.
2. **Phase 2 (Wallets):**
   - **Google Wallet:** Generic/EventTicket with RFC 6238 `rotatingBarcode`, signed via Workers Web Crypto RS256 JWT, `<= 3` `TEXT_AND_NOTIFY`/24h, revoke via `state: "EXPIRED"`.
   - **Apple Wallet (`.pkpass`):** Isolated Node signer (`node-forge >= 1.4.4`, mitigating CVE-2025-66031 & CVE-2026-85393) or verified pure Web Crypto signer; return `304 Not Modified` on `If-Modified-Since`; send APNs pushes via **Pass Type ID cert mTLS** (never `.p8`); alert 30 days before 1-year cert expiry (WWDR G4 exp. Dec 10, 2030). Static barcode = desk check-in only, not unattended 24/7 doors.
3. **Phase 3 (Smart Doors):**
   - `door_access_grants` state machine -> Kisi (~$99/mo+, 1,000 rights/Reader Pro 2 Edge Cache), Brivo ACS6000 (250k cache), or Salto KS/Homelok (native Wallet badges, quote-only). Use Seam only for multi-site heterogeneity (omits Kisi).
   - Size offline controller cache above peak active members. Mechanical/fail-safe NFPA 101 / IBC egress stays completely outside software.

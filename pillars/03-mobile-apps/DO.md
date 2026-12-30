# Mobile Apps Mandatory Rules (`DO` Delta)

Mobile-specific delta over [../../core/DO.md](../../core/DO.md). Hard bans in [../../core/DONT.md](../../core/DONT.md) and [DONT.md](DONT.md) always override this file. Baseline reconciled `2026-12-29` (Apple HIG `ref05` integrated `2026-12-30`).

## 1. Framework & Monorepo

- Default to **Expo SDK 58 (React Native 0.88, React 19.3, New Architecture)** with Continuous Native Generation (`npx expo prebuild`) and Config Plugins; treat `ios/` and `android/` as generated artifacts.
- Mandate **`expo-dev-client` development builds** from Day 1 for Stripe PaymentSheet, HealthKit/Health Connect, Wallet, BLE/NFC, passkeys, or `requireAuthentication: true`.
- Isolate pure zero-DOM, zero-Node-`fs`, zero-Drizzle contracts in `packages/domain/` (Zod v4, error codes, state machines) inside a `pnpm` + Turborepo v2 (`tasks`) monorepo; configure `nodeLinker` in `pnpm-workspace.yaml` (not `.npmrc`).
- Keep `apps/mobile/metro.config.js` as bare `getDefaultConfig(__dirname)` on Expo SDK 52+.
- Render dense interactive 2.5D floor plans/spot pickers on GPU canvases (`react-native-skia` v3 Graphite/Dawn + Reanimated 4 + `react-native-worklets`); keep `react-native-svg` for static icons/badges.
- Benchmark EAS build/MAU spend quarterly and keep CNG CI portable to Codemagic M4 PAYG or Xcode Cloud (25 free hrs/mo).

## 2. Apple HIG, Accessibility & Mobile UX (`ref05`)

- Size every interactive control hit region to at least **`44x44 pt`** on iOS/iPadOS (`48x48 dp` Android, `60x60 pt` visionOS) with `>= 8 pt/dp` gap, expanding small icons via padding or `hitSlop`.
- Set iOS/iPadOS default body text to **`17 pt`** with a hard floor of **`11 pt`** (`13 pt`/`10 pt` macOS, `16 pt`/`12 pt` watchOS, `17 pt`/`12 pt` visionOS, `29 pt`/`23 pt` tvOS).
- Support **Dynamic Type** up to AX5 (Android `200%` font scaling) so enlarged text reflows without clipping or horizontal overflow.
- Keep all readable text and interactive controls inside **safe area insets** (`<SafeAreaProvider>`, `safeAreaLayoutGuide`, `targetSdk 36` edge-to-edge) to clear Dynamic Island, notches, rounded corners, and home indicators.
- Use **tab bars strictly for top-level section navigation** (`4-5` max labeled tabs) while **preserving navigation stack state per tab**; put view actions in toolbars. Adapt wide screens from compact tab bar to a leading sidebar (max two hierarchy levels).
- Request sensitive permissions (camera, photos, location, contacts, health, notifications) **just-in-time** when the user invokes the feature, backed by a clear purpose string explaining the benefit and a graceful denial state.
- Pair every **haptic event** with a direct user action using standard system meanings (success, failure, boundary) with visual/audio fallbacks for non-haptic devices.
- Reserve **Liquid Glass** translucent floating chrome strictly for navigation and control layers (tab bars, sidebars, toolbars, sheets, popovers) and adapt cleanly to Reduce Transparency and Increase Contrast.
- Provide descriptive `accessibilityLabel` values, semantic traits (`button`, `switch`, `header`), and hide decorative imagery from VoiceOver/TalkBack.
- Respect **`Reduce Motion`** (`isReduceMotionEnabled()`) by replacing x/y/z spatial transitions, zooms, and heavy blurs with simple fades and tighter springs.
- Isolate modals and sheets (`presentation: 'formSheet'`, custom in-sheet header) to one focused task with explicit `Cancel`/`Close` or `Done` controls, and use `react-native-keyboard-controller` inside sheets.
- Apply `fontVariant: ['tabular-nums']` to every timer, price, count, and date (paired on Android with a `tnum`-verified bundled font or monospace fallback).
- Pair interactive 2.5D floor plans with a synchronized accessible **List View fallback** exposing zone-grouped `role="button"` rows, `accessibilityState`, `accessibilityHint`, and assertive live-region announcements for hold/conflict warnings.
- Use **FlashList v2** + `expo-image` (`cachePolicy="disk"`, `allowDownscaling={true}`, `recyclingKey={item.id}`, WebP/AVIF) and set `android:enableOnBackInvokedCallback="true"`.
- Profile physical **Release** builds targeting cold `< 2.0 s`, warm `< 1.0 s`, hot `< 0.5 s`, `< 5%` slow frames, `0%` frozen frames, and `< 100 MB` compressed download.

## 3. Wearables & OS Health

- Launch Phase 1 with direct OS bridges only (`@kingstinct/react-native-healthkit` on Nitro + `react-native-health-connect` v4+, `minSdkVersion: 26`); defer paid aggregators (Junction $300/mo, Terra $499/mo) until multi-brand cloud demand justifies fixed burn.
- Treat HealthKit read authorization as **unknown**: display neutral empty states (*"No recent samples found. Check Apple Health sharing settings."*), never "permission denied".
- Register `HKObserverQuery` at launch, invoke `completionHandler()` inside `try/finally`, persist `HKQueryAnchor`, and defer reads until `isProtectedDataAvailable` / `UIApplicationProtectedDataDidBecomeAvailable`.
- Request separate Health Connect `getChangesToken()` cursors per record type, refresh before **30-day expiry** (with timestamp fallback on `ChangesTokenExpiredException`), and persist HC `record.id` locally for ID-only `DeletionChange` reconciliation.
- Normalize timestamps to `TIMESTAMPTZ` (UTC) + `source_zone_offset` + `iana_timezone` + SI units (`seconds`, `meters`, `kcal`, `bpm`), enforcing `UNIQUE (user_id, source, external_id)` plus overlap-priority dedup (native watch > direct app > aggregator).
- Verify cloud wearable webhooks on Workers via raw-body HMAC-SHA256 (`Svix` for Junction, `x-oura-signature`, `X-WHOOP-Signature`), respond `200` fast, and treat `401` on Oura/WHOOP as revoked.

## 4. Store Billing & Monetization

- Use **Stripe PaymentSheet + Apple Pay / Google Pay** (`@stripe/stripe-react-native`) exclusively for physical goods and offline services (memberships, class packs, drop-ins, in-person PT, merch) under Apple `3.1.3(e)` and Google Play `answer/9858738` (0% store fee).
- Enroll in **Apple Small Business Program (`<$1M/yr`)** and **Google's 15% tier** before shipping v2 digital SKUs (on-demand video, AI coaching, async plans, live virtual group classes) via StoreKit 2 / Play Billing (or RevenueCat).
- Separate `physical_credits` (Stripe) and `digital_credits` (IAP) ledgers and checkouts, unifying webhook settlement into immutable `payment_journal` + `credit_ledger` + materialized `entitlements` keyed idempotently on `(provider, event_id)`.
- Expose a working **Restore Purchases** control on v2 digital paywalls (`3.1.1`); restore physical memberships via Better Auth login.
- Gate regional digital link-outs (US storefront, EU Unified Business Terms, JP MSCA, AU post-remedy) dynamically via server-side storefront config flags.

## 5. Mobile Auth & Session Security

- Pin lockstep **`better-auth`, `@better-auth/expo`, and `@better-auth/passkey` `>= 1.7.16`** (or `>= 1.8.0-beta.5`) to remediate `GHSA-4wq4-2ppv-q3hg` (CVSS 9.1) and `GHSA-gv75-j3v8-3crm`; rotate `BETTER_AUTH_SECRET` if an older `expo()` plugin was publicly deployed.
- Configure Workers Better Auth with `nodejs_compat`, Neon HTTP serverless driver, `advanced.ipAddress.ipAddressHeaders: ["cf-connecting-ip"]`, and exact non-wildcard `trustedOrigins`.
- Smoke-test `POST /api/auth/*` on `wrangler dev` / staging Workers for `@better-auth/expo` `expo-origin` immutable `Request` header compatibility.
- Store compact opaque session cookies (`< 2048 B`) in `expo-secure-store` with `*ThisDeviceOnly` (`WHEN_UNLOCKED_THIS_DEVICE_ONLY` for staff; `AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY` only for background reads).
- Gate sensitive/staff biometric unlocks cryptographically via `expo-secure-store` `requireAuthentication: true` (`CryptoObject` / `SecAccessControl`) with `2-5 min` foreground re-lock and key-invalidation fallback.
- Use RFC 8252 system-browser OAuth (`expo-web-browser` `openAuthSessionAsync`) with PKCE `S256`, `state`, and `nonce`, plus extensionless HTTPS AASA (`applinks` + `webcredentials`, `application/json`, no redirects, `< 128 KB`) and `assetlinks.json` (Play App Signing SHA-256 + upload/debug keys).
- Ship **Sign in with Apple** (`appBundleIdentifier` set) whenever offering third-party social login (Guideline 4.8) and revoke via `POST https://appleid.apple.com/auth/revoke` on deletion (TN3194).
- Enforce authoritative `users.role` checks from Neon Postgres on every mutating/staff endpoint and key authenticated rate limits by `session.user.id`.

## 6. Offline-First Sync, Push, Wallet & Doors

- Keep contended resources (spot bookings, hold claims, credit spend, waitlist joins) **online-only and server-authoritative** (`FOR UPDATE` + `COLLATE "C"` + `bookings_active_station_uidx`); roll back optimistic previews on `409`.
- Write non-contended offline mutations (workouts, sets/reps, PRs, check-in scans) and their `outbox` row inside the same `expo-sqlite` transaction (WAL + SQLCipher) with a client UUIDv4/v7 `Idempotency-Key`.
- Run `PRAGMA key` strictly **before** `PRAGMA journal_mode = WAL;` and assert `PRAGMA cipher_version;` at startup in non-Go builds; keep MMKV v4 (`createMMKV()`) AES-128 keys `<= 16 B` in `expo-secure-store`.
- Set TanStack Query v5 `gcTime >= maxAge` (e.g. `24 h`) for bounded non-secret MMKV v4 caches; bind `onlineManager` to `Boolean(state.isConnected)` and `focusManager` to `AppState === 'active'`.
- Flush outbox rows with single-flight token refresh, `user_id` scoping, **Full Jitter** exponential backoff, and child-row/field-level merge (UUIDv7 + `deleted_at` tombstones); stop retrying terminal `4xx` (`400`/`403`/`409`/`422`).
- Start real-time with **ETag (`304`) foreground polling** + push; escalate to SSE (`expo/fetch` + `: ping\n\n`) or **Durable Objects WebSocket Hibernation** (`setWebSocketAutoResponse("ping", "pong")`) only when needed.
- Drain pushes from `notification_outbox` via provider adapter (`expo` | `apns` | `fcm`), chunking Expo to `<= 100` msgs (`< 600/s`), polling receipts `15 min-24 h`, pruning `DeviceNotRegistered`, and keeping lock-screen payloads PII-free.
- Use **rotating 30-60 s HMAC/TOTP QR codes** (`±1` skew) with `useFocusEffect` brightness boost; debounce `onCodeScanned` on `react-native-vision-camera` v4 kiosks.
- Sign Google Wallet RS256 JWTs on Workers Web Crypto (`rotatingBarcode`, `<= 3` `TEXT_AND_NOTIFY`/24h, revoke `state: "EXPIRED"`). Isolate Apple `.pkpass` signing behind Node `node-forge >= 1.4.4` (or verified Web Crypto), return `304` on `If-Modified-Since`, push via **Pass Type ID cert mTLS** (never `.p8`), and alert 30 days before yearly cert expiry (WWDR G4 exp. Dec 10, 2030).
- Drive smart doors via `door_access_grants` state machine; keep NFPA 101 / IBC mechanical egress independent of software.

## 7. Privacy, Compliance & EAS Release

- Treat injury notes, clearances, and wearable metrics as **regulated health data** across AU (OAIC regardless of `<$3M` turnover), EU/UK (GDPR Art. 9), US (FTC HBNR, WA MHMDA, NV SB 370), and ID (UU PDP Art. 4(2)).
- Pin Neon regions per tenant jurisdiction (`ap-southeast-2`, `eu-central-1` + Workers Regional Services `eu`, `us-east-1`) and store unbundled, default-`OFF`, append-only rows in `member_consents` with salted HMAC `ip_hash`/`ua_hash`.
- Ship `PrivacyInfo.xcprivacy` required-reason API codes (`CA92.1`, `C617.1`/`DDA9.1`, `35F9.1`, `E174.1`/`85F4.1`) and dual-entry account deletion (in-app + public `/delete-account` URL) that revokes external tokens, hard-deletes PII/health rows, and **pseudonymizes** statutory ledgers (`7 yrs` AU ASIC / `5 yrs` ATO, `8-10 yrs` DE BEG IV, `6 yrs` UK HMRC).
- Run EAS Build/Submit/Update (`development`, `preview`, `production`) + GHA Linux for JS tests, `"runtimeVersion": { "policy": "fingerprint" }`, remote build auto-increment, **Xcode 26 / iOS 26 SDK**, **Android API 36**, and **16 KB page-size alignment** for `.so` libs before Feb 1, 2027.
- Auto-upload source maps, dSYMs, and R8 mappings to Sentry (`>= 99.5%` crash-free target). Auto-ship CI-green builds to **`preview` only**; gate `production` behind approval, canary OTAs (`--rollout-percentage=10`), Apple 7-day Phased Release, Play 5%->20%->50%->100% staged rollout, and `X-App-Version` + `HTTP 426` gating.
- Keep `apps/web/` (`vinext` 1.0 on Cloudflare Workers) as the sole runtime holding DB/Stripe/Apple secrets; extend `gym-booking` to **26 tables** with atomic `ENABLE` + `FORCE ROW LEVEL SECURITY`.

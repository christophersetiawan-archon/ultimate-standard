# Mobile Apps Hard Bans (`DONT` Delta)

Mobile-specific hard bans extending [../../core/DONT.md](../../core/DONT.md). These **always override** [DO.md](DO.md).

## 1. Framework & Monorepo

- **DONT** wrap a live Next.js URL via Capacitor `server.url` (App Store Guideline 4.2/4.2.2 rejection) or assume SSR/Server Actions run in `output: 'export'`.
- **DONT** assume `WKWebView` or Expo `"use dom"` hits 120Hz ProMotion (WebKit caps `requestAnimationFrame` near 60Hz).
- **DONT** adopt legacy-bridge packages (`agencyenterprise/react-native-health`, Reanimated 3.x) on Expo SDK 55-58+ / RN 0.82+.
- **DONT** choose Flutter or dual native Swift+Kotlin without a written ADR justifying 0% TS/Zod/Better Auth sharing or 2x UI maintenance tax.
- **DONT** upgrade straight to a `.0` Expo SDK carrying a new JS engine default without staging canary profiling (SDK 56 Hermes V1 lesson).
- **DONT** add legacy `watchFolders`, `nodeModulesPaths`, `extraNodeModules`, or `disableHierarchicalLookup` to `metro.config.js` on Expo SDK 52+, mix NativeWind v4 with Tailwind v4, install standalone `drizzle-zod`, or import `drizzle-orm/pg-core` into `apps/mobile/`.
- **DONT** add global `pnpm.overrides` pinning `react` across `vinext` and Expo without verifying React 19 minor compatibility, or rely on `@opennextjs/cloudflare` for local Windows dev.

## 2. Apple HIG, Accessibility & UI (`ref05`)

- **DONT** shrink interactive hit regions below `44x44 pt` (`60x60 pt` on visionOS), even when the icon itself is smaller.
- **DONT** hide or disable unavailable tabs (show an empty state instead) or dump items into an overflow "More" tab when avoidable.
- **DONT** trigger permission prompts eagerly on app launch or use vague purpose strings.
- **DONT** apply Liquid Glass translucent materials to content-layer backgrounds behind dense text or cards.
- **DONT** fire unprovoked haptics or overuse haptics for routine decorative events.
- **DONT** hardcode device-specific screen dimensions, status-bar pixel heights, fixed heights, or asymmetric vertical padding on native pickers, inputs, tab bars, or badges.
- **DONT** set `allowFontScaling={false}` or cap body text with `maxFontSizeMultiplier`, or leave 2.5D floor-plan stations as unlabeled canvas shapes without a List View fallback.
- **DONT** omit `accessibilityViewIsModal={true}` / `importantForAccessibility="no-hide-descendants"` behind open sheets/modals, call `Activity.onBackPressed()` / `KEYCODE_BACK`, or rely on `windowOptOutEdgeToEdgeEnforcement` (`targetSdk 36`).
- **DONT** pair `softwareKeyboardLayoutMode="pan"` with `<KeyboardAvoidingView behavior="padding">`, use `ScrollView` for large dynamic lists, omit `recyclingKey` on `expo-image` inside FlashList, or benchmark in Dev/Expo Go.

## 3. Wearables & OS Health

- **DONT** integrate dead/sunsetting APIs: **Fitbit Web API** (`410 Gone` since Nov 2, 2026) or **Google Fit APIs** (sunset end of 2026).
- **DONT** claim *"Health permission denied"* on iOS when `authorizationStatus(for:)` returns unknown or reads return empty samples, or block booking flows on health prompts.
- **DONT** request `READ_HEALTH_DATA_IN_BACKGROUND` or `READ_HEALTH_DATA_HISTORY` speculatively without a justified user-facing Play Console feature.
- **DONT** feed Strava API data into gym-wide leaderboards, coach dashboards, AI/ML/RAG features, or third-party aggregators (Nov 2024 & Jun 2026 rules), or retain raw Strava data past 7 days without Extended Access clearance.
- **DONT** rely solely on HealthKit `.immediate` background delivery or cloud webhooks without foreground reconciliation.

## 4. Store Billing & Monetization

- **DONT** use Apple IAP or Google Play Billing for gym memberships, studio classes, drop-ins, in-person PT, or merch (violates `3.1.3(e)` / `answer/9858738`).
- **DONT** sell digital-only content (on-demand videos, AI plans, async coaching, live virtual group classes, premium analytics) via Stripe PaymentSheet or in-app webviews outside enrolled alt-billing programs.
- **DONT** build a mixed physical + digital checkout cart, share one credit pool across studio classes and digital videos, or bundle promoted digital video inside a Stripe membership without IAP parity (`3.1.3(b)`).
- **DONT** add steering copy/web-checkout upgrade links on RoW/UK storefronts or in-app promo/gift boxes unlocking digital features (`3.1.1`).
- **DONT** cite Apple `3.1.3(a)` (Reader) or `3.1.3(f)` (Companion) for gym apps, or test Apple Pay / Google Pay inside Expo Go.

## 5. Mobile Auth & Session Security

- **DONT** deploy `better-auth`, `@better-auth/expo`, or `@better-auth/passkey` below `1.7.16` (or `1.8.0-beta.5`), or skip rotating `BETTER_AUTH_SECRET` if an older `expo()` plugin was publicly exposed.
- **DONT** set `disableOriginCheck: true`, `disableCSRFCheck: true`, or wildcard `trustedOrigins` in production to silence `403 MISSING_OR_NULL_ORIGIN`.
- **DONT** pin Cloudflare Universal, Advanced, or custom-hostname SSL certificates (automatic edge rotation bricks clients).
- **DONT** treat `expo-local-authentication`'s boolean `authenticateAsync()` result as a security boundary (`MASTG-TEST-0327` bypassable).
- **DONT** adopt deprecated `androidx.security:security-crypto` (`EncryptedSharedPreferences` / `EncryptedFile`, deprecated Apr/Jul 2025).
- **DONT** run OAuth inside embedded WebViews (violates RFC 8252), pass unsanitized `redirectTo`/`callbackURL` into Expo Router, rely on web `passkeyClient()` in RN, or store tokens in `AsyncStorage`, plaintext MMKV, logs, or Sentry breadcrumbs.
- **DONT** keep persistent manager/owner sessions on shared front-desk tablets or rely on long-TTL `cookieCache`/JWTs for privileged staff RBAC checks.

## 6. Offline Sync, Push, Wallet & Doors

- **DONT** queue class spot bookings, hold claims, credit deductions, cancellations, or waitlist joins in offline SQLite for delayed replay.
- **DONT** use `AsyncStorage` for offline caches, persisted TanStack Query payloads, or mutation outboxes (6 MB Android cap, CursorWindow crashes, unencrypted).
- **DONT** test SQLCipher encryption only in Expo Go (`PRAGMA key` silently writes plaintext), hardcode MMKV/SQLCipher keys in JS bundles, or mix encrypted and unencrypted data in one MMKV instance.
- **DONT** enable Neon logical replication (PowerSync / Electric / Zero) without budgeting always-on Neon compute.
- **DONT** pick official `Nozbe/WatermelonDB` for greenfield 2026 Expo New Arch apps, depend on Electric Cloud (sunsetting post-Aug 2026 Databricks acquisition), or use coarse client-timestamp LWW for multi-device workout/check-in conflicts.
- **DONT** use legacy FCM server keys/HTTP/XMPP (removed Jun 20, 2024), send PassKit APNs pushes with a `.p8` JWT (`403`), or run unpatched `node-forge <= 1.4.0` (CVE-2025-66031, CVE-2026-85393).
- **DONT** use static member-ID QR codes or static Apple `.pkpass` barcodes for unattended 24/7 doors, exceed Google Wallet's `3` `TEXT_AND_NOTIFY`/24h cap, abuse iOS `timeSensitive`/`criticalAlert` for marketing, promise Apple NFC VAS launch dates pre-approval, assume Seam supports Kisi, or couple physical egress doors to software/cloud/Wi-Fi.

## 7. Privacy & EAS Release

- **DONT** rely on Australia's `<$3M AUD` small business exemption for any gym/studio app holding injury notes, clearances, or wearable metrics.
- **DONT** bundle health/injury/wearable consent into ToS, pre-check opt-in toggles, gate core booking behind optional consent, send health data to ads/brokers/unauthorized AI SDKs, store HealthKit PHI in iCloud (`§5.1.3`), or expose `wearable_samples_daily` to coach/staff RLS roles.
- **DONT** ship account-deletion dark patterns (deactivation-only, email/call-only, forcing reinstall on Play web link) or delete statutory `payment_journal`/`credit_ledger` rows during erasure.
- **DONT** deploy geofencing around gyms/health facilities for tracking, ads, or inferred health profiling (banned under WA MHMDA & NV SB 370).
- **DONT** auto-submit unreviewed native binaries directly to App Store / Play Production on `git push`, run routine iOS CI builds on GHA macOS runners ($0.062/min), adopt retired `react-native-code-push`, ship native/SDK/permission changes over OTA (`§3.3.1(B)` / Guideline 2.5.2), count Play Internal Testing toward the 12-tester/14-day gate, commit `.p8`/`.jks`/`.keystore`/`SENTRY_AUTH_TOKEN`, or assume OTA rollback undoes incompatible SQLite schema migrations.

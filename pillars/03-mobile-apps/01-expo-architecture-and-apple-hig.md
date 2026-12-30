# Expo Architecture & Apple HIG Reference

Reconciled to **Expo SDK 58 (RN 0.88, React 19.3)**, **Better Auth `>= 1.7.16`**, and **Apple HIG (`ref05`)**.

## 1. End-to-End Platform Spine

```text
apps/mobile (Expo SDK 58, New Arch, Expo Router, Dev Client)
  ├── Tokens & Contracts: @gym/ui-tokens (hex native.ts) + @gym/domain (Zod v4, zero DOM/fs)
  ├── Auth: @better-auth/expo >=1.7.16 + expo-secure-store (<2048 B, *ThisDeviceOnly)
  │     └── Staff unlocks: requireAuthentication: true (hardware Keychain/Keystore)
  ├── Payments (v1 physical): @stripe/stripe-react-native PaymentSheet (Apple Pay / Google Pay)
  ├── Local Data: MMKV v4 (TanStack Query cache) + expo-sqlite (WAL + SQLCipher outbox)
  ├── Health (opt-in): @kingstinct/react-native-healthkit + react-native-health-connect v4+
  └── Access/Pass: TOTP QR (expo-brightness) + Wallet links + vision-camera kiosk (staff)
            │  HTTPS (TLS 1.2+, NO CF Universal SSL pinning)
            │  Headers: X-App-Version, X-Client-Platform, Idempotency-Key, Cookie/Bearer
            ▼
apps/web (vinext 1.0 + React 19 on Cloudflare Workers, SOLE DB & secret boundary)
  ├── Better Auth server >=1.7.16 (nodejs_compat, cf-connecting-ip, exact trustedOrigins)
  ├── Version gate: HTTP 426 Upgrade Required -> non-dismissable update modal
  ├── Contended Lane A: COLLATE "C" FOR UPDATE + bookings_active_station_uidx (online-only)
  ├── Offline Lane B: /api/workouts/sync, /api/checkins/scan, /api/wearables/daily-summary
  ├── Webhooks: Stripe raw-byte HMAC | Junction/Oura/WHOOP HMAC | Kisi/Salto doors
  ├── Outbox & Cron: SKIP LOCKED hold sweep | notification_outbox -> Expo Push (<=100/batch)
  ├── Wallets: Google Wallet RS256 JWT (Web Crypto) | Apple .pkpass (isolated Node + mTLS push)
  └── Privacy: /api/consents (append-only) + /api/account/delete (+ public /delete-account URL)
            │  HTTP Serverless Driver (regional pooler: ap-southeast-2 / eu-central-1 / us-east-1)
            ▼
Neon Postgres (Drizzle ORM + drizzle-orm/zod; ENABLE + FORCE RLS atomically per table)
```

## 2. Framework Selection Matrix

| Option | TS/Zod/Auth Sharing | 120Hz Floor Plan | App Store Risk | Verdict |
| --- | --- | --- | --- | --- |
| **Expo SDK 58 (RN 0.88)** | 4.5/5 (shared pure TS + `@better-auth/expo`) | 4.5/5 (`react-native-skia` v3 + Reanimated 4) | Low (native UI + dev builds) | **Default** |
| Capacitor 8 | 5/5 web UI, 3/5 Next.js (`output: 'export'`) | 2/5 (`WKWebView` capped ~60Hz) | High (Guideline 4.2 / 4.2.2) | Simple internal SPA only |
| Flutter 3.50 | 1/5 (0% TS sharing) | 5/5 (Impeller) | Low | ADR only (non-TS team) |
| Native SwiftUI + Compose | 1/5 (2x UI tax) | 5/5 (native Metal/Compose) | Lowest | ADR only (flagship mobile-only) |

## 3. Apple HIG Conventions (`ref05`)

Apply Apple's **Clarity, Deference, and Depth** across iOS and mirror equivalents on Android Material 3.

### Layout, Hit Targets & Safe Areas

| Platform | Min Hit Region | Default Body | Hard Min Text |
| --- | --- | --- | --- |
| iOS / iPadOS | `44x44 pt` | `17 pt` | `11 pt` |
| Android (M3) | `48x48 dp` | `16 sp` | `11 sp` |
| macOS | `44x44 pt` | `13 pt` | `10 pt` |
| watchOS | `44x44 pt` | `16 pt` | `12 pt` |
| visionOS | `60x60 pt` | `17 pt` | `12 pt` |
| tvOS | Focus-driven | `29 pt` | `23 pt` |

- Maintain `>= 8 pt/dp` gap between interactive targets; expand compact icon buttons via padding or `hitSlop`.
- Read safe area insets (`<SafeAreaProvider>`, `safeAreaLayoutGuide`, `env(safe-area-inset-*)`, `targetSdk 36` edge-to-edge) to clear Dynamic Island, notches, rounded corners, and home indicators. Never hardcode device heights.

### Navigation & Liquid Glass Material Layering

- **Tab bars:** Top-level section switching only (`4-5` max labeled tabs). Preserve each tab's navigation stack state when switching. Put view actions in toolbars, never inside the tab bar. Never hide/disable unavailable tabs (render an empty state) and avoid overflow "More" tabs.
- **Wide-screen adaptation:** Shift from a compact bottom tab bar to a leading sidebar (max two hierarchy levels, succinct titles) on tablets/desktops.
- **Liquid Glass:** Confine translucent floating chrome strictly to navigation and control layers (tab bars, sidebars, toolbars, sheets, popovers). Never put glass behind dense content cards or body text. Adapt cleanly when Reduce Transparency or Increase Contrast is enabled.

### Modality, Sheets & Haptics

- **Sheets (`presentation: 'formSheet'`):** Isolate one focused task per modal/sheet with a custom in-sheet header and explicit `Cancel`/`Close` or `Done` controls. Use `react-native-keyboard-controller` inside sheets and mark background trees with `accessibilityViewIsModal={true}` / `importantForAccessibility="no-hide-descendants"`.
- **Haptics:** Fire only on direct user actions using standard system meanings (success, failure, boundary). Pair every haptic with a visual or audio fallback for non-haptic devices. Never fire unprovoked or decorative haptics.

### Accessibility, Contrast & Permissions

- **Dynamic Type:** Support up to AX5 (Android `200%` font scaling) with full reflow, zero `allowFontScaling={false}`, and no `maxFontSizeMultiplier` caps on body text.
- **Contrast:** Minimum `4.5:1` for regular text (up to `17 pt`) and `3:1` for large text, icons, and graphical UI components in both Light and Dark modes. Never rely on color alone for status or errors.
- **VoiceOver / TalkBack:** Provide descriptive `accessibilityLabel`, semantic traits (`button`, `switch`, `header`), and hide purely decorative imagery. Pair 2.5D floor plans with a synchronized accessible List View fallback.
- **Reduce Motion:** Read `isReduceMotionEnabled()` and swap spatial zooms, x/y/z slides, and heavy blurs for simple fades and tighter springs.
- **Just-in-time permissions:** Trigger camera, photos, location, contacts, health, and notification prompts only when the user invokes the feature, with a clear purpose string and a graceful denial state.

## 4. `gym-booking` Monorepo Blueprint

> **Plan reconciliation:** `the reference gym-booking PLAN.md` Section 6 (`PR-02`) refers to *"all 11 tables"*, while Section 4 defines **18 distinct tables** (15 numbered bullets; `workout_logs` and `member_consents` are already listed). Extending those two and adding 8 new tables yields **26 tables** total.

```text
gym-booking/
├── pnpm-workspace.yaml     # packages: ['apps/*', 'packages/*'] + nodeLinker ('isolated' or Windows 'hoisted')
├── turbo.json              # Turborepo v2 `tasks` (build, typecheck, lint, test, dev)
├── apps/
│   ├── web/                # vinext 1.0 + React 19 on Cloudflare Workers + wrangler.jsonc + Drizzle
│   │   └── src/app/        # page.tsx (web-only /), member/, admin/ (web-only ops), api/*
│   └── mobile/             # Expo SDK 58 (RN 0.88, React 19.3) + Expo Router + bare metro.config.js
│       └── src/            # app/(auth),(tabs),(staff)/kiosk; features/{health,booking,pass,workouts,consent,kiosk}
├── packages/
│   ├── domain/             # @gym/domain: zero DOM/fs/drizzle; Zod v4 schemas, state machine, errors, money, IANA TZ, HealthBridge
│   ├── ui-tokens/          # @gym/ui-tokens: Sanzo Wada palettes -> dist/tokens.css + dist/native.ts (hex, tabular-nums)
│   └── api-client/         # @gym/api-client: X-App-Version, Idempotency-Key, Cookie/Bearer, 401 refresh, 426 gate
└── prototype/              # existing throwaway HTML/CSS/JS pitch prototype (untouched)
```

### Surface Split

- **Mobile (`apps/mobile`):** Member Home/Today, 2.5D spot picker + accessible list fallback, TOTP QR/Wallet/door unlock, offline workout log, opt-in health summary, consents/deletion, and role-gated Coach/Staff QR kiosk + roster check-in.
- **Web-only (`apps/web`):** Public flagship `/`, Haulr `/admin` spatial ops console, 4-week schedule generator, financial ledgers/tax exports, and `/delete-account` Play web form.

### Roadmap Extension (`PR-M01` to `PR-M07`)

1. `PR-M01` Monorepo lift (`pnpm-workspace.yaml`, `turbo.json`, `apps/web`, `packages/{domain,ui-tokens,api-client}`). Gate: clean Windows `pnpm install`, `vinext check`, zero-DOM Vitest.
2. `PR-M02` Mobile schema delta (26 tables, Forced RLS) + Better Auth `@better-auth/expo` `>=1.7.16` + `/api/mobile/bootstrap`, `consents`, `workouts/sync`, `checkins/scan`, `wearables/daily-summary`, `account/delete`, `wallet/*` + `426` gate.
3. `PR-M03` Expo SDK 58 shell, bare `metro.config.js`, `eas.json`, `expo-secure-store` auth, Apple Sign In + native passkey wrapper, 4-tab dock, `426` upgrade screen.
4. `PR-M04` Online-only booking, Skia/2.5D spot picker + accessible list fallback, hold drawer, TOTP QR pass, Google/Apple Wallet endpoints.
5. `PR-M05` Offline `expo-sqlite` SQLCipher workout log (UUIDv7 + tombstones + Full Jitter sync) + role-gated staff QR kiosk scanner.
6. `PR-M06` Pre-prompt consent modal + `health.{ios,android,web}.ts` + Disconnect/Purge + dual-path account deletion (Apple `/auth/revoke` + anonymized ledger test).
7. `PR-M07` Expo Push + `notification_outbox` adapter, Phase 2 door webhook seam, `PrivacyInfo.xcprivacy`, store manifests, Release profiling & TestFlight / Play Internal rollout.

---
name: mobile-gate
description: "Audit iOS and Android companion apps (Expo SDK 58 / RN 0.88) against Apple HIG, wearables, billing, Better Auth, offline sync, privacy compliance, and EAS CI/CD release gates. Read-only by default; pass `fix` to patch."
disable-model-invocation: true
---

# Mobile App Gate (`/mobile-gate`)

Verify an iOS or Android app against Pillar 03 and Apple Human Interface Guidelines (`ref05`).

## Load only what this audit needs

1. `../../core/DONT.md` and `../../core/DO.md`
2. `../../pillars/03-mobile-apps/AGENTS.md`
3. Relevant topic specs (`01-expo-architecture-and-apple-hig.md`, `02-wearables-billing-auth-and-sync.md`, `03-compliance-and-eas-release.md`).

## Checklist

1. **Architecture & Apple HIG (`ref05`):** Expo SDK 58 / RN 0.88 baseline, `44x44 pt` minimum hit regions, safe areas, Dynamic Type scaling without clipping, tab bars for navigation only (preserving per-section state, zero actions inside tab bars), modal Cancel/Close/Done affordances, haptics/Reduce Motion fallbacks, and just-in-time permission purpose strings.
2. **Wearables, Billing & Security:** HealthKit / Health Connect separation, store billing rail split (IAP vs external), Better Auth `>= 1.7.16` session/token hygiene, offline sync conflict handling, and Wallet/smart-door security.
3. **Compliance & Release:** consent ledger, dual-path account/data deletion, App Store / Play Store privacy disclosures, and EAS CI/CD build/rollback readiness.

## Mode check

- **Default (read-only):** report `PASS` / `HOLD`, P0 blockers (`file:line`), and ranked fixes.
- **`fix` mode (`/mobile-gate fix`):** patch P0 issues and re-run typecheck/lint/tests.

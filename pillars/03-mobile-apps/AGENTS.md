# Pillar 03: Mobile Apps (iOS & Android + Apple HIG)

Cross-project standard for shipping iOS and Android companion apps on Expo SDK 58 (React Native 0.88, React 19.3) backed by Cloudflare Workers, Neon Postgres, Drizzle ORM, Better Auth, and Stripe. Primary reference target: `the reference gym-booking monorepo\`.

## When to apply

- Apply when scoping, scaffolding, auditing, or releasing an iOS or Android app, or adding `apps/mobile/` to a web-first Next.js or `vinext` monorepo.
- Keep public marketing sites and desktop ERP/ops consoles on web (`apps/web/`); use `apps/mobile/` for native member and field companion workflows.

## Decision order

1. [../../core/DONT.md](../../core/DONT.md) universal hard bans.
2. [DONT.md](DONT.md) mobile hard bans (always override `DO.md`).
3. [../../core/DO.md](../../core/DO.md) universal baseline rules.
4. [DO.md](DO.md) mobile mandatory rules (unless a written ADR documents an exception).
5. Deep guides below and [references/sources.md](references/sources.md).

## Files

```text
AGENTS.md                               this router
DO.md                                   delta mandatory mobile + Apple HIG rules
DONT.md                                 delta mobile hard bans
01-expo-architecture-and-apple-hig.md   Expo SDK 58, Apple HIG, nav, sheets, haptics, a11y, gym-booking
02-wearables-billing-auth-and-sync.md   HealthKit/HC, billing, Better Auth, offline sync, push/Wallet/doors
03-compliance-and-eas-release.md        privacy DDL, account deletion, store review, EAS release/rollback SOP
references/sources.md                   primary sources, watchpoints, gaps, research links
```

## Cross-pillar links

- Backend, sync, bookings, ledgers, migrations: [../02-backend-data-security/AGENTS.md](../02-backend-data-security/AGENTS.md)
- UI/UX craft and color tokens: [../01-ui-ux-craft/AGENTS.md](../01-ui-ux-craft/AGENTS.md)
- Research bundles: `concept.md` (`research/mobile-apps/2026-12-29-mobile-app-creation/concept.md`), `05-apple-hig.md` (`research/ui-ux/2026-12-30-nine-uiux-frameworks/refs/05-apple-hig.md`)

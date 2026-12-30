---
name: rebrand
description: "Execute the 6-stage Sanzo Wada OKLCH semantic token refresh and rebranding SOP with automated WCAG 2.1 + APCA Lc contrast verification."
disable-model-invocation: true
---

# Rebrand & Visual Refresh (`/rebrand`)

Swap brand identity, typography, and a verified Sanzo Wada Vol. 1 web palette into an existing codebase using semantic design tokens and zero layout regressions.

## Load only what this SOP needs

1. `../../pillars/01-ui-ux-craft/playbooks/rebranding-refresh-sop.md`
2. `../../pillars/01-ui-ux-craft/05-color-brand-and-rebranding.md`
3. `../../pillars/01-ui-ux-craft/data/sanzo-wada-web-tokens.json` (and `sanzo-wada-starter.css` when copying tokens)
4. `../../core/REVIEW-RUBRIC.md`

## Steps

1. **Stage 1: Brand & codebase audit.** Define 3-5 brand trait pairs, count hardcoded hex/RGB/font/radius sprawl, and record baseline score with `core/REVIEW-RUBRIC.md`. Keep IA and routes frozen during a visual refresh.
2. **Stage 2: Palette selection & math check.** Choose a palette ID matching industry/mood/polarity from `05-color-brand-and-rebranding.md`, then run:
   ```bash
   node <plugin-root>/_tools/verify-wada-contrast.mjs
   ```
   Never eyeball contrast (`>= 4.5:1` text, `|APCA Lc| >= 60`, `>= 3.0:1` controls/focus).
3. **Stage 3: Semantic token layer.** Map CSS variables (`--wada-bg-canvas`, `--wada-bg-surface`, `--wada-text-primary`, `--wada-accent-primary`, `--wada-border-control`, `--wada-focus-ring`) and replace hardcoded literals without altering layout.
4. **Stage 4: Typography, radius, motion & copy.** Apply font budget (`<= 2` families, `<= 3` weights), scale (`14px` productive ERP / `16px` expressive editorial), and run `check-indonesian-copy.mjs` if Indonesian.
5. **Stage 5: Regression & quality gates.** Run typecheck, lint, tests, build, `node <plugin-root>/_tools/audit-p0.mjs <target>`, and visual checks at `375px`, `768px`, and `1280px+`. Target `>= 85/100`, `0` P0 blockers.
6. **Stage 6: Staging cutover.** Capture before/after screenshots, remove dead old tokens only after staging sign-off, and verify live health.

## Mode check

- **Default:** stop after Stage 2 with the audit, proposed palette ID, contrast verification, and migration plan.
- **`fix` / approved execution:** proceed through Stages 3-6.

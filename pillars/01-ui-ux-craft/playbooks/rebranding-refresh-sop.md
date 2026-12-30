# Rebranding & Visual Refresh SOP (6-Stage Migration)

Repeatable, zero-regression playbook to swap brand identity, typography, and a verified Sanzo Wada palette into an existing live codebase cleanly via semantic design tokens.

## Stage 1 — Brand & Codebase Audit (30 min)
1. Define 3–5 concrete brand trait pairs using the translation matrix in [../05-color-brand-and-rebranding.md](../05-color-brand-and-rebranding.md).
2. Inventory hardcoded visual sprawl inside `<target-src-dir>`:
   - Count unique hex/RGB/HSL literals outside token files.
   - Count distinct `font-family`, `font-size`, `font-weight`, `border-radius`, and `box-shadow` declarations.
3. Run the baseline [../../../core/REVIEW-RUBRIC.md](../../../core/REVIEW-RUBRIC.md) to capture before-scores and P0 blockers.
4. Keep structural IA, routes, and core user workflows **frozen** during a visual rebrand to prevent change aversion.

## Stage 2 — Palette Selection & Contrast Verification (15 min)
1. Pick a candidate combination from [../05-color-brand-and-rebranding.md](../05-color-brand-and-rebranding.md) matching your industry, mood, season, and polarity.
2. Pull the exact token block from [../data/sanzo-wada-starter.css](../data/sanzo-wada-starter.css) (or JSON from [../data/sanzo-wada-web-tokens.json](../data/sanzo-wada-web-tokens.json)).
3. Run `node ../../../_tools/verify-wada-contrast.mjs` to confirm `>= 4.5:1` text, `|APCA Lc| >= 60`, and `>= 3.0:1` control/focus contrast.
4. If customizing hues or accents, re-run the verifier after editing — never eyeball contrast.

## Stage 3 — Semantic Token Abstraction Layer (1–2 hr)
1. Create or update the app's root token stylesheet with role-stable semantic tokens (`--wada-bg-canvas`, `--wada-bg-surface`, `--wada-text-primary`, `--wada-accent-primary`, `--wada-border-control`, `--wada-focus-ring`).
2. Wire Tailwind v4 `@theme inline` (or framework CSS variables) to those semantic tokens.
3. Replace hardcoded hex/RGB classes across components with semantic utilities **without changing visual layout**.
4. Support side-by-side previewing via `data-wada-palette="<id>"` and `data-theme="light"|"dark"` attributes on `<html>`.

## Stage 4 — Typography, Radius, Motion & Imagery Swap (1–2 hr)
1. Swap font families (`<= 2` families + optional mono `tabular-nums`) and lock weights to `<= 3`.
2. Apply productive fixed scale (`14px` base) for ERP/SaaS dashboards or expressive `clamp()` scale (`16px` base) for editorial/marketing pages.
3. Update radius, border hairline contrast, and motion timing curves to match the brand trait matrix.
4. Harmonize photography/renders (Gallery-Plate framing for mismatched warm/cool studio assets) and refresh UI copy register (run `check-indonesian-copy.mjs` for ID apps).

## Stage 5 — Regression & Quality Gates (30 min)
1. Typecheck, lint, unit tests, and production build pass with zero errors.
2. Re-score with [../../../core/REVIEW-RUBRIC.md](../../../core/REVIEW-RUBRIC.md): target `>= 85/100` and **0 P0 blockers**.
3. Verify strict CSP (`style-src-attr 'none'`): zero inline `style=""` attributes introduced.
4. Run visual checks across `375px`, `768px`, and `1280px+` in both light and dark themes (or forced-light if specified).

## Stage 6 — Staging Preview & Cutover (15 min)
1. Deploy to staging (`testing` / `staging` branch per `your workspace` auto-ship policy).
2. Capture before/after screenshots of landing, primary dashboard/list, form/error state, and mobile nav.
3. Remove old unused brand tokens and CSS aliases only **after** staging sign-off and production verification.
4. Promote to `main` and verify HTTP 200 / `/api/health`.

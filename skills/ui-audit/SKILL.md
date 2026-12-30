---
name: ui-audit
description: "Run the Ultimate Standard 100-point UI/UX audit across all 9 design frameworks, deterministic P0 checks (audit-p0.mjs), and live 390px/1440px browser verification. Read-only by default; pass `fix` to patch."
disable-model-invocation: true
---

# UI Audit (`/ui-audit`)

Audit a frontend directory, route, or live URL against the consolidated Ultimate Standard and all 9 UI/UX frameworks (`Refactoring UI`, `On Web Typography`, `Don't Make Me Think`, `Design of Everyday Things`, `Apple HIG`, `Microinteractions`, `Awwwards SOTD`, `Lean UX`, `Steve Jobs Design Review`).

## Load only what this audit needs

1. Always load: `../../core/DONT.md`, `../../core/DO.md`, `../../core/REVIEW-RUBRIC.md`.
2. Load `../../pillars/01-ui-ux-craft/AGENTS.md` and only the matching surface overlay (`landing-and-editorial.md`, `dashboards-bento-spatial.md`, `erp-pos-ocr-workstations.md`, `hospitality.md`, or `indonesian-copy-and-bilingual-seo.md`).

## Coexistence with `impeccable`

- `impeccable` owns generative visual-world art direction when inventing a brand-new aesthetic.
- `ultimate-standard` owns project rules, the 100-point rubric, the 9 frameworks, Sanzo Wada tokens, Indonesian copy rules, and Pillars 02-05.
- `../../core/DONT.md` hard bans always win.

## Steps

1. Run the deterministic P0 auditor from the target repo:
   ```bash
   node <plugin-root>/_tools/audit-p0.mjs <target-dir>
   ```
   Add `--id-copy` for Indonesian UI repos. If color tokens changed, also run:
   ```bash
   node <plugin-root>/_tools/verify-wada-contrast.mjs
   ```
2. If a live URL or local dev server is provided, inspect rendered pages at `390x844` (mobile) and `1440x900` (desktop) via the browser subagent or Playwright: check console errors, CSP `securitypolicyviolation` events, horizontal overflow, focus rings, and touch target sizes (`>= 44x44 pt`).
3. Score every category in `../../core/REVIEW-RUBRIC.md` (`0-100`). Flag every P0 blocker first.
4. Run the quick qualitative checks: Krug Trunk Test, Norman Gulf of Execution/Evaluation, and Jobs 4-part gate.
5. **Mode check:**
   - **Default (read-only):** do not edit code. Output the score table, P0 blockers, and ranked P1/P2 fixes with exact `file:line` pointers.
   - **`fix` mode (`/ui-audit fix`):** patch P0 blockers first, then approved P1 items. Re-run `audit-p0.mjs` and the live viewport check, then report before/after scores.

## Output format

- Verdict line: `SCORE: XX/100 | P0: N | P1: N | P2: N | STATUS: PASS|HOLD`
- P0 release blockers (`file:line`, rule ID, exact fix).
- Category score table matching `REVIEW-RUBRIC.md`.
- Ranked top 5 P1/P2 improvements.
- Single next action doable in under two minutes.

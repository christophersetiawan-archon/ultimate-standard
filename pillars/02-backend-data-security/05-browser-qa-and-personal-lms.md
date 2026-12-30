# 05. Browser QA, CSP Testing & Personal LMS

Merged from `browser-qa-and-csp-testing` (`w2qa-*`) and `personal-lms` (`2026-12-22-personal-lms`, 20 sources, 50 verified quotes).

## 1. Strict CSP `style-src-attr 'none'` violation audits

- `style-src-attr` governs inline styles on individual DOM elements separately from `<style>` tags and `<link>` stylesheets (`w2qa-mdn-csp-style-src-attr`). Omitting it falls back to `style-src`, then `default-src`. Always send explicit `style-src-attr 'none'` during CSP test runs.
- Blocked under `style-src-attr 'none'`: HTML `style="..."` attributes, `element.setAttribute("style", ...)`, and `element.style.cssText = "..."`.
- Allowed under `style-src-attr 'none'`: direct CSSOM property assignments such as `element.style.display = "inline"` (`w2qa-mdn-csp-style-src-attr`).
- Capture violations deterministically via `document.addEventListener("securitypolicyviolation", ...)` (or on `window`) before page scripts run so non-bubbling blocks such as `<img>` are captured (`w2qa-mdn-securitypolicyviolation-event`). Never assign `document.onsecuritypolicyviolation = ...`.
- Fail the route audit whenever any `securitypolicyviolation` event fires during render or interactive tooltip/chart flows.

## 2. Playwright isolation and deterministic visual snapshots

- Isolate every Playwright test with its own cookies, local storage, session storage, and controlled fixture state; mock external dependencies via `page.route()` (`w2qa-playwright-best-practices`).
- Enable `@typescript-eslint/no-floating-promises` on Playwright suites so unawaited assertions cannot pass silently (`w2qa-playwright-best-practices`).
- Pair CSP listeners with `page.on("console")` and `page.on("pageerror")` assertions in a shared fixture.
- Pin snapshot generation and comparison to one OS, browser version, and headless environment (typically Linux CI). Never commit macOS or Windows baselines to gate Linux CI (`w2qa-playwright-test-snapshots`).
- Move the mouse off interactive elements (`await page.mouse.move(-1, -1)`) and hide volatile regions with `stylePath` instead of raising pixelmatch `threshold` (default `0.2`) or `maxDiffPixels` (`w2qa-playwright-test-snapshots`).
- Use `expect: { toHaveScreenshot: { type: "webp" } }` when keeping committed snapshot diffs compact.

## 3. Cloudflare Workers Vitest integration (`w2qa-cf-workers-vitest`)

- Run new Workers unit and integration suites on `@cloudflare/vitest-plugin` (replacing legacy `@cloudflare/vitest-pool-workers`) inside local `workerd` via Miniflare.
- Set `remoteBindings: false` inside `cloudflareTest()` for offline CI; mock outbound `fetch()` separately.
- Never place `remote: false` on Workers AI, Media Transformations, Vectorize, or mTLS bindings in Wrangler config (Wrangler rejects it); mock them with `vi.spyOn(env.AI, "run")` or `withEnv()`.
- Use `createTestHarness()` with `bindingOverrides` when testing full static asset routing or swapping bindings for mock Workers. Never rely on raw `exports.default.fetch()` to verify static asset routing.

## 4. Personal LMS architecture (FSRS-7 + single-user PWA)

- **Scheduler:** Use FSRS-7 via `ts-fsrs` (`DefaultScheduler()`, Node `>= 24`). Default desired retention to `90%` (valid tuning range `70%` to `97%`; never exceed `~97%` because review workload explodes). Expose per-deck "Optimize parameters" fitted to the user's review history, and order the review backlog by ascending retrievability instead of overdueness. Keep SM-2 (`I(1)=1`, `I(2)=6`, `I(n)=I(n-1)*EF`, EF floor `1.3`) only as a documented fallback/baseline. Never hand-roll SM-2 or FSRS.
- **Schema and identity:** Model identity as a single `users` table with a `role` column (`student`/`instructor`/`admin`) and scoped permissions; never split students and instructors into separate tables. Follow the 12-table core (`courses -> lessons -> enrollments -> progress -> quizzes/attempts -> certificates`) with UUID PKs and `CHECK` constraints. Store enrollment as a status-bearing record (`active`/`completed`/`dropped`).
- **Stack:** Better-Auth database-backed (Postgres-compatible, email/password + social sign-on, `>= 32`-char secret); Drizzle SQL-first schema-in-code preferring its 1-query Queries API for Neon serverless roundtrip economics; Neon permanent free tier (`100` projects, `100` CU-hr, `1` GB storage, `5` GB egress) with scale-to-zero and branching.
- **Delivery and scope:** Ship as a capable/reliable/installable offline-capable PWA from one codebase. Borrow Obsidian spaced-repetition card syntax (`Question::Answer`, cloze, `#flashcards` deck-from-tags) and Anki's deck/review/sync UX. Never buy or adopt Moodle/Canvas for a personal single-user tool.
- **Benchmark caveat:** Treat the FSRS `~20-30%` fewer-reviews figure and 2020 PWA engagement stats as directional only; re-verify `ts-fsrs` (FSRS-7) and Better-Auth v1.7.31 behaviors after major upgrades.

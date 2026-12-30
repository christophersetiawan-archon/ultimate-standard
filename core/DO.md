# Core DO Rules (Universal)

Always-load baseline applied across every project, repo, and surface. Pillar `DO.md` files add domain specifics without repeating these laws.

## Usability & human factors

- Make primary user actions self-evident without instructions (signifiers, active states, clear labels). (`ref03`, `ref04`)
- Provide immediate response within `100 ms` on interactive input, plus clear loading, success, and inline error states. (`ref04`, `ref06`)
- Design for scanning: clear hierarchy, concise copy (cut filler words), and unambiguous choices. (`ref03`, `ref01`)
- Enforce `>= 44x44 pt` (`44px` web / `48dp` Material) minimum touch targets on touch devices. (`ref05`)
- Prevent errors first with smart defaults, constraints, and undo; offer clear inline recovery before modal alerts. (`ref04`, `ref06`)
- Frame product changes as testable hypotheses tied to user/business outcomes before large builds. (`ref08`)

## Visual craft & typography

- Start from core functional flows and generous whitespace before tightening density. (`ref01`, `ref09`)
- Use a strict 4/8px spacing scale (`4, 8, 12, 16, 24, 32, 48, 64px`), restrained font weights, and `45-75ch` body measure. (`ref01`, `ref02`)
- Enforce `>= 4.5:1` body text contrast, `>= 3:1` non-text UI/focus/chart contrast (floored, no rounding up), and `>= 2px` visible `focus-visible:` rings.
- Keep native `<select>` controls and custom filter/menu triggers vertically centered using symmetric `py-*` + readable `leading-*` (or `inline-flex items-center`).
- Polish secondary edges (empty states, errors, settings, mobile `390px`) to the same standard as the hero view. (`ref09`)

## Motion & CSP safety

- Keep interactive transitions in `100-250 ms` using compositor-friendly properties (`transform`, `opacity`) inside external stylesheets.
- Gate non-essential motion, smooth scrolling, and draw animations inside `@media (prefers-reduced-motion: no-preference)`.
- Anchor menus, popovers, drawers, and sheets to their triggering control or viewport edge with asymmetric open/close timing and focus restoration.

## Engineering, security & reliability

- Validate inputs at system boundaries, enforce server-side RBAC/tenant isolation (Postgres Forced RLS where multi-tenant), and never trust client state for authorization or pricing.
- Run zero-downtime migrations (`CONCURRENTLY`, `NOT VALID`), test restores (`ON_ERROR_STOP=on`), and keep payment/order ledgers append-only and idempotent.
- Measure real Core Web Vitals (`LCP <= 2.5 s`, `CLS <= 0.1`, `INP <= 200 ms`) and verify real rendered UI, console/CSP cleanliness, and exit codes before shipping.
- One home per fact: link across standards instead of copying rules into multiple files.

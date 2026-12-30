# Core DONT Bans (Universal Hard Bans)

These bans override every rule in `core/DO.md`, pillar `DO.md` files, and overlays. Break one only with an explicit, documented user override.

## UI & visual bans

- **No decorative status dots.** Never add decorative colored dots (green, emerald, blue, pulsing, or static circles) inside badges, pills, kickers, headers, or cards. Use a dot only for real, runtime-bound live/offline telemetry.
- **No uncentered `<select>` or menu triggers.** Never use fixed `h-*`, `py-0`/`p-0`, or `leading-none` on native `<select>` controls, and never omit `items-center` on flex `combobox`/`listbox`/`menu` triggers.
- **No grey text on colored backgrounds.** Tint foreground text from the background hue (or use tested dark/light tokens) so contrast stays crisp. (`ref01`)
- **No silent interactions or nested clickable cards.** Never omit feedback on user actions, and never nest `<button>`/`<a>`/`<input>` inside a `role="button"` card container.
- **No lazy pop-up error alerts** when inline prevention, auto-recovery, or inline validation can solve the error cleanly. (`ref06`)
- **No `outline-none` without a replacement `focus-visible:` ring** meeting `>= 3:1` contrast change.
- **No hover-only functionality** on touch devices.

## Motion, CSP & accessibility bans

- **No inline `style=` attributes** in shipped markup under strict CSP `style-src-attr 'none'`.
- **No scroll-jacking, layout-thrashing animations** (`width`, `height`, `top`, `left`), or unguarded motion that ignores `prefers-reduced-motion: reduce`. (`ref07`)
- **No `role="img"` on interactive `<svg>` elements** containing focusable children, and no `aria-live` wrapping growing streams or rapid chart scrub readouts.
- **No tab bars overloaded with actions.** Tab bars navigate between sections and preserve per-section state. (`ref05`)

## Backend, data & delivery bans

- **No hardcoded secrets, client-trusted auth/pricing, or destructive unapproved migrations.**
- **No skipping real verification.** Never declare work done from proxies ("it compiles", cached output, self-reports) instead of running checks against the real artifact.
- **No copying entire standards into multiple files.** Link to the single canonical home instead.

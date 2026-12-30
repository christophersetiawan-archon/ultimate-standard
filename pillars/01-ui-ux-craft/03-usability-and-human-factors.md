# 03. Usability and Human Factors

Distilled from **Don't Make Me Think** (`ref03`), **The Design of Everyday Things** (`ref04`), **Apple HIG** (`ref05`), UX psychology (`general-ui-ux.md`), Track 3 of `web-design-brand-color-systems`, and accessibility lessons. Universal laws live in [../../core/DO.md](../../core/DO.md) and [../../core/DONT.md](../../core/DONT.md).

## 1. Krug's Scanning & Wayfinding (`ref03`)

- Users scan pages like billboards, satisfice by picking the first reasonable option, and muddle through.
- **Mindless choices:** Click count matters less than cognitive effort per click. Three obvious steps beat one crowded decision.
- **Persistent wayfinding:** Run the **Krug Trunk Test** on deep interior pages (defined in [../../core/REVIEW-RUBRIC.md](../../core/REVIEW-RUBRIC.md)): Site ID, Page Name, Major Sections, Local Options, Location Indicator, Search.
- **Reservoir of goodwill:** Disclose pricing, limits, and contact/support paths upfront. Accept flexible input formats (phone, dates, spacing) and normalize on the backend.
- **Continuous early testing:** Test prototypes with `3-5` real users early (even 1 user early beats 50 near launch).

## 2. Norman's Interaction Model (`ref04`)

- **Seven principles:** Discoverability, feedback, conceptual model, affordances, signifiers, constraints, natural mapping.
- **Affordances vs signifiers:** Affordances define what is possible; signifiers tell users where and how to act (labels, borders, icons, contrast).
- **Gulf of Execution:** Narrow with clear signifiers, constraints, and natural mapping (align controls spatially with what they affect).
- **Gulf of Evaluation:** Respond within `100 ms` of every action and keep mode, selection, filters, and pending changes visible.
- **Knowledge in the world:** Put syntax, units, formats, and next-step hints directly in the UI instead of relying on memory.
- **Slips vs mistakes & forcing functions:** Prevent catastrophic errors with **interlocks** (required sequence), **lock-ins** (unsaved-change guard, undo window), and **lock-outs** (block invalid states).
- **Double-Diamond discovery:** Diverge/converge on the problem (Discover, Define) before building the solution (Develop, Deliver).

## 3. Apple HIG & Responsive Platform Parity (`ref05`)

- **Clarity, Deference, Depth:** Content takes center stage; reserve translucent floating chrome (Liquid Glass) strictly for navigation and control layers (tab bars, sidebars, toolbars, sheets, popovers).
- **Safe areas:** Keep controls and readable text inside `safeAreaLayoutGuide` / `env(safe-area-inset-*)` to clear notches, Dynamic Island, and home indicators.
- **Dynamic Type & minimums:** `17pt` default / `11pt` min (iOS/iPadOS), `13pt` / `10pt` (macOS), `16pt` / `12pt` (watchOS), `17pt` / `12pt` (visionOS), `29pt` / `23pt` (tvOS).
- **Target sizes:** `>= 44x44 pt/px` touch (`48dp` Material, `60x60 pt` visionOS); `>= 24x24 CSS px` desktop pointer floor (WCAG 2.2 SC 2.5.8).
- **Tab bars vs sidebars:** Tab bars switch top-level sections and preserve per-tab state (never actions, never disabled/hidden tabs). Wide screens promote to a leading sidebar (max 2 levels).
- **Just-in-time permissions:** Request camera/photos/location/contacts only on feature activation with clear purpose strings.

## 4. UX Psychology & Conversion Laws

| Law / Principle | Operational Rule |
|---|---|
| **Smart defaults** | Pre-select the most common choice (`70-90%` never change defaults). Show counts ("12 results waiting"). |
| **Goal gradient** | Never start a user at zero. Pre-count completed steps and show progress momentum. |
| **Reciprocity** | Deliver a useful partial result before asking for sign-up ("Save your report"). |
| **IKEA / endowment** | Let users configure or build before the account wall. Label CTA "Continue", not "Sign up". |
| **Loss framing** | Frame inaction as loss (about 2x stronger than gain). |
| **Price anchoring** | Never show a price in isolation; control the comparison anchor shown first. |
| **Hick's Law** | Cap top-level nav to `5-7` items; group options into `4±1` chunks; highlight 1 primary CTA per viewport. |
| **Fitts's Law** | Place mobile primary CTAs in bottom thumb zone at `44-48px` height. |
| **Jakob's Law** | Follow standard conventions (logo top-left, search/account/cart top-right). |

## 5. Forms, Contrast & Accessibility Matrix

- **Forms:** Single-column, `7-8` essential checkout fields max (`12-14` total elements per Baymard), persistent visible `<label>` above each input, validate on `blur` or submit (never mid-keystroke), preserve all values on error, explain cause + fix.
- **WCAG 2.2 + APCA dual check (floor to 2 decimals, never round up):**
  - Body text: `>= 4.5:1` (`|Lc| >= 75` preferred, `>= 60` UI/muted minimum).
  - Large text (`>= 24px` regular or `>= 18.67px` bold): `>= 3.0:1`.
  - Non-text UI borders, focus rings, chart marks: `>= 3.0:1`.
- **Focus management:** `>= 2px` solid `:focus-visible` outline (`outline-offset: 2px`), distinct from selected state. Re-scope `--focus-ring` inside light paper panels on dark canvases. Set `scroll-padding-top` / `scroll-padding-bottom` for sticky headers/docks (SC 2.4.11).
- **8-State component matrix:** Every interactive control handles `default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`, `empty`, and `error`.
- **Interactive card isolation:** Never nest `<button>`, `<a>`, `<input>`, or `<select>` inside a `role="button"` card. Split into sibling `.card-main` (ignores text-selection drags) and `.card-actions`, plus a focusable `Open` / `Trace` button. Inline row actions execute in place and never force-open a drawer (`if (activeDrawerId === itemId)`).
- **`<select>` & trigger centering:** Enforced globally by `check-select-centering.mjs` and ESLint `select-centering.mjs`. Use symmetric `py-2.5 leading-5` (never fixed `h-*`, `py-0`/`p-0`, `leading-none`) on native `<select>`, and `inline-flex items-center` on custom `combobox`/`listbox`/`menu` triggers.
- **Keyboard shortcuts:** Gate single-character shortcuts (`j`/`k`, `N`, `E`) outside form inputs with a visible `Shortcuts: On/Off` toggle or `Alt+` modifiers (SC 2.1.4).
- **Live regions:** Put `aria-live="polite" aria-atomic="true"` on compact status lines or coalesced single-toast banners, never on growing feeds or rapid chart scrubbers.

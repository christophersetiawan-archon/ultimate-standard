# Unified Review Rubric (Ultimate Standard)

Master audit scorecard combining our 100-point UI/UX Critique Rubric, the **Steve Jobs Design Review Gate**, **Krug Trunk Test**, **Norman Interaction Checks**, **Lean UX Validation Gate**, **Awwwards SOTD/Developer Weights**, and release/security gates.

## 1. P0 Release Blockers (any fail = HOLD)

- Any violation of [DONT.md](DONT.md) (decorative status dot, broken `<select>` centering, inline `style=` under strict CSP, missing `focus-visible:` ring, nested clickable cards).
- Text contrast `< 4.5:1` (`< 3:1` for large text) or non-text UI/chart/focus contrast `< 3:1` (floored, no rounding up).
- Console errors, CSP `securitypolicyviolation` events, horizontal overflow at `390px` or `1440px`, or broken primary links/flows.
- Client-trusted auth/pricing, missing server-side RBAC/RLS, unverified webhook signatures, or failed build/test/lint checks.
- Core Web Vitals failing on key marketing/landing routes (`LCP > 2.5 s`, `CLS > 0.1`, `INP > 200 ms`).

## 2. 100-Point UI/UX & Craft Scorecard

Use during repo audits and pre-launch reviews. Pass threshold: `>= 85/100` for flagship sites, `>= 80/100` for internal dashboards/tools, zero P0 blockers.

| Category | Max Pts | Source Alignment | What is scored |
|---|---|---|---|
| Visual hierarchy & spacing | 20 | `ref01`, Awwwards Design (40% share) | 4/8px rhythm, grayscale hierarchy, whitespace, feature-first layout, crisp depth |
| Typography & readability | 15 | `ref02`, `ref01` | Invisible body type, `45-75ch` measure, tight heading tracking, 2-weight restraint, clean loading |
| Usability & navigation | 20 | `ref03`, `ref04`, `ref05`, Awwwards Usability (30%) | Trunk Test pass, mindless choices, signifiers, `< 100 ms` feedback, `44px` hit areas |
| Color, contrast & brand | 15 | OKLCH, Sanzo Wada, WCAG 2.2/APCA | 60-30-10 balance, semantic consistency, light/dark token integrity, no grey-on-color |
| Interaction, motion & craft | 15 | `ref06`, `ref07`, Origin-Aware Motion | 4-part microinteractions, asymmetric edge-anchored motion, CSP-safe CSS/WAAPI, Craft ROI Gate |
| Engineering & a11y parity | 15 | Awwwards Dev Award, WCAG 2.2 | Semantics, keyboard/roving tabindex, `prefers-reduced-motion`, zero CSP/console errors, CWV |

## 3. Qualitative Review Gates

### A. Steve Jobs Design Review Gate (`ref09`)
1. **Subtraction**: What can be cut right now without hurting the core job? Cut "good ideas" that dilute focus.
2. **Clarity**: Can a first-time user complete the core job without explanation ("how it works" over "how it looks")?
3. **End-to-end feel**: Do navigation, loading, transition, and completion flow as one coherent product?
4. **Back of the fence**: Are empty states, error states, settings, and mobile `390px` crafted to the same bar as the hero?

### B. Krug Trunk Test (`ref03`)
On any interior page, a blindfolded reader dropped in must immediately answer:
1. What site is this? (Logo/identity)
2. What page am I on? (Page heading)
3. What are the major sections? (Global nav)
4. What are my options at this level? (Local nav)
5. Where am I in the scheme of things? ("You are here" indicator)
6. How do I search? (When applicable)

### C. Norman Interaction Check (`ref04`)
1. **Gulf of Execution**: Can the user easily discover the control, read its signifier, and predict what happens?
2. **Gulf of Evaluation**: Does the system respond in `< 100 ms` and clearly show the new state?
3. **Error Safety**: Are destructive actions protected by constraints, forcing functions, confirmation, or undo (slips vs mistakes)?

### D. Lean UX Validation Gate (`ref08`)
Before large UI rewrites or conversion experiments, confirm:
1. Hypothesis written: *"We believe `[outcome]` will be achieved if `[user]` attains `[benefit]` with `[feature]`."*
2. Success metric defined upfront (qualitative, quantitative, or KPI change).
3. Smallest valid experiment chosen before building full speculative scope.

### E. Awwwards Benchmark Reference (`ref07`)
- **SOTD weights**: Design 40%, Usability 30%, Creativity 20%, Content 10% (trimmed jury average; `>= 6.5` Honorable Mention, `>= 7.0` Developer Award).
- **Developer Award weights**: WPO 20%, RWD/Mobile 20%, Semantics/SEO 20%, Markup/Metadata 15%, Animations/Transitions 15%, Accessibility 10%.

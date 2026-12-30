# Pillar 01: UI/UX Craft DONT Bans (Deltas)

Hard bans extending [../../core/DONT.md](../../core/DONT.md). No rule in [DO.md](DO.md), a chapter, or an overlay overrides any ban here or in `core/DONT.md`.

## Visual systems & typography bans

- Never design the page shell, navbar, or sidebar before designing at least one core feature. (`ref01`)
- Never rely on font size alone for hierarchy, upscale `16-24px` UI icons to display sizes (`64-96px`), or wrap every card/row in heavy `1px` borders ("borderitis"). (`ref01`)
- Never give every action button on a screen a solid primary background color. (`ref01`)
- Never use uniform, un-offset, single-layer blurry drop shadows, or heavy drop shadows for dark-mode elevation. (`ref01`)
- Never set body copy in fixed-pixel `line-height`, multi-line ALL CAPS, ultra-thin hairline faces at small sizes, or pair two near-identical typefaces that conflict. (`ref02`)
- Never let long-form prose span `1200px+` without a `45-75ch` `max-width`, or mix more than 2 font families (plus optional mono) and 3 weights per surface. (`ref02`)
- Never ship generic unmotivated purple-pink gradients, neon glow borders, or full-screen blurred blobs as default SaaS hero chrome.

## Usability, contrast & form bans

- Never round up computed WCAG contrast ratios (for example treating `4.46:1` as `4.5:1`); always floor to 2 decimal places.
- Never pair white text (`#FFFFFF`) with vivid lime (`#D4F542`), yellow (`#FFD600`), orange (`#FF7A00`), or coral (`#FF5C4D`) fills; use dark charcoal/black ink (`>= 4.5:1`).
- Never drop readable metadata below `4.5:1` by applying raw `opacity-50`/`opacity-75`/`opacity-80` utilities.
- Never use input `placeholder` text in place of a persistent `<label>`, validate mid-keystroke, or wipe user input on validation failure.
- Never introduce persistent hidden modes without visible state signage and zero-friction exit. (`ref06`)
- Never hide critical actions behind minimalist flat text or unlabeled mystery icons on mobile, or apply Liquid Glass/heavy blur to dense content layers. (`ref03`, `ref05`)
- Never trigger permission prompts eagerly on launch or rely on arbitrary "three-click rule" flattening that creates ambiguous choices. (`ref03`, `ref05`)

## Motion, interaction & CSP bans

- Never emit `setAttribute('style', ...)`, `style.cssText`, `element.style.setProperty(...)`, JSX `style={{ ... }}`, or WAAPI `animation.commitStyles()` under strict CSP `style-src-attr 'none'`.
- Never place `overflow: hidden`, `overflow: auto`, `overflow: scroll`, or `overflow-x: hidden` on ancestors of `position: sticky` panels.
- Never trap readable content at `opacity: 0` awaiting `animation-timeline: view()` or JS observers; always ship a visible baseline outside `@supports`.
- Never hide the OS cursor (`cursor: none`), displace clickable hit targets away from the pointer, or spawn unbounded `fill: 'forwards'` WAAPI instances on `mousemove`.
- Never put `loading="lazy"` on the LCP hero image, lock the hero behind multi-second splash preloaders, or ship unpausable autoplaying `<video>` over `5 s`. (`ref07`)
- Never omit `aria-hidden="true"` on duplicate text spans inside dual-layer hover slide buttons, or clear chart hover on bubbling `pointerout`.
- Never apply `scaleY` to inflate bar heights on hover (Tufte Lie Factor) or lift rapid `hoveredKey` state to a full dashboard page root.
- Never replay heavy entrance animations on repeat switches inside 8-hour operational consoles, or add `animate-pulse` to static badges/icons.

## Color, rebranding & critique bans

- Never generate UI tonal ramps by linearly stepping HSL `L%` or Sass `darken()`/`lighten()`.
- Never perform a "big-bang" component-by-component rebrand rewrite before establishing a semantic token layer.
- Never paste raw Sanzo Wada print swatches straight into UI text/borders/fills without running OKLCH contrast verification, and never fabricate Vol. 2 HEX values or Japanese names.
- Never ship a feature only because the tech exists, punish teams for disproved Lean UX hypotheses, or leave review action items without one named DRI. (`ref08`, `ref09`)

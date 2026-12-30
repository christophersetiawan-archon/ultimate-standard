---
name: jobs-review
description: "Run the 4-part Steve Jobs Design Review Gate (Subtraction, Clarity, End-to-End Feel, Back of the Fence) on any UI, feature, or user flow. Read-only by default; pass `fix` to simplify."
disable-model-invocation: true
---

# Steve Jobs Design Review (`/jobs-review`)

Critique a screen, product flow, or feature spec through the 4-part simplicity and craft filter documented in `../../pillars/01-ui-ux-craft/06-critique-and-lean-ux.md` (`ref09`) and `../../core/REVIEW-RUBRIC.md`.

## Load only what this review needs

1. `../../core/REVIEW-RUBRIC.md` (Section 3A: Steve Jobs Design Review Gate)
2. `../../pillars/01-ui-ux-craft/06-critique-and-lean-ux.md`
3. Target screen, component files, or live URL.

## The 4-part gate

1. **Subtraction ("say no to 1,000 things"):** list every button, card, badge, setting, paragraph, or option that does not directly serve the user's primary job. Propose deleting or collapsing it.
2. **Clarity ("how it works" over "how it looks"):** trace the first-time user path from entry to completion. Flag every step that forces guessing, decoding, or extra explanation. Check whether the flow works backward from the customer experience rather than internal implementation.
3. **End-to-end feel:** check transitions across navigation, loading, confirmation, and recovery. Flag jarring seam breaks or inconsistent vocabulary across screens.
4. **Back of the fence:** inspect the unglamorous edges (empty states, error messages, settings screens, loading skeletons, and `390px` mobile views). Flag any edge treated worse than the hero screen.

## Mode check

- **Default (read-only):** return the cut list, friction points, hidden-edge gaps, and one named DRI action per issue. Edit no files.
- **`fix` mode (`/jobs-review fix`):** execute the approved cuts and edge-state polish, then re-verify affected routes and tests.

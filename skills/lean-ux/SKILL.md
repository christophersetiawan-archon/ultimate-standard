---
name: lean-ux
description: "Run the Lean UX hypothesis, 8-box canvas, and smallest-valid-experiment gate before building speculative UI or conversion changes."
disable-model-invocation: true
---

# Lean UX Gate (`/lean-ux`)

Prevent wasted build scope by turning a feature idea, redesign request, or conversion problem into a testable Lean UX hypothesis and minimal experiment (`ref08`).

## Load only what this gate needs

1. `../../core/REVIEW-RUBRIC.md` (Section 3D: Lean UX Validation Gate)
2. `../../pillars/01-ui-ux-craft/06-critique-and-lean-ux.md`
3. Project context/PRD if present.

## Steps

1. **State the outcome (not the output):** distinguish the user/business behavior change from the feature being requested.
2. **Surface hidden assumptions:** list the 3-5 riskiest assumptions about user need, value, usability, and feasibility.
3. **Write the testable hypothesis:**
   - *"We believe that `[business outcome]` will be achieved if `[user]` attains `[benefit]` with `[feature]`."*
4. **Define pass/fail market feedback upfront:**
   - *"We will know we are `[right/wrong]` when we see `[qualitative feedback]` and/or `[quantitative metric / KPI change]`."*
5. **Check the 8-box Lean UX Canvas:** Business Problem, Business Outcomes, Users, User Outcomes & Benefits, Solutions, Hypotheses, Most Important Thing to Learn First, Least Work Needed to Learn It.
6. **Pick the smallest valid experiment:** prefer a prototype, A/B copy test, fake-door test, or 3-to-5 user test (`ref03`) before coding a full feature.

## Output

Return the filled hypothesis statement, riskiest assumption, pass/fail threshold, and one smallest experiment to run first.

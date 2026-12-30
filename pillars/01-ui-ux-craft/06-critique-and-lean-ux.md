# 06. Critique and Lean UX

Distilled from **Lean UX (3rd ed.)** (`ref08`) and **Steve Jobs Design Review** (`ref09`). Pair with the master scorecard and qualitative gates in [../../core/REVIEW-RUBRIC.md](../../core/REVIEW-RUBRIC.md).

## 1. Lean UX Outcomes & Canvas (`ref08`)

Measure success by observable changes in user behavior that move business metrics, not by velocity, story points, wireframes, or features shipped.

**8-Box Lean UX Canvas (sequence discovery before coding):**
1. **Business Problem:** Concrete problem with no prescribed UI solution baked in.
2. **Business Outcomes:** At least one measurable change in customer behavior.
3. **Users & Customers:** Specific segment or proto-persona (not "everyone").
4. **User Benefits:** User goal or motivation, distinct from the feature.
5. **Solution Ideas:** Candidate features or changes.
6. **Hypotheses:** One statement per single feature (never bundle multiple features into one test).
7. **Riskiest Assumption:** Isolate value risk before technical feasibility risk.
8. **Minimum Viable Experiments:** Cheapest test that can disprove Box 7 this sprint.

**Hypothesis & Signal Template:**
> "We believe `[business outcome]` will be achieved if `[user]` attains `[benefit]` with `[feature]`."
> "We will know we're `[right/wrong]` when we see `[qualitative feedback]` and/or `[quantitative metric]` and/or `[KPI change]`."

**Operating rules:**
- Draft proto-personas jointly across product, design, and engineering; label every trait as an assumption to verify.
- Run dual-track agile (discovery and delivery in parallel every sprint), never as a one-time upfront phase.
- Treat invalidated hypotheses as cheap data that prevented wasted build. Log both validated and invalidated results so settled questions are not re-tested.
- Agree on pass/fail thresholds before launching any A/B test or rollout.

## 2. Steve Jobs Design Review Gate (`ref09`)

Visual polish is not a paint pass after engineering. Structure, interaction behavior, copy, latency, and aesthetics are critiqued together inside the **live product**.

1. **Subtraction:** Cut at least one redundant control, menu level, or decision point before approving a new element. Say no to "good ideas" that dilute the core workflow.
2. **Clarity:** Start from the user's task and work backward to architecture. Target completing the primary task in 3 clicks/steps or fewer without explanation.
3. **End-to-end feel ("the whole widget"):** Review UI, copy, loading, transition, latency, and error recovery as one continuous flow.
4. **Back of the fence:** Audit empty states, loading states, error states, settings, and mobile `390px` to the exact same bar as the hero view.

**Review room hygiene & DRI:**
- Keep review rooms small (only contributors who directly own the surface).
- Assign exactly **one named DRI** (Directly Responsible Individual) to every action item recorded during review. Never assign follow-ups to a team, channel, or committee.

## 3. Running a Complete Pillar 01 Audit

1. Check P0 blockers and [DONT.md](DONT.md) / [../../core/DONT.md](../../core/DONT.md).
2. Score the 100-point rubric in [../../core/REVIEW-RUBRIC.md](../../core/REVIEW-RUBRIC.md) (`>= 85` flagship, `>= 80` internal dashboards/tools).
3. Run the Krug Trunk Test (`ref03`) and Norman Interaction Check (`ref04`).
4. Run the Jobs 4-part gate (`ref09`) and assign one DRI per finding.
5. Before large rewrites, verify a Lean UX hypothesis (`ref08`) and cheapest experiment are written.

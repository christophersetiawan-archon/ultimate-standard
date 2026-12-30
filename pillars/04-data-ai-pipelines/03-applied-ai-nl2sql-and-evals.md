# Applied AI Pipelines, Safe NL2SQL, Structured Outputs, and Evals

Secures LLM/VLM workflows, executes natural-language SQL safely under PostgreSQL RLS, validates structured JSON outputs, and calibrates evaluation suites. Supports [DO.md](DO.md) and [DONT.md](DONT.md).

## 1. OWASP prompt-injection and agent security boundaries

- LLMs process instructions and data in the same token stream without hardware separation (`ai-owasp-prompt-injection`). Input deny lists and regex filters catch known phrases for telemetry, logging, and rate limiting only, never as a primary security boundary.
- Quarantine untrusted inputs (OCR invoices, PDF text, customer WA/IG/TG messages) in a parsing step with zero write tools.
- Separate LLM decision-making from deterministic execution using an independent policy service outside the agent loop (`ai-owasp-agent-security`). Bind approvals to the acting user, exact parameters, validity window, and single-use consumption. Never accept a bare `user_confirmed` boolean from inside the agent loop.
- Fail closed whenever risk classification, approval validation, policy lookup, caliper model, VLM judge, or audit logging errors or times out (`ai-owasp-agent-security`).

## 2. Safe NL2SQL over PostgreSQL RLS

Execute natural-language analytics queries in five mandatory stages:

1. Convert natural-language questions to structured query parameters or SQL against an allowlisted read-only view layer.
2. Parse and reject non-`SELECT` statements, `SET` commands, and disallowed tables via AST inspection before execution.
3. Run queries under a dedicated read-only PostgreSQL role that lacks `BYPASSRLS` and does not own the tables (`ai-pg-rls`).
4. Apply `ENABLE ROW LEVEL SECURITY` (default-deny when no policy exists) and `ALTER TABLE ... FORCE ROW LEVEL SECURITY` wherever table owners can query tables (`ai-pg-rls`).
5. Wrap execution in a statement timeout and serialize results into `AnalyticsChartResponse` (see [01-analytics-pipeline-and-chart-grammar.md](01-analytics-pipeline-and-chart-grammar.md)).

## 3. Structured outputs and domain validation

- Constrained JSON decoding compiles schemas into token state machines, so overly deep or heavily branching schemas can fail with `400 INVALID_ARGUMENT` (`ai-gemini-structured-output`).
- Grammar-constrained JSON guarantees syntax only. Always run Zod or equivalent application validation to enforce numeric ranges, `minLength`/`maxLength`, `uniqueItems`, catalog SKU existence, and invoice cross-field math (`ai-gemini-structured-output`).
- Distinguish semantic errors (wrong fiscal window, unit mismatch, double-counted returns) from syntax errors and escalate uncertain outputs to HITL review. See [../01-ui-ux-craft/overlays/erp-pos-ocr-workstations.md](../01-ui-ux-craft/overlays/erp-pos-ocr-workstations.md).

## 4. Calibrated evaluations, `Unknown` abstention, and `pass^k`

- Seed deterministic evaluation suites early with 20 to 50 real failure cases from chat logs, OCR invoices, or ERP queries (`ai-anthropic-evals`). Graduate passing suites into permanent regression gates before model or prompt changes.
- Require every LLM-as-judge or VLM identity judge (such as CrayonsCraft's identity judge) to expose an explicit `Unknown` abstention output when visual or textual evidence is insufficient, routing those rows to human review (`ai-anthropic-evals`).
- Calibrate judges periodically against human-labeled samples (`ai-anthropic-evals`).
- Track `pass^k` (probability that all `k` trials succeed) alongside average accuracy for customer-facing order parsing, OCR, and ERP query workflows rather than `pass@k` alone. A 75% single-trial success rate drops to `(0.75)^3 = 42%` (approx. `42.2%`) at `pass^3` (`ai-anthropic-evals`).

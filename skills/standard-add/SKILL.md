---
name: standard-add
description: "Add or update a rule, overlay, or researched framework inside Ultimate Standard using one canonical home, link/contrast verification, token-budget check, and optional local incremental Drive sync."
disable-model-invocation: true
---

# Add to Ultimate Standard (`/standard-add`)

Ingest a new rule, framework, or standard update without creating duplication, broken links, or token bloat.

## Load first

1. `../../_templates/rule-addition-checklist.md`
2. `../../CONTEXT.md`
3. The target pillar's `AGENTS.md` and `references/sources.md`.

## Steps

1. **Find the single owning file.** Search `../../core/` and `../../pillars/` before creating anything. Update the existing rule instead of duplicating.
2. **Verify evidence.** Require primary source URL, date, and evidence tier (official docs, peer-reviewed research, foundational book, practitioner book, or standard).
3. **Place strictly by scope:**
   - Applies to every project -> `../../core/DO.md` or `../../core/DONT.md` (one line per rule).
   - Applies to one domain -> matching pillar `DO.md`, `DONT.md`, or topic spec.
   - Applies to one surface type -> `overlays/<surface>.md` (deltas only).
4. **Update provenance.** Record the source in the owning pillar's `references/sources.md`.
5. **Run verification gates (from the `ultimate-standard/` root):**
   ```bash
   python -I _tools/links.py .
   node _tools/verify-wada-contrast.mjs   # only when color tokens or palettes changed
   ```
   Confirm active load (`AGENTS.md` + `CONTEXT.md` + `core/DO.md` + `core/DONT.md` + modified pillar `AGENTS.md`/`DO.md`/`DONT.md`) remains `<= 8,000` tokens.
6. **Optional local knowledge-base sync:** if the current workspace contains a parent knowledge base with `llm-wiki/` and `_tools/sync-drive-delta.ps1`, append a dated entry to `llm-wiki/wiki/log.md` and run:
   ```powershell
   powershell -File "<kb-root>\_tools\sync-drive-delta.ps1" -Files <changed-files> -RebuildZip
   ```
   This refreshes the local backup ZIP and updates only the changed files plus backup ZIP on Google Drive (`2-5` API calls).

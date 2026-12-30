# Rule Addition Checklist

Use this checklist whenever adding a new standard, rule, overlay, or book reference to `ultimate-standard/`.

1. **Check for an existing home.** Search `core/` and `pillars/` first. Update the existing rule instead of creating a duplicate.
2. **Verify evidence.** Research new external sources into `../research/<domain>/<YYYY-MM-DD>-<slug>/` and pass `quotes.py` (`> 0 quotes checked`) and `links.py` (`0 broken`).
3. **Classify placement.**
   - Applies to every project -> `core/DO.md` or `core/DONT.md` (keep short, 1 line per rule).
   - Applies to one domain -> `pillars/<NN>-<slug>/DO.md`, `DONT.md`, or topic file.
   - Applies only to one surface type (e.g., POS, hospitality) -> `pillars/<NN>-<slug>/overlays/<surface>.md` (deltas only).
4. **Write testable rules.** Imperative, one idea per line, exact numbers where applicable, source tag (`refNN` or bundle slug).
5. **Update references & indexes.** Add source row to the pillar's `references/sources.md`.
6. **Verify before stopping.**
   - Run `python -I _tools/links.py .` (`0 broken`).
   - Run `node _tools/verify-wada-contrast.mjs` if touching color tokens.
   - Confirm active load stays under ~8,000 tokens (`AGENTS.md` + `CONTEXT.md` + `core/` + pillar entry files).

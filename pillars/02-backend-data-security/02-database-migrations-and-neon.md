# 02. Zero-Downtime Database Migrations & Neon

Merged from `database-migrations-and-neon` (`2026-12-26-company-standards-wave-3`, `w3m-*` keys). Protects live Forced-RLS PostgreSQL deployments (e.g., MyChiz Prisma 7 with 58 tables, CrayonsCraft Drizzle with 53 tables).

## 1. Expand-and-contract four-phase sequence

1. **Expand:** Add nullable columns or non-volatile defaults (metadata-only, no rewrite), add `NOT VALID` constraints, build `CREATE INDEX CONCURRENTLY` outside transactions, and create RLS policies atomically with `FORCE ROW LEVEL SECURITY` (`w3m-pg-altertable`, `w3m-pg-createindex`).
2. **Dual-write and backfill:** Ship application code writing both old and new shapes. Backfill historical rows in bounded batches.
3. **Validate and cutover:** Run `VALIDATE CONSTRAINT` (`SHARE UPDATE EXCLUSIVE`, allowing concurrent reads and writes), switch reads to the new shape, and verify live health.
4. **Contract:** Remove old references in app code first, then drop obsolete columns or indexes in a later migration.

## 2. PostgreSQL lock and rewrite hazards

- **Concurrent indexes:** `CREATE INDEX CONCURRENTLY` cannot run inside a multi-statement SQL transaction block. If it fails on deadlock or uniqueness conflict, PostgreSQL leaves an `INVALID` index that still adds write overhead (and unique invalid indexes still block duplicates). Inspect and drop any `INVALID` index before retrying (`w3m-pg-createindex`).
- **Constraints without full-table lock:** Split new foreign-key and `CHECK` constraints into two steps:
  ```sql
  ALTER TABLE orders ADD CONSTRAINT fk_orders_customer
    FOREIGN KEY (customer_id) REFERENCES customers(id) NOT VALID;
  ALTER TABLE orders VALIDATE CONSTRAINT fk_orders_customer;
  ```
- **Subcommand lock escalation:** `ALTER TABLE` takes `ACCESS EXCLUSIVE` by default and applies the strictest subcommand lock to the entire statement. Separate lightweight metadata `ALTER TABLE` commands from lock-heavy subcommands (`w3m-pg-altertable`).
- **Table rewrite hazards:** Never add volatile `DEFAULT`s (such as `clock_timestamp()`), stored generated columns, identity columns, or constrained domain types directly on hot tables; each rewrites the entire table and indexes (`w3m-pg-altertable`).
- **Forced RLS parity:** Create new tables, their RLS policies, and `FORCE ROW LEVEL SECURITY` in the same migration unit, running a post-migration parity check across all tenant tables. Under `FORCE ROW LEVEL SECURITY`, policies apply even to the table owner (`w3m-pg-altertable`); data backfills running as owner must satisfy policy checks without leaving tables default-denied.

## 3. Neon branching rules (`w3m-neon-branching`)

- Rehearse non-trivial migrations on isolated copy-on-write Neon branches (zero load on parent production; use schema-only branches when PII cloning is disallowed).
- Branches copy sequence and identity states verbatim, so parent and branch can generate colliding IDs. Never compare or merge rows across branches by generated sequence or identity ID alone.
- Confirm the PITR history window before major migrations (defaults: `6` hours Free, `1` day paid; configurable up to `7` days Launch / `30` days Scale).

## 4. Prisma 7 and Drizzle runbooks

- **Prisma 7 (`w3m-prisma-hotfix`):**
  - Run `migrate deploy`, `migrate diff`, and `db execute` against direct unpooled Neon URLs (avoiding PgBouncer `prepared statement "s0" already exists`).
  - The `--url` flag is removed from `prisma db execute` in v7; pass `--config prisma.config.prod.ts`.
  - Run out-of-band concurrent indexes outside Prisma's transaction wrapper and reconcile via `prisma migrate resolve --applied`.
  - Clear failed `_prisma_migrations` rows before running subsequent deploys (one failed migration halts the queue until marked `--rolled-back` or `--applied`).
- **Drizzle (`w3m-drizzle-migrations`):**
  - Use codebase-first versioned SQL (`drizzle-kit generate` + `migrate`) committed to version control.
  - Never run `drizzle-kit push` directly against production.
  - Run migrations once as a dedicated deploy step, never on serverless cold starts.
  - Review generated SQL for lock hazards, volatile defaults, and Forced RLS parity before promoting.

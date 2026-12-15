---
name: sql-global-data
description: "Global Data in SQL - Session-scoped state, `##temp` tables, sequence-like flags, or configuration rows that procedures read and mutate implicitly."
globs: "**/*.sql"
alwaysApply: false
---

# Global Data (SQL)

Category: Couplers

Session-scoped state, `##temp` tables, sequence-like flags, or configuration rows that procedures read and mutate implicitly.

## Signs

- Behaviour depends on state set earlier in the session.
- Results differ depending on call order.
- Callers cannot tell from the signature what the procedure depends on.

## Fix

Pass the values as parameters, or scope the state to a transaction and module that owns it.

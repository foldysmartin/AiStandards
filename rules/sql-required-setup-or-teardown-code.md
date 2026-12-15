---
name: sql-required-setup-or-teardown-code
description: "Required Setup or Teardown Code in SQL - Every caller must remember extra steps - opening and committing transactions, setting session context, creating or dropping temp tables, resetting isolation levels."
globs: "**/*.sql"
alwaysApply: false
---

# Required Setup or Teardown Code (SQL)

Category: Bloaters

Every caller must remember extra steps - opening and committing transactions, setting session context, creating or dropping temp tables, resetting isolation levels.

## Signs

- Procedures repeat the same setup and cleanup.
- Forgetting a step corrupts or leaks state.
- Behaviour depends on the caller preparing the session.

## Fix

Provide procedures or modules that own their transaction and context; keep setup inside the object that needs it.

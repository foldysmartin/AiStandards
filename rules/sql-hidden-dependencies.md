---
name: sql-hidden-dependencies
description: "Hidden Dependencies in SQL - A procedure or view depends implicitly on session settings, search path, `GETDATE()`, `CURRENT_USER`, or configuration it does not accept as parameters."
globs: "**/*.sql"
alwaysApply: false
---

# Hidden Dependencies (SQL)

Category: Couplers

A procedure or view depends implicitly on session settings, search path, `GETDATE()`, `CURRENT_USER`, or configuration it does not accept as parameters.

## Signs

- The object works in one environment and fails in another.
- Tests must set session state to reproduce a result.
- The signature does not mention what the object reads.

## Fix

Pass the values as parameters; scope any remaining context explicitly to the calling module or transaction.

---
name: sql-status-variable
description: "Status Variable in SQL - A status column drives control flow across many queries and procedures, and the valid transitions are enforced nowhere."
globs: "**/*.sql"
alwaysApply: false
---

# Status Variable (SQL)

Category: Data

A status column drives control flow across many queries and procedures, and the valid transitions are enforced nowhere.

## Signs

- Several status columns combine to represent one state.
- Impossible states are representable in the table.
- Every consumer interprets the status differently.

## Fix

Model the state with a lookup table, a check constraint, and transitions enforced in the owning procedure; keep the current state in one column.

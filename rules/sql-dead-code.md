---
name: sql-dead-code
description: "Dead Code in SQL - Unused columns, tables, views, indexes, or unreachable `IF` branches in procedures and migrations."
globs: "**/*.sql"
alwaysApply: false
---

# Dead Code (SQL)

Category: Dispensables

Unused columns, tables, views, indexes, or unreachable `IF` branches in procedures and migrations.

## Signs

- Nothing references the object or column.
- A branch can never evaluate true given the data constraints.
- A migration creates a column that no query reads.

## Fix

Drop unreferenced objects in a migration; delete unreachable branches. Version control remembers.

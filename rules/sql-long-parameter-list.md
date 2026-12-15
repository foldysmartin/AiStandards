---
name: sql-long-parameter-list
description: "Long Parameter List in SQL - More parameters than a caller can pass correctly without looking them up, or a parameter list encoding a row to insert or match."
globs: "**/*.sql"
alwaysApply: false
---

# Long Parameter List (SQL)

Category: Bloaters

More parameters than a caller can pass correctly without looking them up, or a parameter list encoding a row to insert or match.

## Signs

- Callers must check the signature for order.
- Parameters of the same type sit adjacent.
- Several parameters always travel together and mirror table columns.

## Fix

Group parameters into a table-valued parameter or a single JSON/row argument, or split the procedure per use case.

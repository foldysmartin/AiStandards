---
name: sql-imperative-loops
description: "Imperative Loops in SQL - Row-by-row procedural processing where one set-based statement expresses the intent: cursors, `WHILE` loops over a result set, or per-row scalar functions in a query. Prefer set-based operations - SQL has no collection pipeline, so the set-based statement is the functional equivalent."
globs: "**/*.sql"
alwaysApply: false
---

# Imperative Loops (SQL)

Category: Functional Abusers

Row-by-row procedural processing where one set-based statement expresses the intent: cursors, `WHILE` loops over a result set, or per-row scalar functions in a query. Prefer set-based operations - SQL has no collection pipeline, so the set-based statement is the functional equivalent.

## Signs

- A cursor loops over rows to accumulate a result.
- A `WHILE` loop repeatedly updates the same table.
- A scalar function or subquery runs once per row where a join or CTE would do it once.

## Fix

Rewrite as a single set-based statement: joins, `GROUP BY`, window functions, `MERGE`, or a recursive CTE for hierarchies. Reserve cursors for row-by-row procedural work that cannot be expressed set-based, and say why in a comment.

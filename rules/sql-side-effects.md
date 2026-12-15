---
name: sql-side-effects
description: "Side Effects in SQL - A function or view mutates state, triggers cause implicit writes, or a query depends on and advances sequence-like state."
globs: "**/*.sql"
alwaysApply: false
---

# Side Effects (SQL)

Category: Couplers

A function or view mutates state, triggers cause implicit writes, or a query depends on and advances sequence-like state.

## Signs

- Calling the object changes data beyond the result.
- Reordering or re-running changes results.
- The name suggests a read.

## Fix

Keep reads as views or pure functions and writes in procedures, and avoid triggers that hide writes from the caller.

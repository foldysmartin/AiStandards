---
name: sql-middle-man
description: "Middle Man in SQL - A view only selects from another view, or a procedure only calls another procedure, adding nothing."
globs: "**/*.sql"
alwaysApply: false
---

# Middle Man (SQL)

Category: Dispensables

A view only selects from another view, or a procedure only calls another procedure, adding nothing.

## Signs

- Most of the object only forwards.
- Removing it would simplify consumers.
- It adds no rule, filter, or shape.

## Fix

Remove it and have consumers use the target directly, or keep it only when it adds a rule, filter, or access boundary.

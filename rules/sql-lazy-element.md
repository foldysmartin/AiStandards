---
name: sql-lazy-element
description: "Lazy Element in SQL - An object adds nothing - a view that selects every column from one table unchanged, a function wrapping a built-in, a procedure with a single statement."
globs: "**/*.sql"
alwaysApply: false
---

# Lazy Element (SQL)

Category: Dispensables

An object adds nothing - a view that selects every column from one table unchanged, a function wrapping a built-in, a procedure with a single statement.

## Signs

- Deleting it would leave callers with the same behaviour.
- It only renames or forwards.
- It adds no rule or shape of its own.

## Fix

Inline it into its consumers or drop the redundant layer.

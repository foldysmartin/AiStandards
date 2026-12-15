---
name: sql-special-case
description: "Special Case in SQL - Scattered special-value handling for one edge case - magic sentinel values in many queries, `NULL` meaning something special, a placeholder row."
globs: "**/*.sql"
alwaysApply: false
---

# Special Case (SQL)

Category: Bloaters

Scattered special-value handling for one edge case - magic sentinel values in many queries, `NULL` meaning something special, a placeholder row.

## Signs

- The same sentinel is checked in many objects.
- Each new query must remember the case.
- The model cannot express the case directly.

## Fix

Model the case explicitly: a lookup row, a nullable column with a documented meaning, or a view that normalises the case once.

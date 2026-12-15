---
name: sql-large-class
description: "Large Class in SQL - A procedure, view, or table carries too many responsibilities - a procedure orchestrating several domains, a table holding unrelated concepts, a view reshaping everything."
globs: "**/*.sql"
alwaysApply: false
---

# Large Class (SQL)

Category: Bloaters

A procedure, view, or table carries too many responsibilities - a procedure orchestrating several domains, a table holding unrelated concepts, a view reshaping everything.

## Signs

- The object keeps growing with each feature.
- Several unrelated consumers drive its shape.
- Changes for one consumer risk others.

## Fix

Split by responsibility: separate procedures per use case, normalise unrelated columns into their own tables, or expose narrower views.

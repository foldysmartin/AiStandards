---
name: sql-fallacious-comment
description: "Fallacious Comment in SQL - A comment in a procedure, view, or migration is wrong or stale, or claims a constraint the schema does not enforce."
globs: "**/*.sql"
alwaysApply: false
---

# Fallacious Comment (SQL)

Category: Dispensables

A comment in a procedure, view, or migration is wrong or stale, or claims a constraint the schema does not enforce.

## Signs

- The comment contradicts the statement next to it.
- The comment was accurate before a schema change.
- The comment promises uniqueness or nullability the DDL does not enforce.

## Fix

Correct or delete it. Let constraints and types carry the fact where possible.

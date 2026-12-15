---
name: sql-mutable-data
description: "Mutable Data in SQL - State is mutated in place across many statements, triggers, and callers, so no one can tell the current value or who last changed it."
globs: "**/*.sql"
alwaysApply: false
---

# Mutable Data (SQL)

Category: Data

State is mutated in place across many statements, triggers, and callers, so no one can tell the current value or who last changed it.

## Signs

- The same row is updated from many objects.
- Triggers change values implicitly.
- Audit history is missing for a value that must change.

## Fix

Centralise updates in the owning module, avoid triggers that mutate values implicitly, and keep an audit or event trail where history matters.

---
name: sql-speculative-generality
description: "Speculative Generality in SQL - Unused parameters, columns, tables and views kept for later, or generic procedures covering cases nothing calls."
globs: "**/*.sql"
alwaysApply: false
---

# Speculative Generality (SQL)

Category: Dispensables

Unused parameters, columns, tables and views kept for later, or generic procedures covering cases nothing calls.

## Signs

- Nothing references the column or parameter.
- A generic procedure serves one caller.
- A table exists for a feature never built.

## Fix

Drop unused objects in a migration; add them when the need is real.

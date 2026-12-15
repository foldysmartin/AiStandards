---
name: sql-null-check
description: "Null Check in SQL - Repeated `IS NOT NULL` and `COALESCE` guards for a value that should always be present, or nullable columns whose absence every query has to handle."
globs: "**/*.sql"
alwaysApply: false
---

# Null Check (SQL)

Category: Data

Repeated `IS NOT NULL` and `COALESCE` guards for a value that should always be present, or nullable columns whose absence every query has to handle.

## Signs

- Every consumer repeats the same null handling.
- A column is nullable but semantically required.
- Defaults mask missing data.

## Fix

Make the column non-nullable with a default, or model absence explicitly in a separate column or lookup, so consumers do not re-check.

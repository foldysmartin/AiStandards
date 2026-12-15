---
name: sql-magic-number
description: "Magic Number in SQL - Unnamed numeric or string literals in predicates, limits, or status checks whose meaning is only in the author's head."
globs: "**/*.sql"
alwaysApply: false
---

# Magic Number (SQL)

Category: Obfuscators

Unnamed numeric or string literals in predicates, limits, or status checks whose meaning is only in the author's head.

## Signs

- A literal's meaning is not obvious from the query.
- The same literal appears in several objects.
- Changing it requires finding every occurrence.

## Fix

Use a named lookup table, a check constraint with a documented domain, or a configuration table for tunable values. `0` and `1` bounds are fine.

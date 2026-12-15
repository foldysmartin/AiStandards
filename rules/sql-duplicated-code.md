---
name: sql-duplicated-code
description: "Duplicated Code in SQL - The same predicate, join, or transformation is repeated across queries, views and procedures."
globs: "**/*.sql"
alwaysApply: false
---

# Duplicated Code (SQL)

Category: Bloaters

The same predicate, join, or transformation is repeated across queries, views and procedures.

## Signs

- The same business rule expression appears in many queries.
- A rule change requires editing several objects.
- Copies have drifted apart and no longer agree.

## Fix

Extract the rule into one view, a computed column, a function, or a constraint, and have every consumer reference it.

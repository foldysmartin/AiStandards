---
name: sql-fate-over-action
description: "Fate over Action in SQL - Business rules are applied by consumer code reading raw rows and deciding, rather than by constraints, generated columns, or a view that owns the rule."
globs: "**/*.sql"
alwaysApply: false
---

# Fate over Action (SQL)

Category: Couplers

Business rules are applied by consumer code reading raw rows and deciding, rather than by constraints, generated columns, or a view that owns the rule.

## Signs

- Every consumer re-derives the same decision from raw columns.
- The rule lives in application code while the data can express it.
- Consumers can disagree about the outcome.

## Fix

Push the rule into the schema where it belongs: a constraint, computed column, or a view that reports the decision once.

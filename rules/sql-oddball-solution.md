---
name: sql-oddball-solution
description: "Oddball Solution in SQL - The same problem is solved differently across the schema - two ways of computing one total, a check constraint in one place and a procedure in another, different date-filtering patterns."
globs: "**/*.sql"
alwaysApply: false
---

# Oddball Solution (SQL)

Category: Dispensables

The same problem is solved differently across the schema - two ways of computing one total, a check constraint in one place and a procedure in another, different date-filtering patterns.

## Signs

- Two approaches to one rule coexist.
- New objects cannot tell which approach is current.
- Both must be maintained and can disagree.

## Fix

Unify on the better approach: one view, function, or constraint owning the rule.

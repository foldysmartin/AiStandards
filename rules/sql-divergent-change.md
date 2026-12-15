---
name: sql-divergent-change
description: "Divergent Change in SQL - One procedure or view is edited for unrelated reasons - it both enforces business rules and reshapes data for many consumers."
globs: "**/*.sql"
alwaysApply: false
---

# Divergent Change (SQL)

Category: Change Preventers

One procedure or view is edited for unrelated reasons - it both enforces business rules and reshapes data for many consumers.

## Signs

- Adding a report requires editing a shared core procedure.
- The same object changes for unrelated consumers.
- Every change risks breaking unrelated callers.

## Fix

Split the object by responsibility: separate the core set-based read from consumer-specific shaping, or move rules into constraints and narrower views.

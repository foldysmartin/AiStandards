---
name: sql-incomplete-library-class
description: "Incomplete Library Class in SQL - The schema compensates for missing engine or extension features ad hoc - repeated workaround functions, manual sequence emulation, triggers that patch a gap the model should express."
globs: "**/*.sql"
alwaysApply: false
---

# Incomplete Library Class (SQL)

Category: Couplers

The schema compensates for missing engine or extension features ad hoc - repeated workaround functions, manual sequence emulation, triggers that patch a gap the model should express.

## Signs

- The same workaround expression appears in many objects.
- A trigger exists only to fix something the schema could model.
- An engine upgrade would require many edits.

## Fix

Centralise the workaround in one function or view, or fix the model so the workaround is unnecessary.

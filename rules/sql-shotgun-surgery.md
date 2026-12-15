---
name: sql-shotgun-surgery
description: "Shotgun Surgery in SQL - One conceptual change requires edits across many objects - a new status touches a lookup table, constraints, several views and procedures."
globs: "**/*.sql"
alwaysApply: false
---

# Shotgun Surgery (SQL)

Category: Change Preventers

One conceptual change requires edits across many objects - a new status touches a lookup table, constraints, several views and procedures.

## Signs

- A small rule change produces a wide diff.
- The change touches objects with no obvious relation.
- It is easy to miss a site.

## Fix

Gather the rule into one owning view, function, or constraint so consumers derive from it instead of repeating it.

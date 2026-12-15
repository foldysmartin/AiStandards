---
name: sql-feature-envy
description: "Feature Envy in SQL - A query or procedure computes business logic for one table while living in, and being shaped by, another area."
globs: "**/*.sql"
alwaysApply: false
---

# Feature Envy (SQL)

Category: Couplers

A query or procedure computes business logic for one table while living in, and being shaped by, another area.

## Signs

- The object's logic concerns one entity but carries another area's concerns.
- The shape is driven by a consumer rather than the owning data.
- Moving it closer to the data would simplify it.

## Fix

Move the logic into the object that owns the data, or into a view over that table.

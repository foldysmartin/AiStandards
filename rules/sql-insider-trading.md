---
name: sql-insider-trading
description: "Insider Trading in SQL - Objects reach into each other's internals - views over views over base tables, procedures writing tables other modules own, triggers coupling unrelated areas."
globs: "**/*.sql"
alwaysApply: false
---

# Insider Trading (SQL)

Category: Couplers

Objects reach into each other's internals - views over views over base tables, procedures writing tables other modules own, triggers coupling unrelated areas.

## Signs

- Changing one object forces edits across modules.
- Ownership of a table is unclear.
- A trigger couples two unrelated areas.

## Fix

Make ownership explicit: consumers read narrowed views, writers go through the owning module, and cross-area effects are orchestrated above the data layer.

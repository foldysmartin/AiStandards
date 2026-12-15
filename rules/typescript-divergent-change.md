---
name: typescript-divergent-change
description: "Divergent Change in TypeScript - One module or class is edited for unrelated reasons - transport change, calculation change, rendering change - and conflicts pile up in the same file."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Divergent Change (TypeScript)

Category: Change Preventers

One module or class is edited for unrelated reasons - transport change, calculation change, rendering change - and conflicts pile up in the same file.

## Signs

- A single small feature requires editing many unrelated functions in one module.
- The same file changes for data reasons, calculation reasons and rendering reasons.
- Merge conflicts pile up on the same file every sprint.

## Fix

Extract and split by responsibility; separate the concerns that change on different clocks.

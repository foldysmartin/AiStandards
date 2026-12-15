---
name: fsharp-divergent-change
description: "Divergent Change in F# - One module or file is edited for unrelated reasons - a serialisation change, a calculation change, a UI change - and conflicts pile up in the same file."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Divergent Change (F#)

Category: Change Preventers

One module or file is edited for unrelated reasons - a serialisation change, a calculation change, a UI change - and conflicts pile up in the same file.

## Signs

- A single small feature requires editing many unrelated functions in one module.
- The same file changes for persistence reasons, domain reasons and presentation reasons.
- Merge conflicts pile up on the same file every sprint.

## Fix

Split the module by responsibility - domain types and logic, DTOs and mapping, I/O - into separate files ordered in the project; separate the concerns that change on different clocks.

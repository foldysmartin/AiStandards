---
name: csharp-divergent-change
description: "Divergent Change in C# - One class is edited for unrelated reasons - a persistence change, a calculation change, a mapping change - and conflicts pile up in the same file."
globs: "**/*.cs"
alwaysApply: false
---

# Divergent Change (C#)

Category: Change Preventers

One class is edited for unrelated reasons - a persistence change, a calculation change, a mapping change - and conflicts pile up in the same file.

## Signs

- A single small feature requires editing many unrelated methods in one class.
- The same class changes for database reasons, calculation reasons and presentation reasons.
- Merge conflicts pile up on the same file every sprint.

## Fix

Extract Class and split by responsibility (handlers, validators, mappers). Separate the concerns that change on different clocks.

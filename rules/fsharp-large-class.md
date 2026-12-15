---
name: fsharp-large-class
description: "Large Class in F# - A module, file, or type carries too many responsibilities - the `Utils` or `Domain` module that knows everything, or a class with many members."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Large Class (F#)

Category: Bloaters

A module, file, or type carries too many responsibilities - the `Utils` or `Domain` module that knows everything, or a class with many members.

## Signs

- The file keeps growing and needs scrolling.
- The module holds many unrelated functions and types.
- Several unrelated reasons to change it.
- Functions cluster into groups that do not call each other.

## Fix

Split by responsibility into smaller modules and files; keep each module about one concept. Mind the compilation order in the project file when you split.

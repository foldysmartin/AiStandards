---
name: fsharp-oddball-solution
description: "Oddball Solution in F# - The same problem is solved differently in different parts of the project - `async` here and `task` there, exceptions in one module and `Result` in another, two JSON libraries for one API."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Oddball Solution (F#)

Category: Dispensables

The same problem is solved differently in different parts of the project - `async` here and `task` there, exceptions in one module and `Result` in another, two JSON libraries for one API.

## Signs

- Two approaches to one problem coexist.
- New code cannot tell which approach is current.
- Both must be maintained.

## Fix

Unify on the better approach and keep one way per problem.

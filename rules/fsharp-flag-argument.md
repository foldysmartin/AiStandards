---
name: fsharp-flag-argument
description: "Flag Argument in F# - A `bool` parameter switches a function between two behaviours, with both branches inside."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Flag Argument (F#)

Category: Data

A `bool` parameter switches a function between two behaviours, with both branches inside.

## Signs

- The same function treats callers differently based on a boolean.
- Both branches share little code.
- Call sites read as a bare `true`/`false`.

## Fix

Split into two functions, or replace the flag with a discriminated union (`type Rounding = Up | Down`) and match on it.

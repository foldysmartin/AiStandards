---
name: fsharp-conditional-complexity
description: "Conditional Complexity in F# - Long `if`/`elif` chains, deeply nested `match` expressions, or branching on runtime type tests (`:? Customer as c`)."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Conditional Complexity (F#)

Category: Bloaters

Long `if`/`elif` chains, deeply nested `match` expressions, or branching on runtime type tests (`:? Customer as c`).

## Signs

- Control flow branches on many cases.
- `match` or `if` expressions nest several levels deep.
- Type tests or string comparisons stand in for a discriminated union.
- Adding a case means editing the same conditional again.

## Fix

Model the cases as a discriminated union and match on it once; flatten nesting by matching on a tuple, using active patterns for named conditions, or a `result`/`option` computation expression; use a `Map` for pure lookups.

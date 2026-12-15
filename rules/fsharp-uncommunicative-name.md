---
name: fsharp-uncommunicative-name
description: "Uncommunicative Name in F# - Names that say nothing - `data`, `info`, `tmp`, `x`, `handle`, `process`, `helper`, `Utils`, single letters outside short lambdas or generic code."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Uncommunicative Name (F#)

Category: Names

Names that say nothing - `data`, `info`, `tmp`, `x`, `handle`, `process`, `helper`, `Utils`, single letters outside short lambdas or generic code.

## Signs

- A reader cannot tell what the binding holds or the function does.
- The name would fit many other bindings.
- It requires a comment to explain it.

## Fix

Rename to the domain thing it represents or the outcome it produces. Short names are fine in tiny lambdas (`fun x -> x.Id`) and for generic values whose type says it all.

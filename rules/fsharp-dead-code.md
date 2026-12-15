---
name: fsharp-dead-code
description: "Dead Code in F# - Unused functions, bindings and types, union cases nothing constructs, unreachable `match` arms, commented-out code, and `#if false` blocks."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Dead Code (F#)

Category: Dispensables

Unused functions, bindings and types, union cases nothing constructs, unreachable `match` arms, commented-out code, and `#if false` blocks.

## Signs

- Nothing calls or references the element.
- A `match` arm can never be reached (the compiler may warn: rule never matched).
- A binding is ignored with `|> ignore` or `_` only to silence a warning.
- Commented-out code sits beside live code.

## Fix

Delete it. Version control remembers. Turn on unused-binding warnings (`--warnon:1182`) to find it, and prepare a removal PR instead of leaving it commented out.

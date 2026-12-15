---
name: fsharp-speculative-generality
description: "Speculative Generality in F# - Unused parameters, generic type parameters, interfaces, union cases, and function arguments kept for later."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Speculative Generality (F#)

Category: Dispensables

Unused parameters, generic type parameters, interfaces, union cases, and function arguments kept for later.

## Signs

- Nothing uses the generality yet.
- A function argument or type parameter is always given the same value.
- An interface or record of functions has only one implementation.
- A union case is never constructed.

## Fix

Delete until needed; add the abstraction when there is a second caller. F# type inference and a complete `match` make adding it later cheap.

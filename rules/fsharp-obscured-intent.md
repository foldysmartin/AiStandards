---
name: fsharp-obscured-intent
description: "Obscured Intent in F# - Code whose purpose is buried - cryptic names and constants, dense conditions, compressed pipelines - so a reader must reverse-engineer it."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Obscured Intent (F#)

Category: Obfuscators

Code whose purpose is buried - cryptic names and constants, dense conditions, compressed pipelines - so a reader must reverse-engineer it.

## Signs

- A reader spends minutes working out what a block does.
- Several other smells combine here: bad names, magic numbers, dense conditions, point-free chains.
- The code is expressive only to its author.

## Fix

Remove the underlying smells: rename, name intermediate values, add type annotations where inference hides the meaning, and simplify until the code says what it does.

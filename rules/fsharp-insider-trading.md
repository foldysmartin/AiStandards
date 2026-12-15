---
name: fsharp-insider-trading
description: "Insider Trading in F# - Two modules reach into each other's internals - building or pattern-matching on each other's types directly, sharing mutable state - so neither can change alone."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Insider Trading (F#)

Category: Couplers

Two modules reach into each other's internals - building or pattern-matching on each other's types directly, sharing mutable state - so neither can change alone.

## Signs

- One module constructs or deconstructs another module's types instead of calling its functions.
- Each change to one requires a change to the other.
- Neither can be reused or tested in isolation.

## Fix

Move the behaviour to the owning module, hide representations with `private` union or record constructors or a signature file (`.fsi`), and keep the dependency one-directional, which F#'s compilation order helps enforce.

---
name: fsharp-global-data
description: "Global Data in F# - Mutable module-level state - `let mutable` bindings, `ref` cells, shared mutable collections, singletons mutated from outside - or configuration that functions read implicitly."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Global Data (F#)

Category: Couplers

Mutable module-level state - `let mutable` bindings, `ref` cells, shared mutable collections, singletons mutated from outside - or configuration that functions read implicitly.

## Signs

- State is reachable without passing it.
- Tests must reset the state between cases.
- Changing one caller can break another through the shared value.

## Fix

Pass it explicitly as a parameter. Keep configuration in an immutable record built at the entry point and passed down; keep any necessary mutable state private to one module behind functions that own it.

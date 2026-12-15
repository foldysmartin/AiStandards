---
name: fsharp-mutable-data
description: "Mutable Data in F# - `let mutable` bindings, `ref` cells, mutable record fields, arrays, or .NET mutable collections (`ResizeArray`, `Dictionary`) are mutated from several places or after being passed in."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Mutable Data (F#)

Category: Data

`let mutable` bindings, `ref` cells, mutable record fields, arrays, or .NET mutable collections (`ResizeArray`, `Dictionary`) are mutated from several places or after being passed in.

## Signs

- A value is written in more than one place.
- Callers cannot trust a value they passed in stays unchanged.
- Mutable state is captured in closures or shared across threads.

## Fix

Use immutable records with copy-and-update (`{ r with X = 1 }`), `list`, `Map` and `Set`; return new values instead of mutating. Keep mutation local to one function where performance needs it, and never mutate an argument.

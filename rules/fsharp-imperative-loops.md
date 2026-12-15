---
name: fsharp-imperative-loops
description: "Imperative Loops in F# - `for` and `while` loops with `let mutable` accumulators, `ResizeArray.Add` inside a loop, or flag-driven early exits where a collection function expresses the intent. Prefer a functional style - the language is built for it."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Imperative Loops (F#)

Category: Functional Abusers

`for` and `while` loops with `let mutable` accumulators, `ResizeArray.Add` inside a loop, or flag-driven early exits where a collection function expresses the intent. Prefer a functional style - the language is built for it.

## Signs

- A loop updates a `mutable` accumulator or adds into a `ResizeArray`.
- A loop filters and maps where `List.filter`/`List.map` express it.
- A `mutable found` flag stands in for an early exit (see Status Variable).

## Fix

Use the `List`, `Seq`, `Array` and `Map` module functions - `map`, `filter`, `choose`, `collect`, `tryFind`, `exists`, `forall`, `fold`, `groupBy`, `sumBy` - or list and sequence expressions; use a recursive function for state that a fold would obscure. Do not replace a clear loop with a clever `fold`. Keep loops for real side effects or measured hot paths; say why in a comment when not obvious.

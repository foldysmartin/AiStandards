---
name: fsharp-side-effects
description: "Side Effects in F# - A function reads or writes beyond its stated purpose - mutates an argument, writes to storage, logs, sends a message - hidden behind a name and signature that look pure."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Side Effects (F#)

Category: Couplers

A function reads or writes beyond its stated purpose - mutates an argument, writes to storage, logs, sends a message - hidden behind a name and signature that look pure.

## Signs

- Calling the function changes state beyond its return value.
- Reordering or repeating calls changes behaviour.
- The name suggests a pure query.
- A `unit`-returning call is buried inside an otherwise pure pipeline.

## Fix

Keep pure functions pure and do effects at the edges; separate queries from commands, name the effect, and let the signature show it (`unit` result, `Async`/`Task`).

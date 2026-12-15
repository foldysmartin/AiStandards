---
name: fsharp-indecent-exposure
description: "Indecent Exposure in F# - Internals are exposed more widely than needed: F# top-level bindings and types are public by default, so helpers, union constructors and record fields leak to every consumer."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Indecent Exposure (F#)

Category: Dispensables

Internals are exposed more widely than needed: F# top-level bindings and types are public by default, so helpers, union constructors and record fields leak to every consumer.

## Signs

- A function or type has no consumer outside its module or assembly.
- Callers construct or pattern-match on a representation that should be validated.
- Mutable fields or collections are reachable from outside.

## Fix

Narrow the surface with `private` and `internal`, private union or record constructors (`type Email = private Email of string`), or a signature file (`.fsi`) that lists only what is consumed. Add `InternalsVisibleTo` only for test assemblies.

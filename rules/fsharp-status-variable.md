---
name: fsharp-status-variable
description: "Status Variable in F# - A `bool` flag, string or enum drives control flow (`isLoaded`, `status`), often together with optional fields that are only valid in some states, so impossible combinations are representable."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Status Variable (F#)

Category: Data

A `bool` flag, string or enum drives control flow (`isLoaded`, `status`), often together with optional fields that are only valid in some states, so impossible combinations are representable.

## Signs

- Several flags or optional fields combine to represent one state.
- A caller can build an impossible combination.
- The flag is checked in many places.

## Fix

Model the states as a discriminated union where each case carries only its own data (`Pending | Shipped of trackingId: string`), and write transitions as functions from one case to the next, so illegal states cannot be built.

---
name: fsharp-inconsistent-names
description: "Inconsistent Names in F# - The same concept carries different words across the codebase (`customer`/`client`/`account`, `remove`/`delete`, `ofX`/`fromX`/`toX` for the same direction), or module function names drift from the FSharp.Core style."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Inconsistent Names (F#)

Category: Names

The same concept carries different words across the codebase (`customer`/`client`/`account`, `remove`/`delete`, `ofX`/`fromX`/`toX` for the same direction), or module function names drift from the FSharp.Core style.

## Signs

- Readers must learn synonyms for one concept.
- Similar operations use different verbs across modules.
- Conversion functions mix `ofX`, `fromX` and `parseX` for the same kind of conversion.
- The domain language is not reflected in the code.

## Fix

Pick one term per concept and one verb per operation; follow FSharp.Core naming (`Module.ofList`, `Module.tryFind`, `Module.map`) and align with the domain language.

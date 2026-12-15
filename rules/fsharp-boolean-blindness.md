---
name: fsharp-boolean-blindness
description: "Boolean Blindness in F# - Raw `bool` arguments and `bool`-returning checks destroy meaning: `render x true`, `filter items false`, or `if isValid input then ...` that drops what was learned."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Boolean Blindness (F#)

Category: Obfuscators

Raw `bool` arguments and `bool`-returning checks destroy meaning: `render x true`, `filter items false`, or `if isValid input then ...` that drops what was learned.

## Signs

- Calls pass bare `true`/`false` that a reader cannot interpret.
- A fresh reader cannot tell whether `true` means take or drop, show or hide.
- A `bool` check is followed by code that re-derives or assumes what the check proved.

## Fix

Use a discriminated union (`Keep | Drop`), a record with named fields, or two well-named functions; return `Option`, `Result` or a validated type instead of `bool` so the evidence travels with the value.

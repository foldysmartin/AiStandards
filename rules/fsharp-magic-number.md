---
name: fsharp-magic-number
description: "Magic Number in F# - Unnamed numeric or string literals whose meaning is only in the author's head - raw timeouts, status codes, sizes, percentages, status strings."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Magic Number (F#)

Category: Obfuscators

Unnamed numeric or string literals whose meaning is only in the author's head - raw timeouts, status codes, sizes, percentages, status strings.

## Signs

- A literal's meaning is not obvious from context.
- The same literal appears in several places with the same meaning.
- Changing it requires finding every occurrence.
- A string literal stands for one of a fixed set of values.

## Fix

Use a named `[<Literal>]` constant, a discriminated union for a fixed set of values, or units of measure (`30<s>`) for quantities. `0` and `1` bounds are fine.

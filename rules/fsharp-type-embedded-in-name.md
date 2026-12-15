---
name: fsharp-type-embedded-in-name
description: "Type Embedded in Name in F# - A type is repeated in a name: `userString`, `orderList`, `customerOpt`, `resultMap`, `dataSeq`, Hungarian prefixes."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Type Embedded in Name (F#)

Category: Names

A type is repeated in a name: `userString`, `orderList`, `customerOpt`, `resultMap`, `dataSeq`, Hungarian prefixes.

## Signs

- The name restates the inferred or declared type.
- Changing `list` to `array` or `seq` forces renaming the binding.
- Hungarian prefixes contradict the type system.

## Fix

Let the type say it; use singular and plural forms for singular and plural values (`order`, `orders`), and a name like `maybeCustomer` only when the absence needs stressing.

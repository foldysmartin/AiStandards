---
name: fsharp-data-clump
description: "Data Clump in F# - The same few values travel together everywhere (`street, city, zip`, `start, end`), as separate parameters or as anonymous tuples."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Data Clump (F#)

Category: Bloaters

The same few values travel together everywhere (`street, city, zip`, `start, end`), as separate parameters or as anonymous tuples.

## Signs

- The same group of parameters or tuple shape recurs across many functions.
- Callers always build the group in the same order.
- Removing one value from the group would require editing many signatures.

## Fix

Introduce a record for the clump and pass that. Prefer a named record over a tuple once the group leaves a single function.

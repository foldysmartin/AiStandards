---
name: fsharp-long-parameter-list
description: "Long Parameter List in F# - More parameters, curried or tupled, than a caller can pass correctly without looking them up."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Long Parameter List (F#)

Category: Bloaters

More parameters, curried or tupled, than a caller can pass correctly without looking them up.

## Signs

- Callers must check the signature to get the order right.
- Parameters of the same type sit adjacent, so swapping them still compiles.
- Several parameters always travel together.

## Fix

Pass a record of parameters; group data clumps; give look-alike values distinct types. Dropping parameters in favour of module-level lookups trades this for Hidden Dependencies - prefer explicit input records.

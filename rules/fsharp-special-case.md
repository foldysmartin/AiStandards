---
name: fsharp-special-case
description: "Special Case in F# - Scattered checks for one edge case appear all over the code - empty list, guest user, zero quantity, a sentinel string or `-1`."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Special Case (F#)

Category: Bloaters

Scattered checks for one edge case appear all over the code - empty list, guest user, zero quantity, a sentinel string or `-1`.

## Signs

- The same special value is checked in many places.
- Each new consumer must remember the case.
- Forgetting it causes a bug.

## Fix

Model the case once, as a union case (`Guest | Registered of User`), an `Option`, or a non-empty type, so the compiler forces each consumer to handle it; or normalise it at the boundary and let the common path ignore it.

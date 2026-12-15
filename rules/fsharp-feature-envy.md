---
name: fsharp-feature-envy
description: "Feature Envy in F# - A function mostly reads fields of another module's types rather than working with its own."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Feature Envy (F#)

Category: Couplers

A function mostly reads fields of another module's types rather than working with its own.

## Signs

- The function reads many fields of one record or type defined elsewhere.
- Its own module contributes little to the logic.
- Moving it to the module that owns the type would shorten it.

## Fix

Move the function into the module that owns the type (the companion module of the same name), or pass in exactly the values it needs.

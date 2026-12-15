---
name: fsharp-duplicated-code
description: "Duplicated Code in F# - The same logic appears in more than one place, whether copy-pasted or independently re-derived."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Duplicated Code (F#)

Category: Bloaters

The same logic appears in more than one place, whether copy-pasted or independently re-derived.

## Signs

- Nearly identical expressions or functions appear in several files.
- A fix in one place has to be repeated elsewhere.
- The copies drift apart over time.

## Fix

Extract a shared function. If only the shape is shared, make it generic or pass the differing part in as a function argument (a higher-order function).

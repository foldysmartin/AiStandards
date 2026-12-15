---
name: fsharp-middle-man
description: "Middle Man in F# - A module only re-exposes another module's functions, or a function only passes its arguments through, adding no behaviour."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Middle Man (F#)

Category: Dispensables

A module only re-exposes another module's functions, or a function only passes its arguments through, adding no behaviour.

## Signs

- Most of the module's functions only forward.
- Removing it would simplify callers.
- It adds no policy, validation or translation.

## Fix

Remove it and call the target directly. Keep a wrapper only when it adds policy such as logging, retries, or translating a .NET API into `Option`/`Result` (see Incomplete Library Class).

---
name: fsharp-required-setup-or-teardown-code
description: "Required Setup or Teardown Code in F# - Every caller must remember extra steps - initialise before use, call `Dispose` or `Close`, reset module state, or begin and commit a transaction by hand."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Required Setup or Teardown Code (F#)

Category: Bloaters

Every caller must remember extra steps - initialise before use, call `Dispose` or `Close`, reset module state, or begin and commit a transaction by hand.

## Signs

- A value cannot be used on its own without preparation.
- Callers repeat the same setup and cleanup.
- Forgetting either leaks resources or corrupts state.

## Fix

Bind disposables with `use` or `use!`; offer a function that owns the lifecycle and takes the work as a function argument (`withTransaction (fun tx -> ...)`), or a factory that returns a ready value.

---
name: fsharp-fallacious-method-name
description: "Fallacious Method Name in F# - A name misdescribes the behaviour: `getX` that mutates or performs I/O, `isValid` that throws, `tryX` that throws instead of returning `Option`/`Result`, `create` that returns an existing value, or a missing `Async` suffix on a .NET-facing member."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Fallacious Method Name (F#)

Category: Names

A name misdescribes the behaviour: `getX` that mutates or performs I/O, `isValid` that throws, `tryX` that throws instead of returning `Option`/`Result`, `create` that returns an existing value, or a missing `Async` suffix on a .NET-facing member.

## Signs

- The name promises a pure query but the function writes or performs I/O.
- The name promises no failure but the function throws.
- A `try` prefix does not return `Option` or `Result`.
- The name omits asynchrony the signature carries.

## Fix

Rename to match the actual behaviour. Keep `get`/`is`/`try` meaning what they imply, and let the return type (`Option`, `Result`, `Async`, `Task`) agree with the name.

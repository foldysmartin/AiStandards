---
name: fsharp-callback-hell
description: "Callback Hell in F# - Nested continuations form a pyramid - `match` inside `match` on `Option`/`Result`, nested `Async.Bind` or `ContinueWith`, `Async.StartWithContinuations` callbacks - with error handling repeated at each level."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Callback Hell (F#)

Category: Obfuscators

Nested continuations form a pyramid - `match` inside `match` on `Option`/`Result`, nested `Async.Bind` or `ContinueWith`, `Async.StartWithContinuations` callbacks - with error handling repeated at each level.

## Signs

- Matches or callbacks nest three or more levels deep.
- Error handling (`| None ->`, `| Error e ->`) is duplicated at every level.
- The reading order no longer matches the execution order.

## Fix

Use computation expressions - `task`, `async`, `option`, `result` (or `taskResult`) with `let!` - or `Option.bind`/`Result.bind` pipelines, and extract each level into a named function.

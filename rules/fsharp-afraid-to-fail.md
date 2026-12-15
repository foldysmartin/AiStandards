---
name: fsharp-afraid-to-fail
description: "Afraid To Fail in F# - A function hides failure behind a value that carries no reason - `null`, a `bool`, a magic `-1`, or an `Option` where the caller needs to know why it failed - so every caller has to guess and re-check."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Afraid To Fail (F#)

Category: Couplers

A function hides failure behind a value that carries no reason - `null`, a `bool`, a magic `-1`, or an `Option` where the caller needs to know why it failed - so every caller has to guess and re-check.

## Signs

- Functions return `bool` flags, status codes or `null` to signal failure.
- `None` is returned for several different failure reasons.
- Errors are caught and swallowed with `try ... with _ -> default`.

## Fix

Return `Result<'T, 'Error>` with a union of error cases for expected, branchable failures and compose with `Result.bind` or a `result` computation expression; keep `Option` for plain absence; let truly exceptional failures throw. Catch .NET exceptions at the boundary and translate them once.

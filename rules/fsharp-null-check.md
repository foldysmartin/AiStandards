---
name: fsharp-null-check
description: "Null Check in F# - `isNull` checks, `match x with null ->` guards, or `Unchecked.defaultof` spread through F# code, usually because .NET `null` was let in unconverted."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Null Check (F#)

Category: Data

`isNull` checks, `match x with null ->` guards, or `Unchecked.defaultof` spread through F# code, usually because .NET `null` was let in unconverted.

## Signs

- Every caller re-checks the same value for `null`.
- `[<AllowNullLiteral>]` or `Unchecked.defaultof` is used on F# types.
- The absence is unmodelled.

## Fix

Convert at the boundary with `Option.ofObj` or `Option.ofNullable` and use `Option` inside; model absence with `Option` or a union case. Keep `null` handling to the interop layer.

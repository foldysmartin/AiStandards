---
name: csharp-null-check
description: "Null Check in C# - Repeated `if (x is null)` or `?? throw` guards on a value that should not be absent cascade up the call chain, along with `!` null-forgiving litter."
globs: "**/*.cs"
alwaysApply: false
---

# Null Check (C#)

Category: Data

Repeated `if (x is null)` or `?? throw` guards on a value that should not be absent cascade up the call chain, along with `!` null-forgiving litter.

## Signs

- Every caller re-checks the same value.
- `!` is used to silence the compiler instead of proving non-null.
- The absence is unmodelled.

## Fix

Make absence impossible at the boundary: validate and narrow on input, use a Null Object, or a result type that models absent explicitly. Let the nullable-reference annotations carry the intent.

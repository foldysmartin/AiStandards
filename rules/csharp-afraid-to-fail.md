---
name: csharp-afraid-to-fail
description: "Afraid To Fail in C# - A method signals exceptional failure through a return value - a `bool` or `OperationResult` wrapper, a status enum, or `null` - so every caller has to re-check."
globs: "**/*.cs"
alwaysApply: false
---

# Afraid To Fail (C#)

Category: Couplers

A method signals exceptional failure through a return value - a `bool` or `OperationResult` wrapper, a status enum, or `null` - so every caller has to re-check.

## Signs

- Methods return status codes, boolean flags or `null` where failure is exceptional.
- Every call site is followed by an `if` on the returned value.
- Those defensive checks cascade up the call chain.

## Fix

Throw for exceptional failure; reserve `TryParse`-style methods for expected, caller-recoverable invalid input. Return a Null Object rather than `null` where a benign default exists.

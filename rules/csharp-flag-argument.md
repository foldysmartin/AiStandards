---
name: csharp-flag-argument
description: "Flag Argument in C# - A `bool` parameter switches a method between two behaviours, with both branches inside."
globs: "**/*.cs"
alwaysApply: false
---

# Flag Argument (C#)

Category: Data

A `bool` parameter switches a method between two behaviours, with both branches inside.

## Signs

- The same method treats callers differently based on a boolean.
- Both branches share little code.
- Call sites read as a bare `true`/`false`.

## Fix

Split into two methods, or model the mode as an enum or meaningful union value.

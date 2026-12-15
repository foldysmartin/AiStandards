---
name: csharp-primitive-obsession
description: "Primitive Obsession in C# - Raw `string`, `int`, `decimal` or `bool` is used for domain concepts - ids, money, emails, dates, percentages - with validation and unit conversion scattered at call sites."
globs: "**/*.cs"
alwaysApply: false
---

# Primitive Obsession (C#)

Category: Data

Raw `string`, `int`, `decimal` or `bool` is used for domain concepts - ids, money, emails, dates, percentages - with validation and unit conversion scattered at call sites.

## Signs

- Validation repeats wherever the value is used.
- Two different ids are both `string`.
- Units and formats are implicit.
- Bugs arise from mixing values that share a type but not a meaning.

## Fix

Use `readonly record struct` value objects that validate once and carry behaviour, and keep primitives at the boundary mapping layer.

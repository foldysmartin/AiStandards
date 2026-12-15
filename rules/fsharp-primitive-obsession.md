---
name: fsharp-primitive-obsession
description: "Primitive Obsession in F# - Raw `string`, `int`, `decimal` or `bool` is used for domain concepts - ids, money, emails, quantities with units - with validation and conversion scattered at call sites."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Primitive Obsession (F#)

Category: Data

Raw `string`, `int`, `decimal` or `bool` is used for domain concepts - ids, money, emails, quantities with units - with validation and conversion scattered at call sites.

## Signs

- Validation repeats wherever the value is used.
- Two different ids are both `string` or `Guid`.
- Units and formats are implicit.
- Bugs arise from mixing values that share a type but not a meaning.

## Fix

Use single-case unions with a private constructor and a `create` function that validates once (`type Email = private Email of string`), units of measure for numeric units (`decimal<EUR>`), and keep primitives at the serialisation boundary.

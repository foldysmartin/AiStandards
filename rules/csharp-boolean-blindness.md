---
name: csharp-boolean-blindness
description: "Boolean Blindness in C# - Raw `bool` parameters destroy the meaning of a call site: `SetVisible(x, true)`, `Filter(items, false)`."
globs: "**/*.cs"
alwaysApply: false
---

# Boolean Blindness (C#)

Category: Obfuscators

Raw `bool` parameters destroy the meaning of a call site: `SetVisible(x, true)`, `Filter(items, false)`.

## Signs

- Calls pass bare `true`/`false` that a reader cannot interpret.
- A fresh reader cannot tell whether `true` means take or drop, show or hide.
- The type system knows the value's type but not its meaning.

## Fix

Use an options record with named properties, an enum or a `readonly record struct` value (`Keep.Drop` vs `Keep.Take`), or two well-named methods.

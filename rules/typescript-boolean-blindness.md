---
name: typescript-boolean-blindness
description: "Boolean Blindness in TypeScript - Raw `boolean` parameters destroy the meaning of a call site: `setVisible(x, true)`, `filter(items, false)`."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Boolean Blindness (TypeScript)

Category: Obfuscators

Raw `boolean` parameters destroy the meaning of a call site: `setVisible(x, true)`, `filter(items, false)`.

## Signs

- Calls pass bare `true`/`false` that a reader cannot interpret.
- A fresh reader cannot tell whether `true` means take or drop, show or hide.
- The type system knows the value's type but not its meaning.

## Fix

Use an options object with named keys, a string union or enum (`'keep' | 'drop'`), or two well-named functions.

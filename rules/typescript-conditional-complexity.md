---
name: typescript-conditional-complexity
description: "Conditional Complexity in TypeScript - Long `if`/`else if`/`switch` chains, deep nesting, or conditions that decide behaviour by type or tag."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Conditional Complexity (TypeScript)

Category: Bloaters

Long `if`/`else if`/`switch` chains, deep nesting, or conditions that decide behaviour by type or tag.

## Signs

- Control flow branches on many cases.
- Nesting goes several levels deep.
- Adding a case means editing the same conditional again.

## Fix

Use early returns and guard clauses; dispatch through a discriminated union, polymorphism, or a lookup table.

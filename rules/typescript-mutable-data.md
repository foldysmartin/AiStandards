---
name: typescript-mutable-data
description: "Mutable Data in TypeScript - Shared mutable objects and arrays are mutated from several places; inputs are mutated inside a function."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Mutable Data (TypeScript)

Category: Data

Shared mutable objects and arrays are mutated from several places; inputs are mutated inside a function.

## Signs

- A value is written in more than one place.
- Callers cannot trust a value they passed in stays unchanged.
- Renders or effects disagree about state.

## Fix

Prefer `const`, `readonly` and `ReadonlyArray`, immutable updates with spread, and `structuredClone` at boundaries; return new values instead of mutating arguments.

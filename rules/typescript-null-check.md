---
name: typescript-null-check
description: "Null Check in TypeScript - Repeated `if (x === null || x === undefined)` or `?.` chains guard a value that should not be absent, cascading up the call chain."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Null Check (TypeScript)

Category: Data

Repeated `if (x === null || x === undefined)` or `?.` chains guard a value that should not be absent, cascading up the call chain.

## Signs

- Every caller re-checks the same value.
- `!` or `as` is used to silence the compiler instead of proving presence.
- The absence is unmodelled.

## Fix

Make absence impossible at the boundary: validate and narrow on input, use a Null Object, or a discriminated union that models absent explicitly.

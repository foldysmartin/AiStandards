---
name: typescript-dead-code
description: "Dead Code in TypeScript - Unreachable branches, unused exports, functions, variables, commented-out code, and `if (false)` leftovers."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Dead Code (TypeScript)

Category: Dispensables

Unreachable branches, unused exports, functions, variables, commented-out code, and `if (false)` leftovers.

## Signs

- Nothing imports or references the element.
- A branch can never be reached.
- Commented-out code sits beside live code.

## Fix

Delete it. Version control remembers. Prepare a removal PR instead of leaving it commented out.

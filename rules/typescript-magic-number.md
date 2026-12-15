---
name: typescript-magic-number
description: "Magic Number in TypeScript - Unnamed numeric or string literals whose meaning is only in the author's head - raw timeouts, status codes, sizes, percentages."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Magic Number (TypeScript)

Category: Obfuscators

Unnamed numeric or string literals whose meaning is only in the author's head - raw timeouts, status codes, sizes, percentages.

## Signs

- A literal's meaning is not obvious from context.
- The same literal appears in several places with the same meaning.
- Changing it requires finding every occurrence.

## Fix

Use a named constant, an enum, or a domain type. `0` and `1` loop bounds are fine.

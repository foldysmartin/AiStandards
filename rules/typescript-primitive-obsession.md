---
name: typescript-primitive-obsession
description: "Primitive Obsession in TypeScript - Raw `string`, `number` or `boolean` is used for domain concepts - ids, money, emails, dates, percentages - with validation and unit conversion scattered at call sites."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Primitive Obsession (TypeScript)

Category: Data

Raw `string`, `number` or `boolean` is used for domain concepts - ids, money, emails, dates, percentages - with validation and unit conversion scattered at call sites.

## Signs

- Validation repeats wherever the value is used.
- Two different ids are both `string`.
- Units and formats are implicit.
- Bugs arise from mixing values that share a type but not a meaning.

## Fix

Introduce a branded type or value object that validates once and carries its own behaviour.

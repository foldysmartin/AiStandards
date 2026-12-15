---
name: typescript-special-case
description: "Special Case in TypeScript - Scattered `if (x === specialValue)` branches for one edge case appear all over the code - empty cart, guest user, zero quantity."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Special Case (TypeScript)

Category: Bloaters

Scattered `if (x === specialValue)` branches for one edge case appear all over the code - empty cart, guest user, zero quantity.

## Signs

- The same special value is checked in many places.
- Each new consumer must remember the case.
- Forgetting it causes a bug.

## Fix

Model it once - Null Object, default value, or a single specialised path - and let the common path ignore it.

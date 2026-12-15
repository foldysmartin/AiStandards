---
name: typescript-feature-envy
description: "Feature Envy in TypeScript - A function mostly touches another module's or object's data rather than its own."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Feature Envy (TypeScript)

Category: Couplers

A function mostly touches another module's or object's data rather than its own.

## Signs

- The function reads many properties of one other object.
- Its own module contributes little to the logic.
- Moving it to the other module would shorten it.

## Fix

Move the function to the data it envies, or pass in exactly what it needs.

---
name: typescript-speculative-generality
description: "Speculative Generality in TypeScript - Unused hooks, options, interfaces, generic parameters and abstraction layers kept for later."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Speculative Generality (TypeScript)

Category: Dispensables

Unused hooks, options, interfaces, generic parameters and abstraction layers kept for later.

## Signs

- Nothing uses the generality yet.
- The type parameter has one instantiation.
- The option is always passed the same value.

## Fix

Delete until needed; add the abstraction when there is a second caller.

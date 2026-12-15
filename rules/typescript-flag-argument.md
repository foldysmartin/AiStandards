---
name: typescript-flag-argument
description: "Flag Argument in TypeScript - A `boolean` parameter switches a function between two behaviours, with both branches inside."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Flag Argument (TypeScript)

Category: Data

A `boolean` parameter switches a function between two behaviours, with both branches inside.

## Signs

- The same function treats callers differently based on a boolean.
- Both branches share little code.
- Call sites read as a bare `true`/`false`.

## Fix

Split into two functions, or model the mode as a string union or enum value.

---
name: typescript-data-clump
description: "Data Clump in TypeScript - The same few values travel together everywhere (`street, city, zip`, `start, end`)."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Data Clump (TypeScript)

Category: Bloaters

The same few values travel together everywhere (`street, city, zip`, `start, end`).

## Signs

- The same group of parameters recurs across many functions.
- Callers always build the group in the same order.
- Removing one value from the group would require editing many signatures.

## Fix

Introduce a type for the clump and pass that.

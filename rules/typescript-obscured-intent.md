---
name: typescript-obscured-intent
description: "Obscured Intent in TypeScript - Code whose purpose is buried - cryptic names and constants, dense conditions, compressed expressions - so a reader must reverse-engineer it."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Obscured Intent (TypeScript)

Category: Obfuscators

Code whose purpose is buried - cryptic names and constants, dense conditions, compressed expressions - so a reader must reverse-engineer it.

## Signs

- A reader spends minutes working out what a block does.
- Several other smells combine here: bad names, magic numbers, dense conditions.
- The code is expressive only to its author.

## Fix

Remove the underlying smells: rename and simplify until the code says what it does.

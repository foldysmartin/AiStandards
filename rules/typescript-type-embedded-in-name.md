---
name: typescript-type-embedded-in-name
description: "Type Embedded in Name in TypeScript - A type is repeated in a name: `userString`, `orderList`, `customerArray`, `dataObj`, Hungarian prefixes."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Type Embedded in Name (TypeScript)

Category: Names

A type is repeated in a name: `userString`, `orderList`, `customerArray`, `dataObj`, Hungarian prefixes.

## Signs

- The name restates the declared type.
- Renaming the type forces renaming the member.
- Hungarian prefixes contradict the type system.

## Fix

Let the type say it; use singular and plural forms for singular and plural values.

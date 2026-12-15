---
name: typescript-binary-operator-in-name
description: "Binary Operator in Name in TypeScript - A name encodes an operator or an operation rather than a concept: `addTotal`, `getAndParseUser`, `userOrGuest`, `hasAndIsActive`."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Binary Operator in Name (TypeScript)

Category: Obfuscators

A name encodes an operator or an operation rather than a concept: `addTotal`, `getAndParseUser`, `userOrGuest`, `hasAndIsActive`.

## Signs

- Names contain `And`, `Or`, `Not`, `Plus`, `Minus`, `getAnd...`.
- The name describes two steps that the function performs.
- Callers cannot tell which part of the name they want.

## Fix

Name the outcome instead (`applyDiscount`, `loadParsedUser`), or split the function so each part gets its own plain name.

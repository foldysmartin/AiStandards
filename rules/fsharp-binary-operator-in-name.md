---
name: fsharp-binary-operator-in-name
description: "Binary Operator in Name in F# - A name encodes an operator or several steps rather than a concept: `addTotal`, `getAndValidateUser`, `userOrGuest`, `parseAndSave`."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Binary Operator in Name (F#)

Category: Obfuscators

A name encodes an operator or several steps rather than a concept: `addTotal`, `getAndValidateUser`, `userOrGuest`, `parseAndSave`.

## Signs

- Names contain `And`, `Or`, `Not`, `Plus`, `Minus`, `getAnd...`.
- The name describes two steps that the function performs.
- Callers cannot tell which part of the name they want.

## Fix

Name the outcome instead (`applyDiscount`, `loadValidatedUser`), or split the function into its steps and compose them with `|>` or `>>` at the call site.

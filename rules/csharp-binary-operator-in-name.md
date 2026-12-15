---
name: csharp-binary-operator-in-name
description: "Binary Operator in Name in C# - A name encodes an operator or an operation rather than a concept: `AddTotal`, `GetAndValidateUser`, `UserOrGuest`, `HasAndIsActive`."
globs: "**/*.cs"
alwaysApply: false
---

# Binary Operator in Name (C#)

Category: Obfuscators

A name encodes an operator or an operation rather than a concept: `AddTotal`, `GetAndValidateUser`, `UserOrGuest`, `HasAndIsActive`.

## Signs

- Names contain `And`, `Or`, `Not`, `Plus`, `Minus`, `GetAnd...`.
- The name describes two steps that the method performs.
- Callers cannot tell which part of the name they want.

## Fix

Name the outcome instead (`ApplyDiscount`, `LoadValidatedCustomer`), or split the method so each part gets its own plain name.

---
name: csharp-type-embedded-in-name
description: "Type Embedded in Name in C# - A type is repeated in a name: `userString`, `orderList`, `customerArray`, `dataObj`, Hungarian prefixes, or `Dto` repeated on members that already live on a DTO."
globs: "**/*.cs"
alwaysApply: false
---

# Type Embedded in Name (C#)

Category: Names

A type is repeated in a name: `userString`, `orderList`, `customerArray`, `dataObj`, Hungarian prefixes, or `Dto` repeated on members that already live on a DTO.

## Signs

- The name restates the declared type.
- Renaming the type forces renaming the member.
- Hungarian prefixes contradict the type system.

## Fix

Let the type say it; use singular and plural forms for singular and plural values.

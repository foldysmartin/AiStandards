---
name: csharp-conditional-complexity
description: "Conditional Complexity in C# - Long `if`/`else if`/`switch` chains, deep nesting, or conditions that decide behaviour by type (`is Customer c`, `case Customer:`)."
globs: "**/*.cs"
alwaysApply: false
---

# Conditional Complexity (C#)

Category: Bloaters

Long `if`/`else if`/`switch` chains, deep nesting, or conditions that decide behaviour by type (`is Customer c`, `case Customer:`).

## Signs

- Control flow branches on many cases.
- Nesting goes several levels deep.
- Adding a case means editing the same conditional again.

## Fix

Use early returns and guard clauses; dispatch through polymorphism or pattern matching on a discriminated model; use lookup tables for mapping.

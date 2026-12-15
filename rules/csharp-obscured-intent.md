---
name: csharp-obscured-intent
description: "Obscured Intent in C# - Code whose purpose is buried - cryptic names and constants, dense conditions, compressed expressions - so a reader must reverse-engineer it."
globs: "**/*.cs"
alwaysApply: false
---

# Obscured Intent (C#)

Category: Obfuscators

Code whose purpose is buried - cryptic names and constants, dense conditions, compressed expressions - so a reader must reverse-engineer it.

## Signs

- A reader spends minutes working out what a block does.
- Several other smells combine here: bad names, magic numbers, dense conditions.
- The code is expressive only to its author.

## Fix

Remove the underlying smells: rename and simplify until the code says what it does.

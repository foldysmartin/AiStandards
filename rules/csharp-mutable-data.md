---
name: csharp-mutable-data
description: "Mutable Data in C# - Shared mutable objects are mutated from several places; collections are mutated after being passed in; settable properties are mutated across a workflow."
globs: "**/*.cs"
alwaysApply: false
---

# Mutable Data (C#)

Category: Data

Shared mutable objects are mutated from several places; collections are mutated after being passed in; settable properties are mutated across a workflow.

## Signs

- A value is written in more than one place.
- Callers cannot trust a value they passed in stays unchanged.
- Concurrent access to shared state needs locks.

## Fix

Prefer `readonly`, `init`, records with `with`, and `IReadOnlyList<T>`; return new values instead of mutating arguments.

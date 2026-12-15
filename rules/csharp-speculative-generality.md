---
name: csharp-speculative-generality
description: "Speculative Generality in C# - Unused hooks, options, interfaces, generic parameters, abstract base classes and `Todo`-marked extension points kept for later."
globs: "**/*.cs"
alwaysApply: false
---

# Speculative Generality (C#)

Category: Dispensables

Unused hooks, options, interfaces, generic parameters, abstract base classes and `Todo`-marked extension points kept for later.

## Signs

- Nothing uses the generality yet.
- The only class implementing the interface is the production one.
- The parameter is always passed the same value.

## Fix

Delete until needed; add the abstraction when there is a second caller.

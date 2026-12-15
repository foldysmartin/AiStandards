---
name: csharp-alternative-classes-with-different-interfaces
description: "Alternative Classes with Different Interfaces in C# - Two classes do the same job but expose different member names or signatures, forcing callers to branch on the concrete type."
globs: "**/*.cs"
alwaysApply: false
---

# Alternative Classes with Different Interfaces (C#)

Category: Dispensables

Two classes do the same job but expose different member names or signatures, forcing callers to branch on the concrete type.

## Signs

- Two implementations of one concept use different method and property names.
- Callers must know which concrete class they hold.
- Functionally equivalent logic is duplicated under different names.

## Fix

Unify behind one interface or shared base class; move the duplicate implementation up so identical functionality is defined once.

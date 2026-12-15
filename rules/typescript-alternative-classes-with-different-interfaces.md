---
name: typescript-alternative-classes-with-different-interfaces
description: "Alternative Classes with Different Interfaces in TypeScript - Two types do the same job but expose different member names, forcing callers to branch on which one they hold."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Alternative Classes with Different Interfaces (TypeScript)

Category: Dispensables

Two types do the same job but expose different member names, forcing callers to branch on which one they hold.

## Signs

- Two implementations of one concept use different method and property names.
- Callers must know which concrete type they hold.
- Functionally equivalent logic is duplicated under different names.

## Fix

Unify behind one interface or shared base type; keep one name for one concept and let the caller depend on that.

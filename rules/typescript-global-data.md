---
name: typescript-global-data
description: "Global Data in TypeScript - Mutable module-level state, exported mutable `let`, singletons mutated from outside, or process-wide configuration that functions read implicitly."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Global Data (TypeScript)

Category: Couplers

Mutable module-level state, exported mutable `let`, singletons mutated from outside, or process-wide configuration that functions read implicitly.

## Signs

- State is reachable without passing it.
- Tests must reset the state between cases.
- Changing one caller can break another through the shared value.

## Fix

Pass it explicitly. Keep configuration immutable and inject it at the boundary.

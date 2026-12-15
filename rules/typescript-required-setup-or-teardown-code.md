---
name: typescript-required-setup-or-teardown-code
description: "Required Setup or Teardown Code in TypeScript - Every caller must remember extra steps - initialise before use, call `dispose` or `cleanup` after, reset a module singleton between calls."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Required Setup or Teardown Code (TypeScript)

Category: Bloaters

Every caller must remember extra steps - initialise before use, call `dispose` or `cleanup` after, reset a module singleton between calls.

## Signs

- The type cannot be used on its own without preparation.
- Callers repeat the same setup and cleanup.
- Forgetting either leaks resources or corrupts state.

## Fix

Provide a factory or a scoped helper that owns setup and teardown; the object should be usable on its own.

---
name: typescript-callback-hell
description: "Callback Hell in TypeScript - Nested callbacks form a pyramid with error handling repeated at each level."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Callback Hell (TypeScript)

Category: Obfuscators

Nested callbacks form a pyramid with error handling repeated at each level.

## Signs

- Callbacks nest three or more levels deep.
- Error handling is duplicated at every level.
- The reading order no longer matches the execution order.

## Fix

Use `async`/`await`, promise chaining, or a small sequencing helper; extract each level into a named function.

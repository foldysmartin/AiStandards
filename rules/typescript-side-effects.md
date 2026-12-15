---
name: typescript-side-effects
description: "Side Effects in TypeScript - A function reads or writes beyond its stated purpose - mutates an argument, writes to storage, logs, fires a request - hidden behind a name that does not say so."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Side Effects (TypeScript)

Category: Couplers

A function reads or writes beyond its stated purpose - mutates an argument, writes to storage, logs, fires a request - hidden behind a name that does not say so.

## Signs

- Calling the function changes state beyond its return value.
- Reordering calls changes behaviour.
- The name suggests a pure query.

## Fix

Keep queries and commands separate, name the side effect, and isolate it at an explicit boundary.

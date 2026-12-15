---
name: typescript-insider-trading
description: "Insider Trading in TypeScript - Two modules reach into each other's internals and mutate shared state, so neither can change alone."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Insider Trading (TypeScript)

Category: Couplers

Two modules reach into each other's internals and mutate shared state, so neither can change alone.

## Signs

- One module knows another's internal structure.
- Each change to one requires a change to the other.
- Neither can be reused or tested in isolation.

## Fix

Move the behaviour to the owner, keep internal state private to its module, and make the dependency one-directional.

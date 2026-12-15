---
name: typescript-hidden-dependencies
description: "Hidden Dependencies in TypeScript - A function resolves what it needs internally - reads a module singleton, `Date.now()`, `process.env`, `localStorage`, or imports a concrete client - so the caller cannot see or supply it."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Hidden Dependencies (TypeScript)

Category: Couplers

A function resolves what it needs internally - reads a module singleton, `Date.now()`, `process.env`, `localStorage`, or imports a concrete client - so the caller cannot see or supply it.

## Signs

- The function works locally but fails elsewhere because of state it did not accept.
- Tests need mocks for values outside the parameters.
- The signature does not mention the real dependencies.

## Fix

Inject the dependency as a parameter or constructor argument; push ambient reads to the edges.

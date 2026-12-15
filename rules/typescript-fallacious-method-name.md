---
name: typescript-fallacious-method-name
description: "Fallacious Method Name in TypeScript - A name misdescribes the behaviour: `getX` that mutates or performs I/O, `isValid` that throws, `create` that returns an existing record, `save` that deletes."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Fallacious Method Name (TypeScript)

Category: Names

A name misdescribes the behaviour: `getX` that mutates or performs I/O, `isValid` that throws, `create` that returns an existing record, `save` that deletes.

## Signs

- The name promises a query but the function writes.
- The name promises no failure but the function throws.
- The name omits I/O or asynchrony that the body performs.

## Fix

Rename to match the actual behaviour. Keep `get`/`is`/`set` meaning what they imply.

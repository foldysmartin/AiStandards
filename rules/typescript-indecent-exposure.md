---
name: typescript-indecent-exposure
description: "Indecent Exposure in TypeScript - Internals are exposed more widely than needed: exported members used only within the module, public class fields that should be private, wide types exported for one consumer."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Indecent Exposure (TypeScript)

Category: Dispensables

Internals are exposed more widely than needed: exported members used only within the module, public class fields that should be private, wide types exported for one consumer.

## Signs

- A member has no consumer outside its module.
- A field is reachable from outside but only set internally.
- A type is exported for a single consumer.

## Fix

Narrow the surface: `#private` or `private` members, module-private helpers, export only what is consumed.

---
name: typescript-parallel-inheritance-hierarchies
description: "Parallel Inheritance Hierarchies in TypeScript - Creating a type in one hierarchy forces creating one in another - a new `*Service` always brings a new `*Validator`."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Parallel Inheritance Hierarchies (TypeScript)

Category: Change Preventers

Creating a type in one hierarchy forces creating one in another - a new `*Service` always brings a new `*Validator`.

## Signs

- Two hierarchies grow in step.
- Adding one type requires adding a matching type elsewhere.
- Prefixes line up one to one.

## Fix

Merge the hierarchies, or replace inheritance with composition and delegation.

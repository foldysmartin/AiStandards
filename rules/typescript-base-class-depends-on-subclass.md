---
name: typescript-base-class-depends-on-subclass
description: "Base Class depends on Subclass in TypeScript - A base class imports, names, or type-checks its own subclasses; the inheritance tree grows upside down."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Base Class depends on Subclass (TypeScript)

Category: Couplers

A base class imports, names, or type-checks its own subclasses; the inheritance tree grows upside down.

## Signs

- The base class imports or names a derived type.
- The base class contains `instanceof` checks for derived types.
- Changing a leaf type forces a rebuild of the base class.

## Fix

Invert the dependency direction so subclasses are replaceable without editing the base: use abstract hooks, or move the knowledge to a factory or registry outside the hierarchy.

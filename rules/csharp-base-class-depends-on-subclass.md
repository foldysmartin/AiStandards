---
name: csharp-base-class-depends-on-subclass
description: "Base Class depends on Subclass in C# - A base class references, names, casts to, or switches on its own subclasses; the inheritance tree grows upside down."
globs: "**/*.cs"
alwaysApply: false
---

# Base Class depends on Subclass (C#)

Category: Couplers

A base class references, names, casts to, or switches on its own subclasses; the inheritance tree grows upside down.

## Signs

- The base class imports or names a derived type.
- The base class contains `is`/`as`/`case` checks for derived types.
- Changing a leaf type forces redeployment of the base class.

## Fix

Invert the dependency direction so subclasses are replaceable without editing the base: use abstract hooks, or move the knowledge to a factory or registry outside the hierarchy.

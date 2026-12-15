---
name: typescript-refused-bequest
description: "Refused Bequest in TypeScript - A subclass inherits members it ignores, overrides to throw `new Error('not supported')`, or leaves empty."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Refused Bequest (TypeScript)

Category: Alternative (No Inheritance)

A subclass inherits members it ignores, overrides to throw `new Error('not supported')`, or leaves empty.

## Signs

- A subtype cannot honour part of its base type.
- Overrides throw or do nothing.
- The subtype could stand alone without the base.

## Fix

Remove the inheritance; prefer composition, or a smaller interface the subtype honours.

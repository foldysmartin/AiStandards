---
name: typescript-fate-over-action
description: "Fate over Action in TypeScript - A type only holds data while outside code reaches in, reads its fields and decides what to do with them."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Fate over Action (TypeScript)

Category: Couplers

A type only holds data while outside code reaches in, reads its fields and decides what to do with them.

## Signs

- An object's state is repeatedly manipulated by external functions rather than its own methods.
- Code asks for values to decide, instead of telling the object what to do.
- Coupling is high because the object could take care of itself.

## Fix

Move the behaviour onto the type (Tell, Don't Ask). Pure DTO types used for transport are fine and should stay immutable data - leave those as data.

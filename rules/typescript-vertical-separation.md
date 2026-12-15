---
name: typescript-vertical-separation
description: "Vertical Separation in TypeScript - A concept's definition and its use are far apart - a constant or variable declared at the top of a file and used far below, a helper defined away from its only caller."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Vertical Separation (TypeScript)

Category: Obfuscators

A concept's definition and its use are far apart - a constant or variable declared at the top of a file and used far below, a helper defined away from its only caller.

## Signs

- A reader must jump around the file to follow one value.
- A declaration sits far from where it is used.
- Related lines are not grouped.

## Fix

Declare close to use; keep related lines together.

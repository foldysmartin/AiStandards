---
name: typescript-shotgun-surgery
description: "Shotgun Surgery in TypeScript - One conceptual change requires small edits across many files."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Shotgun Surgery (TypeScript)

Category: Change Preventers

One conceptual change requires small edits across many files.

## Signs

- A small feature produces a wide diff.
- The change touches files with no obvious relation.
- It is easy to miss a site.

## Fix

Gather the scattered decision points into one module or function; move cohesive logic together. This differs from Divergent Change, which is within one module.

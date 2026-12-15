---
name: csharp-shotgun-surgery
description: "Shotgun Surgery in C# - One conceptual change requires small edits across many files - a new field touches entity, migration, DTO, validator, mapper and handler."
globs: "**/*.cs"
alwaysApply: false
---

# Shotgun Surgery (C#)

Category: Change Preventers

One conceptual change requires small edits across many files - a new field touches entity, migration, DTO, validator, mapper and handler.

## Signs

- A small feature produces a wide diff.
- The change touches files with no obvious relation.
- It is easy to miss a site.

## Fix

Gather the scattered decision points into one module or function; move cohesive logic together. This differs from Divergent Change, which is within one class.

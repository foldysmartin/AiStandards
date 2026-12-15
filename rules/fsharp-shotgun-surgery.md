---
name: fsharp-shotgun-surgery
description: "Shotgun Surgery in F# - One conceptual change requires small edits across many files - a new field touches the domain record, DTO, mapping, validation and several functions."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Shotgun Surgery (F#)

Category: Change Preventers

One conceptual change requires small edits across many files - a new field touches the domain record, DTO, mapping, validation and several functions.

## Signs

- A small feature produces a wide diff.
- The change touches files with no obvious relation.
- It is easy to miss a site, especially one the compiler does not flag.

## Fix

Gather the scattered decision points into one module or function; prefer exhaustive `match` on unions over wildcard `_` arms so the compiler lists every site that needs the change. This differs from Divergent Change, which is within one module.

---
name: fsharp-vertical-separation
description: "Vertical Separation in F# - A concept's definition and its use are far apart - a value bound at the top of a long function and used at the bottom, a helper defined far above its only caller."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Vertical Separation (F#)

Category: Obfuscators

A concept's definition and its use are far apart - a value bound at the top of a long function and used at the bottom, a helper defined far above its only caller.

## Signs

- A reader must jump around the file to follow one value.
- A binding sits far from where it is used.
- Related lines are not grouped.

## Fix

Bind close to use and keep related lines together; nest a helper as a local function inside its only caller, or move it directly above it. F# requires definition before use, so keep that distance short.

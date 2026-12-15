---
name: csharp-vertical-separation
description: "Vertical Separation in C# - A concept's definition and its use are far apart - a constant or field declared at the top of a file and used far below, a local declared far from its only use."
globs: "**/*.cs"
alwaysApply: false
---

# Vertical Separation (C#)

Category: Obfuscators

A concept's definition and its use are far apart - a constant or field declared at the top of a file and used far below, a local declared far from its only use.

## Signs

- A reader must jump around the file to follow one value.
- A declaration sits far from where it is used.
- Related lines are not grouped.

## Fix

Declare close to use; keep related lines together.

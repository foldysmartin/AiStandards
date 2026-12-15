---
name: csharp-incomplete-library-class
description: "Incomplete Library Class in C# - Compensating for a third-party library's gaps inline at every call site - repeated local wrappers, reflection into its internals, ad-hoc casts around its limits."
globs: "**/*.cs"
alwaysApply: false
---

# Incomplete Library Class (C#)

Category: Couplers

Compensating for a third-party library's gaps inline at every call site - repeated local wrappers, reflection into its internals, ad-hoc casts around its limits.

## Signs

- The same workaround appears at several call sites.
- Code reaches into library internals by reflection.
- A library upgrade would break many files.

## Fix

Create one owned adapter or facade for that library and keep the workaround in one place.

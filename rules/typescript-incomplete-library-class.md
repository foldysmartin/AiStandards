---
name: typescript-incomplete-library-class
description: "Incomplete Library Class in TypeScript - Patching gaps in a third-party library inline at each call site - repeated local wrappers, monkey-patching, ad-hoc casts around its limits."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Incomplete Library Class (TypeScript)

Category: Couplers

Patching gaps in a third-party library inline at each call site - repeated local wrappers, monkey-patching, ad-hoc casts around its limits.

## Signs

- The same workaround appears at several call sites.
- Code patches library internals at runtime.
- A library upgrade would break many files.

## Fix

Create one owned adapter or facade module for that library and keep the workaround in one place.

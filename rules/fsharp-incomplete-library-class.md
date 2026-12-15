---
name: fsharp-incomplete-library-class
description: "Incomplete Library Class in F# - Compensating for a .NET or third-party library's gaps inline at every call site - repeated null checks and casts, `Task` conversions, ad-hoc wrappers around an API that does not fit F#."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Incomplete Library Class (F#)

Category: Couplers

Compensating for a .NET or third-party library's gaps inline at every call site - repeated null checks and casts, `Task` conversions, ad-hoc wrappers around an API that does not fit F#.

## Signs

- The same workaround or conversion appears at several call sites.
- Code reaches into library internals by reflection.
- A library upgrade would break many files.

## Fix

Create one owned module that wraps the library in F# terms - `Option` instead of `null`, `Result` instead of exceptions, curried functions - or add type extensions, and keep the workaround in one place.

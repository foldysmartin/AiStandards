---
name: fsharp-hidden-dependencies
description: "Hidden Dependencies in F# - A function resolves what it needs internally - `DateTime.UtcNow`, `Guid.NewGuid()`, `Environment.GetEnvironmentVariable`, file or database access, or a concrete client created inside - so the caller cannot see or supply it."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Hidden Dependencies (F#)

Category: Couplers

A function resolves what it needs internally - `DateTime.UtcNow`, `Guid.NewGuid()`, `Environment.GetEnvironmentVariable`, file or database access, or a concrete client created inside - so the caller cannot see or supply it.

## Signs

- The function works locally but fails elsewhere because of state it did not accept.
- Tests need mocks or setup for values outside the parameters.
- The signature looks pure but the body performs I/O.

## Fix

Take the dependency as a parameter - a value (`now: DateTime`) or a function (`getNow: unit -> DateTime`) - or a record of functions for several; partially apply them at the composition root and push ambient reads to the edges.

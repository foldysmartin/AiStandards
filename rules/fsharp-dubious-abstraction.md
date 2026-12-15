---
name: fsharp-dubious-abstraction
description: "Dubious Abstraction in F# - A function mixes abstraction levels - workflow orchestration tangled with plumbing such as opening a connection, building SQL, or serialising a DTO - or a name sits at a different level from what it does."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Dubious Abstraction (F#)

Category: Bloaters

A function mixes abstraction levels - workflow orchestration tangled with plumbing such as opening a connection, building SQL, or serialising a DTO - or a name sits at a different level from what it does.

## Signs

- A function orchestrates a business workflow but also handles low-level details.
- A module mixes domain logic with I/O and implementation detail.
- The module does not look like the right owner of the behaviour.

## Fix

Extract functions or modules so each sits at one level of abstraction; keep a pure domain core and push I/O to the edges, and check the module is the right owner before extending it.

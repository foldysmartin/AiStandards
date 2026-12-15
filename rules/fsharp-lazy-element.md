---
name: fsharp-lazy-element
description: "Lazy Element in F# - An element does too little to earn its existence - a function that only renames another, a module holding one trivial binding, a single-case union with no validation or meaning of its own."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Lazy Element (F#)

Category: Dispensables

An element does too little to earn its existence - a function that only renames another, a module holding one trivial binding, a single-case union with no validation or meaning of its own.

## Signs

- Deleting it would leave the code clearer.
- It only forwards to another function.
- It has no invariant, policy or meaning of its own.

## Fix

Inline it into its caller. A single-case union that adds a domain meaning or validation is not lazy - keep that one.

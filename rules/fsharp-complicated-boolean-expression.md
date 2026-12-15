---
name: fsharp-complicated-boolean-expression
description: "Complicated Boolean Expression in F# - A condition mixes several predicates, negations and operators (`&&`, `||`, `not`) in one expression."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Complicated Boolean Expression (F#)

Category: Obfuscators

A condition mixes several predicates, negations and operators (`&&`, `||`, `not`) in one expression.

## Signs

- The condition spans more than one line or needs parentheses to reason about.
- A reader must simulate the truth table to trust it.
- Negations stack up.

## Fix

Extract named predicates (`isEligibleForRefund order`) and combine those; use a `match` on a tuple or active patterns to name the cases, and guard clauses with early `Error` or `None`.

---
name: csharp-complicated-boolean-expression
description: "Complicated Boolean Expression in C# - A condition mixes several predicates, negations and operators in one expression."
globs: "**/*.cs"
alwaysApply: false
---

# Complicated Boolean Expression (C#)

Category: Obfuscators

A condition mixes several predicates, negations and operators in one expression.

## Signs

- The condition spans more than one line or needs parentheses to reason about.
- A reader must simulate the truth table to trust it.
- Negations stack up.

## Fix

Extract named predicates (`IsEligibleForRefund(order)`) and combine those; use guard clauses and early returns.

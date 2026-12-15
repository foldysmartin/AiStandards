---
name: typescript-uncommunicative-name
description: "Uncommunicative Name in TypeScript - Names that say nothing - `data`, `info`, `tmp`, `x`, `handle`, `process`, `manager`, `util`, `doStuff`, single letters outside short lambdas."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Uncommunicative Name (TypeScript)

Category: Names

Names that say nothing - `data`, `info`, `tmp`, `x`, `handle`, `process`, `manager`, `util`, `doStuff`, single letters outside short lambdas.

## Signs

- A reader cannot tell what the member holds or does.
- The name would fit many other members.
- It requires a comment to explain it.

## Fix

Rename to the domain thing it represents or the outcome it produces.

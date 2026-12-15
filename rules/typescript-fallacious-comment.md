---
name: typescript-fallacious-comment
description: "Fallacious Comment in TypeScript - A comment is wrong or stale: it describes behaviour the code no longer has, or asserts something the code does not guarantee."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Fallacious Comment (TypeScript)

Category: Dispensables

A comment is wrong or stale: it describes behaviour the code no longer has, or asserts something the code does not guarantee.

## Signs

- The comment contradicts the code next to it.
- The comment was accurate before a refactor.
- The comment promises a guarantee no type or test enforces.

## Fix

Correct or delete it. Derive the fact from the code or a test instead.

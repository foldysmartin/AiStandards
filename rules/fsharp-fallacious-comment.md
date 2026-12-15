---
name: fsharp-fallacious-comment
description: "Fallacious Comment in F# - A comment or XML doc (`///`) is wrong or stale: it describes behaviour the code no longer has, or asserts a guarantee the code does not provide - never fails, pure, thread-safe."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Fallacious Comment (F#)

Category: Dispensables

A comment or XML doc (`///`) is wrong or stale: it describes behaviour the code no longer has, or asserts a guarantee the code does not provide - never fails, pure, thread-safe.

## Signs

- The comment contradicts the code next to it.
- The comment was accurate before a refactor.
- The comment promises a guarantee no type or test enforces.

## Fix

Correct or delete it. Prefer letting the types carry the fact - `Result` for failure, `Option` for absence, a union for the valid states - or cover it with a test.

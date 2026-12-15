---
name: csharp-fallacious-comment
description: "Fallacious Comment in C# - A comment is wrong or stale: it describes behaviour the code no longer has, or asserts a guarantee the code does not provide - xml-doc claiming 'never throws' or 'thread-safe'."
globs: "**/*.cs"
alwaysApply: false
---

# Fallacious Comment (C#)

Category: Dispensables

A comment is wrong or stale: it describes behaviour the code no longer has, or asserts a guarantee the code does not provide - xml-doc claiming "never throws" or "thread-safe".

## Signs

- The comment contradicts the code next to it.
- The comment was accurate before a refactor.
- The comment promises a guarantee no test or contract enforces.

## Fix

Correct or delete it. Derive the fact from the code or a test instead.

---
name: typescript-what-comment
description: "What Comment in TypeScript - A comment narrates what the code does, duplicates it, or papers over a confusing section."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# What Comment (TypeScript)

Category: Dispensables

A comment narrates what the code does, duplicates it, or papers over a confusing section.

## Signs

- The comment restates the next line in words.
- JSDoc repeats the parameter names and types.
- The comment exists because the code is unclear.

## Fix

Delete it and extract a well-named function instead; keep the comment only when it records why - a workaround, a non-obvious constraint, an external bug reference.

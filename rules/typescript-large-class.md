---
name: typescript-large-class
description: "Large Class in TypeScript - A class or module carries too many responsibilities and fields."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Large Class (TypeScript)

Category: Bloaters

A class or module carries too many responsibilities and fields.

## Signs

- The file keeps growing and needs scrolling.
- The module exports many unrelated things.
- Several unrelated reasons to change it.
- Functions cluster into groups that do not interact.

## Fix

Extract and split by responsibility; prefer composition of small units over one large one.

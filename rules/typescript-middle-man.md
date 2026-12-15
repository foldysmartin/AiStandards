---
name: typescript-middle-man
description: "Middle Man in TypeScript - A module or function only delegates to another and adds no behaviour."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Middle Man (TypeScript)

Category: Dispensables

A module or function only delegates to another and adds no behaviour.

## Signs

- Most exports only forward.
- Removing it would simplify callers.
- It adds no policy, validation or translation.

## Fix

Remove it and call the target directly. Keep a wrapper only when it adds policy such as authorisation, logging or retries.

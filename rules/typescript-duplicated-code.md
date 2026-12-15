---
name: typescript-duplicated-code
description: "Duplicated Code in TypeScript - The same logic appears in more than one place, whether copy-pasted or independently re-derived."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Duplicated Code (TypeScript)

Category: Bloaters

The same logic appears in more than one place, whether copy-pasted or independently re-derived.

## Signs

- Nearly identical blocks appear in several files.
- A fix in one place has to be repeated elsewhere.
- The copies drift apart over time.

## Fix

Extract a shared function or module. If the duplication is only structural, parameterise it.

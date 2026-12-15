---
name: typescript-complicated-regex-expression
description: "Complicated Regex Expression in TypeScript - A regular expression is long or obscure enough that a reader cannot verify it by inspection."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Complicated Regex Expression (TypeScript)

Category: Obfuscators

A regular expression is long or obscure enough that a reader cannot verify it by inspection.

## Signs

- The pattern is unreadable at a glance.
- It needs a comment to say what it matches.
- Changing it risks breaking an unrelated part of the pattern.

## Fix

Comment the intent with named groups, split into smaller matches, or move validation into explicit code where it is clearer.

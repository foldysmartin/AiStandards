---
name: typescript-long-parameter-list
description: "Long Parameter List in TypeScript - More parameters than a caller can pass correctly without looking them up."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Long Parameter List (TypeScript)

Category: Bloaters

More parameters than a caller can pass correctly without looking them up.

## Signs

- Callers must check the signature to get the order right.
- Parameters of the same type sit adjacent.
- Several parameters always travel together.

## Fix

Pass an options or parameter object; group data clumps. Dropping parameters in favour of ambient lookups trades this for Hidden Dependencies - prefer explicit input objects.

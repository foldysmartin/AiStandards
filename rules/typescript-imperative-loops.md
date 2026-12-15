---
name: typescript-imperative-loops
description: "Imperative Loops in TypeScript - Manual index loops, accumulator variables, push-into-array-inside-a-loop, and `break`-driven searches where a pipeline or a built-in expresses the intent. Prefer a functional style - the language supports it fully."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Imperative Loops (TypeScript)

Category: Functional Abusers

Manual index loops, accumulator variables, push-into-array-inside-a-loop, and `break`-driven searches where a pipeline or a built-in expresses the intent. Prefer a functional style - the language supports it fully.

## Signs

- `for (let i = 0; i < n; i++)` pushes into a result array.
- A loop filters and maps where `filter`/`map` express it.
- Flags are set inside the loop to break out (see Status Variable).

## Fix

Use `map`, `filter`, `find`, `some`, `every`, `reduce`, `flatMap`, `Object.groupBy`, `Array.from`, or `for...of` when iteration is genuinely needed. Reach for a built-in before a hand-rolled loop, and do not replace a clear loop with a clever `reduce`. Keep loops that have real side effects, early exits a pipeline would obscure, or hot paths where allocation matters; say why in a comment when not obvious.

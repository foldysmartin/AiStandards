---
name: csharp-imperative-loops
description: "Imperative Loops in C# - Manual index loops, accumulator variables, `results.Add(...)` inside a loop, and `break`-driven searches where LINQ or a built-in expresses the intent. Prefer a functional style - the language supports it fully."
globs: "**/*.cs"
alwaysApply: false
---

# Imperative Loops (C#)

Category: Functional Abusers

Manual index loops, accumulator variables, `results.Add(...)` inside a loop, and `break`-driven searches where LINQ or a built-in expresses the intent. Prefer a functional style - the language supports it fully.

## Signs

- `for (int i = 0; ...)` accumulates into a list that a `Select` would produce.
- A loop combines filtering and mapping that `Where`/`Select` express.
- Flags are set inside the loop to break out (see Status Variable).

## Fix

Use `Select`, `Where`, `Any`, `All`, `FirstOrDefault`, `Aggregate`, `SelectMany`, `ToDictionary`, `Chunk`, or `foreach` when iteration is genuinely needed. Reach for a built-in before a hand-rolled loop, and do not replace a clear loop with a clever `Aggregate`. Keep loops that have real side effects, early exits a query would obscure, or hot paths where a pipeline allocates measurably; say why in a comment when not obvious.

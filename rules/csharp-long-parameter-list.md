---
name: csharp-long-parameter-list
description: "Long Parameter List in C# - More parameters than a caller can pass correctly without looking them up."
globs: "**/*.cs"
alwaysApply: false
---

# Long Parameter List (C#)

Category: Bloaters

More parameters than a caller can pass correctly without looking them up.

## Signs

- Callers must check the signature to get the order right.
- Parameters of the same type sit adjacent.
- Several parameters always travel together.

## Fix

Pass a parameter or options record; group data clumps. Dropping parameters in favour of static lookups trades this for Hidden Dependencies - prefer explicit input objects.

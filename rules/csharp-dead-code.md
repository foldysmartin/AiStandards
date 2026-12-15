---
name: csharp-dead-code
description: "Dead Code in C# - Unreachable branches, unused `private` members, `[Obsolete]` leftovers kept just in case, commented-out code, `#if false`."
globs: "**/*.cs"
alwaysApply: false
---

# Dead Code (C#)

Category: Dispensables

Unreachable branches, unused `private` members, `[Obsolete]` leftovers kept just in case, commented-out code, `#if false`.

## Signs

- Nothing calls or references the element.
- A branch can never be reached.
- Commented-out code sits beside live code.

## Fix

Delete it. Version control remembers. Prepare a removal PR instead of leaving it commented out.

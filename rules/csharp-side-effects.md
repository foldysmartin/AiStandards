---
name: csharp-side-effects
description: "Side Effects in C# - A method reads or writes beyond its stated purpose - mutates an argument, writes to storage, logs, publishes a message - hidden behind a name that does not say so."
globs: "**/*.cs"
alwaysApply: false
---

# Side Effects (C#)

Category: Couplers

A method reads or writes beyond its stated purpose - mutates an argument, writes to storage, logs, publishes a message - hidden behind a name that does not say so.

## Signs

- Calling the method changes state beyond its return value.
- Reordering calls changes behaviour.
- The name suggests a pure query.

## Fix

Keep queries and commands separate, name the side effect, and isolate it at an explicit boundary.

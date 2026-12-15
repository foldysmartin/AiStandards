---
name: csharp-insider-trading
description: "Insider Trading in C# - Two classes reach into each other's internals and mutate shared state, so neither can change alone; a service mutating another aggregate's properties."
globs: "**/*.cs"
alwaysApply: false
---

# Insider Trading (C#)

Category: Couplers

Two classes reach into each other's internals and mutate shared state, so neither can change alone; a service mutating another aggregate's properties.

## Signs

- One class knows another's internal fields or invariants.
- Each change to one requires a change to the other.
- Neither can be reused or tested in isolation.

## Fix

Move the behaviour to the owner, encapsulate fields, reduce bidirectional associations to one direction, and replace inheritance with delegation where appropriate.

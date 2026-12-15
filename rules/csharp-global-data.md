---
name: csharp-global-data
description: "Global Data in C# - Mutable static fields, static caches or counters mutated from outside, mutable singleton services configured after construction, ambient static state read implicitly."
globs: "**/*.cs"
alwaysApply: false
---

# Global Data (C#)

Category: Couplers

Mutable static fields, static caches or counters mutated from outside, mutable singleton services configured after construction, ambient static state read implicitly.

## Signs

- State is reachable without passing it.
- Tests must reset the state between cases.
- Changing one caller can break another through the shared value.

## Fix

Pass it explicitly. Keep configuration immutable and inject it at the composition root.

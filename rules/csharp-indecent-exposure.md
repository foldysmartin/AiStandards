---
name: csharp-indecent-exposure
description: "Indecent Exposure in C# - Internals are exposed more widely than needed: `public` members used only within the assembly, settable properties with no external setter need, mutable collection properties, types public for one consumer."
globs: "**/*.cs"
alwaysApply: false
---

# Indecent Exposure (C#)

Category: Dispensables

Internals are exposed more widely than needed: `public` members used only within the assembly, settable properties with no external setter need, mutable collection properties, types public for one consumer.

## Signs

- A member has no consumer outside its assembly.
- A property is settable but only ever set internally.
- A collection is exposed in a mutable form.
- A type is public for a single consumer.

## Fix

Narrow the surface: `private`, `internal`, `init`-only, `IReadOnlyList<T>`. Add `InternalsVisibleTo` only for test assemblies.

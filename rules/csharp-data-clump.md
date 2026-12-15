---
name: csharp-data-clump
description: "Data Clump in C# - The same few values travel together everywhere (`street, city, zip`, `start, end`)."
globs: "**/*.cs"
alwaysApply: false
---

# Data Clump (C#)

Category: Bloaters

The same few values travel together everywhere (`street, city, zip`, `start, end`).

## Signs

- The same group of parameters recurs across many methods.
- Callers always build the group in the same order.
- Removing one value from the group would require editing many signatures.

## Fix

Introduce a record or type for the clump and pass that.

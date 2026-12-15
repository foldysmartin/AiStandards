---
name: fsharp-tramp-data
description: "Tramp Data in F# - Data is threaded through several layers of functions that do not use it, only to reach one distant consumer - a `tenantId` or `logger` passed through every function."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Tramp Data (F#)

Category: Couplers

Data is threaded through several layers of functions that do not use it, only to reach one distant consumer - a `tenantId` or `logger` passed through every function.

## Signs

- Intermediate functions take and forward parameters they never read.
- Signatures grow to carry context.
- The distant consumer could be reached directly.

## Fix

Partially apply the value into the consumer at the composition root and pass the resulting function down, or group the context into one record at the level that needs it.

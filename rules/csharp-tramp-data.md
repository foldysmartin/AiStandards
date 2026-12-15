---
name: csharp-tramp-data
description: "Tramp Data in C# - Data is threaded through several layers that do not use it, only to reach one distant consumer - a `userId` or `tenantId` passed through every handler."
globs: "**/*.cs"
alwaysApply: false
---

# Tramp Data (C#)

Category: Couplers

Data is threaded through several layers that do not use it, only to reach one distant consumer - a `userId` or `tenantId` passed through every handler.

## Signs

- Intermediate methods take and forward parameters they never read.
- Signatures grow to carry context.
- The distant consumer could be reached directly.

## Fix

Pass it directly to the consumer, or hold it in a context or parameter object at the level that needs it.

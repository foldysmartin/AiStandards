---
name: typescript-tramp-data
description: "Tramp Data in TypeScript - Data is threaded through several layers that do not use it, only to reach one distant consumer."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Tramp Data (TypeScript)

Category: Couplers

Data is threaded through several layers that do not use it, only to reach one distant consumer.

## Signs

- Intermediate functions take and forward parameters they never read.
- Signatures grow to carry context.
- The distant consumer could be reached directly.

## Fix

Pass it directly to the consumer, or hold it in a context or parameter object at the level that needs it.

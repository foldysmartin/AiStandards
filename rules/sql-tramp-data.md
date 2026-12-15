---
name: sql-tramp-data
description: "Tramp Data in SQL - A value is threaded through several nested objects or procedure calls that do not use it, only to reach one distant query."
globs: "**/*.sql"
alwaysApply: false
---

# Tramp Data (SQL)

Category: Couplers

A value is threaded through several nested objects or procedure calls that do not use it, only to reach one distant query.

## Signs

- Intermediate objects pass a parameter they never reference.
- Signatures grow to carry context.
- The distant object could receive it directly.

## Fix

Pass the value directly to the object that uses it, or hold it in a session context scoped explicitly to the calling module.

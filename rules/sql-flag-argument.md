---
name: sql-flag-argument
description: "Flag Argument in SQL - A procedure or function takes a flag parameter that switches it between unrelated behaviours."
globs: "**/*.sql"
alwaysApply: false
---

# Flag Argument (SQL)

Category: Data

A procedure or function takes a flag parameter that switches it between unrelated behaviours.

## Signs

- One parameter makes the body run two different queries.
- Both branches share little SQL.
- Callers pass a bare bit or `@Flag = 1`.

## Fix

Split into separate procedures or functions, or model the mode as a readable enum value and dispatch explicitly.

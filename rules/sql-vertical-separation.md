---
name: sql-vertical-separation
description: "Vertical Separation in SQL - A CTE or parameter is defined far from its use, or a query's stages are interleaved so the reader cannot follow the flow."
globs: "**/*.sql"
alwaysApply: false
---

# Vertical Separation (SQL)

Category: Obfuscators

A CTE or parameter is defined far from its use, or a query's stages are interleaved so the reader cannot follow the flow.

## Signs

- A reader must jump around the statement to follow one value.
- A CTE is defined long before it is used.
- Related stages are not grouped.

## Fix

Order CTEs in the order they are used and keep each stage contiguous.

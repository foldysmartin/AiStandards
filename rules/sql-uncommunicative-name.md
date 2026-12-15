---
name: sql-uncommunicative-name
description: "Uncommunicative Name in SQL - Names that say nothing - `t1`, `col1`, `tmp`, `data`, unaliased derived columns, `flag`, `value`."
globs: "**/*.sql"
alwaysApply: false
---

# Uncommunicative Name (SQL)

Category: Names

Names that say nothing - `t1`, `col1`, `tmp`, `data`, unaliased derived columns, `flag`, `value`.

## Signs

- A reader cannot tell what the object or column holds.
- The name would fit many other objects.
- It requires a comment to explain it.

## Fix

Rename to the domain thing it represents; alias derived columns after their meaning.

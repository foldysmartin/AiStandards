---
name: sql-long-method
description: "Long Method in SQL - A procedure, view, or function is long enough that its purpose is unclear - several unrelated steps, nested conditionals, and repeated blocks in one object."
globs: "**/*.sql"
alwaysApply: false
---

# Long Method (SQL)

Category: Bloaters

A procedure, view, or function is long enough that its purpose is unclear - several unrelated steps, nested conditionals, and repeated blocks in one object.

## Signs

- The object needs scrolling to read.
- Comments mark the sections.
- The same pattern repeats with small variations.
- One object serves several use cases.

## Fix

Split into steps: extract CTEs for stages of a query, or separate procedures per use case. Keep each object at one level of detail.

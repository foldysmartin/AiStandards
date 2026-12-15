---
name: sql-temporary-field
description: "Temporary Field in SQL - A column exists only for one procedure's intermediate work or one import step and is meaningless to everyone else."
globs: "**/*.sql"
alwaysApply: false
---

# Temporary Field (SQL)

Category: Data

A column exists only for one procedure's intermediate work or one import step and is meaningless to everyone else.

## Signs

- The column is only populated during one job.
- Consumers ignore it or have to know when it is valid.
- It is null for most rows.

## Fix

Use a temp table or a CTE for intermediate work, or move the column to a table that owns the concept.

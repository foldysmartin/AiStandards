---
name: sql-inconsistent-names
description: "Inconsistent Names in SQL - The same concept carries different names across tables, columns, views and parameters (`customer`/`client`/`account`, `remove`/`delete`, `id`/`key`/`ref`)."
globs: "**/*.sql"
alwaysApply: false
---

# Inconsistent Names (SQL)

Category: Names

The same concept carries different names across tables, columns, views and parameters (`customer`/`client`/`account`, `remove`/`delete`, `id`/`key`/`ref`).

## Signs

- Joins require aliasing because names do not match.
- The same column name means different things in different tables.
- Readers must learn synonyms.

## Fix

Pick one name per concept across the schema and align plural and singular forms with table and column conventions.

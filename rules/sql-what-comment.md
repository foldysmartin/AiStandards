---
name: sql-what-comment
description: "What Comment in SQL - A comment narrates what the query does rather than why, duplicating self-evident clauses."
globs: "**/*.sql"
alwaysApply: false
---

# What Comment (SQL)

Category: Dispensables

A comment narrates what the query does rather than why, duplicating self-evident clauses.

## Signs

- The comment restates the next clause in words.
- It explains a query that could be named with a CTE instead.
- The comment is a substitute for clear naming or formatting.

## Fix

Delete it and name the CTE or object after its meaning instead; keep the comment only for why - a workaround, an index hint reason, a data quirk.

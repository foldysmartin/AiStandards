---
name: sql-message-chain
description: "Message Chain in SQL - A query walks a chain of joins through objects it does not own purely to reach one distant column, or nested subqueries that mirror an object graph."
globs: "**/*.sql"
alwaysApply: false
---

# Message Chain (SQL)

Category: Couplers

A query walks a chain of joins through objects it does not own purely to reach one distant column, or nested subqueries that mirror an object graph.

## Signs

- The query reaches through several tables to one column.
- A change in the middle of the chain breaks the query.
- The query knows more structure than it needs.

## Fix

Expose the value through a view that owns the traversal, or flatten the access to what the query actually needs.

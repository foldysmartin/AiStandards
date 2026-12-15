---
name: sql-obscured-intent
description: "Obscured Intent in SQL - A query's purpose is buried - unaliased correlations, cryptic derived columns, nested subqueries whose meaning must be traced."
globs: "**/*.sql"
alwaysApply: false
---

# Obscured Intent (SQL)

Category: Obfuscators

A query's purpose is buried - unaliased correlations, cryptic derived columns, nested subqueries whose meaning must be traced.

## Signs

- A reader spends minutes working out what the query returns.
- Several other smells combine here: bad aliases, magic literals, deep nesting.
- The query is expressive only to its author.

## Fix

Name CTEs after their meaning, alias tables and columns clearly, and split the query into stages that can be read in order.

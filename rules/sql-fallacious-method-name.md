---
name: sql-fallacious-method-name
description: "Fallacious Method Name in SQL - A view, function, or procedure name misdescribes what it returns or whether it writes - a `Get*` function that inserts, an `IsActive` view that returns rows rather than a boolean."
globs: "**/*.sql"
alwaysApply: false
---

# Fallacious Method Name (SQL)

Category: Names

A view, function, or procedure name misdescribes what it returns or whether it writes - a `Get*` function that inserts, an `IsActive` view that returns rows rather than a boolean.

## Signs

- The name promises a query but the object writes.
- The name promises a shape the result does not have.
- The name omits that the object has side effects.

## Fix

Rename to match the actual behaviour, or split a function that both reads and writes into a view or function plus a procedure.

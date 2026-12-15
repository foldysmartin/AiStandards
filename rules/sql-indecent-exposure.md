---
name: sql-indecent-exposure
description: "Indecent Exposure in SQL - Objects and grants wider than needed: tables writable by roles that only read, views exposing every column, procedures granted to broad roles."
globs: "**/*.sql"
alwaysApply: false
---

# Indecent Exposure (SQL)

Category: Dispensables

Objects and grants wider than needed: tables writable by roles that only read, views exposing every column, procedures granted to broad roles.

## Signs

- A role has privileges it never exercises.
- A view exposes columns consumers do not use.
- An object is referenced from a module that should not see it.

## Fix

Narrow grants to the minimum, expose narrowed views instead of base tables, and keep schema ownership explicit.

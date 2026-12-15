---
name: sql-type-embedded-in-name
description: "Type Embedded in Name in SQL - A type or role is repeated in a name: `customer_tbl`, `name_str`, `id_int`, `dt_created`, `sp_GetCustomer`, `vw_ActiveOrders`."
globs: "**/*.sql"
alwaysApply: false
---

# Type Embedded in Name (SQL)

Category: Names

A type or role is repeated in a name: `customer_tbl`, `name_str`, `id_int`, `dt_created`, `sp_GetCustomer`, `vw_ActiveOrders`.

## Signs

- The name restates the declared type.
- Renaming the type forces renaming the object.
- Prefixes contradict the schema's own naming.

## Fix

Let the type and schema say it; keep names to the concept, and use singular or plural consistently.

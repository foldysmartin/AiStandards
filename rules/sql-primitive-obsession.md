---
name: sql-primitive-obsession
description: "Primitive Obsession in SQL - Raw columns carry domain concepts without types or constraints - status as free text, ids as unconstrained integers, money as floating point, dates as strings."
globs: "**/*.sql"
alwaysApply: false
---

# Primitive Obsession (SQL)

Category: Data

Raw columns carry domain concepts without types or constraints - status as free text, ids as unconstrained integers, money as floating point, dates as strings.

## Signs

- The same value is validated repeatedly in queries.
- Two concepts share one column type.
- Units and formats are implicit.
- Invalid values are representable.

## Fix

Model the domain in the schema: lookup tables for status, correct precision for money, date types for dates, and check and foreign-key constraints for validity.

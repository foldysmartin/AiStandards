---
name: typescript-temporary-field
description: "Temporary Field in TypeScript - A field is only set and used during one function and is undefined the rest of the time."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Temporary Field (TypeScript)

Category: Data

A field is only set and used during one function and is undefined the rest of the time.

## Signs

- The field is meaningless outside one operation.
- It is undefined for most of the object's life.
- Readers must know when it is populated.

## Fix

Pass the value as a parameter, or use a small local object.

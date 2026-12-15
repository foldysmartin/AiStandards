---
name: csharp-temporary-field
description: "Temporary Field in C# - A field is only set and used during one method and is null or default the rest of the time."
globs: "**/*.cs"
alwaysApply: false
---

# Temporary Field (C#)

Category: Data

A field is only set and used during one method and is null or default the rest of the time.

## Signs

- The field is meaningless outside one operation.
- It is null for most of the object's life.
- Readers must know when it is populated.

## Fix

Pass the value as a parameter, or use a small local object or record.

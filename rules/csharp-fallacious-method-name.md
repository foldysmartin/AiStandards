---
name: csharp-fallacious-method-name
description: "Fallacious Method Name in C# - A name misdescribes the behaviour: `GetX` that mutates or performs I/O, `IsValid` that throws, `Create` that returns an existing record, `Save` that deletes, or a missing `Async` suffix."
globs: "**/*.cs"
alwaysApply: false
---

# Fallacious Method Name (C#)

Category: Names

A name misdescribes the behaviour: `GetX` that mutates or performs I/O, `IsValid` that throws, `Create` that returns an existing record, `Save` that deletes, or a missing `Async` suffix.

## Signs

- The name promises a query but the method writes.
- The name promises no failure but the method throws.
- The name omits I/O or asynchrony that the body performs.

## Fix

Rename to match the actual behaviour. Keep `Get`/`Is`/`Set`/`Async` meaning what they imply.

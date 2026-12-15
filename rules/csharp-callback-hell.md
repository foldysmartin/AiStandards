---
name: csharp-callback-hell
description: "Callback Hell in C# - Nested continuations form a pyramid with error handling repeated at each level - `.ContinueWith` chains, nested event handlers, nested lambda callbacks."
globs: "**/*.cs"
alwaysApply: false
---

# Callback Hell (C#)

Category: Obfuscators

Nested continuations form a pyramid with error handling repeated at each level - `.ContinueWith` chains, nested event handlers, nested lambda callbacks.

## Signs

- Callbacks nest three or more levels deep.
- Error handling is duplicated at every level.
- The reading order no longer matches the execution order.

## Fix

Use `async`/`await` with sequential awaits, or extract each level into a named method.

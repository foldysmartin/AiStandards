---
name: csharp-middle-man
description: "Middle Man in C# - A class only delegates to another and adds no behaviour; a handler that just calls another service."
globs: "**/*.cs"
alwaysApply: false
---

# Middle Man (C#)

Category: Dispensables

A class only delegates to another and adds no behaviour; a handler that just calls another service.

## Signs

- Most members only forward.
- Removing it would simplify callers.
- It adds no policy, validation or translation.

## Fix

Remove it and call the target directly. Keep a wrapper only when it adds policy such as authorisation, logging or retries.

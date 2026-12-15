---
name: csharp-what-comment
description: "What Comment in C# - A comment narrates what the code does, duplicates it, or papers over a confusing section."
globs: "**/*.cs"
alwaysApply: false
---

# What Comment (C#)

Category: Dispensables

A comment narrates what the code does, duplicates it, or papers over a confusing section.

## Signs

- The comment restates the next line in words.
- xml-doc repeats the parameter names and types.
- The comment exists because the code is unclear.

## Fix

Delete it and extract a well-named method instead; keep the comment only when it records why - a workaround, a non-obvious constraint, an external bug reference.

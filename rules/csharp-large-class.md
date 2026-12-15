---
name: csharp-large-class
description: "Large Class in C# - A class carries too many responsibilities, fields and dependencies - the `*Manager` or `*Service` that knows everything."
globs: "**/*.cs"
alwaysApply: false
---

# Large Class (C#)

Category: Bloaters

A class carries too many responsibilities, fields and dependencies - the `*Manager` or `*Service` that knows everything.

## Signs

- The file keeps growing and needs scrolling.
- The class has many injected dependencies.
- Several unrelated reasons to change it.
- Methods cluster into groups that do not interact.

## Fix

Extract Class by responsibility; prefer composition of small units over one large one.

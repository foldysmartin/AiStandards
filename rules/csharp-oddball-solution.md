---
name: csharp-oddball-solution
description: "Oddball Solution in C# - The same problem is solved differently in different parts of the project - two adapters for one integration, two ways of building the same query, one handler using the mediator and another called directly."
globs: "**/*.cs"
alwaysApply: false
---

# Oddball Solution (C#)

Category: Dispensables

The same problem is solved differently in different parts of the project - two adapters for one integration, two ways of building the same query, one handler using the mediator and another called directly.

## Signs

- Two approaches to one problem coexist.
- New code cannot tell which approach is current.
- Both must be maintained.

## Fix

Unify on the better approach and keep one way per problem.

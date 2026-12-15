---
name: typescript-oddball-solution
description: "Oddball Solution in TypeScript - The same problem is solved differently in different parts of the project - two HTTP clients for one integration, two ways of building the same URL."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Oddball Solution (TypeScript)

Category: Dispensables

The same problem is solved differently in different parts of the project - two HTTP clients for one integration, two ways of building the same URL.

## Signs

- Two approaches to one problem coexist.
- New code cannot tell which approach is current.
- Both must be maintained.

## Fix

Unify on the better approach and keep one way per problem.

---
name: typescript-dubious-abstraction
description: "Dubious Abstraction in TypeScript - A function mixes abstraction levels - orchestration tangled with plumbing such as opening a socket, building SQL, or formatting a view - or a name sits at a different level from what it does."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Dubious Abstraction (TypeScript)

Category: Bloaters

A function mixes abstraction levels - orchestration tangled with plumbing such as opening a socket, building SQL, or formatting a view - or a name sits at a different level from what it does.

## Signs

- A function orchestrates a workflow but also handles low-level details.
- The file mixes high-level policy with implementation detail.
- The abstraction does not look like the right owner of the behaviour.

## Fix

Extract Class or Function so each unit sits at one level of abstraction, and check the abstraction is the right owner before extending it.

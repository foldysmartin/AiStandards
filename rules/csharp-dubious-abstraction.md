---
name: csharp-dubious-abstraction
description: "Dubious Abstraction in C# - A method mixes abstraction levels - orchestration tangled with plumbing such as opening a `DbContext` transaction, building SQL, or formatting a DTO - or a name sits at a different level from what it does."
globs: "**/*.cs"
alwaysApply: false
---

# Dubious Abstraction (C#)

Category: Bloaters

A method mixes abstraction levels - orchestration tangled with plumbing such as opening a `DbContext` transaction, building SQL, or formatting a DTO - or a name sits at a different level from what it does.

## Signs

- A method orchestrates a business workflow but also handles low-level details.
- The file mixes high-level policy with implementation detail.
- The abstraction does not look like the right owner of the behaviour.

## Fix

Extract Class or Method so each unit sits at one level of abstraction, and check the abstraction is the right owner before extending it.

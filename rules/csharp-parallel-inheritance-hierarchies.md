---
name: csharp-parallel-inheritance-hierarchies
description: "Parallel Inheritance Hierarchies in C# - Creating a class in one hierarchy forces creating one in another - a new `*Service` always brings a new `*Validator` or `*MappingProfile`."
globs: "**/*.cs"
alwaysApply: false
---

# Parallel Inheritance Hierarchies (C#)

Category: Change Preventers

Creating a class in one hierarchy forces creating one in another - a new `*Service` always brings a new `*Validator` or `*MappingProfile`.

## Signs

- Two hierarchies grow in step.
- Adding one type requires adding a matching type elsewhere.
- Prefixes line up one to one.

## Fix

Merge the hierarchies, or replace inheritance with composition and delegation.

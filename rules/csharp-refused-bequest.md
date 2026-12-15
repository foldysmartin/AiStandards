---
name: csharp-refused-bequest
description: "Refused Bequest in C# - A subclass inherits members it ignores, overrides to throw `NotSupportedException`, or leaves empty."
globs: "**/*.cs"
alwaysApply: false
---

# Refused Bequest (C#)

Category: Alternative (No Inheritance)

A subclass inherits members it ignores, overrides to throw `NotSupportedException`, or leaves empty.

## Signs

- A derived type cannot honour part of its base type.
- Overrides throw or do nothing.
- The subtype could stand alone without the base.

## Fix

Remove the inheritance; prefer composition, or a smaller interface the subtype honours.

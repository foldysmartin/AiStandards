---
name: csharp-feature-envy
description: "Feature Envy in C# - A method mostly touches another class's data rather than its own."
globs: "**/*.cs"
alwaysApply: false
---

# Feature Envy (C#)

Category: Couplers

A method mostly touches another class's data rather than its own.

## Signs

- The method calls many getters on one other object.
- Its own class contributes little to the logic.
- Moving it to the other class would shorten it.

## Fix

Move the method to the data it envies, or pass in exactly what it needs.

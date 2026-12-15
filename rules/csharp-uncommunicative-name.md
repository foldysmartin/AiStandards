---
name: csharp-uncommunicative-name
description: "Uncommunicative Name in C# - Names that say nothing - `data`, `info`, `tmp`, `x`, `Handle`, `Process`, `Manager`, `Helper`, `Util`, `DoStuff`, single letters outside short lambdas."
globs: "**/*.cs"
alwaysApply: false
---

# Uncommunicative Name (C#)

Category: Names

Names that say nothing - `data`, `info`, `tmp`, `x`, `Handle`, `Process`, `Manager`, `Helper`, `Util`, `DoStuff`, single letters outside short lambdas.

## Signs

- A reader cannot tell what the member holds or does.
- The name would fit many other members.
- It requires a comment to explain it.

## Fix

Rename to the domain thing it represents or the outcome it produces.

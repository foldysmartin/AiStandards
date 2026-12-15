---
name: csharp-complicated-regex-expression
description: "Complicated Regex Expression in C# - A regular expression is long or obscure enough that a reader cannot verify it by inspection."
globs: "**/*.cs"
alwaysApply: false
---

# Complicated Regex Expression (C#)

Category: Obfuscators

A regular expression is long or obscure enough that a reader cannot verify it by inspection.

## Signs

- The pattern is unreadable at a glance.
- It needs a comment to say what it matches.
- Changing it risks breaking an unrelated part of the pattern.

## Fix

Use `RegexOptions.IgnorePatternWhitespace` with named groups and an explanatory pattern, split into smaller matches, or move validation into explicit code where it is clearer.

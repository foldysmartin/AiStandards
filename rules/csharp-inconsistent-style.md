---
name: csharp-inconsistent-style
description: "Inconsistent Style in C# - Mixed conventions in one area - `_camelCase` fields in one file and `camelCase` in another, mixed expression-bodied members, mixed `var` usage, mixed file-scoped and block namespaces."
globs: "**/*.cs"
alwaysApply: false
---

# Inconsistent Style (C#)

Category: Names

Mixed conventions in one area - `_camelCase` fields in one file and `camelCase` in another, mixed expression-bodied members, mixed `var` usage, mixed file-scoped and block namespaces.

## Signs

- Two files in the same folder look like different codebases.
- The formatter or `.editorconfig` disagrees with the file.
- Reviewers argue about style instead of the change.

## Fix

Follow the surrounding convention. Align with `.editorconfig` and the formatter rather than personal taste.

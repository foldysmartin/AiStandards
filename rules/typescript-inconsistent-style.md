---
name: typescript-inconsistent-style
description: "Inconsistent Style in TypeScript - Mixed conventions in one area - some files use classes and others closures, mixed quote and semicolon style, mixed `interface` and `type`, mixed async styles."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Inconsistent Style (TypeScript)

Category: Names

Mixed conventions in one area - some files use classes and others closures, mixed quote and semicolon style, mixed `interface` and `type`, mixed async styles.

## Signs

- Two files in the same folder look like different codebases.
- The linter or formatter disagrees with the file.
- Reviewers argue about style instead of the change.

## Fix

Follow the surrounding convention and the project linter and formatter; when a file is genuinely split, align it as part of the change.

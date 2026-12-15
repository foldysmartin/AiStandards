---
name: sql-inconsistent-style
description: "Inconsistent Style in SQL - Mixed conventions in one area - keyword casing, alignment, naming patterns, and formatting differ between objects in the same schema."
globs: "**/*.sql"
alwaysApply: false
---

# Inconsistent Style (SQL)

Category: Names

Mixed conventions in one area - keyword casing, alignment, naming patterns, and formatting differ between objects in the same schema.

## Signs

- Two procedures in the same schema look like different codebases.
- Reviewers argue about formatting instead of the change.
- Diff noise hides the real change.

## Fix

Follow the surrounding convention and format the whole object consistently when you touch it.

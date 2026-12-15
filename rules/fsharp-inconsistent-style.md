---
name: fsharp-inconsistent-style
description: "Inconsistent Style in F# - Mixed conventions in one area - Fantomas formatting in some files and not others, `|>` pipelines next to nested calls, `fun x -> f x` next to point-free style, mixed `async` and `task`, classes in one file and modules with functions in the next."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Inconsistent Style (F#)

Category: Names

Mixed conventions in one area - Fantomas formatting in some files and not others, `|>` pipelines next to nested calls, `fun x -> f x` next to point-free style, mixed `async` and `task`, classes in one file and modules with functions in the next.

## Signs

- Two files in the same folder look like different codebases.
- Fantomas or `.editorconfig` disagrees with the file.
- Reviewers argue about style instead of the change.

## Fix

Follow the surrounding convention and format with Fantomas using the project's `.editorconfig`; when a file is genuinely split, align it as part of the change.

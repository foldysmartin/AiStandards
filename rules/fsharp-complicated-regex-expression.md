---
name: fsharp-complicated-regex-expression
description: "Complicated Regex Expression in F# - A regular expression is long or obscure enough that a reader cannot verify it by inspection."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Complicated Regex Expression (F#)

Category: Obfuscators

A regular expression is long or obscure enough that a reader cannot verify it by inspection.

## Signs

- The pattern is unreadable at a glance.
- It needs a comment to say what it matches.
- Changing it risks breaking an unrelated part of the pattern.
- Match groups are read back by index (`m.Groups[3]`).

## Fix

Use a triple-quoted string with `RegexOptions.IgnorePatternWhitespace` and named groups, wrap it in an active pattern that returns typed values, split it into smaller matches, or replace it with a parser (FParsec) or explicit code where that is clearer.

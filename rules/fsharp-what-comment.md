---
name: fsharp-what-comment
description: "What Comment in F# - A comment narrates what the code does, duplicates it, or papers over a confusing section."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# What Comment (F#)

Category: Dispensables

A comment narrates what the code does, duplicates it, or papers over a confusing section.

## Signs

- The comment restates the next line or pipeline step in words.
- XML doc (`///`) repeats the parameter names and types the signature already shows.
- The comment exists because the code is unclear.

## Fix

Delete it and extract a well-named function, or name the intermediate value with `let`; keep the comment only when it records why - a workaround, a non-obvious constraint, an external bug reference.

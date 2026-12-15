---
name: csharp-duplicated-code
description: "Duplicated Code in C# - The same logic appears in more than one place, whether copy-pasted or independently re-derived."
globs: "**/*.cs"
alwaysApply: false
---

# Duplicated Code (C#)

Category: Bloaters

The same logic appears in more than one place, whether copy-pasted or independently re-derived.

## Signs

- Nearly identical blocks appear in several files.
- A fix in one place has to be repeated elsewhere.
- The copies drift apart over time.

## Fix

Extract a shared method or helper. If the duplication is only structural, parameterise it or make it generic.

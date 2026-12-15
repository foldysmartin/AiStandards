---
name: csharp-lazy-element
description: "Lazy Element in C# - An element does too little to earn its existence - a class wrapping one field, a method that just forwards, a one-line wrapper around the same call."
globs: "**/*.cs"
alwaysApply: false
---

# Lazy Element (C#)

Category: Dispensables

An element does too little to earn its existence - a class wrapping one field, a method that just forwards, a one-line wrapper around the same call.

## Signs

- Deleting it would leave the code clearer.
- It only forwards to another member.
- It has no invariant or policy of its own.

## Fix

Inline it into its single caller.

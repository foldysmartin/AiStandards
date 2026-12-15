---
name: fsharp-long-method
description: "Long Method in F# - A function has to be scrolled and read through to understand, usually with several sections or nested `let` blocks that could be named."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Long Method (F#)

Category: Bloaters

A function has to be scrolled and read through to understand, usually with several sections or nested `let` blocks that could be named.

## Signs

- The body needs scrolling.
- Comments mark the sections.
- Large inner functions or deeply nested expressions sit inside the body.
- Extracting a named step would make the intent obvious.

## Fix

Extract a function per named step and compose them, for example with `|>`; let the body read as a sequence of intents.

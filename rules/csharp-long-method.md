---
name: csharp-long-method
description: "Long Method in C# - A method has to be scrolled and read through to understand, usually with several sections that could be named."
globs: "**/*.cs"
alwaysApply: false
---

# Long Method (C#)

Category: Bloaters

A method has to be scrolled and read through to understand, usually with several sections that could be named.

## Signs

- The body needs scrolling.
- Comments mark the sections.
- Locals are reused for several unrelated purposes.
- Extracting a named step would make the intent obvious.

## Fix

Extract Method per named step; let the body read as a sequence of intents.

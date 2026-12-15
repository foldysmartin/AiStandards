---
name: typescript-long-method
description: "Long Method in TypeScript - A function has to be scrolled and read through to understand, usually with several sections that could be named."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Long Method (TypeScript)

Category: Bloaters

A function has to be scrolled and read through to understand, usually with several sections that could be named.

## Signs

- The body needs scrolling.
- Comments mark the sections.
- Variables are reused for several unrelated purposes.
- Extracting a named step would make the intent obvious.

## Fix

Extract a function per named step; let the body read as a sequence of intents.

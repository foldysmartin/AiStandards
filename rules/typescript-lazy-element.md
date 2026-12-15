---
name: typescript-lazy-element
description: "Lazy Element in TypeScript - An element does too little to earn its existence - a function that just forwards, a one-line wrapper around the same call."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Lazy Element (TypeScript)

Category: Dispensables

An element does too little to earn its existence - a function that just forwards, a one-line wrapper around the same call.

## Signs

- Deleting it would leave the code clearer.
- It only forwards to another function.
- It has no logic of its own.

## Fix

Inline it into its single caller.

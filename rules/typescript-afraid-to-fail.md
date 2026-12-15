---
name: typescript-afraid-to-fail
description: "Afraid To Fail in TypeScript - A function hides failure behind a return value - a status code, a `{ success, error }` object, `null`, or `undefined` - so every caller has to re-check."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Afraid To Fail (TypeScript)

Category: Couplers

A function hides failure behind a return value - a status code, a `{ success, error }` object, `null`, or `undefined` - so every caller has to re-check.

## Signs

- Functions return status codes, boolean flags or `null` where failure is exceptional.
- Every call site is followed by an `if` on the returned value.
- Those defensive checks cascade up the call chain.

## Fix

Throw for exceptional failure; reserve `Result` or discriminated unions for expected, branchable outcomes. Return a Null Object rather than `null` where a benign default exists.

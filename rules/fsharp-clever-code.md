---
name: fsharp-clever-code
description: "Clever Code in F# - Dense code that takes a minute to decode - long point-free compositions, custom operators, deeply nested pipelines, tuples of tuples, a `fold` doing five things at once, or reflection and SRTP tricks."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Clever Code (F#)

Category: Obfuscators

Dense code that takes a minute to decode - long point-free compositions, custom operators, deeply nested pipelines, tuples of tuples, a `fold` doing five things at once, or reflection and SRTP tricks.

## Signs

- The author finds it impressive.
- A reviewer needs several passes to see what it does.
- Custom operators (`>=>`, `<!>`) appear outside a library that defines them for its users.
- Rewriting it plainly makes the intent obvious and the diff small.

## Fix

Rewrite it as the obvious thing: name intermediate values with `let`, prefer named functions to custom operators, and add an explicit argument where point-free hides it. Extra lines are cheaper than the debug session.

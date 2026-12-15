---
name: csharp-required-setup-or-teardown-code
description: "Required Setup or Teardown Code in C# - Every caller must remember extra steps - initialise before use, call `Dispose` or `Close`, reset a static, or begin and commit a transaction by hand in each handler."
globs: "**/*.cs"
alwaysApply: false
---

# Required Setup or Teardown Code (C#)

Category: Bloaters

Every caller must remember extra steps - initialise before use, call `Dispose` or `Close`, reset a static, or begin and commit a transaction by hand in each handler.

## Signs

- The type cannot be used on its own without preparation.
- Callers repeat the same setup and cleanup.
- Forgetting either leaks resources or corrupts state.

## Fix

Provide a factory, a scoped helper, or `using`/`await using` so the type owns its lifecycle.

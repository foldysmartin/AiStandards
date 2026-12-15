---
name: csharp-hidden-dependencies
description: "Hidden Dependencies in C# - A method resolves what it needs internally - `DateTime.UtcNow`, `Guid.NewGuid()`, a static service locator, `new ConcreteClient()`, configuration read directly - so the caller cannot see or supply it."
globs: "**/*.cs"
alwaysApply: false
---

# Hidden Dependencies (C#)

Category: Couplers

A method resolves what it needs internally - `DateTime.UtcNow`, `Guid.NewGuid()`, a static service locator, `new ConcreteClient()`, configuration read directly - so the caller cannot see or supply it.

## Signs

- The method works locally but fails elsewhere because of state it did not accept.
- Tests need mocks for values outside the parameters.
- The constructor signature does not mention the real dependencies.

## Fix

Inject the dependency through the constructor or parameters; push ambient reads such as clocks and ids behind an interface passed in.

---
name: csharp-inconsistent-names
description: "Inconsistent Names in C# - The same concept carries different words across the codebase (`Customer`/`Client`/`Account`, `Remove`/`Delete`/`Destroy`, `List`/`GetAll`/`FetchAll`), or the `Async` suffix is applied inconsistently."
globs: "**/*.cs"
alwaysApply: false
---

# Inconsistent Names (C#)

Category: Names

The same concept carries different words across the codebase (`Customer`/`Client`/`Account`, `Remove`/`Delete`/`Destroy`, `List`/`GetAll`/`FetchAll`), or the `Async` suffix is applied inconsistently.

## Signs

- Readers must learn synonyms for one concept.
- Similar operations use different verbs.
- The domain language is not reflected in the code.

## Fix

Pick one term per concept and one verb per operation; align with the domain language and the async naming convention.

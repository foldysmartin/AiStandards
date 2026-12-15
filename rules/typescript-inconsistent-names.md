---
name: typescript-inconsistent-names
description: "Inconsistent Names in TypeScript - The same concept carries different words across the codebase (`customer`/`client`/`account`, `remove`/`delete`/`destroy`, `list`/`getAll`/`fetchAll`)."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Inconsistent Names (TypeScript)

Category: Names

The same concept carries different words across the codebase (`customer`/`client`/`account`, `remove`/`delete`/`destroy`, `list`/`getAll`/`fetchAll`).

## Signs

- Readers must learn synonyms for one concept.
- Similar operations use different verbs.
- The domain language is not reflected in the code.

## Fix

Pick one term per concept and one verb per operation; align with the domain language.

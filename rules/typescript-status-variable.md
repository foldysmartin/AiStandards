---
name: typescript-status-variable
description: "Status Variable in TypeScript - A flag or state string drives control flow across a function or object (`isLoading`, `hasFetched`, `currentPhase`) and must be kept in sync manually, often allowing an illegal sequence of states."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Status Variable (TypeScript)

Category: Data

A flag or state string drives control flow across a function or object (`isLoading`, `hasFetched`, `currentPhase`) and must be kept in sync manually, often allowing an illegal sequence of states.

## Signs

- Several flags combine to represent one state.
- A caller can set an impossible combination.
- The flag is checked in many places.

## Fix

Model the state as a discriminated union or state machine, or restructure so the state is carried by control flow itself.

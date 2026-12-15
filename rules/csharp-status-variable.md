---
name: csharp-status-variable
description: "Status Variable in C# - A flag or state enum drives control flow across a method or object (`isProcessed`, `hasLoaded`, `currentPhase`) and must be kept in sync manually, often allowing an illegal sequence of states."
globs: "**/*.cs"
alwaysApply: false
---

# Status Variable (C#)

Category: Data

A flag or state enum drives control flow across a method or object (`isProcessed`, `hasLoaded`, `currentPhase`) and must be kept in sync manually, often allowing an illegal sequence of states.

## Signs

- Several flags combine to represent one state.
- A caller can set an impossible combination.
- The flag is checked in many places.

## Fix

Model the state as a closed union or state machine, or split the workflow into stages that cannot be re-entered so the state is carried by control flow itself.

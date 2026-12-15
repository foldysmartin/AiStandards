---
name: csharp-fate-over-action
description: "Fate over Action in C# - A type only holds data while outside code reaches in, reads its properties and decides what to do with them; an entity with setters mutated by services."
globs: "**/*.cs"
alwaysApply: false
---

# Fate over Action (C#)

Category: Couplers

A type only holds data while outside code reaches in, reads its properties and decides what to do with them; an entity with setters mutated by services.

## Signs

- An object's state is repeatedly manipulated by external classes rather than its own methods.
- Code asks for values to decide, instead of telling the object what to do.
- Coupling is high because the object could take care of itself.

## Fix

Move the behaviour onto the type (Tell, Don't Ask). Pure DTOs and records used for transport are fine and should stay immutable data - leave those as data.

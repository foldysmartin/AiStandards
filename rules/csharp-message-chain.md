---
name: csharp-message-chain
description: "Message Chain in C# - A caller walks another object's object graph: `order.Customer.Address.City`."
globs: "**/*.cs"
alwaysApply: false
---

# Message Chain (C#)

Category: Couplers

A caller walks another object's object graph: `order.Customer.Address.City`.

## Signs

- Several dots run through objects the caller does not own.
- A change in the middle of the chain breaks the caller.
- The caller knows more structure than it needs.

## Fix

Ask the first object for the result (Tell, Don't Ask); expose a meaningful accessor on it instead.

---
name: typescript-message-chain
description: "Message Chain in TypeScript - A caller walks another object's object graph: `order.customer.address.city`, or a run of optional chaining."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Message Chain (TypeScript)

Category: Couplers

A caller walks another object's object graph: `order.customer.address.city`, or a run of optional chaining.

## Signs

- Several dots run through objects the caller does not own.
- A change in the middle of the chain breaks the caller.
- The caller knows more structure than it needs.

## Fix

Ask the first object for the result (Tell, Don't Ask); expose a meaningful accessor on it instead.

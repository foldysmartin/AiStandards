---
name: fsharp-message-chain
description: "Message Chain in F# - A caller walks another value's object graph: `order.Customer.Address.City`, or a chain of `Option.bind` calls through nested optional fields."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Message Chain (F#)

Category: Couplers

A caller walks another value's object graph: `order.Customer.Address.City`, or a chain of `Option.bind` calls through nested optional fields.

## Signs

- Several dots run through records the caller does not own.
- A change in the middle of the chain breaks the caller.
- The caller knows more structure than it needs.

## Fix

Add a function to the owning module that returns the needed value (`Order.shippingCity order`), or pass the caller only the part it needs.

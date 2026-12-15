---
name: csharp-combinatorial-explosion
description: "Combinatorial Explosion in C# - Many near-identical methods or branches cover every combination of inputs: `GetPriceForGoldAnnual`, `GetPriceForSilverMonthly`, and so on."
globs: "**/*.cs"
alwaysApply: false
---

# Combinatorial Explosion (C#)

Category: Bloaters

Many near-identical methods or branches cover every combination of inputs: `GetPriceForGoldAnnual`, `GetPriceForSilverMonthly`, and so on.

## Signs

- Dozens of near-identical members differ by one small detail.
- Adding a feature multiplies the number of variants.
- Long `if`/`else if` chains keep growing, violating open-closed and DRY.

## Fix

Collapse to one method over a data or parameter object; use Strategy, State, or delegation instead of growth by variant.

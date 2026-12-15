---
name: typescript-combinatorial-explosion
description: "Combinatorial Explosion in TypeScript - Many near-identical functions or branches cover every combination of inputs: `getPriceForGoldAnnual`, `getPriceForSilverMonthly`, and so on."
globs: "**/*.ts, **/*.tsx, **/*.js, **/*.jsx"
alwaysApply: false
---

# Combinatorial Explosion (TypeScript)

Category: Bloaters

Many near-identical functions or branches cover every combination of inputs: `getPriceForGoldAnnual`, `getPriceForSilverMonthly`, and so on.

## Signs

- Dozens of near-identical functions differ by one small detail.
- Adding a feature multiplies the number of variants.
- Long `if`/`else if` chains keep growing, violating open-closed and DRY.

## Fix

Collapse to one function over a data or parameter object; use strategy, state, or delegation instead of growth by variant.

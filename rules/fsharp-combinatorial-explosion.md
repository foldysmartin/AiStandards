---
name: fsharp-combinatorial-explosion
description: "Combinatorial Explosion in F# - Many near-identical functions or match arms cover every combination of inputs: `priceForGoldAnnual`, `priceForSilverMonthly`, and so on."
globs: "**/*.fs, **/*.fsx, **/*.fsi"
alwaysApply: false
---

# Combinatorial Explosion (F#)

Category: Bloaters

Many near-identical functions or match arms cover every combination of inputs: `priceForGoldAnnual`, `priceForSilverMonthly`, and so on.

## Signs

- Dozens of near-identical functions differ by one small detail.
- Adding a feature multiplies the number of variants.
- A `match` on a tuple of cases grows one arm per combination.

## Fix

Collapse to one function over a record or a tuple of unions, and match on each dimension separately; pass the varying behaviour in as a function argument instead of writing a variant per case.

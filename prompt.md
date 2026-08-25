# Development Prompts

This file records the prompts used for this challenge.

## Initial implementation prompt

The user-provided `Pasted text #1` challenge brief: build a standalone Broken Calculator with React, TypeScript, Vite, Vitest, and React Testing Library; include the specified price, discount, tax, quantity workflow; intentionally implement the tax-before-discount bug first; then reproduce, fix, test, document, and validate it.

## Bug investigation prompt

The user-provided brief required the primary case `price = 100`, `discount = 10%`, `tax = 18%`, `quantity = 1`, with expected `106.20` and broken `108.00`. I used that case to inspect the pure calculation path and identify the tax base.

## Testing prompt

The user-provided brief required tests for discount/tax combinations, quantity, decimal prices, validation edge cases, the primary bug scenario, and the UI result flow using Vitest and React Testing Library.

## Code review prompt

The user-provided brief required a final review covering calculation correctness, validation, accessibility, responsive UI, documentation, dependency minimalism, and secret hygiene.

## Final validation prompt

The user-provided brief required running `npm test`, `npm run build`, and `npm run lint`, then reporting the files, original bug, root cause, fix, tests, results, and remaining trade-offs.

# Broken Calculator

## Overview

Broken Calculator is a small React and TypeScript utility that shows how an original price becomes a final payable total. It keeps the subtotal, discount, discounted amount, tax, and total visible.

## Problem

This repository was built around a realistic calculation defect so the bug could be reproduced, tested, investigated, and fixed.

## Bug Reproduction

Use these values:

- Price: `100`
- Discount: `10%`
- Tax: `18%`
- Quantity: `1`

Before the fix, the implementation calculated tax from the original subtotal:

- Expected: `106.20`
- Broken result: `108.00`

## Root Cause

Tax was calculated as `subtotal * tax / 100`. That applies tax before the discount is removed, so the tax was `18.00` instead of `16.20`.

## Fix

Tax is now calculated from `discountedAmount`, after the discount has been subtracted. The regression test remains in place and expects `106.20`.

## Correct Formula

```text
subtotal = price * quantity
discountAmount = subtotal * discount / 100
discountedAmount = subtotal - discountAmount
taxAmount = discountedAmount * tax / 100
finalPrice = discountedAmount + taxAmount
```

## Installation

```bash
npm install
```

## Running

```bash
npm run dev
```

## Testing

```bash
npm test
```

## Architecture

Calculation logic lives in the pure `calculatePrice` utility. The form validates and gathers values, while the result component only presents the returned breakdown. This keeps the math easy to test without rendering React.

## Error Handling

Price must be numeric and non-negative. Discount must be between 0 and 100%. Tax must be numeric and non-negative. Quantity is optional; when supplied, it must be a positive whole number. Invalid submissions do not produce a result.

## Trade-offs

The calculator is client-side and displays plain numeric amounts with two decimal places because no currency was specified. Formatting is intentionally presentation-only; calculations retain numeric precision until display.

## Future Improvements

- Add a currency selector.
- Add a small browser-level regression test for keyboard submission.
- Add localized number parsing for non-US input formats.

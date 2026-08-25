# AI Coding Challenge — Task 2: Broken Calculator

## Purpose

This file documents the AI prompts used during development of Task 2 — Broken Calculator.

The task was to build a small utility that accepts an original price, discount percentage, tax percentage, and optional quantity, and calculates the discounted amount, tax amount, and final payable total.

The development process focused on reproducing the calculation bug, identifying the root cause, fixing it, and validating the correction with tests.

---

## Prompt 1 — Initial Project Implementation

```text
I am building TASK 2 of an AI Coding Challenge.

Build a standalone Broken Calculator application.

The application must accept:

- Original price
- Discount percentage
- Tax percentage
- Optional quantity

It must display:

- Original amount
- Discount amount
- Discounted amount
- Tax amount
- Final payable total

The application should have a clean and simple user interface.

Use React, TypeScript, Vite, CSS, Vitest, and React Testing Library.

Keep calculation logic separate from the UI.

The correct calculation flow is:

1. Calculate the subtotal.
2. Calculate the discount on the subtotal.
3. Subtract the discount from the subtotal.
4. Calculate tax on the discounted amount.
5. Add tax to the discounted amount.

For example:

Original price = 100
Discount = 10%
Tax = 18%
Quantity = 1

Expected result:

Discount = 10
Discounted amount = 90
Tax = 16.20
Final payable total = 106.20

The initial implementation should contain a deliberate calculation bug so that the incorrect result can be reproduced and investigated.

The repository should make it possible to reproduce the bug, identify the root cause, fix it, and verify the fix with tests.

Also create README.md, prompt.md, tests, and appropriate project documentation.
```

---

## Prompt 2 — Reproduce and Investigate the Bug

```text
Review the calculator implementation and identify the calculation bug.

Use this test case:

Original price = 100
Discount = 10%
Tax = 18%
Quantity = 1

The correct calculation should be:

Subtotal = 100
Discount = 10
Discounted amount = 90
Tax = 16.20
Final payable total = 106.20

Check whether the current implementation incorrectly calculates tax using the original subtotal instead of the discounted amount.

Explain the root cause clearly and identify the exact calculation that needs to be corrected.

Do not remove the failing behavior before demonstrating the problem.
```

---

## Prompt 3 — Add a Test That Exposes the Bug

```text
Create a test that reproduces the calculator bug.

Test case:

Price = 100
Discount = 10%
Tax = 18%
Quantity = 1

Expected final payable total = 106.20.

The test should fail against the broken implementation if the tax is calculated before the discount or from the wrong base.

Do not weaken or remove the test just to make it pass.

The purpose is to demonstrate:

Broken implementation → failing test → identify root cause → fix → passing test.
```

---

## Prompt 4 — Fix the Calculation

```text
Fix the calculator calculation bug.

The tax must be calculated using the discounted amount as its base.

Use this calculation order:

subtotal = originalPrice * quantity

discountAmount = subtotal * discountPercentage / 100

discountedAmount = subtotal - discountAmount

taxAmount = discountedAmount * taxPercentage / 100

finalPrice = discountedAmount + taxAmount

For:

Price = 100
Discount = 10%
Tax = 18%
Quantity = 1

The final result must be:

106.20

Do not change unrelated functionality.

After fixing the calculation, run the tests and verify that the previously failing test now passes.
```

---

## Prompt 5 — Add Validation and Edge Cases

```text
Review the calculator validation and add tests for important edge cases.

Validate:

- Original price must not be negative.
- Discount must be between 0 and 100.
- Tax must not be negative.
- Quantity must be positive when provided.
- Invalid or non-numeric input must be rejected.

Add tests for:

1. No discount and no tax.
2. Discount only.
3. Tax only.
4. Discount followed by tax.
5. Quantity calculation.
6. Zero discount.
7. Zero tax.
8. 100% discount.
9. Decimal prices.
10. Negative price.
11. Discount greater than 100%.
12. Negative tax.
13. Invalid quantity.

Keep validation separate from the calculation logic where appropriate.
```

---

## Prompt 6 — UI and Accessibility Review

```text
Review the calculator UI.

Ensure it provides inputs for:

- Original price
- Discount percentage
- Tax percentage
- Optional quantity

Provide a Calculate button.

Display:

- Original amount
- Discount amount
- Discounted amount
- Tax amount
- Final payable total

Make the interface clean, responsive, and easy to understand.

Use semantic HTML, labels for inputs, accessible buttons, keyboard-friendly controls, visible focus states, and clear validation messages.

Do not add unnecessary features or dependencies.
```

---

## Prompt 7 — Testing and Final Validation

```text
Perform a complete validation of the Broken Calculator.

Run:

npm test
npm run lint
npm run build

Verify that:

- All tests pass.
- The calculation is correct.
- The original bug has been fixed.
- Validation works.
- Quantity calculations work.
- Edge cases are covered.
- The application builds successfully.
- ESLint reports no errors.

For the primary calculation:

Price = 100
Discount = 10%
Tax = 18%
Quantity = 1

Verify:

Discount = 10.00
Discounted amount = 90.00
Tax = 16.20
Final payable total = 106.20

Do not introduce unnecessary changes.
```

---

## Prompt 8 — Documentation Review

```text
Review README.md and prompt.md for the Broken Calculator project.

README.md must explain:

1. Project overview.
2. Problem description.
3. Bug reproduction.
4. Expected calculation.
5. Root cause.
6. Fix.
7. Calculation formula.
8. Installation.
9. How to run the application.
10. How to run tests.
11. Architecture/design choices.
12. Error handling.
13. Trade-offs.
14. Future improvements.

prompt.md must document the AI prompts actually used during development.

Do not claim that functionality, tests, or prompts were used if they were not actually used.
```

---

## Final Development Flow

The development process for Task 2 was:

```text
Initial implementation
        ↓
Deliberately broken calculation
        ↓
Bug reproduction
        ↓
Failing test
        ↓
Root-cause investigation
        ↓
Calculation fix
        ↓
Edge-case validation
        ↓
UI/accessibility review
        ↓
Testing
        ↓
Build and lint validation
        ↓
Documentation
```

## Primary Bug Demonstration

### Broken calculation

For:

```text
Price = 100
Discount = 10%
Tax = 18%
Quantity = 1
```

An incorrect implementation that calculates tax before applying the discount can produce:

```text
Tax = 18
Final = 100 + 18 - 10
Final = 108
```

### Correct calculation

```text
Subtotal = 100

Discount = 100 × 10 / 100
         = 10

Discounted amount = 100 - 10
                  = 90

Tax = 90 × 18 / 100
    = 16.20

Final payable total = 90 + 16.20
                    = 106.20
```

### Root cause

The tax was calculated using the original subtotal instead of the discounted amount.

### Fix

```text
taxAmount = discountedAmount * taxPercentage / 100
```

This ensures that the discount is applied before tax.

## Final Validation

The completed implementation was validated using:

```text
npm test
npm run lint
npm run build
```

Final result:

```text
Tests: 17 passed
Lint: passed
Build: passed
```

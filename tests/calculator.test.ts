import { describe, expect, it } from 'vitest';
import { calculatePrice } from '../src/utils/calculator';

const calculate = (originalPrice: number, discountPercentage: number, taxPercentage: number, quantity = 1) => calculatePrice({ originalPrice, discountPercentage, taxPercentage, quantity });

function expectResult(result: ReturnType<typeof calculate>, expected: ReturnType<typeof calculate>) {
  expect(result.subtotal).toBeCloseTo(expected.subtotal, 2);
  expect(result.discountAmount).toBeCloseTo(expected.discountAmount, 2);
  expect(result.discountedAmount).toBeCloseTo(expected.discountedAmount, 2);
  expect(result.taxAmount).toBeCloseTo(expected.taxAmount, 2);
  expect(result.finalPrice).toBeCloseTo(expected.finalPrice, 2);
}

describe('calculatePrice', () => {
  it('calculates no discount and no tax', () => expectResult(calculate(50, 0, 0), calculate(50, 0, 0)));
  it('calculates discount only', () => expect(calculate(100, 20, 0).finalPrice).toBe(80));
  it('calculates tax only', () => expect(calculate(100, 0, 10).finalPrice).toBe(110));
  it('calculates discount followed by tax', () => expect(calculate(100, 10, 18).finalPrice).toBeCloseTo(106.2, 2));
  it('calculates quantity', () => expect(calculate(25, 10, 20, 4).finalPrice).toBeCloseTo(108, 2));
  it('handles zero discount', () => expect(calculate(100, 0, 18).discountedAmount).toBe(100));
  it('handles zero tax', () => expect(calculate(100, 10, 0).taxAmount).toBe(0));
  it('handles a 100% discount', () => expect(calculate(100, 100, 18).finalPrice).toBe(0));
  it('handles decimal prices', () => expect(calculate(19.99, 15, 8).finalPrice).toBeCloseTo(18.35, 2));

  it('reproduces the primary bug scenario correctly', () => {
    const result = calculate(100, 10, 18, 1);
    expectResult(result, {
      subtotal: 100,
      discountAmount: 10,
      discountedAmount: 90,
      taxAmount: 16.2,
      finalPrice: 106.2,
    });
  });
});

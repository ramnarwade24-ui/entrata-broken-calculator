import type { CalculationResult, CalculatorInput } from '../types/calculator';

export function calculatePrice(input: CalculatorInput): CalculationResult {
  const subtotal = input.originalPrice * input.quantity;
  const discountAmount = subtotal * input.discountPercentage / 100;
  const discountedAmount = subtotal - discountAmount;
  const taxAmount = discountedAmount * input.taxPercentage / 100;
  const finalPrice = discountedAmount + taxAmount;

  return { subtotal, discountAmount, discountedAmount, taxAmount, finalPrice };
}

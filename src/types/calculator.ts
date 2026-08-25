export interface CalculatorInput {
  originalPrice: number;
  discountPercentage: number;
  taxPercentage: number;
  quantity: number;
}

export interface CalculationResult {
  subtotal: number;
  discountAmount: number;
  discountedAmount: number;
  taxAmount: number;
  finalPrice: number;
}

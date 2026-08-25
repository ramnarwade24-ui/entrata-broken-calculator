export interface CalculatorFormValues {
  originalPrice: string;
  discountPercentage: string;
  taxPercentage: string;
  quantity: string;
}

export type ValidationErrors = Partial<Record<keyof CalculatorFormValues, string>>;

function isMissing(value: string): boolean {
  return value.trim() === '';
}

function isNotNumeric(value: string): boolean {
  return value.trim() !== '' && !Number.isFinite(Number(value));
}

export function validateCalculatorInput(values: CalculatorFormValues): ValidationErrors {
  const errors: ValidationErrors = {};
  const price = Number(values.originalPrice);
  const discount = Number(values.discountPercentage);
  const tax = Number(values.taxPercentage);
  const quantity = Number(values.quantity);

  if (isMissing(values.originalPrice) || isNotNumeric(values.originalPrice)) {
    errors.originalPrice = 'Enter a numeric original price.';
  } else if (price < 0) {
    errors.originalPrice = 'Original price cannot be negative.';
  }

  if (isMissing(values.discountPercentage) || isNotNumeric(values.discountPercentage)) {
    errors.discountPercentage = 'Enter a numeric discount percentage.';
  } else if (discount < 0 || discount > 100) {
    errors.discountPercentage = 'Discount must be between 0 and 100%.';
  }

  if (isMissing(values.taxPercentage) || isNotNumeric(values.taxPercentage)) {
    errors.taxPercentage = 'Enter a numeric tax percentage.';
  } else if (tax < 0) {
    errors.taxPercentage = 'Tax cannot be negative.';
  }

  if (values.quantity.trim() !== '') {
    if (isNotNumeric(values.quantity)) {
      errors.quantity = 'Quantity must be a whole number greater than zero.';
    } else if (quantity <= 0 || !Number.isInteger(quantity)) {
      errors.quantity = 'Quantity must be a whole number greater than zero.';
    }
  }

  return errors;
}

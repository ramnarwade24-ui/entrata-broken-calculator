import { describe, expect, it } from 'vitest';
import { validateCalculatorInput } from '../src/utils/validation';

const valid = { originalPrice: '100', discountPercentage: '10', taxPercentage: '18', quantity: '1' };

describe('validateCalculatorInput', () => {
  it('rejects a negative price', () => expect(validateCalculatorInput({ ...valid, originalPrice: '-1' }).originalPrice).toBeTruthy());
  it('rejects a discount above 100%', () => expect(validateCalculatorInput({ ...valid, discountPercentage: '101' }).discountPercentage).toBeTruthy());
  it('rejects negative tax', () => expect(validateCalculatorInput({ ...valid, taxPercentage: '-1' }).taxPercentage).toBeTruthy());
  it('rejects an invalid quantity', () => expect(validateCalculatorInput({ ...valid, quantity: '1.5' }).quantity).toBeTruthy());
  it('allows an omitted quantity', () => expect(validateCalculatorInput({ ...valid, quantity: '' })).toEqual({}));
});

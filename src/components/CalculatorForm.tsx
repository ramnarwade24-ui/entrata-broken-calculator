import { useState } from 'react';
import type { CalculationResult } from '../types/calculator';
import { calculatePrice } from '../utils/calculator';
import { type CalculatorFormValues, type ValidationErrors, validateCalculatorInput } from '../utils/validation';

interface CalculatorFormProps {
  onCalculate: (result: CalculationResult) => void;
}

const initialValues: CalculatorFormValues = {
  originalPrice: '100',
  discountPercentage: '10',
  taxPercentage: '18',
  quantity: '1',
};

export function CalculatorForm({ onCalculate }: CalculatorFormProps) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<ValidationErrors>({});

  function updateValue(field: keyof CalculatorFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateCalculatorInput(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onCalculate(calculatePrice({
      originalPrice: Number(values.originalPrice),
      discountPercentage: Number(values.discountPercentage),
      taxPercentage: Number(values.taxPercentage),
      quantity: values.quantity.trim() === '' ? 1 : Number(values.quantity),
    }));
  }

  return (
    <form className="calculator-form" onSubmit={handleSubmit} noValidate>
      <div className="form-intro">
        <p className="eyebrow">Inputs</p>
        <p>Enter the order details to see each step of the final price.</p>
      </div>
      <div className="field-grid">
        <Field label="Original price" name="originalPrice" value={values.originalPrice} error={errors.originalPrice} onChange={(value) => updateValue('originalPrice', value)} />
        <Field label="Discount percentage" name="discountPercentage" value={values.discountPercentage} error={errors.discountPercentage} onChange={(value) => updateValue('discountPercentage', value)} suffix="%" />
        <Field label="Tax percentage" name="taxPercentage" value={values.taxPercentage} error={errors.taxPercentage} onChange={(value) => updateValue('taxPercentage', value)} suffix="%" />
        <Field label="Quantity" name="quantity" value={values.quantity} error={errors.quantity} onChange={(value) => updateValue('quantity', value)} min="1" />
      </div>
      <button className="calculate-button" type="submit">Calculate price <span aria-hidden="true">-&gt;</span></button>
    </form>
  );
}

interface FieldProps {
  label: string;
  name: keyof CalculatorFormValues;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  prefix?: string;
  suffix?: string;
  min?: string;
}

function Field({ label, name, value, error, onChange, prefix, suffix, min }: FieldProps) {
  const errorId = `${name}-error`;
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <div className={`input-wrap ${error ? 'has-error' : ''}`}>
        {prefix && <span aria-hidden="true">{prefix}</span>}
        <input id={name} name={name} type="number" inputMode="decimal" min={min} step="any" value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} />
        {suffix && <span aria-hidden="true">{suffix}</span>}
      </div>
      {error && <p className="field-error" id={errorId} role="alert">{error}</p>}
    </div>
  );
}

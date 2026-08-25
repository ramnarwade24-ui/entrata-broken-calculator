import type { CalculationResult } from '../types/calculator';

interface CalculationResultProps {
  result: CalculationResult;
}

const numberFormat = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function CalculationResult({ result }: CalculationResultProps) {
  const rows: Array<[string, number]> = [
    ['Original amount', result.subtotal],
    ['Discount amount', -result.discountAmount],
    ['Discounted amount', result.discountedAmount],
    ['Tax amount', result.taxAmount],
  ];

  return (
    <section className="result-panel" aria-labelledby="result-heading">
      <div className="result-heading-row">
        <div>
          <p className="eyebrow">Breakdown</p>
          <h2 id="result-heading">Your calculation</h2>
        </div>
      </div>
      <dl className="result-list">
        {rows.map(([label, amount]) => (
          <div className="result-row" key={label}>
            <dt>{label}</dt>
            <dd className={amount < 0 ? 'negative' : ''}>{numberFormat.format(amount)}</dd>
          </div>
        ))}
      </dl>
      <div className="total-row">
        <span>Final payable total</span>
        <strong>{numberFormat.format(result.finalPrice)}</strong>
      </div>
    </section>
  );
}

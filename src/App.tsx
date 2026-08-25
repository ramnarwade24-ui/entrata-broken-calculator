import { useState } from 'react';
import { CalculatorForm } from './components/CalculatorForm';
import { CalculationResult } from './components/CalculationResult';
import type { CalculationResult as CalculationResultType } from './types/calculator';

export default function App() {
  const [result, setResult] = useState<CalculationResultType | null>(null);

  return (
    <main className="page-shell">
      <div className="topline"><span>CALC / 02</span><span>PRICE WORKBENCH</span></div>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A transparent pricing utility</p>
          <h1>Make the numbers<br /><em>make sense.</em></h1>
          <p className="hero-description">A small calculator for understanding exactly how discounts, tax, and quantity shape the price at checkout.</p>
        </div>
        <div className="hero-mark" aria-hidden="true">+<br />%</div>
      </section>
      <div className="workspace">
        <CalculatorForm onCalculate={setResult} />
        {result ? <CalculationResult result={result} /> : <section className="empty-result" aria-live="polite"><span className="empty-icon" aria-hidden="true">=</span><h2>Ready when you are</h2><p>Your itemized result will appear here after you calculate.</p></section>}
      </div>
      <footer><span>Built for clarity</span><span>Every step visible</span></footer>
    </main>
  );
}

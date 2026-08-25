import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../src/App';

describe('calculator UI', () => {
  it('shows the itemized result after calculating', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /calculate price/i }));
    expect(screen.getByText('Final payable total')).toBeInTheDocument();
    expect(screen.getByText('106.20')).toBeInTheDocument();
  });

  it('shows validation feedback for invalid input', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.clear(screen.getByLabelText('Original price'));
    await user.type(screen.getByLabelText('Original price'), '-4');
    await user.click(screen.getByRole('button', { name: /calculate price/i }));
    expect(screen.getByText('Original price cannot be negative.')).toBeInTheDocument();
  });
});

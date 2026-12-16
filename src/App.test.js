import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('an event in the past stops at zero', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText(/Target date and time/), {
    target: { value: '2000-01-01T00:00' }
  });
  expect(screen.getAllByText('00')).toHaveLength(3);
  expect(screen.getByText('0')).toBeInTheDocument();
});

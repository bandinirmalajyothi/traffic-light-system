import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Traffic Light System heading', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /Traffic Light System/i })).toBeInTheDocument();
});

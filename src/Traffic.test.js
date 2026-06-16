import { act, render, screen } from '@testing-library/react';
import { Traffic } from './Traffic';

describe('Traffic', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
  });

  test('shows red light active and only red label visible initially', () => {
    const { container } = render(<Traffic />);

    expect(container.querySelector('.light.red')).toHaveClass('active');
    expect(container.querySelector('.light.green')).not.toHaveClass('active');
    expect(container.querySelector('.light.yellow')).not.toHaveClass('active');

    expect(screen.getByText(/^red$/i)).not.toHaveClass('hidden');
    expect(screen.getByText(/^green$/i)).toHaveClass('hidden');
    expect(screen.getByText(/^yellow$/i)).toHaveClass('hidden');
  });

  test('cycles labels through red, yellow, green, then back to red on timer', () => {
    const { container } = render(<Traffic />);

    expect(container.querySelector('.light.red')).toHaveClass('active');

    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(container.querySelector('.light.yellow')).toHaveClass('active');
    expect(screen.getByText(/^red$/i)).toHaveClass('hidden');
    expect(screen.getByText(/^yellow$/i)).not.toHaveClass('hidden');

    act(() => {
      jest.advanceTimersByTime(3000);
    });
    expect(container.querySelector('.light.green')).toHaveClass('active');
    expect(screen.getByText(/^yellow$/i)).toHaveClass('hidden');
    expect(screen.getByText(/^green$/i)).not.toHaveClass('hidden');

    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(container.querySelector('.light.red')).toHaveClass('active');
    expect(screen.getByText(/^green$/i)).toHaveClass('hidden');
    expect(screen.getByText(/^red$/i)).not.toHaveClass('hidden');
  });
});

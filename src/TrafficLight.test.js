import { act, render, screen } from '@testing-library/react';
import { TrafficLight } from './TrafficLight';

describe('TrafficLight', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
  });

  test('renders three lights and starts with red active', () => {
    render(<TrafficLight />);

    expect(screen.getByLabelText(/red light/i)).toHaveClass('active');
    expect(screen.getByLabelText(/green light/i)).not.toHaveClass('active');
    expect(screen.getByLabelText(/yellow light/i)).not.toHaveClass('active');
  });

  test('cycles through red, green, yellow, then back to red', () => {
    render(<TrafficLight />);

    expect(screen.getByLabelText(/red light/i)).toHaveClass('active');

    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(screen.getByLabelText(/green light/i)).toHaveClass('active');

    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(screen.getByLabelText(/yellow light/i)).toHaveClass('active');

    act(() => {
      jest.advanceTimersByTime(3000);
    });
    expect(screen.getByLabelText(/red light/i)).toHaveClass('active');
  });
});

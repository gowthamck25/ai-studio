import { renderHook, act } from '@testing-library/react';
import { useDebounce } from '../useDebounce';

// Mock timers
jest.useFakeTimers();

describe('useDebounce', () => {
  it('should return initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('initial', 500));
    expect(result.current).toBe('initial');
  });

  it('should debounce value changes', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'initial', delay: 500 } }
    );

    expect(result.current).toBe('initial');

    // Change the value
    rerender({ value: 'changed', delay: 500 });

    // Value should not change immediately
    expect(result.current).toBe('initial');

    // Fast-forward time by less than delay
    act(() => {
      jest.advanceTimersByTime(400);
    });

    // Value should still be initial
    expect(result.current).toBe('initial');

    // Fast-forward time beyond delay
    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Now value should be updated
    expect(result.current).toBe('changed');
  });

  it('should reset timer on subsequent value changes', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'initial', delay: 500 } }
    );

    // Change value multiple times
    rerender({ value: 'change1', delay: 500 });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    rerender({ value: 'change2', delay: 500 });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    // Should still be initial because timer was reset
    expect(result.current).toBe('initial');

    // Complete the delay
    act(() => {
      jest.advanceTimersByTime(200);
    });

    // Should now be the latest value
    expect(result.current).toBe('change2');
  });
});

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { TerminalLine } from '@/components/ui/TerminalLine';

describe('TerminalLine', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('reveals characters over time and calls onDone when finished', () => {
    const onDone = vi.fn();
    render(<TerminalLine text="hello" msPerChar={20} onDone={onDone} />);
    expect(screen.getByTestId('terminal-line').textContent).toBe('');
    act(() => {
      vi.advanceTimersByTime(20);
    });
    expect(screen.getByTestId('terminal-line').textContent).toBe('h');
    act(() => {
      vi.advanceTimersByTime(80);
    });
    expect(screen.getByTestId('terminal-line').textContent).toBe('hello');
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('renders fully and calls onDone immediately when instant', () => {
    const onDone = vi.fn();
    render(<TerminalLine text="hello" msPerChar={20} instant onDone={onDone} />);
    expect(screen.getByTestId('terminal-line').textContent).toBe('hello');
    expect(onDone).toHaveBeenCalled();
  });

  it('does not restart when parent passes a fresh onDone identity', () => {
    const finalOnDone = vi.fn();
    const { rerender } = render(<TerminalLine text="hello" msPerChar={20} onDone={() => {}} />);
    act(() => {
      vi.advanceTimersByTime(40);
    });
    expect(screen.getByTestId('terminal-line').textContent).toBe('he');
    rerender(<TerminalLine text="hello" msPerChar={20} onDone={finalOnDone} />);
    act(() => {
      vi.advanceTimersByTime(60);
    });
    expect(screen.getByTestId('terminal-line').textContent).toBe('hello');
    expect(finalOnDone).toHaveBeenCalledTimes(1);
  });
});

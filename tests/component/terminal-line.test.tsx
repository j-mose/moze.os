import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { TerminalLine } from '@/components/ui/TerminalLine';

describe('TerminalLine', () => {
  it('reveals characters over time when animated', () => {
    vi.useFakeTimers();
    render(<TerminalLine text="hello" msPerChar={20} onDone={() => {}} />);
    act(() => { vi.advanceTimersByTime(20); });
    expect(screen.getByTestId('terminal-line').textContent).toContain('h');
    act(() => { vi.advanceTimersByTime(80); });
    expect(screen.getByTestId('terminal-line').textContent).toContain('hello');
    vi.useRealTimers();
  });

  it('renders fully and calls onDone immediately when instant', () => {
    const onDone = vi.fn();
    render(<TerminalLine text="hello" msPerChar={20} instant onDone={onDone} />);
    expect(screen.getByTestId('terminal-line').textContent).toBe('hello');
    expect(onDone).toHaveBeenCalled();
  });
});

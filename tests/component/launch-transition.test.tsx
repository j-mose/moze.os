import { describe, it, expect, vi } from 'vitest';
import { render, act } from '@testing-library/react';
import { LaunchTransition, LAUNCH_DURATION_MS, HOLD_AFTER_BLACK_MS } from '@/components/hero/LaunchTransition';

describe('LaunchTransition', () => {
  it('renders an overlay div', () => {
    const { container } = render(<LaunchTransition onComplete={() => {}} />);
    expect(container.querySelector('[data-testid="launch-transition-overlay"]')).toBeInTheDocument();
  });

  it('calls onComplete after the configured duration', () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    render(<LaunchTransition onComplete={onComplete} />);
    act(() => { vi.advanceTimersByTime(LAUNCH_DURATION_MS + HOLD_AFTER_BLACK_MS + 50); });
    expect(onComplete).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});

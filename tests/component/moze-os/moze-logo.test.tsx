import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { MozeLogo } from '@/components/moze-os/MozeLogo';
import { LOGO_FADE_MS, LOGO_HOLD_MS } from '@/lib/moze-os/boot-script';

describe('MozeLogo', () => {
  it('renders mozeOS text', () => {
    render(<MozeLogo onComplete={() => {}} />);
    expect(screen.getByText('mozeOS')).toBeInTheDocument();
  });

  it('calls onComplete after fade + hold', () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    render(<MozeLogo onComplete={onComplete} />);
    act(() => { vi.advanceTimersByTime(LOGO_FADE_MS + LOGO_HOLD_MS + 50); });
    expect(onComplete).toHaveBeenCalled();
    vi.useRealTimers();
  });
});

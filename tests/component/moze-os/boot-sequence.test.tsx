import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { BootSequence } from '@/components/moze-os/BootSequence';
import { bootScript, BOOT_LINE_INTERVAL_MS } from '@/lib/moze-os/boot-script';

describe('BootSequence', () => {
  it('renders an early boot line on first tick', () => {
    vi.useFakeTimers();
    render(<BootSequence onComplete={() => {}} />);
    act(() => { vi.advanceTimersByTime(BOOT_LINE_INTERVAL_MS * 3); });
    expect(screen.getByText(bootScript[0])).toBeInTheDocument();
    vi.useRealTimers();
  });

  it('calls onComplete after all lines + hold', () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    render(<BootSequence onComplete={onComplete} />);
    act(() => { vi.advanceTimersByTime(BOOT_LINE_INTERVAL_MS * (bootScript.length + 5) + 500); });
    expect(onComplete).toHaveBeenCalled();
    vi.useRealTimers();
  });

  it('clicking the overlay finishes immediately', () => {
    const onComplete = vi.fn();
    const { container } = render(<BootSequence onComplete={onComplete} />);
    const overlay = container.firstChild as HTMLElement;
    overlay.click();
    expect(onComplete).toHaveBeenCalled();
  });

  it('boot script has at least 60 lines', () => {
    expect(bootScript.length).toBeGreaterThanOrEqual(60);
  });
});

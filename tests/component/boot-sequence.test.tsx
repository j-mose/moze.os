import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act, fireEvent } from '@testing-library/react';
import { BootSequence } from '@/components/boot/BootSequence';

describe('BootSequence', () => {
  beforeEach(() => sessionStorage.clear());

  it('renders skip hint while playing', () => {
    render(<BootSequence onComplete={() => {}} />);
    expect(screen.getByText(/skip/i)).toBeInTheDocument();
  });

  it('calls onComplete after Esc', () => {
    const onComplete = vi.fn();
    render(<BootSequence onComplete={onComplete} />);
    act(() => { fireEvent.keyDown(window, { key: 'Escape' }); });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('skips entirely if booted flag is set', () => {
    sessionStorage.setItem('moze-booted', '1');
    const onComplete = vi.fn();
    render(<BootSequence onComplete={onComplete} />);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('does not announce the headline before the boot completes', () => {
    const { container } = render(<BootSequence onComplete={() => {}} />);
    const liveRegion = container.querySelector('[aria-live="polite"]');
    expect(liveRegion?.textContent).toBe('');
  });

  it('announces the headline once the boot completes', () => {
    const { container } = render(<BootSequence onComplete={() => {}} />);
    act(() => { fireEvent.keyDown(window, { key: 'Escape' }); });
    const liveRegion = container.querySelector('[aria-live="polite"]');
    expect(liveRegion?.textContent).toContain('DevOps engineer at Massed Compute');
  });
});

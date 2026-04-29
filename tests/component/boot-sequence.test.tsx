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
    expect(onComplete).toHaveBeenCalled();
  });

  it('skips entirely if booted flag is set', () => {
    sessionStorage.setItem('moze-booted', '1');
    const onComplete = vi.fn();
    render(<BootSequence onComplete={onComplete} />);
    expect(onComplete).toHaveBeenCalled();
  });
});

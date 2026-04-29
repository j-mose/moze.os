import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { StatusBar } from '@/components/moze-os/StatusBar';

describe('StatusBar', () => {
  it('renders cheatsheet on the left', () => {
    render(<StatusBar />);
    expect(screen.getByText(/whoami/)).toBeInTheDocument();
    expect(screen.getByText(/help/)).toBeInTheDocument();
  });

  it('renders ticking uptime', () => {
    vi.useFakeTimers();
    render(<StatusBar />);
    act(() => { vi.advanceTimersByTime(3000); });
    expect(screen.getByText(/uptime:/)).toBeInTheDocument();
    vi.useRealTimers();
  });
});

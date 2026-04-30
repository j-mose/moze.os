import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { ThemeProvider, useTheme } from '@/lib/theme-provider';

function Probe() {
  const { theme, cycle } = useTheme();
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <button onClick={cycle} data-testid="cycle">
        cycle
      </button>
    </div>
  );
}

describe('ThemeProvider', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('defaults to nvidia', () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('theme').textContent).toBe('nvidia');
    expect(document.documentElement.getAttribute('data-theme')).toBe('nvidia');
  });

  it('cycles nvidia → cyan → pink → red → nvidia', () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    const btn = screen.getByTestId('cycle');
    act(() => btn.click());
    expect(screen.getByTestId('theme').textContent).toBe('cyan');
    act(() => btn.click());
    expect(screen.getByTestId('theme').textContent).toBe('pink');
    act(() => btn.click());
    expect(screen.getByTestId('theme').textContent).toBe('red');
    act(() => btn.click());
    expect(screen.getByTestId('theme').textContent).toBe('nvidia');
  });

  it('persists to localStorage', () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    act(() => screen.getByTestId('cycle').click());
    expect(localStorage.getItem('moze-theme')).toBe('cyan');
  });

  it('reads from localStorage on mount', () => {
    localStorage.setItem('moze-theme', 'cyan');
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('theme').textContent).toBe('cyan');
  });
});

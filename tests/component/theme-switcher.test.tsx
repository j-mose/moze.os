import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@/lib/theme-provider';
import { ThemeSwitcher } from '@/components/chrome/ThemeSwitcher';

describe('ThemeSwitcher', () => {
  beforeEach(() => localStorage.clear());

  it('renders with the current theme label', () => {
    render(
      <ThemeProvider>
        <ThemeSwitcher />
      </ThemeProvider>,
    );
    expect(screen.getByRole('button', { name: /theme/i })).toBeInTheDocument();
    expect(screen.getByText(/nvidia/i)).toBeInTheDocument();
  });

  it('cycles theme on click', async () => {
    render(
      <ThemeProvider>
        <ThemeSwitcher />
      </ThemeProvider>,
    );
    await userEvent.click(screen.getByRole('button', { name: /theme/i }));
    expect(screen.getByText(/mint/i)).toBeInTheDocument();
  });
});

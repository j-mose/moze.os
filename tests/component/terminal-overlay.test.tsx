import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@/lib/theme-provider';
import { TerminalOverlay } from '@/components/easter-egg/TerminalOverlay';

describe('TerminalOverlay', () => {
  it('opens on tilde key', () => {
    render(
      <ThemeProvider>
        <TerminalOverlay />
      </ThemeProvider>,
    );
    expect(screen.queryByRole('dialog')).toBeNull();
    fireEvent.keyDown(window, { key: '~' });
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('runs whoami and shows output', async () => {
    render(
      <ThemeProvider>
        <TerminalOverlay />
      </ThemeProvider>,
    );
    fireEvent.keyDown(window, { key: '~' });
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'whoami{Enter}');
    expect(screen.getByText(/john mosley/i)).toBeInTheDocument();
  });
});

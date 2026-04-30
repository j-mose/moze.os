import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Terminal } from '@/components/moze-os/Terminal';
import { ThemeProvider } from '@/lib/theme-provider';

function renderTerminal(props: Partial<Parameters<typeof Terminal>[0]> = {}) {
  return render(
    <ThemeProvider>
      <Terminal
        cwd="/home/moze"
        setCwd={() => {}}
        openFile={() => {}}
        openFilePath={null}
        closeFile={() => {}}
        shutdown={() => {}}
        restart={() => {}}
        {...props}
      />
    </ThemeProvider>,
  );
}

describe('Terminal', () => {
  beforeEach(() => localStorage.clear());

  it('renders prompt with current cwd', () => {
    renderTerminal({ cwd: '/home/moze/about' });
    expect(screen.getByText(/moze@dev:~\/about\$/)).toBeInTheDocument();
  });

  it('runs ls and shows entries', async () => {
    renderTerminal();
    await userEvent.type(screen.getByRole('textbox'), 'ls{Enter}');
    expect(screen.getByText('projects/')).toBeInTheDocument();
    expect(screen.getByText('skills')).toBeInTheDocument();
  });

  it('cd updates cwd via the prop', async () => {
    const setCwd = vi.fn();
    renderTerminal({ setCwd });
    await userEvent.type(screen.getByRole('textbox'), 'cd projects{Enter}');
    expect(setCwd).toHaveBeenCalledWith('/home/moze/projects');
  });

  it('cat opens file via the prop', async () => {
    const openFile = vi.fn();
    renderTerminal({ openFile });
    await userEvent.type(screen.getByRole('textbox'), 'cat skills{Enter}');
    expect(openFile).toHaveBeenCalledWith('/home/moze/skills');
  });

  it('Up/Down with empty input cycles through file entries (skipping dirs) after ls', async () => {
    const openFile = vi.fn();
    renderTerminal({ openFile });
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'ls{Enter}');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(openFile).toHaveBeenCalledWith(expect.stringMatching(/^\/home\/moze\/(contact|now|skills)$/));
  });

  it('shutdown command calls the prop', async () => {
    const shutdown = vi.fn();
    renderTerminal({ shutdown });
    await userEvent.type(screen.getByRole('textbox'), 'exit{Enter}');
    expect(shutdown).toHaveBeenCalled();
  });

  it('persists command history to localStorage', async () => {
    renderTerminal();
    await userEvent.type(screen.getByRole('textbox'), 'pwd{Enter}');
    expect(localStorage.getItem('moze-history')).toContain('pwd');
  });

  it('rotates phantom placeholder while input is empty', async () => {
    vi.useFakeTimers();
    renderTerminal();
    const input = screen.getByRole('textbox') as HTMLInputElement;
    // Let typing animation produce a non-empty placeholder, then capture it.
    act(() => { vi.advanceTimersByTime(200); });
    const initial = input.placeholder;
    expect(initial).not.toBe('');
    act(() => { vi.advanceTimersByTime(3000); });
    expect(input.placeholder).not.toBe(initial); // typing/holding/deleting state machine has progressed
    vi.useRealTimers();
  });
});

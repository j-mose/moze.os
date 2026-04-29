import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MozeOS } from '@/components/moze-os/MozeOS';
import { ThemeProvider } from '@/lib/theme-provider';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => '/moze-os',
}));

describe('MozeOS', () => {
  it('renders status bar after boot is skipped', () => {
    sessionStorage.setItem('moze-booted', '1');
    render(
      <ThemeProvider>
        <MozeOS initialFsPath="/home/moze" initialOpenFile={null} />
      </ThemeProvider>,
    );
    expect(screen.getByText(/uptime:/)).toBeInTheDocument();
    sessionStorage.removeItem('moze-booted');
  });
});

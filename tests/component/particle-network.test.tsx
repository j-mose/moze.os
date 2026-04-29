import { describe, it, expect, beforeEach } from 'vitest';
import { render } from '@testing-library/react';
import { ThemeProvider } from '@/lib/theme-provider';
import { ParticleNetwork } from '@/components/hero/ParticleNetwork';

function renderWithTheme(ui: React.ReactElement) {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
}

describe('ParticleNetwork', () => {
  beforeEach(() => localStorage.clear());

  it('renders a canvas element', () => {
    const { container } = renderWithTheme(<ParticleNetwork />);
    expect(container.querySelector('canvas')).not.toBeNull();
  });

  it('respects reduced motion (renders, but adds frozen attribute)', () => {
    const { container } = renderWithTheme(<ParticleNetwork forceFrozen />);
    expect(container.querySelector('canvas')?.dataset.frozen).toBe('true');
  });
});

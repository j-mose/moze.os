import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { ParticleNetwork } from '@/components/hero/ParticleNetwork';

describe('ParticleNetwork', () => {
  it('renders a canvas element', () => {
    const { container } = render(<ParticleNetwork />);
    expect(container.querySelector('canvas')).not.toBeNull();
  });

  it('respects reduced motion (renders, but adds frozen attribute)', () => {
    const { container } = render(<ParticleNetwork forceFrozen />);
    expect(container.querySelector('canvas')?.dataset.frozen).toBe('true');
  });
});

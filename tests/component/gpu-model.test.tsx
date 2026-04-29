import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { GPUModelFallback } from '@/components/hero/GPUModel';

vi.mock('@react-three/fiber', () => ({ Canvas: ({ children }: { children: React.ReactNode }) => <div data-testid="r3f-canvas">{children}</div> }));
vi.mock('@react-three/drei', () => ({}));

describe('GPUModelFallback', () => {
  it('renders an SVG fallback', () => {
    const { container } = render(<GPUModelFallback />);
    expect(container.querySelector('svg')).not.toBeNull();
  });
});

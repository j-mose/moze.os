import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { GPUModelFallback } from '@/components/hero/GPUModel';

vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }: { children: React.ReactNode }) => <div data-testid="r3f-canvas">{children}</div>,
  useFrame: () => {},
}));
vi.mock('@react-three/drei', () => ({
  useGLTF: Object.assign(() => ({ scene: {} }), { preload: () => {} }),
}));

describe('GPUModelFallback', () => {
  it('renders an SVG fallback with role, label, and pin shapes', () => {
    const { container } = render(<GPUModelFallback />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute('role')).toBe('img');
    expect(svg?.getAttribute('aria-label')).toBe('NVIDIA H100 GPU module');
    expect(container.querySelectorAll('rect')).toHaveLength(9);
    expect(svg?.textContent).toContain('NVIDIA');
  });
});

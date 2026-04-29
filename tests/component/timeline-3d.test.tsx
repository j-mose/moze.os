import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Timeline3DFallback } from '@/components/about/Timeline3D';

vi.mock('@react-three/fiber', () => ({ Canvas: ({ children }: { children: React.ReactNode }) => <div data-testid="r3f-canvas">{children}</div> }));
vi.mock('@react-three/drei', () => ({}));

describe('Timeline3DFallback', () => {
  it('renders three nodes with year and org', () => {
    render(<Timeline3DFallback />);
    expect(screen.getByText(/HopeNet/)).toBeInTheDocument();
    expect(screen.getByText(/GE Healthcare/)).toBeInTheDocument();
    expect(screen.getByText(/Massed Compute/)).toBeInTheDocument();
  });
});

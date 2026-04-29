import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { PointCloud } from '@/components/effects/PointCloud';

describe('PointCloud', () => {
  it('renders a canvas element with the given variant', () => {
    const { container } = render(<PointCloud variant="sphere" />);
    expect(container.querySelector('canvas')).toBeInTheDocument();
  });
});

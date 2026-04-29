import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Now } from '@/components/moze-os/pages/Now';

describe('Now', () => {
  it('renders heading and items', () => {
    render(<Now />);
    expect(screen.getByText(/Currently/i)).toBeInTheDocument();
    expect(screen.getByText(/moze\.dev/)).toBeInTheDocument();
  });
});

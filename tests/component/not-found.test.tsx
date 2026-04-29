import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import NotFound from '@/app/not-found';

describe('NotFound', () => {
  it('shows command not found and three suggestions', () => {
    render(<NotFound />);
    expect(screen.getByText(/command not found/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /identity/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /work/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument();
  });
});

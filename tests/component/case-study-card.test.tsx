import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CaseStudyCard } from '@/components/work/CaseStudyCard';

describe('CaseStudyCard', () => {
  it('renders title, oneLiner, and motif', () => {
    render(
      <CaseStudyCard
        title="Test Title"
        oneLiner="Test one-liner"
        story="A long story body."
        motif={<div data-testid="motif">m</div>}
      />,
    );
    expect(screen.getByText(/Test Title/)).toBeInTheDocument();
    expect(screen.getByText(/Test one-liner/)).toBeInTheDocument();
    expect(screen.getByTestId('motif')).toBeInTheDocument();
  });
});

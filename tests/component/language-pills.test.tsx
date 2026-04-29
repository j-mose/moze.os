import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LanguagePills } from '@/components/stack/LanguagePills';

describe('LanguagePills', () => {
  it('renders all languages with footnote', () => {
    render(<LanguagePills />);
    expect(screen.getByText(/Node/)).toBeInTheDocument();
    expect(screen.getByText(/Markdown \+ English/)).toBeInTheDocument();
    expect(screen.getByText(/now compiles to code/)).toBeInTheDocument();
  });
});

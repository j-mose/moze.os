import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AboutMe } from '@/components/moze-os/pages/AboutMe';

describe('AboutMe', () => {
  it('renders headline and paragraph', () => {
    render(<AboutMe />);
    expect(screen.getByRole('heading', { name: /me/i })).toBeInTheDocument();
    expect(screen.getByText(/Behavioral neuroscience/i)).toBeInTheDocument();
  });

  it('contains a photo placeholder', () => {
    const { container } = render(<AboutMe />);
    expect(container.querySelector('[aria-label="Photo placeholder"]')).toBeInTheDocument();
  });
});

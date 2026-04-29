import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AboutStory } from '@/components/moze-os/pages/AboutStory';

describe('AboutStory', () => {
  it('renders the philosophy text', () => {
    render(<AboutStory />);
    expect(screen.getByText(/Humans' time is best spent/i)).toBeInTheDocument();
  });
});

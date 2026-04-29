import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Project } from '@/components/moze-os/pages/Project';

describe('Project', () => {
  it('renders title + one-liner + story for slug', () => {
    render(<Project slug="self-healing-restore" />);
    expect(screen.getByText(/Self-Healing VM Restore/i)).toBeInTheDocument();
    expect(screen.getByText(/Detect/)).toBeInTheDocument();
  });

  it('shows not-found for invalid slug', () => {
    render(<Project slug="nope" />);
    expect(screen.getByText(/no such project/i)).toBeInTheDocument();
  });
});

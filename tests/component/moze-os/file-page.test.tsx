import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FilePage } from '@/components/moze-os/FilePage';

describe('FilePage', () => {
  it('renders nothing for null path', () => {
    const { container } = render(<FilePage path={null} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders AboutMe for /home/moze/about', () => {
    render(<FilePage path="/home/moze/about" />);
    expect(screen.getByRole('heading', { name: /moze/i })).toBeInTheDocument();
  });

  it('renders Skills for /home/moze/skills', () => {
    render(<FilePage path="/home/moze/skills" />);
    expect(screen.getByText(/languages/i)).toBeInTheDocument();
  });

  it('renders Project with slug for projects/<slug>', () => {
    render(<FilePage path="/home/moze/projects/self-healing-restore" />);
    expect(screen.getByText(/Self-Healing VM Restore/i)).toBeInTheDocument();
  });
});

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Skills } from '@/components/moze-os/pages/Skills';

describe('Skills', () => {
  it('renders all three pill groups', () => {
    render(<Skills />);
    expect(screen.getByText(/languages/i)).toBeInTheDocument();
    expect(screen.getByText(/Node/)).toBeInTheDocument();
    expect(screen.getByText(/Cursor/)).toBeInTheDocument();
    expect(screen.getByText(/Proxmox/)).toBeInTheDocument();
  });
});

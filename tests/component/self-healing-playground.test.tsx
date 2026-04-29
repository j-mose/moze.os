import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SelfHealingPlayground } from '@/components/work/SelfHealingPlayground';
import { projects } from '@/lib/content/projects';

describe('SelfHealingPlayground', () => {
  const project = projects.find((p) => p.motif === 'self-healing')!;
  const config = project.playground!;

  it('renders idle with a trigger button', () => {
    render(<SelfHealingPlayground config={config} />);
    expect(screen.getByRole('button', { name: /trigger/i })).toBeInTheDocument();
  });

  it('starts streaming logs on click', async () => {
    render(<SelfHealingPlayground config={config} />);
    await userEvent.click(screen.getByRole('button', { name: /trigger/i }));
    await waitFor(
      () => {
        expect(screen.getByText(/restore failed/i)).toBeInTheDocument();
      },
      { timeout: 10000 },
    );
  });
});

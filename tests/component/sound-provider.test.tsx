import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SoundProvider, useSound } from '@/lib/sound-provider';

function Probe() {
  const { enabled, toggle } = useSound();
  return (
    <div>
      <span data-testid="enabled">{String(enabled)}</span>
      <button onClick={toggle} data-testid="t">t</button>
    </div>
  );
}

describe('SoundProvider', () => {
  beforeEach(() => localStorage.clear());

  it('defaults disabled', () => {
    render(
      <SoundProvider>
        <Probe />
      </SoundProvider>,
    );
    expect(screen.getByTestId('enabled').textContent).toBe('false');
  });

  it('toggles and persists', async () => {
    render(
      <SoundProvider>
        <Probe />
      </SoundProvider>,
    );
    await userEvent.click(screen.getByTestId('t'));
    expect(screen.getByTestId('enabled').textContent).toBe('true');
    expect(localStorage.getItem('moze-sound')).toBe('1');
  });
});

'use client';
import { useSound } from '@/lib/sound-provider';

export function SoundToggle() {
  const { enabled, toggle } = useSound();
  return (
    <button
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={`Sound is ${enabled ? 'on' : 'off'}`}
      className="fixed top-4 right-32 z-50 font-mono text-[10px] px-2 py-1 rounded border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--primary)] hover:border-[var(--primary)]"
    >
      sound · {enabled ? 'on' : 'off'}
    </button>
  );
}

'use client';
import { useTheme } from '@/lib/theme-provider';

export function ThemeSwitcher() {
  const { theme, cycle } = useTheme();
  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Theme: ${theme}. Click to cycle.`}
      className="fixed top-4 right-4 z-50 font-mono text-xs px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-colors"
    >
      <span className="text-[var(--primary)]">$</span> moze --theme{' '}
      <span className="text-[var(--text)]">{theme}</span>
    </button>
  );
}

'use client';
import { useEffect, useState } from 'react';
import { formatUptime } from '@/lib/format-uptime';

const CHEATS = ['whoami', 'history', 'apt list', 'ps', 'ping moze', 'help'];

export function StatusBar() {
  const [uptime, setUptime] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => setUptime(performance.now() - start), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <footer className="w-full border-t border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-1.5 font-mono text-[10px] flex justify-between items-center text-[var(--text-secondary)]">
      <span>{CHEATS.join(' · ')}</span>
      <span aria-live="off">uptime: {formatUptime(uptime)}</span>
    </footer>
  );
}

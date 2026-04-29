'use client';
import { useEffect, useState } from 'react';
import { formatUptime } from '@/lib/format-uptime';

export function UptimeFooter() {
  const [uptime, setUptime] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => setUptime(performance.now() - start), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <footer className="w-full bg-[var(--bg)] text-[var(--text-secondary)] border-t border-[var(--border)] px-6 md:px-16 py-6 font-mono text-[10px] flex justify-between">
      <span>moze.dev · MozeOS v1.0.0</span>
      <span aria-live="off">uptime: {formatUptime(uptime)}</span>
    </footer>
  );
}

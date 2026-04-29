'use client';
import { useState, useEffect } from 'react';
import type { PlaygroundConfig } from '@/lib/content/projects';

type Props = { config: PlaygroundConfig };
type Phase = 'idle' | 'running' | 'done';

const STATUS_COLOR = {
  fail: 'text-red-400',
  progress: 'text-[var(--primary)]',
  success: 'text-[var(--primary)] drop-shadow-[0_0_6px_var(--primary)]',
};

export function SelfHealingPlayground({ config }: Props) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [shownIds, setShownIds] = useState<string[]>([]);

  useEffect(() => {
    if (phase !== 'running') return;
    let cancelled = false;
    let acc = 0;
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    config.steps.forEach((s) => {
      acc += s.delayMs;
      timeouts.push(
        setTimeout(() => {
          if (cancelled) return;
          setShownIds((prev) => [...prev, s.id]);
        }, acc),
      );
    });
    timeouts.push(setTimeout(() => !cancelled && setPhase('done'), acc + 600));
    return () => {
      cancelled = true;
      timeouts.forEach(clearTimeout);
    };
  }, [phase, config.steps]);

  function start() {
    setShownIds([]);
    setPhase('running');
  }
  function reset() {
    setShownIds([]);
    setPhase('idle');
  }

  return (
    <div className="rounded-md border border-[var(--border)] bg-[var(--bg)] font-mono text-xs p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="text-[var(--primary)]">$ moze --simulate self-heal</div>
        {phase === 'idle' && (
          <button onClick={start} className="text-[var(--primary)] border border-[var(--primary)]/40 px-3 py-1 rounded hover:bg-[var(--primary)]/10">[ trigger restore failure ]</button>
        )}
        {phase === 'done' && (
          <button onClick={reset} className="text-[var(--text-secondary)] border border-[var(--border)] px-3 py-1 rounded hover:text-[var(--primary)]">[ reset ]</button>
        )}
      </div>
      <div className="min-h-[160px] space-y-1">
        {config.steps
          .filter((s) => shownIds.includes(s.id))
          .map((s) => (
            <div key={s.id} className={STATUS_COLOR[s.status]}>{s.log}</div>
          ))}
        {phase === 'running' && <div className="text-[var(--text-secondary)] animate-pulse">…</div>}
      </div>
    </div>
  );
}

'use client';
import { useEffect, useState, useCallback } from 'react';
import { bootScript, SPEED_MS_PER_CHAR } from './boot-script';
import { TerminalLine } from '@/components/ui/TerminalLine';
import { usePrefersReducedMotion } from '@/lib/reduced-motion';

type Props = { onComplete: () => void };
const STORAGE_KEY = 'moze-booted';

export function BootSequence({ onComplete }: Props) {
  const prefersReduced = usePrefersReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [lineIdx, setLineIdx] = useState(0);

  const finish = useCallback(() => {
    sessionStorage.setItem(STORAGE_KEY, '1');
    setHidden(true);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY) === '1') {
      finish();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finish]);

  useEffect(() => {
    if (lineIdx >= bootScript.lines.length) {
      const t = setTimeout(finish, bootScript.pauses.beforeHeadline);
      return () => clearTimeout(t);
    }
  }, [lineIdx, finish]);

  if (hidden) return null;

  const line = bootScript.lines[lineIdx];
  const linesShown = bootScript.lines.slice(0, lineIdx);

  return (
    <div
      onClick={finish}
      role="presentation"
      className="fixed inset-0 z-40 flex items-end justify-start p-8 bg-[var(--bg)] font-mono text-sm text-[var(--text-secondary)]"
    >
      <div className="max-w-2xl">
        {linesShown.map((l, i) => (
          <div key={i} aria-hidden="true">{l.text}</div>
        ))}
        {line && (
          <TerminalLine
            text={line.text}
            msPerChar={SPEED_MS_PER_CHAR[line.speed]}
            instant={prefersReduced}
            onDone={() => {
              const next = lineIdx + 1;
              const pause =
                lineIdx === 2
                  ? bootScript.pauses.afterFast
                  : lineIdx === 5
                    ? bootScript.pauses.afterMedium
                    : 0;
              setTimeout(() => setLineIdx(next), pause);
            }}
          />
        )}
        <div aria-live="polite" className="sr-only">{bootScript.headline}</div>
        <div className="mt-6 text-xs text-[var(--text-secondary)] opacity-60">[ click or press Esc to skip ]</div>
      </div>
    </div>
  );
}

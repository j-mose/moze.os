'use client';
import { useEffect, useRef, useState } from 'react';
import { bootScript, BOOT_LINE_INTERVAL_MS, BOOT_HOLD_AFTER_MS, BOOT_PAUSE_AT_INDEX } from '@/lib/moze-os/boot-script';

type Props = { onComplete: () => void };

export function BootSequence({ onComplete }: Props) {
  const [shown, setShown] = useState(0);
  const finished = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  });

  function finish() {
    if (finished.current) return;
    finished.current = true;
    onCompleteRef.current();
  }

  useEffect(() => {
    let cancelled = false;
    let i = 0;
    function tick() {
      if (cancelled) return;
      i += 1;
      setShown(i);
      if (i < bootScript.length) {
        const extraPause = BOOT_PAUSE_AT_INDEX[i - 1] ?? 0;
        setTimeout(tick, BOOT_LINE_INTERVAL_MS + extraPause);
      } else {
        setTimeout(finish, BOOT_HOLD_AFTER_MS);
      }
    }
    setTimeout(tick, BOOT_LINE_INTERVAL_MS);
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') finish();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo?.({ top: scrollRef.current.scrollHeight });
  }, [shown]);

  return (
    <div
      onClick={finish}
      role="presentation"
      className="fixed inset-0 z-[60] bg-[var(--bg)] font-mono text-sm text-[var(--text-secondary)] flex items-end p-8 cursor-pointer"
    >
      <div ref={scrollRef} className="max-w-3xl max-h-full overflow-hidden flex flex-col gap-0.5">
        {bootScript.slice(0, shown).map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
      <div className="absolute bottom-2 right-4 text-xs opacity-60">[ click or press Esc to skip ]</div>
    </div>
  );
}

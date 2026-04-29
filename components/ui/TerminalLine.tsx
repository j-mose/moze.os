'use client';
import { useEffect, useState } from 'react';

type Props = {
  text: string;
  msPerChar: number;
  instant?: boolean;
  onDone?: () => void;
  className?: string;
};

export function TerminalLine({ text, msPerChar, instant = false, onDone, className }: Props) {
  const [shown, setShown] = useState(instant ? text.length : 0);

  useEffect(() => {
    if (instant) {
      onDone?.();
      return;
    }
    let cancelled = false;
    let i = 0;
    function tick() {
      if (cancelled) return;
      i += 1;
      setShown(i);
      if (i < text.length) setTimeout(tick, msPerChar);
      else onDone?.();
    }
    setTimeout(tick, msPerChar);
    return () => { cancelled = true; };
  }, [text, msPerChar, instant, onDone]);

  return (
    <div data-testid="terminal-line" className={className} aria-hidden="true">
      {text.slice(0, shown)}
    </div>
  );
}

'use client';
import { useEffect, useRef } from 'react';

const SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export function KonamiListener({ onMatch }: { onMatch: () => void }) {
  const idxRef = useRef(0);
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const expected = SEQUENCE[idxRef.current];
      if (e.key.toLowerCase() === expected.toLowerCase() || e.key === expected) {
        idxRef.current += 1;
        if (idxRef.current === SEQUENCE.length) {
          idxRef.current = 0;
          onMatch();
        }
      } else {
        idxRef.current = 0;
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onMatch]);
  return null;
}

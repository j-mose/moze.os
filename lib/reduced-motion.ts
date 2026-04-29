'use client';
import { useEffect, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mql.matches);
    const onChange = (e: MediaQueryListEvent | { matches: boolean }) => setReduced(e.matches);
    mql.addEventListener('change', onChange as (e: MediaQueryListEvent) => void);
    return () =>
      mql.removeEventListener('change', onChange as (e: MediaQueryListEvent) => void);
  }, []);
  return reduced;
}

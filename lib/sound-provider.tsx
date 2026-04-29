'use client';
import { createContext, useContext, useEffect, useState, useCallback } from 'react';

type Ctx = {
  enabled: boolean;
  toggle: () => void;
  play: (key: 'click' | 'select') => void;
};
const SoundContext = createContext<Ctx | null>(null);
const KEY = 'moze-sound';

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(localStorage.getItem(KEY) === '1');
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, enabled ? '1' : '0');
  }, [enabled]);

  const toggle = useCallback(() => setEnabled((e) => !e), []);
  const play = useCallback(
    (key: 'click' | 'select') => {
      if (!enabled) return;
      import('howler').then(({ Howl }) => {
        const url = key === 'click' ? '/sounds/click.mp3' : '/sounds/select.mp3';
        const h = new Howl({ src: [url], volume: 0.25 });
        h.play();
      });
    },
    [enabled],
  );

  return (
    <SoundContext.Provider value={{ enabled, toggle, play }}>{children}</SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error('useSound must be inside SoundProvider');
  return ctx;
}

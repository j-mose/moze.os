'use client';
import { useEffect } from 'react';
import { motion } from 'motion/react';
import { LOGO_FADE_MS, LOGO_HOLD_MS } from '@/lib/moze-os/boot-script';

type Props = { onComplete: () => void };

export function MozeLogo({ onComplete }: Props) {
  useEffect(() => {
    const t = setTimeout(onComplete, LOGO_FADE_MS + LOGO_HOLD_MS);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[60] bg-[var(--bg)] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: LOGO_FADE_MS / 1000, ease: 'easeOut' }}
        className="font-mono text-7xl md:text-8xl text-[var(--primary)]"
        style={{ textShadow: '0 0 24px var(--primary), 0 0 48px var(--primary)' }}
      >
        mozeOS
      </motion.div>
    </div>
  );
}

'use client';
import { motion } from 'motion/react';
import { LOGO_FADE_MS } from '@/lib/moze-os/boot-script';

type Props = {
  /** 'bright' = boot reveal; 'dim' = persistent background glow */
  state: 'bright' | 'dim';
};

// Single persistent logo node shared across the boot reveal and the
// terminal background glow. Animating one element across phases avoids
// the hard cut you'd get from unmount/remount and lets the bright→dim
// transition read as a continuous breath.
//
// Opacity-only animation. Earlier versions also animated `scale: 0.96 → 1`
// on entrance, but that 1.2s scale-up read as a "shake/pop" right when the
// OS appears. Pure crossfade is calmer and matches the boot aesthetic.
export function MozeLogo({ state }: Props) {
  const bright = state === 'bright';
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: bright ? 1 : 0.09 }}
      transition={{
        duration: bright ? LOGO_FADE_MS / 1000 : 2.4,
        ease: bright ? 'easeOut' : [0.4, 0.0, 0.2, 1],
      }}
      className="fixed inset-0 z-[1] flex items-center justify-center pointer-events-none select-none"
      aria-hidden={!bright}
    >
      <div
        className="font-mono text-5xl md:text-7xl font-bold tracking-tight text-[var(--primary)]"
        style={{ textShadow: '0 0 28px var(--primary), 0 0 72px var(--primary)' }}
      >
        mozeOS
      </div>
    </motion.div>
  );
}

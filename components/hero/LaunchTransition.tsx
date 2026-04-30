'use client';
import { useEffect } from 'react';
import { motion } from 'motion/react';

export const LAUNCH_DURATION_MS = 850;        // zoom phase
const BLACK_DELAY_MS = 380;                    // black overlay starts later
export const HOLD_AFTER_BLACK_MS = 700;        // total wait after fully black before onComplete

type Props = { onComplete: () => void };

export function LaunchTransition({ onComplete }: Props) {
  useEffect(() => {
    const t = setTimeout(onComplete, LAUNCH_DURATION_MS + HOLD_AFTER_BLACK_MS);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <motion.div
      data-testid="launch-transition-overlay"
      className="fixed inset-0 z-[70] bg-black pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: (LAUNCH_DURATION_MS - BLACK_DELAY_MS) / 1000, delay: BLACK_DELAY_MS / 1000, ease: 'easeIn' }}
    />
  );
}

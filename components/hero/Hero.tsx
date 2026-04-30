'use client';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { ParticleNetwork } from './ParticleNetwork';
import { GPUModelFallback } from './GPUModel';

const GPUModel = dynamic(() => import('./GPUModel').then((m) => m.GPUModel), {
  ssr: false,
  loading: () => <GPUModelFallback />,
});

const NAME = 'John Mosley';
const TAGLINE = 'DevOps engineer at Massed Compute.';
const SUBHEAD = 'Building self-healing automation for GPU cloud infrastructure.';

type Props = {
  launching?: boolean;
  onLaunch?: () => void;
};

export function Hero({ launching = false, onLaunch }: Props) {
  return (
    <motion.section
      id="identity"
      animate={launching ? { scale: 80, filter: 'blur(16px) brightness(1.6)' } : { scale: 1, filter: 'blur(0px) brightness(1)' }}
      transition={{ duration: 0.85, ease: [0.7, 0.05, 0.85, 0.05] }}
      style={{ transformOrigin: '50% 50%' }}
      className="relative min-h-screen w-full bg-[var(--bg)] text-[var(--text)] overflow-hidden grid grid-cols-1 md:grid-cols-2 items-center px-6 md:px-16 gap-8"
    >
      <ParticleNetwork />

      <div className="absolute top-6 right-6 font-mono text-[10px] tracking-[0.25em] text-[var(--primary)]/70 uppercase z-10">
        [ 01 / Identity ]
      </div>

      <div className="relative z-10 max-w-2xl justify-self-start">
        <div className="font-mono text-sm text-[var(--primary)] mb-5 tracking-wider">$ whoami</div>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-6xl md:text-8xl font-bold tracking-tight leading-[1.0] text-white"
        >
          {NAME}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="font-mono text-base md:text-lg text-[var(--text-secondary)] mt-6 max-w-lg"
        >
          {TAGLINE}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="font-mono text-sm md:text-base text-[var(--primary)]/90 mt-3 max-w-lg"
        >
          {SUBHEAD}
          <span className="inline-block w-[7px] h-[14px] bg-[var(--primary)] ml-1 align-[-2px] animate-[blink_1s_infinite]" />
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onLaunch}
            disabled={launching}
            className="inline-flex items-center gap-2 font-mono text-base px-6 py-3 border border-[var(--primary)] text-[var(--primary)] rounded hover:bg-[var(--primary)]/10 transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span>$</span>
            <span>launch mozeOS</span>
            <span className="opacity-50">→</span>
          </button>
        </motion.div>
      </div>

      {/* GPU column. justify-self-center keeps it roughly between the
          headline and the right edge; -translate-x-8 nudges it slightly
          left of dead-center per the visual brief. */}
      <div className="relative z-10 hidden md:flex justify-self-center w-full max-w-[520px] aspect-[4/3] opacity-95 -translate-x-8">
        <GPUModel />
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </motion.section>
  );
}

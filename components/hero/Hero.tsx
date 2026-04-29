'use client';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { ParticleNetwork } from './ParticleNetwork';
import { GPUModelFallback } from './GPUModel';

const GPUModel = dynamic(() => import('./GPUModel').then((m) => m.GPUModel), {
  ssr: false,
  loading: () => <GPUModelFallback />,
});

const HEADLINE = 'DevOps engineer at Massed Compute.';
const SUBHEAD = 'Building self-healing automation for GPU cloud infrastructure.';

type Props = {
  launching?: boolean;
  onLaunch?: () => void;
};

export function Hero({ launching = false, onLaunch }: Props) {
  return (
    <motion.section
      id="identity"
      animate={launching ? { scale: 25, filter: 'blur(8px)' } : { scale: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.7, ease: [0.7, 0.05, 0.85, 0.05] }}
      style={{ transformOrigin: '50% 50%' }}
      className="relative min-h-screen w-full bg-[var(--bg)] text-[var(--text)] overflow-hidden flex flex-col justify-center px-6 md:px-16"
    >
      <ParticleNetwork />
      <div className="absolute inset-y-0 right-0 w-1/2 hidden md:flex items-center justify-end pr-12 pointer-events-none">
        <div className="w-[40vw] max-w-[520px] aspect-[4/3] opacity-90">
          <GPUModel />
        </div>
      </div>
      <div className="absolute top-6 right-6 font-mono text-[10px] tracking-[0.25em] text-[var(--primary)]/70 uppercase">
        [ 01 / Identity ]
      </div>
      <div className="relative z-10 max-w-3xl">
        <div className="font-mono text-xs text-[var(--primary)] mb-4 tracking-wider">$ moze --identity</div>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]"
        >
          {HEADLINE}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="font-mono text-sm md:text-base text-[var(--text-secondary)] mt-6 max-w-xl"
        >
          {SUBHEAD}
          <span className="inline-block w-[7px] h-[14px] bg-[var(--primary)] ml-1 align-[-2px] animate-[blink_1s_infinite]" />
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-12"
        >
          <button
            type="button"
            onClick={onLaunch}
            disabled={launching}
            className="inline-flex items-center gap-2 font-mono text-sm px-5 py-2.5 border border-[var(--primary)] text-[var(--primary)] rounded hover:bg-[var(--primary)]/10 transition-colors disabled:opacity-50"
          >
            <span>$</span>
            <span>launch mozeOS</span>
            <span className="opacity-50">→</span>
          </button>
        </motion.div>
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

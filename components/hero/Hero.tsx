'use client';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { ParticleNetwork } from './ParticleNetwork';
import { GPUModelFallback } from './GPUModel';
import { bootScript } from '@/components/boot/boot-script';

const GPUModel = dynamic(() => import('./GPUModel').then((m) => m.GPUModel), {
  ssr: false,
  loading: () => <GPUModelFallback />,
});

export function Hero() {
  return (
    <section
      id="identity"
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
          {bootScript.headline}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="font-mono text-sm md:text-base text-[var(--text-secondary)] mt-6 max-w-xl"
        >
          {bootScript.subhead}
          <span className="inline-block w-[7px] h-[14px] bg-[var(--primary)] ml-1 align-[-2px] animate-[blink_1s_infinite]" />
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-12 font-mono text-xs text-[var(--text-secondary)] opacity-60"
        >
          scroll ↓
        </motion.div>
      </div>
      <style jsx>{`
        @keyframes blink {
          0%,
          50% {
            opacity: 1;
          }
          51%,
          100% {
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}

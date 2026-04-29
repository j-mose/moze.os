'use client';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { about } from '@/lib/content/about';
import { Timeline3DFallback } from './Timeline3D';

const Timeline3D = dynamic(() => import('./Timeline3D').then((m) => m.Timeline3D), {
  ssr: false,
  loading: () => <Timeline3DFallback />,
});

export function About() {
  return (
    <section
      id="origin"
      className="relative min-h-screen w-full bg-[var(--bg)] text-[var(--text)] px-6 md:px-16 py-24"
    >
      <div className="absolute top-6 right-6 font-mono text-[10px] tracking-[0.25em] text-[var(--primary)]/70 uppercase">
        [ 02 / Origin ]
      </div>
      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="font-mono text-xs text-[var(--primary)] mb-4">{'// origin story'}</div>
          <p className="text-lg md:text-xl leading-relaxed text-[var(--text)]">{about.paragraph}</p>
          <div className="mt-8 border-l-2 border-[var(--primary)] pl-4 font-mono text-sm text-[var(--text-secondary)] italic">
            {about.philosophy}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="hidden md:block h-[420px]"
        >
          <Timeline3D />
        </motion.div>
        <div className="md:hidden">
          <Timeline3DFallback />
        </div>
      </div>
    </section>
  );
}

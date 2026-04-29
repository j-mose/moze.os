'use client';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';

type Props = {
  title: string;
  oneLiner: string;
  story: string;
  motif: ReactNode;
  children?: ReactNode;
};

export function CaseStudyCard({ title, oneLiner, story, motif, children }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4 }}
      className="bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg p-6 md:p-8 relative overflow-hidden"
    >
      <div className="aspect-video rounded-md border border-[var(--border)] mb-6 overflow-hidden bg-[var(--bg)] relative">
        {motif}
      </div>
      <h3 className="text-xl md:text-2xl font-medium tracking-tight">{title}</h3>
      <div className="font-mono text-xs text-[var(--primary)] mt-2 mb-4">{oneLiner}</div>
      <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">{story}</p>
      {children && <div className="mt-6">{children}</div>}
    </motion.article>
  );
}

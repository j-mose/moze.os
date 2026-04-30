'use client';
import { motion, AnimatePresence } from 'motion/react';
import { AboutMe } from './pages/AboutMe';
import { Skills } from './pages/Skills';
import { Contact } from './pages/Contact';
import { Project } from './pages/Project';

type Props = { path: string | null; onClose?: () => void };

function pickComponent(path: string) {
  if (path === '/home/moze/about') return <AboutMe />;
  if (path === '/home/moze/skills') return <Skills />;
  if (path === '/home/moze/contact') return <Contact />;
  if (path.startsWith('/home/moze/projects/')) {
    const slug = path.slice('/home/moze/projects/'.length);
    return <Project slug={slug} />;
  }
  return null;
}

export function FilePage({ path, onClose }: Props) {
  return (
    <AnimatePresence mode="wait">
      {path && (
        <motion.div
          key={path}
          initial={{ opacity: 0, rotateY: -25, scale: 0.85, x: 60 }}
          animate={{ opacity: 1, rotateY: 0, scale: 1, x: 0 }}
          exit={{ opacity: 0, rotateY: 15, scale: 0.9, x: -30 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{ perspective: 1000 }}
          className="h-full relative"
          aria-live="polite"
        >
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="close panel"
              title="close (esc)"
              className="absolute top-3 right-4 z-20 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors px-2 py-1 rounded border border-[var(--border)] hover:border-[var(--primary)]/60 bg-[var(--bg-elevated)]/60 backdrop-blur-sm"
            >
              [ × close ]
            </button>
          )}
          {pickComponent(path)}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

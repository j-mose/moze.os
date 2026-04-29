'use client';
import { motion, AnimatePresence } from 'motion/react';
import { AboutMe } from './pages/AboutMe';
import { AboutStory } from './pages/AboutStory';
import { Skills } from './pages/Skills';
import { Contact } from './pages/Contact';
import { Now } from './pages/Now';
import { Project } from './pages/Project';

type Props = { path: string | null };

function pickComponent(path: string) {
  if (path === '/home/moze/about/me') return <AboutMe />;
  if (path === '/home/moze/about/story') return <AboutStory />;
  if (path === '/home/moze/skills') return <Skills />;
  if (path === '/home/moze/contact') return <Contact />;
  if (path === '/home/moze/now') return <Now />;
  if (path.startsWith('/home/moze/projects/')) {
    const slug = path.slice('/home/moze/projects/'.length);
    return <Project slug={slug} />;
  }
  return null;
}

export function FilePage({ path }: Props) {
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
          className="h-full"
          aria-live="polite"
        >
          {pickComponent(path)}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

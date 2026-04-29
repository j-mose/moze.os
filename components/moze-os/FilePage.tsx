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
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 8 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="h-full"
          aria-live="polite"
        >
          {pickComponent(path)}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

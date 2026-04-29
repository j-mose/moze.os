'use client';
import { motion } from 'motion/react';

const LINKS = [
  { label: 'email', href: 'mailto:john@massedcompute.com' },
  { label: 'github', href: 'https://github.com/j-mose' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/john-mosley-170594330/' },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full bg-[var(--bg)] text-[var(--text)] px-6 md:px-16 py-24"
    >
      <div className="absolute top-6 right-6 font-mono text-[10px] tracking-[0.25em] text-[var(--primary)]/70 uppercase">
        [ 05 / Contact ]
      </div>
      <div className="max-w-4xl mx-auto grid md:grid-cols-[120px_1fr] gap-8 items-start">
        <div
          className="w-24 h-24 rounded-full border border-dashed border-[var(--border)] bg-[var(--bg-elevated)]"
          aria-label="Photo placeholder"
        />
        <div>
          <div className="font-mono text-xs text-[var(--primary)] mb-4">$ moze --connect</div>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-6">
            Available for the interesting problems.
          </h2>
          <div className="flex flex-wrap gap-3">
            {LINKS.map((l) => (
              <motion.a
                key={l.label}
                href={l.href}
                target={l.label === 'email' ? undefined : '_blank'}
                rel={l.label === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={`Contact via ${l.label}`}
                whileHover={{ y: -3 }}
                className="font-mono text-sm px-4 py-2 border border-[var(--primary)]/40 text-[var(--primary)] rounded hover:bg-[var(--primary)]/10"
              >
                → {l.label}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

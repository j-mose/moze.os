'use client';
import { motion } from 'motion/react';
import { stack } from '@/lib/content/stack';

export function LanguagePills() {
  return (
    <div>
      <div className="font-mono text-xs text-[var(--primary)] mb-3">{'// languages'}</div>
      <div className="flex flex-wrap gap-2">
        {stack.languages.map((l, i) => {
          const isJoke = l === 'Markdown + English';
          return (
            <motion.span
              key={l}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`font-mono text-xs px-3 py-1.5 rounded-full border ${
                isJoke
                  ? 'border-[var(--accent)]/50 text-[var(--accent)] bg-[var(--accent)]/5'
                  : 'border-[var(--primary)]/30 text-[var(--text)] bg-[var(--primary)]/5'
              }`}
            >
              {l}
              {isJoke && '¹'}
            </motion.span>
          );
        })}
      </div>
      <div className="font-mono text-[10px] text-[var(--text-secondary)] mt-3">
        ¹ {stack.languagesFootnote}
      </div>
    </div>
  );
}

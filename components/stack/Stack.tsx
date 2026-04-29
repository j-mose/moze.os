'use client';
import dynamic from 'next/dynamic';
import { stack } from '@/lib/content/stack';
import { LanguagePills } from './LanguagePills';
import { ToolPolyhedronFallback } from './ToolPolyhedron';

const ToolPolyhedron = dynamic(
  () => import('./ToolPolyhedron').then((m) => m.ToolPolyhedron),
  { ssr: false, loading: () => <ToolPolyhedronFallback /> },
);

export function Stack() {
  return (
    <section
      id="stack"
      className="relative w-full bg-[var(--bg)] text-[var(--text)] px-6 md:px-16 py-24"
    >
      <div className="absolute top-6 right-6 font-mono text-[10px] tracking-[0.25em] text-[var(--primary)]/70 uppercase">
        [ 04 / Stack ]
      </div>
      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
        <div className="space-y-8">
          <LanguagePills />
          <div>
            <div className="font-mono text-xs text-[var(--primary)] mb-3">
              {'// ai-native tooling'}
            </div>
            <div className="flex flex-wrap gap-2">
              {stack.aiTools.map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs px-3 py-1.5 rounded-full border border-[var(--secondary)]/30 text-[var(--text)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="font-mono text-xs text-[var(--primary)] mb-3">
              {'// infrastructure'}
            </div>
            <div className="flex flex-wrap gap-2">
              {stack.infra.map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs px-3 py-1.5 rounded-full border border-[var(--accent)]/40 text-[var(--text)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="h-[420px] hidden md:block">
          <ToolPolyhedron />
        </div>
        <div className="md:hidden">
          <ToolPolyhedronFallback />
        </div>
      </div>
    </section>
  );
}

'use client';
import { about } from '@/lib/content/about';
import { PointCloud } from '@/components/effects/PointCloud';

export function AboutMe() {
  return (
    <article className="relative h-full p-8 md:p-12 overflow-hidden">
      <PointCloud variant="scattered" />
      <div className="relative z-10 max-w-prose">
        <div className="font-mono text-xs text-[var(--primary)] mb-2">~/about/me</div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-6">me</h2>
        <div
          className="w-24 h-24 rounded-full border border-dashed border-[var(--border)] bg-[var(--bg-elevated)] mb-6"
          aria-label="Photo placeholder"
        />
        <p className="text-base md:text-lg leading-relaxed text-[var(--text)]">{about.paragraph}</p>
      </div>
    </article>
  );
}

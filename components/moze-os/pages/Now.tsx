'use client';
import { now } from '@/lib/content/now';
import { PointCloud } from '@/components/effects/PointCloud';

export function Now() {
  return (
    <article className="relative h-full p-8 md:p-12 overflow-hidden">
      <PointCloud variant="pulse" />
      <div className="relative z-10 max-w-prose space-y-4">
        <div className="font-mono text-xs text-[var(--primary)]">~/now</div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight">Currently.</h2>
        <ul className="space-y-2 text-base">
          {now.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-[var(--primary)]">→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="font-mono text-xs text-[var(--text-secondary)]">last updated: {now.lastUpdated}</div>
      </div>
    </article>
  );
}

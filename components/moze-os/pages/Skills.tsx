'use client';
import { stack } from '@/lib/content/stack';
import { PointCloud } from '@/components/effects/PointCloud';

function Pills({ items, accentVar }: { items: readonly string[]; accentVar: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <span
          key={t}
          className="font-mono text-xs px-3 py-1.5 rounded-full border text-[var(--text)]"
          style={{ borderColor: `color-mix(in oklch, ${accentVar} 35%, transparent)` }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

export function Skills() {
  return (
    <article className="relative h-full p-8 md:p-12 overflow-hidden">
      <PointCloud variant="sphere" />
      <div className="relative z-10 space-y-6">
        <div className="font-mono text-xs text-[var(--primary)]">~/skills</div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight">skills</h2>
        <div className="space-y-5">
          <div>
            <div className="font-mono text-xs text-[var(--primary)] mb-2">{'// languages'}</div>
            <Pills items={stack.languages} accentVar="var(--primary)" />
            <div className="font-mono text-[10px] text-[var(--text-secondary)] mt-2">¹ {stack.languagesFootnote}</div>
          </div>
          <div>
            <div className="font-mono text-xs text-[var(--primary)] mb-2">{'// ai-native tooling'}</div>
            <Pills items={stack.aiTools} accentVar="var(--secondary)" />
          </div>
          <div>
            <div className="font-mono text-xs text-[var(--primary)] mb-2">{'// infrastructure'}</div>
            <Pills items={stack.infra} accentVar="var(--accent)" />
          </div>
        </div>
      </div>
    </article>
  );
}

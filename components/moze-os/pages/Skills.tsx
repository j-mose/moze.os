'use client';
import { stack } from '@/lib/content/stack';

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
    <article className="relative h-full p-8 md:p-14 overflow-y-auto">
      <div className="relative z-10 max-w-2xl space-y-10">
        <header className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">~/skills</div>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight">skills</h2>
        </header>

        <section className="space-y-3">
          <div className="font-mono text-xs text-[var(--primary)]">{'// languages'}</div>
          <Pills items={stack.languages} accentVar="var(--primary)" />
          <div className="font-mono text-[10px] text-[var(--text-secondary)] mt-1">¹ {stack.languagesFootnote}</div>
        </section>

        <section className="space-y-3">
          <div className="font-mono text-xs text-[var(--primary)]">{'// ai-native tooling'}</div>
          <Pills items={stack.aiTools} accentVar="var(--secondary)" />
        </section>

        <section className="space-y-3">
          <div className="font-mono text-xs text-[var(--primary)]">{'// infrastructure'}</div>
          <Pills items={stack.infra} accentVar="var(--accent)" />
        </section>

        <section className="space-y-3">
          <div className="font-mono text-xs text-[var(--primary)]">{'// specialty'}</div>
          <p className="text-base leading-relaxed text-[var(--text)]">
            Sample paragraph — describe the thing you&apos;re best at in one tight
            sentence. Maybe automating GPU-cloud operations end-to-end. Replace
            with your own framing.
          </p>
        </section>

        <section className="space-y-3">
          <div className="font-mono text-xs text-[var(--primary)]">{'// currently learning'}</div>
          <ul className="font-mono text-sm text-[var(--text-secondary)] space-y-1">
            <li>→ Sample item — what you&apos;re studying now</li>
            <li>→ Sample item — replace with real items</li>
            <li>→ Sample item — three or four bullets feels right</li>
          </ul>
        </section>
      </div>
    </article>
  );
}

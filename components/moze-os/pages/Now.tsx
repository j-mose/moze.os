'use client';
import { now } from '@/lib/content/now';

export function Now() {
  return (
    <article className="relative h-full p-8 md:p-14 overflow-y-auto">
      <div className="relative z-10 max-w-2xl space-y-10">
        <header className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">~/now</div>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight">currently.</h2>
        </header>

        <section className="space-y-3">
          <div className="font-mono text-xs text-[var(--primary)]">{'// focus'}</div>
          <ul className="space-y-2 text-base">
            {now.items.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-[var(--primary)]">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <div className="font-mono text-xs text-[var(--primary)]">{'// reading'}</div>
          <ul className="space-y-1 font-mono text-sm text-[var(--text-secondary)]">
            <li>→ Sample book or article — replace</li>
            <li>→ Sample book or article — replace</li>
          </ul>
        </section>

        <section className="space-y-3">
          <div className="font-mono text-xs text-[var(--primary)]">{'// where'}</div>
          <p className="text-base text-[var(--text)]">
            Sample text — your city, or &apos;remote&apos;, or wherever you are at the moment.
          </p>
        </section>

        <section className="space-y-2">
          <div className="font-mono text-[10px] text-[var(--text-secondary)]">last updated: {now.lastUpdated}</div>
          <div className="font-mono text-[10px] text-[var(--text-secondary)] opacity-70">
            a <a href="https://nownownow.com" target="_blank" rel="noopener noreferrer" className="underline">/now</a> page.
          </div>
        </section>
      </div>
    </article>
  );
}

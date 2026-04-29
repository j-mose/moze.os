'use client';
import { about } from '@/lib/content/about';

const FACTS = [
  ['based in', 'Kansas, USA'],
  ['favorite tool', 'Cursor + Claude Code'],
  ['shell', 'bash 5.2'],
  ['caffeine source', 'cold brew, mostly'],
];

export function AboutMe() {
  return (
    <article className="relative h-full p-8 md:p-14 overflow-y-auto">
      <div className="relative z-10 max-w-2xl space-y-10">
        <header className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">~/about/me</div>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight">me</h2>
        </header>

        <section className="flex gap-6 items-start">
          <div
            className="w-24 h-24 shrink-0 rounded-full border border-dashed border-[var(--border)] bg-[var(--bg-elevated)]"
            aria-label="Photo placeholder"
          />
          <p className="text-base md:text-lg leading-relaxed text-[var(--text)]">{about.paragraph}</p>
        </section>

        <section className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">{'// quick facts'}</div>
          <dl className="grid grid-cols-[140px_1fr] gap-x-4 gap-y-1 font-mono text-sm">
            {FACTS.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-[var(--text-secondary)]">{k}</dt>
                <dd className="text-[var(--text)]">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">{'// what i care about'}</div>
          <p className="text-base leading-relaxed text-[var(--text)]">
            Building systems that don&apos;t need babysitting. Most operational toil is just
            unbuilt automation in disguise — surfacing that, then deleting it, is the
            satisfying part.
          </p>
        </section>

        <section className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">{'// outside of code'}</div>
          <p className="text-base leading-relaxed text-[var(--text)]">
            Sample paragraph — replace with what you want here. Something about
            interests, hobbies, what you do when you&apos;re not at the keyboard.
          </p>
        </section>
      </div>
    </article>
  );
}

'use client';
import { about } from '@/lib/content/about';

const TIMELINE = [
  { year: '2023', org: 'HopeNet', role: 'database admin & on-site tech support · intern' },
  { year: '2024', org: 'GE Healthcare', role: 'data analyst · intern' },
  { year: '2025', org: 'Massed Compute', role: 'devops engineer' },
];

export function AboutStory() {
  return (
    <article className="relative h-full p-8 md:p-14 overflow-y-auto">
      <div className="relative z-10 max-w-2xl space-y-10">
        <header className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">~/about/story</div>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight">story</h2>
        </header>

        <section className="space-y-3">
          <div className="font-mono text-xs text-[var(--primary)]">{'// the short version'}</div>
          <p className="text-base md:text-lg leading-relaxed text-[var(--text)]">{about.paragraph}</p>
        </section>

        <section className="space-y-3">
          <div className="font-mono text-xs text-[var(--primary)]">{'// philosophy'}</div>
          <blockquote className="border-l-2 border-[var(--primary)] pl-4 font-mono text-sm text-[var(--text-secondary)] italic">
            {about.philosophy}
          </blockquote>
        </section>

        <section className="space-y-3">
          <div className="font-mono text-xs text-[var(--primary)]">{'// timeline'}</div>
          <ul className="space-y-3">
            {TIMELINE.map((t) => (
              <li key={t.year} className="grid grid-cols-[60px_120px_1fr] gap-x-4 font-mono text-sm">
                <span className="text-[var(--primary)]">{t.year}</span>
                <span className="text-[var(--text)]">{t.org}</span>
                <span className="text-[var(--text-secondary)]">{t.role}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <div className="font-mono text-xs text-[var(--primary)]">{'// the pivot'}</div>
          <p className="text-base leading-relaxed text-[var(--text)]">
            Sample paragraph — replace with the longer story of why you switched from
            pre-med / behavioral neuroscience into computer science, and what about
            the AI-infrastructure shift caught your attention.
          </p>
        </section>

        <section className="space-y-3">
          <div className="font-mono text-xs text-[var(--primary)]">{`// what's next`}</div>
          <p className="text-base leading-relaxed text-[var(--text)]">
            Sample paragraph — what you&apos;re heading toward over the next year or two.
            Replace with your own framing.
          </p>
        </section>
      </div>
    </article>
  );
}

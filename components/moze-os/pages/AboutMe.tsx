'use client';
import { about } from '@/lib/content/about';

const FACTS = [
  ['based in', 'Wichita, Kansas'],
  ['favorite editor', 'Cursor + Claude Code'],
  ['terminal of choice', 'wezterm'],
];

const TRAJECTORY = [
  { label: 'neuroscience', sub: 'pre-med major' },
  { label: 'computer science', sub: "KU '25" },
  { label: 'devops', sub: 'Massed Compute', current: true },
];

const PRINCIPLES = [
  'automate before you optimize',
  'observability before scale',
  'one boring runbook beats three clever scripts',
  'a deleted line is a maintained line',
];

const TIMELINE = [
  { year: '2023', org: 'HopeNet', role: 'database admin & on-site tech support · intern' },
  { year: '2024', org: 'GE Healthcare', role: 'data analyst · intern' },
  { year: '2025', org: 'Massed Compute', role: 'devops engineer' },
];

const MUSIC_GENRES = 'folk · indie pop · rap';

const MUSIC_ARTISTS = [
  'Jon Bellion',
  'The Japanese House',
  'Mk.gee',
  'Mumford & Sons',
];

const MUSIC_AOTY = 'FATHER FIGURE — Jon Bellion';

const MUSIC_GOAT = [
  'Thriller — Michael Jackson',
  'Songs in the Key of Life — Stevie Wonder',
];

const MUSIC_ON_REPEAT = [
  'WASH — Jon Bellion',
  'Are You Looking Up? — Mk.gee',
  'Adult Swim — Jon Bellion & Tuamie',
  'Playing On My Mind — The 1975',
];

const MOVIES_AND_TV = [
  'Interstellar',
  'Star Wars: The Empire Strikes Back',
  'Spider-Man: Into the Spider-Verse',
  'Breaking Bad',
  'Invincible',
  'Avatar: The Last Airbender',
];

const HOBBIES = ['producing music', 'chess', 'guitar', 'bass'];

export function AboutMe() {
  return (
    <article className="relative h-full p-8 md:py-14 md:pl-14 md:pr-16 overflow-y-auto">
      <div className="relative z-10 max-w-none space-y-12">
        <header className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">~/about</div>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight">moze</h2>
        </header>

        <section className="flex gap-6 items-start">
          <div
            className="w-24 h-24 shrink-0 rounded-full border border-dashed border-[var(--border)] bg-[var(--bg-elevated)]"
            aria-label="Photo placeholder"
          />
          <p className="text-base md:text-lg leading-relaxed text-[var(--text)] max-w-3xl">{about.paragraph}</p>
        </section>

        <section className="space-y-3 max-w-4xl">
          <div className="font-mono text-xs text-[var(--primary)]">{'// trajectory'}</div>
          <div className="flex flex-wrap items-stretch gap-2 font-mono text-sm">
            {TRAJECTORY.map((node, i) => (
              <div key={node.label} className="contents">
                <div
                  className={
                    'flex-1 min-w-[140px] px-3 py-3 rounded ' +
                    (node.current
                      ? 'border border-[var(--primary)] bg-[var(--primary)]/5'
                      : 'border border-[var(--border)] bg-[var(--bg-elevated)]/40')
                  }
                >
                  <div className="text-[var(--text)]">{node.label}</div>
                  <div className="text-[10px] text-[var(--text-secondary)] mt-0.5">{node.sub}</div>
                </div>
                {i < TRAJECTORY.length - 1 && (
                  <div className="flex items-center text-[var(--primary)] text-lg" aria-hidden>
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          <section className="space-y-2">
            <div className="font-mono text-xs text-[var(--primary)]">{'// quick facts'}</div>
            <dl className="grid grid-cols-[160px_1fr] gap-x-4 gap-y-1 font-mono text-sm">
              {FACTS.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-[var(--text-secondary)]">{k}</dt>
                  <dd className="text-[var(--text)]">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-2">
            <div className="font-mono text-xs text-[var(--primary)]">{'// principles'}</div>
            <ul className="font-mono text-sm space-y-1.5 text-[var(--text)]">
              {PRINCIPLES.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="text-[var(--primary)]">→</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2">
            <div className="font-mono text-xs text-[var(--primary)]">{'// outside of code'}</div>
            <ul className="font-mono text-sm space-y-1.5 text-[var(--text)]">
              {HOBBIES.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="text-[var(--primary)]">·</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <div className="font-mono text-xs text-[var(--primary)]">{'// timeline'}</div>
            <ul className="space-y-2">
              {TIMELINE.map((t) => (
                <li key={t.year} className="grid grid-cols-[60px_1fr] gap-x-4 font-mono text-sm">
                  <span className="text-[var(--primary)]">{t.year}</span>
                  <span>
                    <span className="text-[var(--text)]">{t.org}</span>
                    <span className="text-[var(--text-secondary)] ml-2">· {t.role}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <div className="font-mono text-xs text-[var(--primary)]">{'// movies & tv'}</div>
            <ul className="font-mono text-sm space-y-1.5 text-[var(--text)]">
              {MOVIES_AND_TV.map((m) => (
                <li key={m} className="flex gap-2">
                  <span className="text-[var(--primary)]">·</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <div className="font-mono text-xs text-[var(--primary)]">{'// music'}</div>
            <dl className="grid grid-cols-[110px_1fr] gap-x-4 gap-y-3 font-mono text-sm">
              <dt className="text-[var(--text-secondary)]">genres</dt>
              <dd className="text-[var(--text)]">{MUSIC_GENRES}</dd>

              <dt className="text-[var(--text-secondary)]">artists</dt>
              <dd>
                <ul className="space-y-1 text-[var(--text)]">
                  {MUSIC_ARTISTS.map((a) => (
                    <li key={a} className="flex gap-2">
                      <span className="text-[var(--primary)]">·</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </dd>

              <dt className="text-[var(--text-secondary)]">aoty</dt>
              <dd className="text-[var(--text)]">{MUSIC_AOTY}</dd>

              <dt className="text-[var(--text-secondary)]">all-time</dt>
              <dd>
                <ul className="space-y-1 text-[var(--text)]">
                  {MUSIC_GOAT.map((g) => (
                    <li key={g} className="flex gap-2">
                      <span className="text-[var(--primary)]">·</span>
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </dd>

              <dt className="text-[var(--text-secondary)]">on repeat</dt>
              <dd>
                <ul className="space-y-1 text-[var(--text)]">
                  {MUSIC_ON_REPEAT.map((t) => (
                    <li key={t} className="flex gap-2">
                      <span className="text-[var(--primary)]">·</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </dl>
          </section>
        </div>
      </div>
    </article>
  );
}
